const products = [
    {
        id: 1,
        name: "Смартфон Apple iPhone 14 128GB",
        price: 84999,
        oldPrice: 87999,
        discount: 4,
        image: "https://via.placeholder.com/300x300/FFFFFF/000000?text=iPhone+14",
        specs: {
            screen: "6.1\"/2532x1170",
            cores: "6",
            power: "20 Вт"
        },
        availability: "В наличии",
        badge: "discount"
    },
    {
        id: 2,
        name: "Смартфон Apple iPhone 13 128GB",
        price: 75999,
        image: "https://via.placeholder.com/300x300/FFFFFF/000000?text=iPhone+13",
        specs: {
            screen: "6.1\"/2532x1170",
            cores: "6",
            power: "20 Вт"
        },
        availability: "В наличии",
        badge: "new"
    },
    {
        id: 3,
        name: "Смартфон Apple iPhone 12 64GB",
        price: 65999,
        image: "https://via.placeholder.com/300x300/FFFFFF/000000?text=iPhone+12",
        specs: {
            screen: "6.1\"/2532x1170",
            cores: "6",
            power: "20 Вт"
        },
        availability: "В наличии"
    },
    {
        id: 4,
        name: "Смартфон HUAWEI nova Y61",
        price: 15999,
        image: "https://via.placeholder.com/300x300/FFFFFF/000000?text=HUAWEI",
        specs: {
            screen: "6.52\"/1600x720",
            cores: "8",
            power: "22.5 Вт"
        },
        availability: "В наличии"
    },
    {
        id: 5,
        name: "Смартфон HUAWEI nova 11i 128GB",
        price: 22999,
        oldPrice: 25999,
        discount: 10,
        image: "https://via.placeholder.com/300x300/FFFFFF/000000?text=HUAWEI+11i",
        specs: {
            screen: "6.67\"/2400x1080",
            cores: "8",
            power: "40 Вт"
        },
        availability: "В наличии",
        badge: "discount"
    },
    {
        id: 6,
        name: "Смартфон Xiaomi Redmi Note 128GB",
        price: 18999,
        oldPrice: 22999,
        discount: 15,
        image: "https://via.placeholder.com/300x300/FFFFFF/000000?text=Redmi+Note",
        specs: {
            screen: "6.67\"/2400x1080",
            cores: "8",
            power: "33 Вт"
        },
        availability: "В наличии",
        badge: "discount"
    },
    {
        id: 7,
        name: "Смартфон Apple iPhone 14 Pro 128GB",
        price: 99999,
        image: "https://via.placeholder.com/300x300/FFFFFF/000000?text=iPhone+14+Pro",
        specs: {
            screen: "6.1\"/2556x1179",
            cores: "6",
            power: "20 Вт"
        },
        availability: "В наличии",
        badge: "new"
    },
    {
        id: 8,
        name: "Смартфон Samsung Galaxy A24 128GB",
        price: 19999,
        image: "https://via.placeholder.com/300x300/FFFFFF/000000?text=Galaxy+A24",
        specs: {
            screen: "6.5\"/2340x1080",
            cores: "8",
            power: "25 Вт"
        },
        availability: "В наличии"
    },
    {
        id: 9,
        name: "Умная колонка Yandex Station",
        price: 12999,
        image: "https://via.placeholder.com/300x300/2D2D2D/FFFFFF?text=Yandex+Station",
        specs: {
            screen: "Нет экрана",
            cores: "4",
            power: "15 Вт"
        },
        availability: "В наличии",
        badge: "new"
    }
];

let currentView = 'grid';
let currentSort = 'popularity';
let cart = [];
let cartCount = 0;
let currentSlide = 0;
let slideDirection = 'next';
let autoSlideInterval = null;

