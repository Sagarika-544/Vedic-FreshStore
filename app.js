const products = [
    { id: 1, name: "Premium Groundnut Oil (Cold-Pressed)", category: "OILS", price: 349, unit: "1 Ltr", rating: "4.9", orders: "112 orders", status: "AVAILABLE", img: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&auto=format&fit=crop&q=80" },
    { id: 2, name: "Pure Sesame Oil (Chekku Nallennai)", category: "OILS", price: 390, unit: "1 Ltr", rating: "4.9", orders: "51 orders", status: "AVAILABLE", img: "https://images.unsplash.com/photo-1622484211148-716598e04141?w=600&auto=format&fit=crop&q=80" },
    { id: 3, name: "Organic Cold-Pressed Virgin Coconut Oil", category: "OILS", price: 380, unit: "1 Ltr", rating: "4.8", orders: "95 orders", status: "AVAILABLE", img: "https://images.unsplash.com/photo-1615485290710-bb2e0dc3bc60?w=600&auto=format&fit=crop&q=80" },
    { id: 4, name: "Traditional Mustard Oil (Kachi Ghani)", category: "OILS", price: 210, unit: "1 Ltr", rating: "4.6", orders: "42 orders", status: "AVAILABLE", img: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?w=600&auto=format&fit=crop&q=80" },
    { id: 5, name: "Hyderabadi Shahi Veg Biryani", category: "GHEE", price: 299, unit: "Per Plate", rating: "4.9", orders: "180 orders", status: "ONLY 4 LEFT", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&auto=format&fit=crop&q=80" },
    { id: 6, name: "Farm-Fresh Watermelon", category: "FRUITS", price: 80, unit: "1 Unit", rating: "4.7", orders: "64 orders", status: "AVAILABLE", img: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&auto=format&fit=crop&q=80" },
    { id: 7, name: "Authentic Andhra Chicken Curry", category: "CURRIES", price: 320, unit: "Per Container", rating: "4.8", orders: "210 orders", status: "AVAILABLE", img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600&auto=format&fit=crop&q=80" },
    { id: 8, name: "Organic Crunchy Green Broccoli", category: "VEGETABLES", price: 120, unit: "500g", rating: "4.6", orders: "88 orders", status: "AVAILABLE", img: "https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?w=600&auto=format&fit=crop&q=80" },
    { id: 9, name: "Premium Cashew Nuts (Whole Kaju)", category: "DRYFRUITS", price: 420, unit: "500g", rating: "4.9", orders: "142 orders", status: "AVAILABLE", img: "https://images.unsplash.com/photo-1600189020840-e9218d6a5465?w=600&auto=format&fit=crop&q=80" }
];

let cartCount = 0;

function displayProducts(filteredList) {
    const container = document.getElementById('product-container');
    container.innerHTML = '';
    filteredList.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="status-badge">${product.status}</div>
            <img src="${product.img}" class="product-img">
            <span class="category-tag">${product.category}</span>
            <h3>${product.name}</h3>
            <div class="rating-row">★ ${product.rating} <span class="orders-count">(${product.orders})</span></div>
            <div class="price-row">
                <span class="price-val">₹${product.price}</span>
                <span class="unit-val">${product.unit}</span>
            </div>
            <button class="add-btn" onclick="addToCart()">Add Item</button>
        `;
        container.appendChild(card);
    });
}

function filterProducts(category) {
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`cat-${category}`).classList.add('active');
    if (category === 'all') displayProducts(products);
    else displayProducts(products.filter(p => p.category === category));
}

function addToCart() {
    cartCount++;
    document.getElementById('cart-count').innerText = cartCount;
}

window.onload = () => displayProducts(products);