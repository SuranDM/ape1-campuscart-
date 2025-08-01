// Product data for the e-commerce site
const products = [
    {
        id: 1,
        name: "Study Lamp",
        description: "LED desk lamp perfect for late-night study sessions",
        price: "LKR 2,500",
        icon: "💡",
        whatsappMessage: "Hi! I'm interested in the Study Lamp (LKR 2,500)"
    },
    {
        id: 2,
        name: "Notebook Set",
        description: "Premium quality notebooks for all your academic needs",
        price: "LKR 800",
        icon: "📚",
        whatsappMessage: "Hi! I'm interested in the Notebook Set (LKR 800)"
    },
    {
        id: 3,
        name: "Wireless Mouse",
        description: "Ergonomic wireless mouse for laptops and computers",
        price: "LKR 1,200",
        icon: "🖱️",
        whatsappMessage: "Hi! I'm interested in the Wireless Mouse (LKR 1,200)"
    },
    {
        id: 4,
        name: "Student Backpack",
        description: "Spacious and durable backpack with laptop compartment",
        price: "LKR 3,500",
        icon: "🎒",
        whatsappMessage: "Hi! I'm interested in the Student Backpack (LKR 3,500)"
    },
    {
        id: 5,
        name: "Calculator",
        description: "Scientific calculator for engineering and math students",
        price: "LKR 1,800",
        icon: "🔢",
        whatsappMessage: "Hi! I'm interested in the Calculator (LKR 1,800)"
    },
    {
        id: 6,
        name: "USB Flash Drive",
        description: "32GB high-speed USB drive for file storage and transfer",
        price: "LKR 900",
        icon: "💾",
        whatsappMessage: "Hi! I'm interested in the USB Flash Drive (LKR 900)"
    },
    {
        id: 7,
        name: "Water Bottle",
        description: "Insulated water bottle to keep you hydrated all day",
        price: "LKR 1,500",
        icon: "💧",
        whatsappMessage: "Hi! I'm interested in the Water Bottle (LKR 1,500)"
    },
    {
        id: 8,
        name: "Phone Stand",
        description: "Adjustable phone stand for video calls and studying",
        price: "LKR 600",
        icon: "📱",
        whatsappMessage: "Hi! I'm interested in the Phone Stand (LKR 600)"
    }
];

// WhatsApp contact number (without + sign for URL)
const WHATSAPP_NUMBER = "94771234567";