const slides = [
    {
        title: "Умная колонка",
        discount: "СКИДКА 30%",
        subtitle: "при покупке второго товара",
        image: "https://via.placeholder.com/400x300/2D2D2D/FFFFFF?text=Yandex+Station",
        bgGradient: "linear-gradient(135deg, #1F2937 0%, #374151 100%)",
        features: [
            { icon: "🎵", text: "Высокое качество звука" },
            { icon: "🎤", text: "Голосовое управление" },
            { icon: "📱", text: "Управление со смартфона" }
        ]
    },
    {
        title: "Смартфон Apple iPhone 14",
        discount: "НОВИНКА",
        subtitle: "Самый мощный iPhone",
        image: "https://via.placeholder.com/400x300/1E3A8A/FFFFFF?text=iPhone+14",
        bgGradient: "linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)",
        features: [
            { icon: "📸", text: "48 МП камера" },
            { icon: "🔋", text: "Долгая батарея" },
            { icon: "⚡", text: "Процессор A16 Bionic" }
        ]
    },
    {
        title: "MacBook Air M2",
        discount: "ХИТ ПРОДАЖ",
        subtitle: "Мощность и портативность",
        image: "https://via.placeholder.com/400x300/374151/FFFFFF?text=MacBook+Air",
        bgGradient: "linear-gradient(135deg, #7C3AED 0%, #9333EA 100%)",
        features: [
            { icon: "🚀", text: "Процессор M2" },
            { icon: "💻", text: "Экран Retina 13.3\"" },
            { icon: "🔋", text: "До 18 часов работы" }
        ]
    }
];

document.addEventListener('DOMContentLoaded', function() {
    loadCart();
    
    if (document.querySelector('.products-grid')) {
        initializeCatalogPage();
    }
    
    initializeHeroSlider();
    
    initializeViewToggle();
    
    initializeFilters();
    
    initializeSearch();
    
    updateCartCount();
});

function initializeCatalogPage() {
    renderProducts();
    initializeSort();
}

