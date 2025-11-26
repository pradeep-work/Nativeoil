document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = hamburger.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Product Data
    const products = {
        'groundnut-oil': {
            id: 'groundnut-oil',
            name: 'Groundnut Oil',
            price: 360,
            image: 'https://plus.unsplash.com/premium_photo-1667520043080-53dcca77e2aa?q=80&w=800&auto=format&fit=crop',
            description: 'Our Cold Pressed Groundnut Oil is extracted from premium quality peanuts. It retains the natural aroma and nutrients, making it perfect for daily cooking. Rich in antioxidants and heart-healthy fats.'
        },
        'sesame-oil': {
            id: 'sesame-oil',
            name: 'Sesame Oil',
            price: 420,
            image: 'https://images.unsplash.com/photo-1627662168806-4328b91d9567?q=80&w=800&auto=format&fit=crop',
            description: 'Pure Cold Pressed Sesame Oil (Gingelly Oil) made from high-quality sesame seeds. Known for its distinct flavor and high smoke point. Excellent for traditional Indian cooking and oil pulling.'
        },
        'coconut-oil': {
            id: 'coconut-oil',
            name: 'Coconut Oil',
            price: 280,
            image: 'https://images.unsplash.com/photo-1620916775029-d9d80d199976?q=80&w=800&auto=format&fit=crop',
            description: '100% Pure Cold Pressed Coconut Oil. Extracted from fresh coconuts to preserve the natural goodness. Ideal for cooking, hair care, and skin care. Unrefined and chemical-free.'
        }
    };

    // Product Details Page Logic
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (productId && products[productId]) {
        const product = products[productId];
        const titleEl = document.getElementById('product-title');
        const priceEl = document.getElementById('product-price');
        const descEl = document.getElementById('product-description');
        const imgEl = document.getElementById('product-image');

        if (titleEl) titleEl.textContent = product.name;
        if (priceEl) priceEl.textContent = `₹${product.price}`;
        if (descEl) descEl.textContent = product.description;
        if (imgEl) imgEl.src = product.image;
    }

    // Quantity Selector
    const qtyInput = document.getElementById('quantity');
    const minusBtn = document.querySelector('.minus');
    const plusBtn = document.querySelector('.plus');

    if (qtyInput && minusBtn && plusBtn) {
        minusBtn.addEventListener('click', () => {
            let val = parseInt(qtyInput.textContent);
            if (val > 1) qtyInput.textContent = val - 1;
        });

        plusBtn.addEventListener('click', () => {
            let val = parseInt(qtyInput.textContent);
            qtyInput.textContent = val + 1;
        });
    }

    // Add to Cart Logic
    const addToCartBtn = document.getElementById('add-to-cart');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', () => {
            const qty = parseInt(document.getElementById('quantity').textContent);
            addToCart(productId, qty);
            alert('Product added to cart!');
        });
    }

    // Cart Logic
    function addToCart(id, qty) {
        let cart = JSON.parse(localStorage.getItem('cart')) || {};
        if (cart[id]) {
            cart[id] += qty;
        } else {
            cart[id] = qty;
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
    }

    function updateCartCount() {
        // Optional: Update a cart icon badge if we had one
    }

    // Render Cart Page
    const cartItemsContainer = document.getElementById('cart-items');
    if (cartItemsContainer) {
        renderCart();
    }

    function renderCart() {
        const cart = JSON.parse(localStorage.getItem('cart')) || {};
        const cartItemsContainer = document.getElementById('cart-items');
        const cartTotalEl = document.getElementById('cart-total');
        let total = 0;

        cartItemsContainer.innerHTML = '';

        if (Object.keys(cart).length === 0) {
            cartItemsContainer.innerHTML = '<tr><td colspan="4" style="text-align:center;">Your cart is empty</td></tr>';
            if (cartTotalEl) cartTotalEl.textContent = '₹0';
            return;
        }

        for (const [id, qty] of Object.entries(cart)) {
            if (products[id]) {
                const product = products[id];
                const itemTotal = product.price * qty;
                total += itemTotal;

                const row = document.createElement('tr');
                row.innerHTML = `
                    <td data-label="Product">
                        <div class="cart-product">
                            <img src="${product.image}" alt="${product.name}">
                            <span>${product.name}</span>
                        </div>
                    </td>
                    <td data-label="Price">₹${product.price}</td>
                    <td data-label="Quantity">${qty}</td>
                    <td data-label="Total">₹${itemTotal}</td>
                `;
                cartItemsContainer.appendChild(row);
            }
        }

        if (cartTotalEl) cartTotalEl.textContent = `₹${total}`;
    }
});