// Cart and Wishlist Management
let cart = JSON.parse(localStorage.getItem('campuscart_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('campuscart_wishlist')) || [];

// Function to create product card HTML
function createProductCard(product) {
    const isInWishlist = wishlist.find(item => item.id === product.id);
    
    return `
        <div class="product-card">
            <div class="product-image">
                ${product.icon}
            </div>
            <div class="product-info">
                <h4 class="product-name">${product.name}</h4>
                <p class="product-description">${product.description}</p>
                <div class="product-price">${product.price}</div>
                <div class="product-actions">
                    <button class="add-to-cart-btn" data-product-id="${product.id}">
                        Add to Cart
                    </button>
                    <button class="add-to-wishlist-btn ${isInWishlist ? 'in-wishlist' : ''}" data-product-id="${product.id}">
                        ${isInWishlist ? 'In Wishlist' : 'Add to Wishlist'}
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Function to render all products
function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    if (productsGrid) {
        productsGrid.innerHTML = products.map(product => createProductCard(product)).join('');
        
        // Add staggered animation delay to cards
        const cards = productsGrid.querySelectorAll('.product-card');
        cards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
        });
    }
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Only handle hash links, not cart/wishlist links
            if (targetId && targetId.startsWith('#') && targetId.length > 1) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    // Calculate offset for sticky header
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = targetSection.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// Add active state to navigation links based on scroll position
function initActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    function updateActiveLink() {
        const scrollPosition = window.scrollY + 100; // Offset for header
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink(); // Call once on load
}

// Handle mobile menu toggle (if needed in future)
function initMobileMenu() {
    // Placeholder for mobile menu functionality
    // Can be expanded if hamburger menu is added later
    console.log('Mobile menu initialized');
}

// Add loading state and error handling
function showLoadingState() {
    const productsGrid = document.getElementById('productsGrid');
    if (productsGrid) {
        productsGrid.innerHTML = '<div class="loading">Loading products...</div>';
    }
}

// Initialize the application
function init() {
    console.log('CampusCart initialized');
    
    // Show loading state briefly for better UX
    showLoadingState();
    
    // Initialize cart and wishlist counts
    updateCartCount();
    updateWishlistCount();
    
    // Simulate loading delay and then render products
    setTimeout(() => {
        renderProducts();
        initSmoothScrolling();
        initActiveNavigation();
        initMobileMenu();
    }, 300);
}

// Analytics and tracking (placeholder)
function trackBuyNowClick(productName) {
    console.log(`Buy Now clicked for: ${productName}`);
    // Add analytics tracking here if needed
}

// Cart and Wishlist Functions
function saveCart() {
    localStorage.setItem('campuscart_cart', JSON.stringify(cart));
    updateCartCount();
    updateCartUI();
}

function saveWishlist() {
    localStorage.setItem('campuscart_wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
    updateWishlistUI();
}

function updateCartCount() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById('cartCount').textContent = cartCount;
}

function updateWishlistCount() {
    document.getElementById('wishlistCount').textContent = wishlist.length;
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    saveCart();
    showNotification(`${product.name} added to cart!`);
}

function addToWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = wishlist.find(item => item.id === productId);
    
    if (existingItem) {
        // Remove from wishlist
        wishlist = wishlist.filter(item => item.id !== productId);
        showNotification(`${product.name} removed from wishlist!`);
    } else {
        // Add to wishlist
        wishlist.push(product);
        showNotification(`${product.name} added to wishlist!`);
    }
    
    saveWishlist();
    renderProducts(); // Re-render to update button states
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
}

function updateCartItemQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        saveCart();
    }
}

function updateCartUI() {
    const cartContent = document.getElementById('cartContent');
    const cartTotal = document.getElementById('cartTotal');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    if (cart.length === 0) {
        cartContent.innerHTML = '<div class="empty-cart"><p>Your cart is empty</p></div>';
        cartTotal.textContent = 'Total: LKR 0';
        checkoutBtn.disabled = true;
        return;
    }
    
    let total = 0;
    const cartHTML = cart.map(item => {
        const itemTotal = parseInt(item.price.replace(/[^0-9]/g, '')) * item.quantity;
        total += itemTotal;
        
        return `
            <div class="cart-item">
                <div class="item-icon">${item.icon}</div>
                <div class="item-details">
                    <div class="item-name">${item.name}</div>
                    <div class="item-price">${item.price} each</div>
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="updateCartItemQuantity(${item.id}, ${item.quantity - 1})" ${item.quantity <= 1 ? 'disabled' : ''}>-</button>
                        <span class="quantity-display">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateCartItemQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    </div>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;
    }).join('');
    
    cartContent.innerHTML = cartHTML;
    cartTotal.textContent = `Total: LKR ${total.toLocaleString()}`;
    checkoutBtn.disabled = false;
}

function updateWishlistUI() {
    const wishlistContent = document.getElementById('wishlistContent');
    
    if (wishlist.length === 0) {
        wishlistContent.innerHTML = '<div class="empty-wishlist"><p>Your wishlist is empty</p></div>';
        return;
    }
    
    const wishlistHTML = wishlist.map(item => `
        <div class="wishlist-item">
            <div class="item-icon">${item.icon}</div>
            <div class="item-details">
                <div class="item-name">${item.name}</div>
                <div class="item-price">${item.price}</div>
            </div>
            <button class="move-to-cart-btn" onclick="moveToCart(${item.id})">Add to Cart</button>
            <button class="wishlist-remove-btn" onclick="removeFromWishlist(${item.id})">Remove</button>
        </div>
    `).join('');
    
    wishlistContent.innerHTML = wishlistHTML;
}

