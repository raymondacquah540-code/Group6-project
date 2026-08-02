const http = require('http');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const url = require('url');

function loadEnvironment() {
  const envPath = path.join(__dirname, '.env');
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (match && !process.env[match[1]]) process.env[match[1]] = match[2];
  }
}

loadEnvironment();

const port = process.env.PORT || 3000;
const publicRoot = path.join(__dirname, 'public');
const ordersPath = path.join(__dirname, 'orders.json');
const PAYSTACK_SECRET_KEY = process.env.PAYSTACK_SECRET_KEY;
const PAYSTACK_CALLBACK_URL = process.env.PAYSTACK_CALLBACK_URL;
const PAYSTACK_API = 'https://api.paystack.co';
const pendingPaystackOrders = new Map();
const PRODUCT_CATALOG = {
  'breaker-kit': { name: 'AFCI/GFCI Breaker Kit', price: 68.5 },
  'load-center': { name: '200A Main Load Center', price: 248 },
  'surge-protector': { name: 'Whole-Home Surge Protector', price: 94.5 },
  'gfci-receptacle': { name: '20A GFCI Receptacle', price: 22.75 },
  'led-work-light': { name: 'Dimmable LED Work Light', price: 79 },
  'recessed-light': { name: '4 in. Slim Recessed Light', price: 31.5 },
  'emergency-light': { name: 'LED Emergency Light', price: 46.25 },
  'under-cabinet-kit': { name: 'Under-Cabinet Light Kit', price: 54.99 },
  'wire-roll': { name: '12/2 NM-B Wire Roll', price: 142.75 },
  'thhn-wire': { name: 'THHN Copper Building Wire', price: 119.5 },
  'mc-cable': { name: '12/2 MC Cable Coil', price: 186 },
  'conduit-kit': { name: 'PVC Conduit & Fittings Kit', price: 84.25 },
  'tester': { name: 'Clamp Meter Pro', price: 89.99 },
  'insulated-driver-set': { name: 'Insulated Driver Set', price: 64.5 },
  'wire-stripper': { name: 'Self-Adjusting Wire Stripper', price: 37.99 },
  'non-contact-tester': { name: 'Non-Contact Voltage Tester', price: 24.5 }
};

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml'
};

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
}

function serveFile(res, filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
}

function readOrders() {
  if (!fs.existsSync(ordersPath)) {
    return [];
  }
  return JSON.parse(fs.readFileSync(ordersPath, 'utf8'));
}

function writeOrders(orders) {
  fs.writeFileSync(ordersPath, JSON.stringify(orders, null, 2));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 1_000_000) reject(new Error('Request body is too large.'));
    });
    req.on('end', () => {
      try { resolve(JSON.parse(body || '{}')); } catch { reject(new Error('Invalid JSON request body.')); }
    });
    req.on('error', reject);
  });
}

function normaliseItems(items) {
  if (!Array.isArray(items) || items.length === 0) throw new Error('Your cart is empty.');
  return items.map(item => {
    const product = PRODUCT_CATALOG[item.id];
    const quantity = Number(item.quantity);
    if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
      throw new Error('Your cart contains an invalid product.');
    }
    return { id: item.id, name: product.name, price: product.price, quantity };
  });
}