function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = `product-card ${currentView === 'list' ? 'list-view' : ''}`;
    
    const badgeHtml = product.badge ? 
        `<div class="product-badge ${product.badge}">${product.badge === 'discount' ? `-${product.discount}%` : 'NEW'}</div>` : '';
    
    const oldPriceHtml = product.oldPrice ? 
        `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : '';
    
    const specsHtml = Object.entries(product.specs).map(([key, value]) => 
        `<div>${getSpecLabel(key)}: ${value}</div>`
    ).join('');
    
    card.innerHTML = `
        <div class="product-image">
            ${badgeHtml}
            <img src="${product.image}" alt="${product.name}" loading="lazy">
            <div class="product-indicators">
                <div class="indicator active"></div>
                <div class="indicator"></div>
            </div>
        </div>
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <div class="product-specs">${specsHtml}</div>
            <div class="product-availability">${product.availability}</div>
            <div class="product-price">
                <span class="current-price">${formatPrice(product.price)}</span>
                ${oldPriceHtml}
            </div>
            <div class="product-actions">
                <button class="favorite-btn" onclick="toggleFavorite(${product.id})">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <path d="M20.84 4.61C20.3292 4.099 19.7228 3.69364 19.0554 3.41708C18.3879 3.14052 17.6725 2.99817 16.95 2.99817C16.2275 2.99817 15.5121 3.14052 14.8446 3.41708C14.1772 3.69364 13.5708 4.099 13.06 4.61L12 5.67L10.94 4.61C9.9083 3.5783 8.50903 2.9987 7.05 2.9987C5.59096 2.9987 4.19169 3.5783 3.16 4.61C2.1283 5.6417 1.5487 7.04097 1.5487 8.5C1.5487 9.95903 2.1283 11.3583 3.16 12.39L12 21.23L20.84 12.39C21.351 11.8792 21.7563 11.2728 22.0329 10.6053C22.3095 9.93789 22.4518 9.22248 22.4518 8.5C22.4518 7.77752 22.3095 7.06211 22.0329 6.39467C21.7563 5.72723 21.351 5.1208 20.84 4.61Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </button>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">В корзину</button>
            </div>
        </div>
    `;
    
    return card;
}

function formatPrice(price) {
    return new Intl.NumberFormat('ru-RU', {
        style: 'currency',
        currency: 'RUB',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(price).replace('RUB', '₽');
}

function getSpecLabel(key) {
    const labels = {
        screen: 'Экран',
        cores: 'Количество ядер',
        power: 'Мощность блока питания'
    };
    return labels[key] || key;
}

function initializeViewToggle() {
    const viewButtons = document.querySelectorAll('.view-btn');
    
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            const view = this.dataset.view;
            
            viewButtons.forEach(btn => btn.classList.remove('active'));
            
            this.classList.add('active');
            
            currentView = view;
            updateView();
        });
    });
}

function updateView() {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    
    if (currentView === 'list') {
        productsGrid.classList.add('list-view');
    } else {
        productsGrid.classList.remove('list-view');
    }
    
    renderProducts();
}

function initializeSort() {
    const sortBtn = document.querySelector('.sort-btn');
    if (!sortBtn) return;
    
    sortBtn.addEventListener('click', function() {
        console.log('Сортировка изменена');
    });
}

function initializeFilters() {
    const filterCheckboxes = document.querySelectorAll('.filter-checkbox');
    
    filterCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            console.log('Фильтр изменен:', this.nextElementSibling.textContent);
        });
    });
    
    const priceInputs = document.querySelectorAll('.price-input');
    priceInputs.forEach(input => {
        input.addEventListener('input', function() {
            console.log('Цена изменена:', this.value);
        });
    });
}

function initializeSearch() {
    const searchInput = document.querySelector('.search-input');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', function() {
        const query = this.value.toLowerCase();
        console.log('Поиск:', query);
        
        if (query.length >= 2) {
            filterProducts(query);
        } else if (query.length === 0) {
            renderProducts();
        }
    });
}

function filterProducts(query) {
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(query)
    );
    
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

function toggleFavorite(productId) {
    console.log('Товар добавлен в избранное:', productId);
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartCount();
    showNotification('Товар добавлен в корзину!');
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #10B981;
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        font-weight: 500;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

document.addEventListener('click', function(e) {
    if (e.target.closest('.category-card')) {
        const categoryName = e.target.closest('.category-card').querySelector('.category-name').textContent;
        
        if (categoryName === 'Смартфоны') {
            window.location.href = 'smartphones.html';
        } else {
            console.log('Переход к категории:', categoryName);
        }
    }
});

document.addEventListener('click', function(e) {
    if (e.target.closest('.back-btn')) {
        window.location.href = 'index.html';
    }
});

function initializeHeroSlider() {
    if (!document.querySelector('.hero-content')) return;
    
    renderHeroIndicators();
    renderHeroSlide(currentSlide);
    
    startAutoSlide();
}

function startAutoSlide() {
    if (autoSlideInterval) {
        clearInterval(autoSlideInterval);
    }
    autoSlideInterval = setInterval(() => {
        nextSlide();
    }, 5000);
}

function stopAutoSlide() {
    if (autoSlideInterval) {
        clearInterval(autoSlideInterval);
        autoSlideInterval = null;
    }
}

function renderHeroIndicators() {
    const indicatorsContainer = document.getElementById('heroIndicators');
    if (!indicatorsContainer) return;
    
    indicatorsContainer.innerHTML = '';
    
    slides.forEach((slide, index) => {
        const indicator = document.createElement('div');
        indicator.className = 'hero-indicator';
        if (index === currentSlide) {
            indicator.classList.add('active');
        }
        indicator.addEventListener('click', () => goToSlideManual(index));
        indicatorsContainer.appendChild(indicator);
    });
}

function goToSlide(slideIndex) {
    if (slideIndex > currentSlide) {
        slideDirection = 'next';
    } else if (slideIndex < currentSlide) {
        slideDirection = 'prev';
    }
    currentSlide = slideIndex;
    renderHeroSlide(currentSlide);
    updateIndicators();
}

function goToSlideManual(slideIndex) {
    stopAutoSlide();
    goToSlide(slideIndex);
    startAutoSlide();
}

function updateIndicators() {
    const indicators = document.querySelectorAll('.hero-indicator');
    indicators.forEach((indicator, index) => {
        if (index === currentSlide) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });
}

function renderHeroSlide(slideIndex) {
    const heroSection = document.querySelector('.hero');
    const heroText = document.querySelector('.hero-text');
    const heroImage = document.querySelector('.hero-image');
    const heroImg = document.querySelector('.hero-img');
    
    if (!heroText || !heroImg) return;
    
    const slide = slides[slideIndex];
    
    if (heroSection) {
        heroSection.style.background = slide.bgGradient;
    }
    
    let textOutX = slideDirection === 'next' ? '-50px' : '50px';
    let imgOutX = slideDirection === 'next' ? '50px' : '-50px';
    let textInX = slideDirection === 'next' ? '50px' : '-50px';
    let imgInX = slideDirection === 'next' ? '-50px' : '50px';
    
    heroText.style.transform = `translateX(${textOutX})`;
    heroText.style.opacity = '0';
    heroImg.style.transform = `translateX(${imgOutX})`;
    heroImg.style.opacity = '0';
    
    setTimeout(() => {
        heroText.querySelector('.hero-title').textContent = slide.title;
        heroText.querySelector('.hero-discount').textContent = slide.discount;
        heroText.querySelector('.hero-subtitle').textContent = slide.subtitle;
        
        heroImg.src = slide.image;
        heroImg.alt = slide.title;
        
        const featuresContainer = heroText.querySelector('.hero-features');
        if (featuresContainer) {
            featuresContainer.innerHTML = slide.features.map(feature => `
                <div class="feature-item">
                    <span class="feature-icon">${feature.icon}</span>
                    <span class="feature-text">${feature.text}</span>
                </div>
            `).join('');
        }
        
        heroText.style.transform = `translateX(${textInX})`;
        heroImg.style.transform = `translateX(${imgInX})`;
        
        heroText.offsetHeight;
        heroImg.offsetHeight;
        
        heroText.style.transform = 'translateX(0)';
        heroText.style.opacity = '1';
        heroImg.style.transform = 'translateX(0)';
        heroImg.style.opacity = '1';
    }, 300);
}

function nextSlide() {
    slideDirection = 'next';
    currentSlide = (currentSlide + 1) % slides.length;
    renderHeroSlide(currentSlide);
    updateIndicators();
}

function prevSlide() {
    slideDirection = 'prev';
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    renderHeroSlide(currentSlide);
    updateIndicators();
}

function nextSlideManual() {
    stopAutoSlide();
    nextSlide();
    startAutoSlide();
}

function prevSlideManual() {
    stopAutoSlide();
    prevSlide();
    startAutoSlide();
}

document.addEventListener('click', function(e) {
    if (e.target.closest('.hero-nav-left')) {
        prevSlideManual();
    }
    
    if (e.target.closest('.hero-nav-right')) {
        nextSlideManual();
    }
});

document.addEventListener('click', function(e) {
    if (e.target.closest('.load-more-btn')) {
        console.log('Загрузка дополнительных товаров');
    }
});

document.addEventListener('click', function(e) {
    if (e.target.closest('.show-all-filters')) {
        console.log('Показать все фильтры');
    }
});

document.addEventListener('click', function(e) {
    if (e.target.closest('.filter-more')) {
        e.preventDefault();
        console.log('Показать больше опций фильтра');
    }
});

function loadCart() {
    const savedCart = localStorage.getItem('glance_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

function saveCart() {
    localStorage.setItem('glance_cart', JSON.stringify(cart));
}

function updateCartCount() {
    cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;
        cartCountElement.style.display = cartCount > 0 ? 'block' : 'none';
    }
}

function openCart() {
    const cartModal = document.getElementById('cartModal');
    if (cartModal) {
        cartModal.classList.add('active');
        renderCart();
    }
}

function closeCart() {
    const cartModal = document.getElementById('cartModal');
    if (cartModal) {
        cartModal.classList.remove('active');
    }
}

function renderCart() {
    const cartBody = document.getElementById('cartBody');
    const cartFooter = document.getElementById('cartFooter');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    
    if (!cartBody) return;
    
    if (cart.length === 0) {
        cartBody.innerHTML = `
            <div class="cart-empty">
                <div class="cart-empty-icon">🛒</div>
                <p class="cart-empty-text">Ваша корзина пуста</p>
                <button class="cart-empty-btn" onclick="closeCart()">Продолжить покупки</button>
            </div>
        `;
        if (cartFooter) cartFooter.style.display = 'none';
    } else {
        cartBody.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${formatPrice(item.price)}</div>
                </div>
                <div class="cart-item-controls">
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <input type="number" class="quantity-input" value="${item.quantity}" min="1" onchange="setQuantity(${item.id}, this.value)">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path d="M3 6H5H21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M8 6V4C8 3.79086 9.79086 2 12 2H12C14.2091 2 16 3.79086 16 6V6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M18 6V20C18 20.5304 17.7893 21.0391 17.4142 21.4142C17.0391 21.7893 16.5304 22 16 22H8C7.46957 22 6.96086 21.7893 6.58579 21.4142C6.21071 21.0391 6 20.5304 6 20V6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </button>
                </div>
            </div>
        `).join('');
        
        if (cartFooter) {
            cartFooter.style.display = 'block';
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            if (cartTotalPrice) {
                cartTotalPrice.textContent = formatPrice(total);
            }
        }
    }
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, item.quantity + change);
        saveCart();
        updateCartCount();
        renderCart();
    }
}

function setQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, parseInt(quantity));
        saveCart();
        updateCartCount();
        renderCart();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    renderCart();
    showNotification('Товар удален из корзины');
}

document.addEventListener('click', function(e) {
    if (e.target.closest('.hero-cta-btn')) {
        addToCart(9);
    }
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeCart();
    }
});
