// Products page functionality
let cart = [];
let cartTotal = 0;

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    initProductAnimations();
    updateCartDisplay();
});

// Product filtering
function filterProducts(category) {
    const products = document.querySelectorAll('.product-card');
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    // Update active filter button
    filterBtns.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Filter products with animation
    products.forEach(product => {
        const productCategory = product.getAttribute('data-category');
        
        if (category === 'all' || productCategory === category) {
            gsap.to(product, {
                duration: 0.5,
                opacity: 1,
                scale: 1,
                display: 'block',
                ease: 'power2.out'
            });
        } else {
            gsap.to(product, {
                duration: 0.3,
                opacity: 0,
                scale: 0.8,
                ease: 'power2.out',
                onComplete: () => {
                    product.style.display = 'none';
                }
            });
        }
    });
}

// Add to cart functionality
function addToCart(productName, price) {
    const existingItem = cart.find(item => item.name === productName);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: productName,
            price: price,
            quantity: 1
        });
    }
    
    updateCartDisplay();
    showAddToCartAnimation();
}

// Remove from cart
function removeFromCart(productName) {
    cart = cart.filter(item => item.name !== productName);
    updateCartDisplay();
}

// Update cart display
function updateCartDisplay() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotalElement = document.getElementById('cartTotal');
    
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart total
    cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalElement.textContent = cartTotal.toFixed(2);
    
    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>Quantity: ${item.quantity}</p>
                </div>
                <div>
                    <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
                    <button class="remove-item" onclick="removeFromCart('${item.name}')">Remove</button>
                </div>
            </div>
        `).join('');
    }
}

// Toggle cart sidebar
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    cartSidebar.classList.toggle('active');
}

// Add to cart animation
function showAddToCartAnimation() {
    const cartBtn = document.querySelector('.cart-btn');
    
    // Pulse animation
    gsap.to(cartBtn, {
        duration: 0.2,
        scale: 1.2,
        yoyo: true,
        repeat: 1,
        ease: 'power2.out'
    });
    
    // Show success message
    const message = document.createElement('div');
    message.textContent = 'Added to cart!';
    message.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(45deg, #00ff88, #00ffff);
        color: white;
        padding: 10px 20px;
        border-radius: 25px;
        font-weight: 600;
        z-index: 1003;
        opacity: 0;
        transform: translateY(-20px);
    `;
    
    document.body.appendChild(message);
    
    gsap.to(message, {
        duration: 0.3,
        opacity: 1,
        y: 0,
        ease: 'power2.out'
    });
    
    setTimeout(() => {
        gsap.to(message, {
            duration: 0.3,
            opacity: 0,
            y: -20,
            ease: 'power2.out',
            onComplete: () => {
                document.body.removeChild(message);
            }
        });
    }, 2000);
}

// Product card animations
function initProductAnimations() {
    gsap.from('.page-title', {
        duration: 1,
        y: 50,
        opacity: 0,
        ease: 'power3.out'
    });
    
    gsap.from('.filter-btn', {
        duration: 0.8,
        y: 30,
        opacity: 0,
        stagger: 0.1,
        delay: 0.3,
        ease: 'power3.out'
    });
    

}

// Checkout functionality (mock)
document.addEventListener('DOMContentLoaded', function() {
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.length === 0) {
                alert('Your cart is empty!');
                return;
            }
            
            alert(`Checkout successful! Total: $${cartTotal.toFixed(2)}\nThank you for your purchase!`);
            cart = [];
            updateCartDisplay();
            toggleCart();
        });
    }
});

