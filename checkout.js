// Checkout Logic

document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Initialization
    const savedTheme = localStorage.getItem('swan-theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        const icon = document.querySelector('.theme-toggle i');
        if (icon) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    }

    // 2. Load Cart Data
    loadOrderSummary();

    // 3. Handle Form Submission
    const form = document.getElementById('checkout-form');
    form.addEventListener('submit', handleOrderSubmission);
});

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const icon = document.querySelector('.theme-toggle i');

    if (document.body.classList.contains('dark-mode')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
        localStorage.setItem('swan-theme', 'dark');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
        localStorage.setItem('swan-theme', 'light');
    }
}

function loadOrderSummary() {
    const cart = JSON.parse(localStorage.getItem('swan-cart-inr')) || [];
    const orderItemsContainer = document.getElementById('order-items');

    // Redirect if cart is empty
    if (cart.length === 0) {
        alert("Your cart is empty! Redirecting to home...");
        window.location.href = 'index.html';
        return;
    }

    let subtotal = 0;
    orderItemsContainer.innerHTML = '';

    cart.forEach(item => {
        subtotal += item.price * item.quantity;

        const itemElement = document.createElement('div');
        itemElement.classList.add('summary-item');
        itemElement.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="item-info">
                <h4>${item.name}</h4>
                <p>₹${item.price.toLocaleString('en-IN')} x ${item.quantity}</p>
            </div>
        `;
        orderItemsContainer.appendChild(itemElement);
    });

    const tax = subtotal * 0.05; // 5% Tax
    const total = subtotal + tax;

    document.getElementById('summary-subtotal').textContent = `₹${subtotal.toLocaleString('en-IN')}`;
    document.getElementById('summary-tax').textContent = `₹${tax.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
    document.getElementById('summary-total').textContent = `₹${total.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
}

function handleOrderSubmission(e) {
    e.preventDefault();

    // Basic Validation is handled by 'required' attributes in HTML

    // Simulating Payment Processing
    const overlay = document.getElementById('processing-overlay');
    overlay.classList.remove('hidden');

    setTimeout(() => {
        // Success
        overlay.classList.add('hidden');

        // Clear Cart
        localStorage.removeItem('swan-cart');
        localStorage.removeItem('swan-cart-inr'); // Legacy key if any

        alert('🎉 Order Placed Successfully! Thank you for shopping with Swan.');

        window.location.href = 'index.html';
    }, 2000); // 2 second delay
}

// Payment Selection Logic
function selectPayment(method) {
    // 1. Visual Selection
    document.querySelectorAll('.payment-option').forEach(el => el.classList.remove('selected'));
    document.getElementById(`opt-${method}`).classList.add('selected');

    // 2. Show/Hide Details
    document.querySelectorAll('.payment-details-box').forEach(el => el.classList.add('hidden'));
    document.getElementById(`${method}-details`).classList.remove('hidden');
}

// Initialize default
selectPayment('card');
