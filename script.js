// JavaScript for E-Commerce Landing Page

// DOM Elements
const hamburger = document.getElementById('hamburger');
const navMobile = document.getElementById('navMobile');
const cartIcon = document.querySelector('.cart-icon');
const cartPopup = document.getElementById('cartPopup');
const closeCart = document.getElementById('closeCart');
const checkoutBtn = document.getElementById('checkoutBtn');
const cartItemsContainer = document.getElementById('cartItems');
const cartTotalElement = document.getElementById('cartTotal');
const cartCount = document.querySelector('.cart-count');
const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');

// Cart Data
let cart = [];
let cartTotal = 0;

// Initialize cart from localStorage if available
if (localStorage.getItem('cart')) {
    cart = JSON.parse(localStorage.getItem('cart'));
    updateCartCount();
    calculateCartTotal();
}

// Toggle Mobile Navigation
hamburger.addEventListener('click', () => {
    navMobile.classList.toggle('active');
    
    // Animate hamburger to X
    const spans = hamburger.querySelectorAll('span');
    if (navMobile.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Close mobile nav when clicking a link
document.querySelectorAll('.nav-mobile a').forEach(link => {
    link.addEventListener('click', () => {
        navMobile.classList.remove('active');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Toggle Cart Popup
cartIcon.addEventListener('click', () => {
    cartPopup.classList.add('active');
    renderCartItems();
});

closeCart.addEventListener('click', () => {
    cartPopup.classList.remove('active');
});

// Close cart when clicking outside
document.addEventListener('click', (event) => {
    const isCartIcon = cartIcon.contains(event.target);
    const isCartPopup = cartPopup.contains(event.target);
    
    if (!isCartIcon && !isCartPopup && cartPopup.classList.contains('active')) {
        cartPopup.classList.remove('active');
    }
});

// Add to Cart Functionality
addToCartButtons.forEach(button => {
    button.addEventListener('click', (event) => {
        const productId = button.getAttribute('data-id');
        const productName = button.getAttribute('data-name');
        const productPrice = parseFloat(button.getAttribute('data-price'));
        
        addToCart(productId, productName, productPrice);
        
        // Show cart popup when adding an item
        cartPopup.classList.add('active');
        renderCartItems();
    });
});

// Add item to cart
function addToCart(id, name, price) {
    // Check if item already exists in cart
    const existingItemIndex = cart.findIndex(item => item.id === id);
    
    if (existingItemIndex >= 0) {
        // If item exists, increase quantity
        cart[existingItemIndex].quantity += 1;
    } else {
        // If item doesn't exist, add new item
        cart.push({
            id: id,
            name: name,
            price: price,
            quantity: 1
        });
    }
    
    // Update cart UI
    updateCartCount();
    calculateCartTotal();
    
    // Save cart to localStorage
    saveCartToLocalStorage();
    
    // Show confirmation message (could be replaced with a toast notification)
    console.log(`Added ${name} to cart. Price: $${price}`);
    alert(`✅ Added "${name}" to your cart!`);
}

// Update cart count in the header
function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Calculate total cart value
function calculateCartTotal() {
    cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    cartTotalElement.textContent = cartTotal.toFixed(2);
}

// Render cart items in the popup
function renderCartItems() {
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart-message">
                <p>Your cart is empty</p>
            </div>
        `;
        return;
    }
    
    let cartItemsHTML = '';
    
    cart.forEach(item => {
        cartItemsHTML += `
            <div class="cart-item">
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)} x ${item.quantity}</div>
                </div>
                <button class="cart-item-remove" data-id="${item.id}">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    });
    
    cartItemsContainer.innerHTML = cartItemsHTML;
    
    // Add event listeners to remove buttons
    document.querySelectorAll('.cart-item-remove').forEach(button => {
        button.addEventListener('click', (event) => {
            const productId = button.getAttribute('data-id');
            removeFromCart(productId);
        });
    });
    
    calculateCartTotal();
}

// Remove item from cart
function removeFromCart(productId) {
    const itemIndex = cart.findIndex(item => item.id === productId);
    
    if (itemIndex >= 0) {
        // Decrease quantity or remove item
        if (cart[itemIndex].quantity > 1) {
            cart[itemIndex].quantity -= 1;
        } else {
            cart.splice(itemIndex, 1);
        }
        
        // Update UI
        updateCartCount();
        renderCartItems();
        
        // Save cart to localStorage
        saveCartToLocalStorage();
    }
}

// Save cart to localStorage
function saveCartToLocalStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Checkout button functionality
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty. Add some items before checking out.');
        return;
    }
    
    // In a real e-commerce site, this would redirect to checkout page
    // For this demo, we'll just show a confirmation message
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    alert(`Thank you for your order! ${totalItems} item(s) for a total of $${cartTotal.toFixed(2)}. This is a demo, so no actual purchase was made.`);
    
    // Clear cart after checkout
    cart = [];
    updateCartCount();
    renderCartItems();
    localStorage.removeItem('cart');
    
    // Close cart popup
    cartPopup.classList.remove('active');
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    // Update cart count on page load
    updateCartCount();
    
    // If there are items in cart, calculate total
    if (cart.length > 0) {
        calculateCartTotal();
    }
});