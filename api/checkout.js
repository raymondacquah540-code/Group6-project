// Simple in-memory storage for demo purposes (in production, use a database)
const orders = [];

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
    
    if (!order || !order.customer || !order.items || !order.items.length) {
      return res.status(400).json({ success: false, message: 'Invalid checkout payload.' });
    }

    const persistedOrder = {
      id: `ORD-${Date.now()}`,
      ...order,
      createdAt: new Date().toISOString(),
      status: 'confirmed'
    };
    
    orders.unshift(persistedOrder);

    return res.status(200).json({
      success: true,
      orderId: persistedOrder.id,
      message: 'Order placed successfully. We will contact you for pickup.',
      paymentMethod: order.payment || 'cash'
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to process checkout.' });
  }
};