// Product Data
const products = [
    {
        id: 1,
        name: "Classic White Printed Tee",
        description: "Premium cotton t-shirt with vibrant print",
        price: 499,
        image: "👕",
        category: "Classic"
    },
    {
        id: 2,
        name: "Motivational Quote Tee",
        description: "Inspire yourself daily with powerful quotes",
        price: 549,
        image: "💪",
        category: "Motivation"
    },
    {
        id: 3,
        name: "Graphic Art Collection",
        description: "Unique artistic designs for creative souls",
        price: 599,
        image: "🎨",
        category: "Graphic"
    },
    {
        id: 4,
        name: "Vintage Typography Tee",
        description: "Retro-style typography for vintage lovers",
        price: 579,
        image: "📝",
        category: "Vintage"
    },
    {
        id: 5,
        name: "Nature & Wildlife Print",
        description: "Beautiful nature-inspired designs",
        price: 629,
        image: "🌿",
        category: "Nature"
    },
    {
        id: 6,
        name: "Abstract Pattern Tee",
        description: "Modern abstract patterns for style enthusiasts",
        price: 549,
        image: "🎭",
        category: "Abstract"
    },
    {
        id: 7,
        name: "Sports & Fitness Tee",
        description: "Perfect for workout and active lifestyle",
        price: 499,
        image: "⚽",
        category: "Sports"
    },
    {
        id: 8,
        name: "Music Lover's Collection",
        description: "For those who live and breathe music",
        price: 579,
        image: "🎵",
        category: "Music"
    },
    {
        id: 9,
        name: "Minimalist Design Tee",
        description: "Less is more - clean and elegant",
        price: 529,
        image: "⚪",
        category: "Minimal"
    },
    {
        id: 10,
        name: "Funny Quotes Collection",
        description: "Spread laughter with witty humor",
        price: 549,
        image: "😄",
        category: "Humor"
    },
    {
        id: 11,
        name: "Skull & Bones Tee",
        description: "Bold and edgy design for rebels",
        price: 599,
        image: "💀",
        category: "Edgy"
    },
    {
        id: 12,
        name: "Space & Galaxy Print",
        description: "Explore the cosmos with stellar designs",
        price: 629,
        image: "🌌",
        category: "Space"
    },
    {
        id: 13,
        name: "Coffee Lover Tee",
        description: "For caffeine enthusiasts everywhere",
        price: 499,
        image: "☕",
        category: "Lifestyle"
    },
    {
        id: 14,
        name: "Geometric Pattern Tee",
        description: "Sharp lines and modern geometry",
        price: 549,
        image: "◆",
        category: "Geometric"
    },
    {
        id: 15,
        name: "Anime Character Print",
        description: "Favorite anime characters on premium cotton",
        price: 599,
        image: "🎌",
        category: "Anime"
    },
    {
        id: 16,
        name: "Superhero Collection",
        description: "Channel your inner superhero",
        price: 629,
        image: "🦸",
        category: "Heroes"
    },
    {
        id: 17,
        name: "Beach & Ocean Vibes",
        description: "Bring beach vibes wherever you go",
        price: 579,
        image: "🏖️",
        category: "Beach"
    },
    {
        id: 18,
        name: "Tech & Gaming Tee",
        description: "For gamers and tech enthusiasts",
        price: 599,
        image: "🎮",
        category: "Gaming"
    },
    {
        id: 19,
        name: "Floral Pattern Collection",
        description: "Elegant floral designs for all seasons",
        price: 549,
        image: "🌸",
        category: "Floral"
    },
    {
        id: 20,
        name: "Mountain Adventure Tee",
        description: "For the adventure seekers and explorers",
        price: 629,
        image: "⛰️",
        category: "Adventure"
    }
];

// Shopping Cart
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    updateCartCount();
    setupEventListeners();
});

// Load Products
function loadProducts() {
    const productsGrid = document.getElementById('productsGrid');
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">${product.image}</div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">₹${product.price}</span>
                    <button class="add-to-cart" onclick="addToCart(${product.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification('Product added to cart!');
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    displayCart();
}

// Update Cart Count
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Display Cart
function displayCart() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        return;
    }
    
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>Quantity: ${item.quantity}</p>
                <p class="cart-item-price">₹${itemTotal}</p>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
        `;
        cartItems.appendChild(cartItem);
    });
    
    cartTotal.textContent = total;
}

// Setup Event Listeners
function setupEventListeners() {
    // Hamburger Menu
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
    
    // Cart Modal
    const cartIcon = document.getElementById('cartIcon');
    const cartModal = document.getElementById('cartModal');
    const closeModal = document.querySelector('.close');
    
    cartIcon.addEventListener('click', (e) => {
        e.preventDefault();
        displayCart();
        cartModal.style.display = 'block';
    });
    
    closeModal.addEventListener('click', () => {
        cartModal.style.display = 'none';
    });
    
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.style.display = 'none';
        }
    });
    
    // Checkout Button
    const checkoutBtn = document.getElementById('checkoutBtn');
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        
        // Calculate total
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        // Here you would integrate with Razorpay
        alert(`Checkout functionality will be integrated with Razorpay.\nTotal Amount: ₹${total}\n\nPlease contact us at:\nPhone: +91 93413 05632\nEmail: mageshkumar0205000@gmail.com`);
    });
    
    // Contact Form
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showNotification('Thank you for your message! We will get back to you soon.');
        contactForm.reset();
    });
    
    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.offsetTop;
                const offsetPosition = elementPosition - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Show Notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #27ae60;
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation styles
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
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