async function paystackRequest(endpoint, options = {}) {
  if (!PAYSTACK_SECRET_KEY) throw new Error('Paystack is not configured on the server.');
  const response = await fetch(`${PAYSTACK_API}${endpoint}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${PAYSTACK_SECRET_KEY}`,
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  });
  const payload = await response.json();
  if (!response.ok || !payload.status) throw new Error(payload.message || 'Paystack could not process the payment.');
  return payload.data;
}

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;

  if (pathname === '/api/paystack/initialize' && req.method === 'POST') {
    readJsonBody(req).then(async order => {
      const items = normaliseItems(order.items);
      const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const email = String(order.customer?.email || '').trim();
      if (!email || !order.customer?.name || !order.customer?.phone || !order.customer?.address) {
        return sendJson(res, 400, { success: false, message: 'Complete all checkout fields before paying.' });
      }

      const reference = `EM-${Date.now()}-${crypto.randomBytes(5).toString('hex')}`;
      const origin = `${req.headers['x-forwarded-proto'] || 'http'}://${req.headers.host}`;
      const payment = await paystackRequest('/transaction/initialize', {
        method: 'POST',
        body: JSON.stringify({
          email,
          amount: Math.round(total * 100),
          currency: 'GHS',
          reference,
          callback_url: `${PAYSTACK_CALLBACK_URL || `${origin}/checkout.html`}?reference=${encodeURIComponent(reference)}`,
          metadata: JSON.stringify({ customer_name: order.customer.name, order_reference: reference })
        })
      });

      pendingPaystackOrders.set(reference, {
        customer: { name: order.customer.name, email, phone: order.customer.phone, delivery: order.customer.delivery, address: order.customer.address },
        items,
        total,
        payment: 'paystack',
        reference
      });
      return sendJson(res, 200, { success: true, authorizationUrl: payment.authorization_url, reference });
    }).catch(error => sendJson(res, 400, { success: false, message: error.message || 'Could not start Paystack checkout.' }));
    return;
  }

  if (pathname === '/api/paystack/verify' && req.method === 'POST') {
    readJsonBody(req).then(async ({ reference }) => {
      const order = pendingPaystackOrders.get(reference);
      const savedOrder = readOrders().find(item => item.paymentDetails?.reference === reference);
      if (savedOrder) return sendJson(res, 200, { success: true, orderId: savedOrder.id, message: 'Payment was already verified.' });
      if (!order) return sendJson(res, 400, { success: false, message: 'Payment session was not found. Start checkout again.' });

      const payment = await paystackRequest(`/transaction/verify/${encodeURIComponent(reference)}`);
      if (payment.status !== 'success' || payment.amount !== Math.round(order.total * 100) || payment.currency !== 'GHS') {
        return sendJson(res, 400, { success: false, message: 'Paystack has not confirmed this payment.' });
      }

      const orders = readOrders();
      const persistedOrder = {
        id: `ORD-${Date.now()}`,
        ...order,
        paymentDetails: { reference, transactionId: String(payment.id), channel: payment.channel },
        createdAt: new Date().toISOString(),
        status: 'confirmed'
      };
      orders.unshift(persistedOrder);
      writeOrders(orders);
      pendingPaystackOrders.delete(reference);
      return sendJson(res, 200, { success: true, orderId: persistedOrder.id, message: 'Payment confirmed and order placed.' });
    }).catch(error => sendJson(res, 400, { success: false, message: error.message || 'Could not verify the payment.' }));
    return;
  }

  if (pathname === '/api/checkout' && req.method === 'POST') {
    readJsonBody(req).then(order => {
      try {
        if (!order || !order.customer || !order.items || !order.items.length) {
          return sendJson(res, 400, { success: false, message: 'Invalid checkout payload.' });
        }

        const orders = readOrders();
        const persistedOrder = {
          id: `ORD-${Date.now()}`,
          ...order,
          createdAt: new Date().toISOString(),
          status: 'confirmed'
        };
        orders.unshift(persistedOrder);
        writeOrders(orders);

        return sendJson(res, 200, {
          success: true,
          orderId: persistedOrder.id,
          message: 'Order placed successfully. We will contact you for pickup.',
          paymentMethod: order.payment || 'cash'
        });
      } catch (error) {
        return sendJson(res, 500, { success: false, message: 'Failed to process checkout.' });
      }
    }).catch(error => sendJson(res, 400, { success: false, message: error.message || 'Invalid checkout request.' }));
    return;
  }

  if (pathname === '/api/orders') {
    return sendJson(res, 200, { orders: readOrders() });
  }

  if (pathname === '/health') {
    return sendJson(res, 200, { ok: true });
  }

  const requestedPath = pathname === '/' ? '/index.html' : pathname;
  const filePath = path.join(publicRoot, requestedPath);

  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    serveFile(res, filePath);
    return;
  }

  serveFile(res, path.join(publicRoot, 'index.html'));
});

server.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
