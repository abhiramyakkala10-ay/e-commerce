const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { v4: uuidv4 } = require('uuid');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory database (for demo purposes)
let products = [
  {
    id: '1',
    name: 'Classic Purple Silk Saree',
    price: 2499,
    image: 'https://via.placeholder.com/300x400?text=Purple+Silk',
    description: 'Elegant purple silk saree with traditional patterns',
    material: '100% Pure Silk',
    color: 'Purple',
    length: '6 yards',
    rating: 4.5
  },
  {
    id: '2',
    name: 'Red Bridal Silk Saree',
    price: 3999,
    image: 'https://via.placeholder.com/300x400?text=Red+Bridal',
    description: 'Beautiful red silk saree perfect for weddings',
    material: '100% Pure Silk with Zari',
    color: 'Red',
    length: '6 yards',
    rating: 4.8
  },
  {
    id: '3',
    name: 'Green Festival Silk Saree',
    price: 1999,
    image: 'https://via.placeholder.com/300x400?text=Green+Festival',
    description: 'Vibrant green silk saree for festivals',
    material: 'Pure Silk',
    color: 'Green',
    length: '6 yards',
    rating: 4.3
  },
  {
    id: '4',
    name: 'Blue Printed Silk Saree',
    price: 2099,
    image: 'https://via.placeholder.com/300x400?text=Blue+Printed',
    description: 'Traditional blue silk saree with modern prints',
    material: 'Pure Silk',
    color: 'Blue',
    length: '6 yards',
    rating: 4.4
  },
  {
    id: '5',
    name: 'Gold Kanjeevaram Silk Saree',
    price: 4499,
    image: 'https://via.placeholder.com/300x400?text=Gold+Kanjeevaram',
    description: 'Premium gold Kanjeevaram silk saree',
    material: 'Kanjeevaram Pure Silk',
    color: 'Gold',
    length: '6 yards',
    rating: 4.9
  },
  {
    id: '6',
    name: 'Cream Embroidered Silk Saree',
    price: 2799,
    image: 'https://via.placeholder.com/300x400?text=Cream+Embroidered',
    description: 'Cream silk saree with beautiful embroidery',
    material: 'Pure Silk with Embroidery',
    color: 'Cream',
    length: '6 yards',
    rating: 4.6
  }
];

let carts = {};
let orders = {};

// Routes

// Get all products
app.get('/api/products', (req, res) => {
  res.json(products);
});

// Get single product
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json(product);
});

// Create or get cart
app.get('/api/cart/:cartId', (req, res) => {
  const { cartId } = req.params;
  if (!carts[cartId]) {
    carts[cartId] = { items: [], total: 0 };
  }
  res.json(carts[cartId]);
});

// Add to cart
app.post('/api/cart/:cartId/items', (req, res) => {
  const { cartId } = req.params;
  const { productId, quantity } = req.body;

  if (!carts[cartId]) {
    carts[cartId] = { items: [], total: 0 };
  }

  const product = products.find(p => p.id === productId);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  const existingItem = carts[cartId].items.find(item => item.id === productId);
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    carts[cartId].items.push({
      ...product,
      quantity
    });
  }

  // Calculate total
  carts[cartId].total = carts[cartId].items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  res.json(carts[cartId]);
});

// Remove from cart
app.delete('/api/cart/:cartId/items/:productId', (req, res) => {
  const { cartId, productId } = req.params;

  if (!carts[cartId]) {
    return res.status(404).json({ message: 'Cart not found' });
  }

  carts[cartId].items = carts[cartId].items.filter(item => item.id !== productId);
  carts[cartId].total = carts[cartId].items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  res.json(carts[cartId]);
});

// Update cart item quantity
app.patch('/api/cart/:cartId/items/:productId', (req, res) => {
  const { cartId, productId } = req.params;
  const { quantity } = req.body;

  if (!carts[cartId]) {
    return res.status(404).json({ message: 'Cart not found' });
  }

  const item = carts[cartId].items.find(item => item.id === productId);
  if (!item) {
    return res.status(404).json({ message: 'Item not in cart' });
  }

  item.quantity = quantity;
  carts[cartId].total = carts[cartId].items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  res.json(carts[cartId]);
});

// Create order
app.post('/api/orders', (req, res) => {
  const { cartId, customerInfo } = req.body;

  if (!carts[cartId] || carts[cartId].items.length === 0) {
    return res.status(400).json({ message: 'Cart is empty' });
  }

  const orderId = uuidv4();
  const order = {
    id: orderId,
    items: carts[cartId].items,
    total: carts[cartId].total,
    customerInfo,
    status: 'pending',
    createdAt: new Date().toISOString()
  };

  orders[orderId] = order;

  // Clear cart
  carts[cartId] = { items: [], total: 0 };

  res.json(order);
});

// Get order
app.get('/api/orders/:orderId', (req, res) => {
  const order = orders[req.params.orderId];
  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }
  res.json(order);
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ message: 'Server is running' });
});

app.listen(PORT, () => {
  console.log(`Rajeswari Silks Backend running on port ${PORT}`);
});
