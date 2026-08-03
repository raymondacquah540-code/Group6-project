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

// Simple in-memory storage for demo purposes (in production, use a database)
// For Vercel serverless functions, we'll use a different approach
const orders = [];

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
    const { reference } = req.body;
    
    if (!reference) {
      return res.status(400).json({ success: false, message: 'Reference is required.' });
    }

    const payment = await paystackRequest(`/transaction/verify/${encodeURIComponent(reference)}`);
    
    if (payment.status !== 'success') {
      return res.status(400).json({ success: false, message: 'Paystack has not confirmed this payment.' });
    }

    // Extract order details from Paystack metadata
    let orderDetails = {};
    try {
      if (payment.metadata) {
        orderDetails = typeof payment.metadata === 'string' ? JSON.parse(payment.metadata) : payment.metadata;
      }
    } catch (e) {
      console.error('Failed to parse metadata:', e);
    }

    // Create order from payment details and metadata
    const persistedOrder = {
      id: `ORD-${Date.now()}`,
      customer: orderDetails.customer_details || {
        name: orderDetails.customer_name || 'Customer',
        email: payment.customer?.email || '',
        phone: '',
        delivery: 'pickup',
        address: ''
      },
      items: orderDetails.order_items || [],
      total: orderDetails.order_total || (payment.amount / 100), // Convert from pesewas to GHS
      payment: 'paystack',
      paymentDetails: { 
        reference, 
        transactionId: String(payment.id), 
        channel: payment.channel 
      },
      createdAt: new Date().toISOString(),
      status: 'confirmed'
    };

    // Store order (in production, use a database)
    orders.unshift(persistedOrder);

    return res.status(200).json({ 
      success: true, 
      orderId: persistedOrder.id, 
      message: 'Payment confirmed and order placed.',
      order: persistedOrder
    });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message || 'Could not verify the payment.' });
  }
};