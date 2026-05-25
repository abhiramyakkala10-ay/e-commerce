// Configuration
const API_BASE_URL = 'http://localhost:5000/api';
let cartId = localStorage.getItem('cartId') || generateCartId();
let allProducts = [];

// Generate unique cart ID
function generateCartId() {
    const id = 'cart-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    localStorage.setItem('cartId', id);
    return id;
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    updateCartCount();
});

// Load products from API
async function loadProducts() {
    try {
        const response = await fetch(`${API_BASE_URL}/products`);
        allProducts = await response.json();
        displayProducts(allProducts);
    } catch (error) {
        console.error('Error loading products:', error);
        // Show sample products if API fails
        displaySampleProducts();
    }
}

// Display sample products (fallback)
function displaySampleProducts() {
    allProducts = [
        {
            id: '1',
            name: 'Classic Purple Silk Saree',
            price: 2499,
            image: 'https://via.placeholder.com/300x400?text=Purple+Silk',
            description: 'Elegant purple silk saree with traditional patterns',
            material: '100% Pure Silk',
            rating: 4.5
        },
        {
            id: '2',
            name: 'Red Bridal Silk Saree',
            price: 3999,
            image: 'https://via.placeholder.com/300x400?text=Red+Bridal',
            description: 'Beautiful red silk saree perfect for weddings',
            material: '100% Pure Silk with Zari',
            rating: 4.8
        },
        {
            id: '3',
            name: 'Green Festival Silk Saree',
            price: 1999,
            image: 'https://via.placeholder.com/300x400?text=Green+Festival',
            description: 'Vibrant green silk saree for festivals',
            material: 'Pure Silk',
            rating: 4.3
        },
        {
            id: '4',
            name: 'Blue Printed Silk Saree',
            price: 2099,
            image: 'https://via.placeholder.com/300x400?text=Blue+Printed',
            description: 'Traditional blue silk saree with modern prints',
            material: 'Pure Silk',
            rating: 4.4
        },
        {
            id: '5',
            name: 'Gold Kanjeevaram Silk Saree',
            price: 4499,
            image: 'https://via.placeholder.com/300x400?text=Gold+Kanjeevaram',
            description: 'Premium gold Kanjeevaram silk saree',
            material: 'Kanjeevaram Pure Silk',
            rating: 4.9
        },
        {
            id: '6',
            name: 'Cream Embroidered Silk Saree',
            price: 2799,
            image: 'https://via.placeholder.com/300x400?text=Cream+Embroidered',
            description: 'Cream silk saree with beautiful embroidery',
            material: 'Pure Silk with Embroidery',
            rating: 4.6
        }
    ];
    displayProducts(allProducts);
}

// Display products
function displayProducts(products) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';

    if (products.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px;">No products found</p>';
        return;
    }

    products.forEach(product => {
        const card = createProductCard(product);
        grid.appendChild(card);
    });
}

// Create product card element
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-image">
        <div class="product-info">
            <div class="product-name">${product.name}</div>
            <div class="product-price">₹${product.price.toLocaleString('en-IN')}</div>
            <div class="product-rating">${'★'.repeat(Math.floor(product.rating))}☆ (${product.rating})</div>
            <div class="product-details">
                <small>${product.description}</small>
                <br>
                <small><strong>Material:</strong> ${product.material}</small>
            </div>
            <div class="product-actions">
                <div class="qty-selector">
                    <input type="number" value="1" min="1" max="10" id="qty-${product.id}">
                </div>
                <button class="btn btn-primary btn-small" onclick="addToCart('${product.id}')">Add to Cart</button>
            </div>
        </div>
    `;
    return card;
}

// Filter products
function filterProducts() {
    const searchText = document.getElementById('searchInput').value.toLowerCase();
    const priceRange = document.getElementById('priceFilter').value;

    const filtered = allProducts.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchText) || 
                            product.description.toLowerCase().includes(searchText);

        let matchesPrice = true;
        if (priceRange) {
            if (priceRange === '0-2000') matchesPrice = product.price < 2000;
            else if (priceRange === '2000-3000') matchesPrice = product.price >= 2000 && product.price < 3000;
            else if (priceRange === '3000-5000') matchesPrice = product.price >= 3000 && product.price < 5000;
            else if (priceRange === '5000+') matchesPrice = product.price >= 5000;
        }

        return matchesSearch && matchesPrice;
    });

    displayProducts(filtered);
}

// Add to cart
async function addToCart(productId) {
    const quantity = parseInt(document.getElementById(`qty-${productId}`).value);

    try {
        const response = await fetch(`${API_BASE_URL}/cart/${cartId}/items`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ productId, quantity })
        });
        const cart = await response.json();
        updateCartCount();
        showNotification(`Added to cart!`);
    } catch (error) {
        console.error('Error adding to cart:', error);
        // Fallback: use localStorage
        addToCartLocal(productId, quantity);
    }
}

// Local cart management (fallback)
function addToCartLocal(productId, quantity) {
    let cart = JSON.parse(localStorage.getItem('cart') || '{"items":[]}');
    const product = allProducts.find(p => p.id === productId);
    
    const existingItem = cart.items.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.items.push({ ...product, quantity });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`Added to cart!`);
}

// Update cart count
function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem('cart') || '{"items":[]}');
    const count = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

// Load and display cart
async function loadCart() {
    try {
        const response = await fetch(`${API_BASE_URL}/cart/${cartId}`);
        const cart = await response.json();
        displayCart(cart);
    } catch (error) {
        console.error('Error loading cart:', error);
        // Use localStorage cart
        const cart = JSON.parse(localStorage.getItem('cart') || '{"items":[]}');
        displayCart(cart);
    }
}

// Display cart items
function displayCart(cart) {
    const cartContent = document.getElementById('cartContent');

    if (!cart.items || cart.items.length === 0) {
        cartContent.innerHTML = `
            <div class="cart-empty">
                <p>Your cart is empty</p>
                <button class="btn btn-primary" onclick="showSection('products')">Continue Shopping</button>
            </div>
        `;
        return;
    }

    let itemsHTML = '<div class="cart-items">';
    cart.items.forEach(item => {
        itemsHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">₹${item.price.toLocaleString('en-IN')} x ${item.quantity}</div>
                </div>
                <div class="cart-item-controls">
                    <input type="number" value="${item.quantity}" min="1" max="10" 
                        onchange="updateQuantity('${item.id}', this.value)">
                    <button class="btn btn-danger btn-small" onclick="removeFromCart('${item.id}')">Remove</button>
                </div>
            </div>
        `;
    });
    itemsHTML += '</div>';

    const total = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    itemsHTML += `
        <div class="cart-summary">
            <div class="summary-row">
                <span>Subtotal:</span>
                <span>₹${total.toLocaleString('en-IN')}</span>
            </div>
            <div class="summary-row">
                <span>Shipping:</span>
                <span>Free</span>
            </div>
            <div class="summary-row">
                <span>Total:</span>
                <span>₹${total.toLocaleString('en-IN')}</span>
            </div>
        </div>
        <div class="cart-actions">
            <button class="btn btn-success" onclick="proceedToCheckout(${total})">Proceed to Checkout</button>
            <button class="btn btn-secondary" onclick="showSection('products')">Continue Shopping</button>
        </div>
    `;

    cartContent.innerHTML = itemsHTML;
}

