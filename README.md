# Rajeswari Silks - E-Commerce Website

A simple, elegant e-commerce website for premium silk sarees. Built with Node.js Express backend and vanilla JavaScript frontend.

## Features

✨ **Product Catalog** - Browse beautiful silk sarees with detailed descriptions
🛒 **Shopping Cart** - Add/remove items and manage quantities
💳 **Checkout** - Simple checkout process with customer information
📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
🎨 **Beautiful UI** - Elegant purple and gold theme perfect for traditional silks

## Project Structure

```
e-commerce/
├── backend/
│   ├── server.js          # Express server
│   ├── package.json       # Backend dependencies
│   └── .env              # Environment variables
│
└── frontend/
    ├── index.html        # Main HTML file
    ├── css/
    │   └── styles.css    # Complete styling
    └── js/
        └── app.js        # Frontend logic
```

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

### 2. Start Backend Server
```bash
npm start
```
Backend runs on `http://localhost:5000`

### 3. Open Frontend
- **Option A:** Open `frontend/index.html` directly in browser
- **Option B:** Run `python -m http.server 8000` in frontend folder and visit `http://localhost:8000`

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product

### Cart Management
- `GET /api/cart/:cartId` - Get cart
- `POST /api/cart/:cartId/items` - Add to cart
- `DELETE /api/cart/:cartId/items/:productId` - Remove from cart
- `PATCH /api/cart/:cartId/items/:productId` - Update quantity

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/:orderId` - Get order details

## Product Collection

1. **Classic Purple Silk Saree** - ₹2,499
2. **Red Bridal Silk Saree** - ₹3,999
3. **Green Festival Silk Saree** - ₹1,999
4. **Blue Printed Silk Saree** - ₹2,099
5. **Gold Kanjeevaram Silk Saree** - ₹4,499
6. **Cream Embroidered Silk Saree** - ₹2,799

## Usage

### Shopping
1. Click "Shop" to browse products
2. Use search and price filter
3. Select quantity and click "Add to Cart"

### Checkout
1. View cart and adjust items
2. Click "Proceed to Checkout"
3. Fill in delivery details
4. Place order

### Order Confirmation
- Get order ID and details
- Continue shopping

## Technology Stack

**Backend:** Node.js, Express.js, CORS
**Frontend:** HTML5, CSS3, Vanilla JavaScript

## Browser Support
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Key Features

✅ Responsive design (mobile, tablet, desktop)
✅ Product filtering and search
✅ Shopping cart with local storage backup
✅ Simple checkout process
✅ Order confirmation
✅ Beautiful purple & gold theme
✅ Works offline with localStorage

## Notes

- Backend uses in-memory storage (resets on restart)
- Product images are placeholders (easy to replace)
- Add database for production use
- CORS enabled for frontend communication

## Customization

### Change Colors
Edit `:root` in `frontend/css/styles.css`:
```css
--primary-color: #8b3a62;    /* Purple */
--secondary-color: #d4af37;  /* Gold */
```

### Add Products
Edit `products` array in `backend/server.js`

## Troubleshooting

**Cart not working?** - Check if backend is running on port 5000
**Products not loading?** - LocalStorage fallback will show sample products
**CORS errors?** - Ensure backend is running with CORS enabled

## Future Enhancements

- User authentication
- Payment gateway (Stripe/Razorpay)
- Order tracking
- Product reviews
- Wishlist
- Admin dashboard
- Database integration

---

Made with ❤️ for Rajeswari Silks