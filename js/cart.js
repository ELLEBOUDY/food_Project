// cart.js - Handles cart logic for F&B Shop

// Utility to get cart from localStorage
function getCart() {
    return JSON.parse(localStorage.getItem('cart') || '[]');
}

// Utility to save cart to localStorage
function setCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Add item to cart
function addToCart(item) {
    const cart = getCart();
    // If item exists, increase quantity
    const idx = cart.findIndex(i => i.name === item.name);
    if (idx > -1) {
        cart[idx].qty += 1;
    } else {
        cart.push({ ...item, qty: 1 });
    }
    setCart(cart);
    updateCartCount();
}

// Update cart count in nav
function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((sum, i) => sum + i.qty, 0);
    document.querySelectorAll('#cart-count').forEach(el => el.textContent = count);
}

// Render cart items on cart.html
function renderCartPage() {
    const cart = getCart();
    const itemsDiv = document.getElementById('cart-items');
    const totalDiv = document.getElementById('cart-total');
    if (!itemsDiv) return;
    if (cart.length === 0) {
        itemsDiv.innerHTML = '<p>Your cart is empty.</p>';
        totalDiv.textContent = '';
        return;
    }
    let total = 0;
    itemsDiv.innerHTML = cart.map(item => {
        const price = parseFloat(item.price.replace('$', '')) * item.qty;
        total += price;
        return `<div style="display:flex;align-items:center;gap:1rem;margin-bottom:1rem;">
            <img src="${item.img}" alt="${item.name}" style="width:60px;height:60px;object-fit:cover;border-radius:8px;">
            <div style="flex:1;">
                <div style="font-weight:600;">${item.name}</div>
                <div class="muted">${item.meta}</div>
                <div>Qty: ${item.qty}</div>
            </div>
            <div style="font-weight:600;">$${price.toFixed(2)}</div>
            <button onclick="removeFromCart('${item.name}')" style="background:none;border:none;color:#e74c3c;font-size:1.2rem;cursor:pointer;"><i class='fa-solid fa-trash'></i></button>
        </div>`;
    }).join('');
    totalDiv.textContent = `Total: $${total.toFixed(2)}`;
}

// Remove item from cart
function removeFromCart(name) {
    let cart = getCart();
    cart = cart.filter(i => i.name !== name);
    setCart(cart);
    renderCartPage();
    updateCartCount();
}

// On page load
if (document.readyState !== 'loading') {
    updateCartCount();
    if (window.location.pathname.endsWith('cart.html')) renderCartPage();
} else {
    document.addEventListener('DOMContentLoaded', function () {
        updateCartCount();
        if (window.location.pathname.endsWith('cart.html')) renderCartPage();
    });
}

// Expose addToCart globally for inline onclick
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
