// ENTERPRISE SEED CATALOG: 24 verified real-world Indian grocery & culinary SKUs
const dbCatalog = [
    // === CATEGORY 1: COLD-PRESSED OILS ===
    { id: 301, name: "Premium Groundnut Oil (Cold-Pressed)", category: "Oils", price: 349, unit: "1 Ltr", rating: "★ 4.9 (112 orders)", stock: 12, img: "https://images.unsplash.com/photo-1622484211148-716598e04141?w=500&auto=format&fit=crop&q=60" },
    { id: 302, name: "Pure Sesame Oil (Chekku Nallennai)", category: "Oils", price: 390, unit: "1 Ltr", rating: "★ 4.9 (51 orders)", stock: 6, img: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?w=500&auto=format&fit=crop&q=60" },
    { id: 303, name: "Organic Cold-Pressed Virgin Coconut Oil", category: "Oils", price: 380, unit: "1 Ltr", rating: "★ 4.8 (95 orders)", stock: 14, img: "https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?w=500&auto=format&fit=crop&q=60" },
    { id: 320, name: "Traditional Mustard Oil (Kachi Ghani)", category: "Oils", price: 210, unit: "1 Ltr", rating: "★ 4.6 (42 orders)", stock: 8, img: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&auto=format&fit=crop&q=60" },

    // === CATEGORY 2: PURE GHEE & HONEY ===
    { id: 304, name: "Pure Danedar Buffalo Ghee", category: "Ghee", price: 440, unit: "1 kg", rating: "★ 4.9 (84 orders)", stock: 4, img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&auto=format&fit=crop&q=60" },
    { id: 305, name: "Aromatic Pure Desi Cow Ghee", category: "Ghee", price: 435, unit: "1 kg", rating: "★ 4.8 (93 orders)", stock: 0, img: "https://images.unsplash.com/photo-1633533431633-e5dcf49fe7ee?w=500&auto=format&fit=crop&q=60" },
    { id: 306, name: "Natural Forest Raw Honey", category: "Ghee", price: 149, unit: "350ml", rating: "★ 4.8 (88 orders)", stock: 7, img: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=500&auto=format&fit=crop&q=60" },

    // === CATEGORY 3: NATIVE MASALAS, PODI & SPICES ===
    { id: 307, name: "Traditional Chana Dal Karam Podi", category: "Spices", price: 59, unit: "100g", rating: "★ 5.0 (201 orders)", stock: 18, img: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=500&auto=format&fit=crop&q=60" },
    { id: 308, name: "Kobbari Karam Spiced Coconut Powder", category: "Spices", price: 59, unit: "100g", rating: "★ 5.0 (130 orders)", stock: 9, img: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=500&auto=format&fit=crop&q=60" },
    { id: 309, name: "Authentic Guntur Red Chili Sambar Powder", category: "Spices", price: 65, unit: "100g", rating: "★ 4.8 (73 orders)", stock: 14, img: "https://images.unsplash.com/photo-1532336414038-cf19250c5757?w=500&auto=format&fit=crop&q=60" },
    { id: 321, name: "Premium Natural Kashmiri Saffron (Kesar)", category: "Spices", price: 350, unit: "1g", rating: "★ 4.9 (310 orders)", stock: 5, img: "https://images.unsplash.com/photo-1615485290710-bb2e0dc3bc60?w=500&auto=format&fit=crop&q=60" },
    { id: 322, name: "Whole Green Cardamom Pods (Elaichi)", category: "Spices", price: 180, unit: "100g", rating: "★ 4.7 (89 orders)", stock: 11, img: "https://images.unsplash.com/photo-1615485290139-444b6c3175e1?w=500&auto=format&fit=crop&q=60" },

    // === CATEGORY 4: ORGANIC SUPERFOODS & DRY FRUITS ===
    { id: 310, name: "Premium California Almonds (Badam)", category: "DryFruits", price: 345, unit: "500g", rating: "★ 4.9 (67 orders)", stock: 15, img: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=500&auto=format&fit=crop&q=60" },
    { id: 311, name: "Organic Wholesome Chia Seeds", category: "DryFruits", price: 49, unit: "100g", rating: "★ 4.7 (44 orders)", stock: 3, img: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=500&auto=format&fit=crop&q=60" },
    { id: 312, name: "Premium Cashew Nuts (Whole Kaju W240)", category: "DryFruits", price: 420, unit: "500g", rating: "★ 5.0 (119 orders)", stock: 2, img: "https://images.unsplash.com/photo-1534119394531-57af3385b637?w=500&auto=format&fit=crop&q=60" },
    { id: 323, name: "A-Grade Afghan Black Raisins (Kishmish)", category: "DryFruits", price: 160, unit: "250g", rating: "★ 4.8 (64 orders)", stock: 20, img: "https://images.unsplash.com/photo-1629115917923-a988d8b9dfdf?w=500&auto=format&fit=crop&q=60" },

    // === CATEGORY 5: DAILY FRESH FARM VEGETABLES ===
    { id: 313, name: "Organic Country Tomatoes (Naatu Tomato)", category: "Vegetables", price: 40, unit: "1 kg", rating: "★ 4.7 (340 orders)", stock: 25, img: "https://images.unsplash.com/photo-1595855759920-86582396756a?w=500&auto=format&fit=crop&q=60" },
    { id: 314, name: "Fresh Hydroponic Spinach (Palakura)", category: "Vegetables", price: 25, unit: "1 Bunch", rating: "★ 4.9 (185 orders)", stock: 10, img: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500&auto=format&fit=crop&q=60" },
    { id: 324, name: "Fresh Crisp Green Broccoli Hearts", category: "Vegetables", price: 90, unit: "1 pc", rating: "★ 4.6 (94 orders)", stock: 15, img: "https://images.unsplash.com/photo-1453904300235-0f2f60b15b5d?w=500&auto=format&fit=crop&q=60" },
    { id: 325, name: "Farm Fresh Organic Carrots (Ooty Native)", category: "Vegetables", price: 60, unit: "1 kg", rating: "★ 4.8 (112 orders)", stock: 30, img: "https://images.unsplash.com/photo-1598170845058-32b996a6957b?w=500&auto=format&fit=crop&q=60" },

    // === CATEGORY 6: NATURAL FRESH FRUITS ===
    { id: 315, name: "Organic Alphonso Mangoes (Farm Fresh)", category: "Fruits", price: 249, unit: "1 kg", rating: "★ 4.9 (412 orders)", stock: 8, img: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=500&auto=format&fit=crop&q=60" },
    { id: 316, name: "Farm-Fresh Himalayan Red Apples", category: "Fruits", price: 180, unit: "1 kg", rating: "★ 4.8 (290 orders)", stock: 5, img: "https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?w=500&auto=format&fit=crop&q=60" },
    { id: 326, name: "Sweet Seedless Indian Watermelon", category: "Fruits", price: 80, unit: "1 pc", rating: "★ 4.7 (154 orders)", stock: 12, img: "https://images.unsplash.com/photo-1587049352851-8d4e89134292?w=500&auto=format&fit=crop&q=60" },

    // === CATEGORY 7: AUTHENTIC INDIAN CURRIES & COOKED SIDES ===
    { id: 327, name: "Hyderabadi Paneer Butter Masala", category: "Curries", price: 240, unit: "500ml", rating: "★ 4.9 (530 orders)", stock: 14, img: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500&auto=format&fit=crop&q=60" },
    { id: 328, name: "Slow-Cooked Dal Makhani Premium", category: "Curries", price: 190, unit: "500ml", rating: "★ 4.8 (415 orders)", stock: 9, img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500&auto=format&fit=crop&q=60" }
];

// App Memory State Models
let currentActiveView = 'marketplace';
let chosenCategory = 'all';
let verifiedCouponMultiplier = 0.0;
let userCart = {};

function initializeSessionCache() {
    try {
        const structuralCachedData = localStorage.getItem('vedicfresh_procure_cart');
        const structuralCachedPromo = localStorage.getItem('vedicfresh_procure_promo');
        
        if (structuralCachedData) userCart = JSON.parse(structuralCachedData);
        if (structuralCachedPromo) {
            verifiedCouponMultiplier = parseFloat(structuralCachedPromo);
            document.getElementById('coupon-input').value = "FRESH10";
            document.getElementById('coupon-alert-msg').style.color = "#15803d";
            document.getElementById('coupon-alert-msg').innerText = "✓ Cached Campaign Active: 10% auto-deduction recovered.";
        }
    } catch (e) {
        userCart = {};
    }
}

function commitCacheState() {
    localStorage.setItem('vedicfresh_procure_cart', JSON.stringify(userCart));
    localStorage.setItem('vedicfresh_procure_promo', verifiedCouponMultiplier.toString());
}

function switchView(targetViewId) {
    currentActiveView = targetViewId;
    document.querySelectorAll('.tab-link').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.spa-view').forEach(v => v.classList.remove('active'));
    
    const clickedTab = Array.from(document.querySelectorAll('.tab-link')).find(t => t.innerText.toLowerCase().includes(targetViewId.substring(0,3)));
    if (clickedTab) clickedTab.classList.add('active');
    
    const displayTarget = document.getElementById(`view-${targetViewId}`);
    if (displayTarget) displayTarget.classList.add('active');
}

function renderStorefrontGrid(dataSource) {
    const contextContainer = document.getElementById('market-grid-container');
    if (!contextContainer) return;
    contextContainer.innerHTML = "";
    
    if (dataSource.length === 0) {
        contextContainer.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding:4rem; color:var(--text-muted); font-weight:600;">No live stock entries match your query phrase.</div>`;
        return;
    }
    
    dataSource.forEach(prod => {
        let alertBadgeMarkup = `<span class="stock-badge ok">Available</span>`;
        let disableButtonAction = "";
        
        if (prod.stock === 0) {
            alertBadgeMarkup = `<span class="stock-badge out">Out of Stock</span>`;
            disableButtonAction = "disabled";
        } else if (prod.stock <= 5) {
            alertBadgeMarkup = `<span class="stock-badge low">Only ${prod.stock} Left</span>`;
        }
        
        const cardNode = document.createElement('div');
        cardNode.className = 'product-card';
        cardNode.innerHTML = `
            <div class="img-frame">
                <span class="tag-overlay">${prod.category}</span>
                ${alertBadgeMarkup}
                <img src="${prod.img}" alt="${prod.name}" onerror="this.src='https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&auto=format&fit=crop&q=60'">
            </div>
            <div class="card-details">
                <div>
                    <h3>${prod.name}</h3>
                    <div class="rating-line">${prod.rating}</div>
                </div>
                <div class="price-row">
                    <div class="cost-wrap">
                        <span class="cost-main">₹${prod.price}</span>
                        <span class="cost-unit">${prod.unit}</span>
                    </div>
                    <button class="action-buy-btn" ${disableButtonAction} onclick="addItemToManifest(${prod.id})">Add Item</button>
                </div>
            </div>
        `;
        contextContainer.appendChild(cardNode);
    });
}

function handleSearch() {
    if (currentActiveView !== 'marketplace') switchView('marketplace');
    const term = document.getElementById('global-search').value.toLowerCase().trim();
    
    const matching = dbCatalog.filter(i => {
        const matchesQuery = i.name.toLowerCase().includes(term) || i.category.toLowerCase().includes(term);
        const matchesCategory = (chosenCategory === 'all' || i.category === chosenCategory);
        return matchesQuery && matchesCategory;
    });
    renderStorefrontGrid(matching);
}

function filterCategory(catTag) {
    chosenCategory = catTag;
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    
    const trigger = document.getElementById(`cat-${catTag}`);
    if (trigger) trigger.classList.add('active');
    
    document.getElementById('global-search').value = "";
    
    if (catTag === 'all') {
        renderStorefrontGrid(dbCatalog);
    } else {
        renderStorefrontGrid(dbCatalog.filter(i => i.category === catTag));
    }
}

function toggleCart() {
    document.getElementById('cart-drawer').classList.toggle('open');
}

function addItemToManifest(productId) {
    const sourceObj = dbCatalog.find(p => p.id === productId);
    if (!sourceObj || sourceObj.stock <= 0) return;
    
    const activeQtyInCart = userCart[productId] ? userCart[productId].quantity : 0;
    if (activeQtyInCart >= sourceObj.stock) {
        alert(`Fulfillment boundary hit. Maximum active farm allocation (${sourceObj.stock} units) reached.`);
        return;
    }
    
    if (userCart[productId]) {
        userCart[productId].quantity += 1;
    } else {
        userCart[productId] = { ...sourceObj, quantity: 1 };
    }
    
    commitCacheState();
    recalculateFinancials();
}

function updateManifestQty(productId, delta) {
    if (!userCart[productId]) return;
    
    const sourceObj = dbCatalog.find(p => p.id === productId);
    const plannedTargetQty = userCart[productId].quantity + delta;
    
    if (delta > 0 && plannedTargetQty > sourceObj.stock) {
        alert(`Fulfillment boundary hit. Maximum stock reached.`);
        return;
    }
    
    userCart[productId].quantity = plannedTargetQty;
    if (userCart[productId].quantity <= 0) {
        delete userCart[productId];
    }
    
    commitCacheState();
    recalculateFinancials();
}

function applyDiscountToken() {
    const entry = document.getElementById('coupon-input').value.trim().toUpperCase();
    const box = document.getElementById('coupon-alert-msg');
    
    if (entry === "FRESH10") {
        verifiedCouponMultiplier = 0.10;
        box.style.color = "#15803d";
        box.innerText = "✓ Promotion Active: 10% discount applied.";
    } else {
        verifiedCouponMultiplier = 0.0;
        box.style.color = "var(--danger)";
        box.innerText = "✕ Invalid token pattern.";
    }
    commitCacheState();
    recalculateFinancials();
}

function recalculateFinancials() {
    const container = document.getElementById('drawer-items-wrapper');
    if (!container) return;
    container.innerHTML = "";
    
    const keys = Object.keys(userCart);
    const compoundPillCount = keys.reduce((acc, k) => acc + userCart[k].quantity, 0);
    document.getElementById('cart-count').innerText = compoundPillCount;
    
    if (keys.length === 0) {
        container.innerHTML = `<p style="text-align:center; padding:4rem 0; color:var(--text-muted); font-size:0.85rem;">Procurement manifest is empty.</p>`;
        document.getElementById('price-gross').innerText = "₹0";
        document.getElementById('price-discount').innerText = "-₹0";
        document.getElementById('price-tax').innerText = "₹0";
        document.getElementById('price-shipping').innerText = "₹0";
        document.getElementById('price-net').innerText = "₹0";
        document.querySelector('.text-discount').style.display = "none";
        return;
    }
    
    let subtotalGross = 0;
    keys.forEach(k => {
        const item = userCart[k];
        subtotalGross += item.price * item.quantity;
        
        const lineNode = document.createElement('div');
        lineNode.className = 'manifest-item';
        lineNode.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <div class="item-meta">
                <div class="item-name">${item.name}</div>
                <div class="item-calc">₹${item.price} × ${item.quantity}</div>
            </div>
            <div class="quantity-box">
                <button onclick="updateManifestQty(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="updateManifestQty(${item.id}, 1)">+</button>
            </div>
        `;
        container.appendChild(lineNode);
    });
    
    let deductionValue = subtotalGross * verifiedCouponMultiplier;
    let baselineTaxable = subtotalGross - deductionValue;
    let calculatedTaxVal = baselineTaxable * 0.05; 
    let targetLogisticsFee = baselineTaxable >= 500 ? 0 : 40;
    let computedFinalInvoiceAmount = baselineTaxable + calculatedTaxVal + targetLogisticsFee;
    
    document.getElementById('price-gross').innerText = `₹${subtotalGross}`;
    if (deductionValue > 0) {
        document.getElementById('price-discount').innerText = `-₹${deductionValue.toFixed(0)}`;
        document.querySelector('.text-discount').style.display = "flex";
    } else {
        document.querySelector('.text-discount').style.display = "none";
    }
    
    document.getElementById('price-tax').innerText = `₹${calculatedTaxVal.toFixed(0)}`;
    document.getElementById('price-shipping').innerText = targetLogisticsFee === 0 ? "FREE" : `₹${targetLogisticsFee}`;
    document.getElementById('price-net').innerText = `₹${computedFinalInvoiceAmount.toFixed(0)}`;
}

function executeSecureCheckout() {
    alert("📦 Transaction Approved!\nLogistics fleet assigned to distribution hub.");
    userCart = {};
    verifiedCouponMultiplier = 0.0;
    document.getElementById('coupon-input').value = "";
    document.getElementById('coupon-alert-msg').innerText = "";
    localStorage.removeItem('vedicfresh_procure_cart');
    localStorage.removeItem('vedicfresh_procure_promo');
    recalculateFinancials();
    toggleCart();
}

function runLogisticsDaemon() {
    setInterval(() => {
        const truckLabel = document.getElementById('live-trucks-counter');
        if (truckLabel) {
            let variance = Math.random() > 0.5 ? 1 : -1;
            let targetCount = parseInt(truckLabel.innerText) + variance;
            if (targetCount >= 8 && targetCount <= 22) truckLabel.innerText = targetCount;
        }
    }, 4000);
}

window.onload = () => {
    initializeSessionCache();
    renderStorefrontGrid(dbCatalog);
    recalculateFinancials();
    runLogisticsDaemon();
};