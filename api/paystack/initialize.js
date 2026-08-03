const crypto = require('crypto');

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
  const PAYSTACK_SECRET_KEY = process.env.PAYSTACK_SECRET_KEY;
  if (!PAYSTACK_SECRET_KEY) throw new Error('Paystack is not configured on the server.');
  
  // Use native fetch in Node.js 18+, otherwise require node-fetch
  let fetchFn;
  try {
    fetchFn = global.fetch || require('node-fetch');
  } catch (e) {
    throw new Error('Fetch is not available. Please ensure Node.js 18+ or install node-fetch.');
  }
  
  const response = await fetchFn(`https://api.paystack.co${endpoint}`, {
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

// For Vercel serverless functions, we need to store pending orders in a simple way
// In production, you'd use a database like Redis or a proper database
const pendingPaystackOrders = new Map();

module.exports = async (req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  try {
    const order = req.body;
    const items = normaliseItems(order.items);
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const email = String(order.customer?.email || '').trim();
    
    if (!email || !order.customer?.name || !order.customer?.phone || !order.customer?.address) {
      return res.status(400).json({ success: false, message: 'Complete all checkout fields before paying.' });
    }

    const reference = `EM-${Date.now()}-${crypto.randomBytes(5).toString('hex')}`;
    const origin = `${req.headers['x-forwarded-proto'] || 'https'}://${req.headers.host}`;
    const PAYSTACK_CALLBACK_URL = process.env.PAYSTACK_CALLBACK_URL;
    
    const payment = await paystackRequest('/transaction/initialize', {
      method: 'POST',
      body: JSON.stringify({
        email,
        amount: Math.round(total * 100),
        currency: 'GHS',
        reference,
        callback_url: `${PAYSTACK_CALLBACK_URL || `${origin}/checkout.html`}?reference=${encodeURIComponent(reference)}`,
        metadata: JSON.stringify({ 
          customer_name: order.customer.name, 
          order_reference: reference,
          customer_details: order.customer,
          order_items: items,
          order_total: total
        })
      })
    });

    // Store pending order (in production, use a database)
    pendingPaystackOrders.set(reference, {
      customer: { name: order.customer.name, email, phone: order.customer.phone, delivery: order.customer.delivery, address: order.customer.address },
      items,
      total,
      payment: 'paystack',
      reference
    });

    return res.status(200).json({ success: true, authorizationUrl: payment.authorization_url, reference });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message || 'Could not start Paystack checkout.' });
  }
};