function moveToCart(productId) {
    addToCart(productId);
    // Remove from wishlist
    wishlist = wishlist.filter(item => item.id !== productId);
    saveWishlist();
    renderProducts(); // Re-render to update button states
}

function removeFromWishlist(productId) {
    wishlist = wishlist.filter(item => item.id !== productId);
    saveWishlist();
    renderProducts(); // Re-render to update button states
}

function clearCart() {
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        saveCart();
    }
}

function clearWishlist() {
    if (confirm('Are you sure you want to clear your wishlist?')) {
        wishlist = [];
        saveWishlist();
        renderProducts(); // Re-render to update button states
    }
}

function checkoutCart() {
    if (cart.length === 0) return;
    
    let message = "Hi! I'd like to order the following items:\n\n";
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = parseInt(item.price.replace(/[^0-9]/g, '')) * item.quantity;
        total += itemTotal;
        message += `• ${item.name} x${item.quantity} - ${item.price} each\n`;
    });
    
    message += `\nTotal: LKR ${total.toLocaleString()}\n\nPlease let me know about availability and delivery options.`;
    
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

function showNotification(message) {
    // Simple notification - can be enhanced with a proper toast system
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #52c41a;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Sidebar Controls
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('overlay');
    
    cartSidebar.classList.toggle('open');
    overlay.classList.toggle('active');
    
    if (cartSidebar.classList.contains('open')) {
        updateCartUI();
    }
}

function toggleWishlist() {
    const wishlistSidebar = document.getElementById('wishlistSidebar');
    const overlay = document.getElementById('overlay');
    
    wishlistSidebar.classList.toggle('open');
    overlay.classList.toggle('active');
    
    if (wishlistSidebar.classList.contains('open')) {
        updateWishlistUI();
    }
}

function closeSidebars() {
    document.getElementById('cartSidebar').classList.remove('open');
    document.getElementById('wishlistSidebar').classList.remove('open');
    document.getElementById('overlay').classList.remove('active');
}

// Event Listeners for Cart and Wishlist
document.addEventListener('click', function(e) {
    // Add to cart button
    if (e.target.classList.contains('add-to-cart-btn')) {
        const productId = parseInt(e.target.dataset.productId);
        addToCart(productId);
    }
    
    // Add to wishlist button
    if (e.target.classList.contains('add-to-wishlist-btn')) {
        const productId = parseInt(e.target.dataset.productId);
        addToWishlist(productId);
    }
    
    // Cart toggle
    if (e.target.id === 'cartToggle' || e.target.closest('#cartToggle')) {
        e.preventDefault();
        toggleCart();
    }
    
    // Wishlist toggle
    if (e.target.id === 'wishlistToggle' || e.target.closest('#wishlistToggle')) {
        e.preventDefault();
        toggleWishlist();
    }
    
    // Close buttons
    if (e.target.id === 'closeCart' || e.target.id === 'closeWishlist' || e.target.id === 'overlay') {
        closeSidebars();
    }
    
    // Checkout button
    if (e.target.id === 'checkoutBtn') {
        checkoutCart();
    }
    
    // Clear buttons
    if (e.target.id === 'clearCartBtn') {
        clearCart();
    }
    
    if (e.target.id === 'clearWishlistBtn') {
        clearWishlist();
    }
});

// Error handling for WhatsApp links
function handleWhatsAppError() {
    console.warn('WhatsApp not available on this device');
    alert('WhatsApp is not available. Please contact us at info@campuscart.lk');
}

// Initialize when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Handle window resize for responsive behavior
window.addEventListener('resize', function() {
    // Recalculate any responsive elements if needed
    console.log('Window resized');
});

// Service worker registration (placeholder for future PWA features)
if ('serviceWorker' in navigator) {
    console.log('Service Worker support detected');
    // Can add service worker registration here later
}