// Remove from cart
async function removeFromCart(productId) {
    try {
        const response = await fetch(`${API_BASE_URL}/cart/${cartId}/items/${productId}`, {
            method: 'DELETE'
        });
        const cart = await response.json();
        loadCart();
        updateCartCount();
    } catch (error) {
        // Use localStorage
        let cart = JSON.parse(localStorage.getItem('cart') || '{"items":[]}');
        cart.items = cart.items.filter(item => item.id !== productId);
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCart();
        updateCartCount();
    }
}

// Update quantity
async function updateQuantity(productId, quantity) {
    quantity = Math.max(1, parseInt(quantity));
    try {
        const response = await fetch(`${API_BASE_URL}/cart/${cartId}/items/${productId}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ quantity })
        });
        const cart = await response.json();
        loadCart();
        updateCartCount();
    } catch (error) {
        // Use localStorage
        let cart = JSON.parse(localStorage.getItem('cart') || '{"items":[]}');
        const item = cart.items.find(item => item.id === productId);
        if (item) item.quantity = quantity;
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCart();
        updateCartCount();
    }
}

// Proceed to checkout
function proceedToCheckout(total) {
    document.getElementById('checkoutTotal').textContent = total;
    
    // Display items in checkout
    let cart = JSON.parse(localStorage.getItem('cart') || '{"items":[]}');
    let itemsHTML = '';
    cart.items.forEach(item => {
        itemsHTML += `
            <div class="checkout-item">
                <span>${item.name} x ${item.quantity}</span>
                <span>₹${(item.price * item.quantity).toLocaleString('en-IN')}</span>
            </div>
        `;
    });
    document.getElementById('checkoutItems').innerHTML = itemsHTML;
    
    showSection('checkout');
}

// Submit order
async function submitOrder(event) {
    event.preventDefault();

    const customerInfo = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        city: document.getElementById('city').value,
        pincode: document.getElementById('pincode').value
    };

    try {
        const response = await fetch(`${API_BASE_URL}/orders`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ cartId, customerInfo })
        });
        const order = await response.json();
        displayOrderConfirmation(order);
    } catch (error) {
        console.error('Error placing order:', error);
        // Still show confirmation
        const orderId = 'ORD-' + Date.now();
        let cart = JSON.parse(localStorage.getItem('cart') || '{"items":[]}');
        const total = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
        displayOrderConfirmation({
            id: orderId,
            customerInfo,
            total,
            items: cart.items
        });
    }
}

// Display order confirmation
function displayOrderConfirmation(order) {
    let detailsHTML = `
        <div class="order-detail-row">
            <strong>Order ID:</strong> ${order.id}
        </div>
        <div class="order-detail-row">
            <strong>Name:</strong> ${order.customerInfo.name}
        </div>
        <div class="order-detail-row">
            <strong>Email:</strong> ${order.customerInfo.email}
        </div>
        <div class="order-detail-row">
            <strong>Phone:</strong> ${order.customerInfo.phone}
        </div>
        <div class="order-detail-row">
            <strong>Address:</strong> ${order.customerInfo.address}, ${order.customerInfo.city} - ${order.customerInfo.pincode}
        </div>
        <div class="order-detail-row">
            <strong>Total Amount:</strong> ₹${order.total.toLocaleString('en-IN')}
        </div>
        <div class="order-detail-row">
            <strong>Status:</strong> Pending
        </div>
    `;
    
    document.getElementById('orderDetails').innerHTML = detailsHTML;
    
    // Reset form
    document.getElementById('checkoutForm').reset();
    
    // Clear cart
    localStorage.setItem('cart', JSON.stringify({ items: [] }));
    updateCartCount();
    
    showSection('confirmation');
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 15px 20px;
        border-radius: 4px;
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => notification.remove(), 3000);
}

// Show section
function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // Show selected section
    const section = document.getElementById(`${sectionName}-section`);
    if (section) {
        section.classList.add('active');

        // Load cart when showing cart section
        if (sectionName === 'cart') {
            loadCart();
        }
    }

    // Scroll to top
    window.scrollTo(0, 0);
}

// Add slide-in animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);
