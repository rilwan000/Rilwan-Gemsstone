// GemVault Marketplace - JavaScript
class GemVaultApp {
    constructor() {
        this.currentSection = 'home';
        this.cart = JSON.parse(localStorage.getItem('gemvault_cart')) || [];
        this.products = this.generateSampleProducts();
        this.orders = this.generateSampleOrders();
        this.conversations = this.generateSampleConversations();
        this.addresses = this.generateSampleAddresses();
        this.paymentMethods = this.generateSamplePaymentMethods();
        this.currentUser = {
            id: 1,
            name: 'John Doe',
            email: 'john.doe@email.com',
            role: 'buyer'
        };
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderFeaturedProducts();
        this.renderGemsGrid();
        this.renderCartItems();
        this.renderOrderHistory();
        this.renderSellerDashboard();
        this.renderAdminDashboard();
        this.renderProfileData();
        this.updateCartBadge();
        this.showSection('home');
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('[data-section]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.showSection(link.dataset.section);
            });
        });

        // Mobile menu
        const mobileMenuToggle = document.getElementById('mobileMenuToggle');
        const mobileMenu = document.getElementById('mobileMenu');
        mobileMenuToggle?.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
        });

        // Search
        const searchInput = document.getElementById('searchInput');
        searchInput?.addEventListener('input', (e) => {
            this.handleSearch(e.target.value);
        });

        // Cart
        const cartBtn = document.getElementById('cartBtn');
        const cartSidebar = document.getElementById('cartSidebar');
        const closeCartBtn = document.getElementById('closeCartBtn');

        cartBtn?.addEventListener('click', () => {
            cartSidebar.classList.add('active');
        });

        closeCartBtn?.addEventListener('click', () => {
            cartSidebar.classList.remove('active');
        });

        // Profile tabs
        document.querySelectorAll('.profile-nav-item').forEach(tab => {
            tab.addEventListener('click', () => {
                this.showProfileTab(tab.dataset.tab);
            });
        });

        // Dashboard tabs
        document.querySelectorAll('.tab-btn').forEach(tab => {
            tab.addEventListener('click', () => {
                this.showDashboardTab(tab.dataset.tab);
            });
        });

        // Admin tabs
        document.querySelectorAll('.admin-tab-btn').forEach(tab => {
            tab.addEventListener('click', () => {
                this.showAdminTab(tab.dataset.tab);
            });
        });

        // Orders filter
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.filterOrders(btn.dataset.status);
            });
        });

        // Modals
        this.setupModalHandlers();

        // Checkout
        const checkoutBtn = document.getElementById('checkoutBtn');
        checkoutBtn?.addEventListener('click', () => {
            this.openCheckoutModal();
        });

        // Add product
        const addProductBtn = document.getElementById('addProductBtn');
        addProductBtn?.addEventListener('click', () => {
            this.openAddProductModal();
        });

        // Filters
        this.setupFilters();

        // Add sample event listeners for interactive elements
        this.setupProductActions();
        this.setupCartActions();
    }

    showSection(sectionName) {
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });

        const targetSection = document.getElementById(sectionName);
        if (targetSection) {
            targetSection.classList.add('active');
            this.currentSection = sectionName;
        }

        // Update mobile menu
        document.getElementById('mobileMenu')?.classList.remove('active');

        // Special handling for different sections
        if (sectionName === 'gems') {
            this.renderGemsGrid();
        } else if (sectionName === 'orders') {
            this.renderOrderHistory();
        } else if (sectionName === 'seller') {
            this.renderSellerDashboard();
        } else if (sectionName === 'admin') {
            this.renderAdminDashboard();
        }
    }

    showProfileTab(tabName) {
        document.querySelectorAll('.profile-nav-item').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelectorAll('.profile-tab').forEach(content => {
            content.classList.remove('active');
        });

        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
        document.getElementById(tabName).classList.add('active');

        if (tabName === 'addresses') {
            this.renderAddresses();
        } else if (tabName === 'payment') {
            this.renderPaymentMethods();
        }
    }

    showDashboardTab(tabName) {
        document.querySelectorAll('.tab-btn').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });

        document.querySelector(`.tab-btn[data-tab="${tabName}"]`).classList.add('active');
        document.getElementById(tabName).classList.add('active');

        if (tabName === 'messages') {
            this.renderConversations();
        } else if (tabName === 'payouts') {
            this.renderPayoutHistory();
        } else if (tabName === 'products') {
            this.renderSellerProducts();
        } else if (tabName === 'inventory') {
            this.renderInventory();
        } else if (tabName === 'seller-orders') {
            this.renderSellerOrders();
        }
    }

    showAdminTab(tabName) {
        document.querySelectorAll('.admin-tab-btn').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelectorAll('.admin-tab-content').forEach(content => {
            content.classList.remove('active');
        });

        document.querySelector(`.admin-tab-btn[data-tab="${tabName}"]`).classList.add('active');
        document.getElementById(tabName).classList.add('active');

        if (tabName === 'users') {
            this.renderUsersTable();
        } else if (tabName === 'admin-products') {
            this.renderAdminProductsTable();
        } else if (tabName === 'admin-orders') {
            this.renderAdminOrdersTable();
        } else if (tabName === 'commissions') {
            this.renderCommissionsTable();
        }
    }

    generateSampleProducts() {
        const categories = ['diamond', 'emerald', 'ruby', 'sapphire'];
        const names = {
            diamond: ['Brilliant Cut Diamond', 'Princess Cut Diamond', 'Emerald Cut Diamond', 'Round Diamond'],
            emerald: ['Colombian Emerald', 'Brazilian Emerald', 'Zambian Emerald', 'Natural Emerald'],
            ruby: ['Burmese Ruby', 'Thai Ruby', 'African Ruby', 'Star Ruby'],
            sapphire: ['Ceylon Sapphire', 'Kashmir Sapphire', 'Australian Sapphire', 'Star Sapphire']
        };

        const products = [];
        for (let i = 1; i <= 50; i++) {
            const category = categories[Math.floor(Math.random() * categories.length)];
            const namesList = names[category];
            const name = namesList[Math.floor(Math.random() * namesList.length)];
            
            products.push({
                id: i,
                name: `${name} ${i}`,
                category: category,
                price: Math.floor(Math.random() * 10000) + 500,
                originalPrice: Math.floor(Math.random() * 2000) + 12000,
                rating: (Math.random() * 2 + 3).toFixed(1),
                reviews: Math.floor(Math.random() * 100) + 10,
                image: 'https://tse3.mm.bing.net/th/id/OIP.31M5QyKlujUUhdSSlajUOQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
                          
                images: [
                    'https://tse3.mm.bing.net/th/id/OIP.31M5QyKlujUUhdSSlajUOQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
                    'https://tse3.mm.bing.net/th/id/OIP.31M5QyKlujUUhdSSlajUOQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
                    'https://tse3.mm.bing.net/th/id/OIP.31M5QyKlujUUhdSSlajUOQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3'
                ],
                
                description: `Premium quality ${category} with exceptional clarity and brilliance. This gemstone has been carefully selected and certified by our expert gemologists.`,
                specifications: {
                    'Carat Weight': `${(Math.random() * 5 + 1).toFixed(2)} ct`,
                    'Cut': 'Excellent',
                    'Color': category === 'diamond' ? 'D' : 'Natural',
                    'Clarity': 'VVS1',
                    'Origin': category === 'diamond' ? 'South Africa' : 'Myanmar',
                    'Treatment': 'None'
                },
                seller: `Seller ${Math.floor(Math.random() * 10) + 1}`,
                stock: Math.floor(Math.random() * 20) + 1,
                featured: Math.random() > 0.7,
                badge: Math.random() > 0.8 ? 'Certified' : null
            });
        }
        return products;
    }

    generateSampleOrders() {
        const statuses = ['pending', 'shipped', 'delivered', 'cancelled'];
        const orders = [];

        for (let i = 1; i <= 20; i++) {
            const items = [];
            const itemCount = Math.floor(Math.random() * 3) + 1;
            
            for (let j = 0; j < itemCount; j++) {
                const product = this.products[Math.floor(Math.random() * this.products.length)];
                items.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    quantity: Math.floor(Math.random() * 3) + 1,
                    image: product.image
                });
            }

            const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

            orders.push({
                id: `ORD-${String(i).padStart(5, '0')}`,
                date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                status: statuses[Math.floor(Math.random() * statuses.length)],
                items: items,
                total: total,
                tracking: `TRK-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
                steps: [
                    { title: 'Order Placed', completed: true },
                    { title: 'Processing', completed: true },
                    { title: 'Shipped', completed: Math.random() > 0.3 },
                    { title: 'Delivered', completed: Math.random() > 0.7 }
                ]
            });
        }
        return orders;
    }

    generateSampleConversations() {
        return [
            {
                id: 1,
                user: 'Emma Thompson',
                avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=100',
                lastMessage: 'Is this emerald still available?',
                time: '2 min ago',
                unread: true,
                messages: [
                    { sender: 'buyer', message: 'Hi, I\'m interested in the Colombian Emerald', time: '10:30 AM' },
                    { sender: 'seller', message: 'Hello! Yes, it\'s still available. Would you like more details?', time: '10:32 AM' },
                    { sender: 'buyer', message: 'Is this emerald still available?', time: '10:35 AM' }
                ]
            },
            {
                id: 2,
                user: 'Michael Chen',
                avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=100',
                lastMessage: 'Thank you for the quick shipping!',
                time: '1 hour ago',
                unread: false,
                messages: [
                    { sender: 'buyer', message: 'I received the diamond today', time: '09:15 AM' },
                    { sender: 'buyer', message: 'Thank you for the quick shipping!', time: '09:16 AM' },
                    { sender: 'seller', message: 'You\'re welcome! Enjoy your beautiful diamond!', time: '09:18 AM' }
                ]
            }
        ];
    }

    generateSampleAddresses() {
        return [
            {
                id: 1,
                type: 'Home',
                name: 'mohamedRilwan',
                address: '123 Main Street',
                city: 'kurunegala',
                state: 'NY',
                zipCode: '60000',
                phone: '+94 (74) 54 65777',
                isDefault: true
            },
            {
                id: 2,
                type: 'Office',
                name: 'mohamedRilwan',
                address: '124 Elm Street',
                city: 'kurunegala',
                state: 'sri lanak',
                zipCode: '60000',
                phone: '+94 (76) 5438900',
                isDefault: false
            }
        ];
    }

    generateSamplePaymentMethods() {
        return [
            {
                id: 1,
                type: 'credit',
                brand: 'Visa',
                last4: '4242',
                expiryMonth: '12',
                expiryYear: '2027',
                isDefault: true
            },
            {
                id: 2,
                type: 'credit',
                brand: 'Mastercard',
                last4: '6666',
                expiryMonth: '08',
                expiryYear: '2026',
                isDefault: false
            }
        ];
    }

    renderFeaturedProducts() {
        const container = document.getElementById('featuredProducts');
        if (!container) return;

        const featuredProducts = this.products.filter(p => p.featured).slice(0, 8);
        container.innerHTML = featuredProducts.map(product => this.createProductCard(product)).join('');
    }

    renderGemsGrid() {
        const container = document.getElementById('gemsGrid');
        if (!container) return;

        const visibleProducts = this.products.slice(0, 20);
        container.innerHTML = visibleProducts.map(product => this.createProductCard(product)).join('');
    }

    createProductCard(product) {
        return `
            <div class="product-card" data-product-id="${product.id}">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                    ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                    <button class="product-wishlist" data-product-id="${product.id}">
                        <i class="far fa-heart"></i>
                    </button>
                </div>
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-category">${this.capitalizeFirst(product.category)}</p>
                    <div class="product-rating">
                        <div class="stars">
                            ${this.generateStars(product.rating)}
                        </div>
                        <span class="rating-text">(${product.reviews} reviews)</span>
                    </div>
                    <div class="product-price">
                        <span class="price">$${product.price.toLocaleString()}</span>
                        ${product.originalPrice > product.price ? 
                            `<span class="original-price">$${product.originalPrice.toLocaleString()}</span>` : ''}
                    </div>
                    <div class="product-actions">
                        <button class="btn add-to-cart" data-product-id="${product.id}">
                            <i class="fas fa-shopping-cart"></i>
                            Add to Cart
                        </button>
                        <button class="btn quick-view" data-product-id="${product.id}">
                            <i class="fas fa-eye"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    generateStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;
        let stars = '';

        for (let i = 0; i < fullStars; i++) {
            stars += '<i class="fas fa-star star"></i>';
        }

        if (hasHalfStar) {
            stars += '<i class="fas fa-star-half-alt star"></i>';
        }

        const emptyStars = 5 - Math.ceil(rating);
        for (let i = 0; i < emptyStars; i++) {
            stars += '<i class="far fa-star star"></i>';
        }

        return stars;
    }

    setupProductActions() {
        // Add to cart
        document.addEventListener('click', (e) => {
            if (e.target.closest('.add-to-cart')) {
                const productId = parseInt(e.target.closest('.add-to-cart').dataset.productId);
                this.addToCart(productId);
            }
        });

        // Quick view
        document.addEventListener('click', (e) => {
            if (e.target.closest('.quick-view')) {
                const productId = parseInt(e.target.closest('.quick-view').dataset.productId);
                this.openProductModal(productId);
            }
        });

        // Product card click
        document.addEventListener('click', (e) => {
            if (e.target.closest('.product-card') && !e.target.closest('button')) {
                const productId = parseInt(e.target.closest('.product-card').dataset.productId);
                this.openProductModal(productId);
            }
        });

        // Wishlist
        document.addEventListener('click', (e) => {
            if (e.target.closest('.product-wishlist')) {
                const btn = e.target.closest('.product-wishlist');
                const icon = btn.querySelector('i');
                icon.classList.toggle('far');
                icon.classList.toggle('fas');
                this.showToast('Added to wishlist', 'success');
            }
        });
    }

    addToCart(productId, quantity = 1) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        const existingItem = this.cart.find(item => item.productId === productId);
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.cart.push({
                productId: productId,
                quantity: quantity,
                addedAt: new Date().toISOString()
            });
        }

        this.saveCart();
        this.renderCartItems();
        this.updateCartBadge();
        this.showToast('Added to cart', 'success');
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.productId !== productId);
        this.saveCart();
        this.renderCartItems();
        this.updateCartBadge();
        this.showToast('Removed from cart', 'info');
    }

    updateCartQuantity(productId, quantity) {
        const item = this.cart.find(item => item.productId === productId);
        if (item) {
            if (quantity <= 0) {
                this.removeFromCart(productId);
            } else {
                item.quantity = quantity;
                this.saveCart();
                this.renderCartItems();
                this.updateCartBadge();
            }
        }
    }

    saveCart() {
        localStorage.setItem('gemvault_cart', JSON.stringify(this.cart));
    }

    renderCartItems() {
        const container = document.getElementById('cartItems');
        if (!container) return;

        if (this.cart.length === 0) {
            container.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-cart"></i>
                    <p>Your cart is empty</p>
                </div>
            `;
            return;
        }

        container.innerHTML = this.cart.map(item => {
            const product = this.products.find(p => p.id === item.productId);
            if (!product) return '';

            return `
                <div class="cart-item">
                    <img src="${product.image}" alt="${product.name}" class="cart-item-image">
                    <div class="cart-item-info">
                        <h4 class="cart-item-name">${product.name}</h4>
                        <p class="cart-item-price">$${product.price.toLocaleString()}</p>
                        <div class="quantity-controls">
                            <button class="quantity-btn" data-action="decrease" data-product-id="${product.id}">
                                <i class="fas fa-minus"></i>
                            </button>
                            <span class="quantity-display">${item.quantity}</span>
                            <button class="quantity-btn" data-action="increase" data-product-id="${product.id}">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                    </div>
                    <button class="remove-item" data-product-id="${product.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
        }).join('');

        this.updateCartTotal();
    }

    setupCartActions() {
        document.addEventListener('click', (e) => {
            if (e.target.closest('.quantity-btn')) {
                const btn = e.target.closest('.quantity-btn');
                const productId = parseInt(btn.dataset.productId);
                const action = btn.dataset.action;
                const item = this.cart.find(item => item.productId === productId);
                
                if (item) {
                    const newQuantity = action === 'increase' ? item.quantity + 1 : item.quantity - 1;
                    this.updateCartQuantity(productId, newQuantity);
                }
            }

            if (e.target.closest('.remove-item')) {
                const productId = parseInt(e.target.closest('.remove-item').dataset.productId);
                this.removeFromCart(productId);
            }
        });
    }

    updateCartBadge() {
        const badge = document.getElementById('cartBadge');
        if (badge) {
            const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
            badge.textContent = totalItems;
            badge.style.display = totalItems > 0 ? 'flex' : 'none';
        }
    }

    updateCartTotal() {
        const totalElement = document.getElementById('cartTotal');
        if (!totalElement) return;

        const total = this.cart.reduce((sum, item) => {
            const product = this.products.find(p => p.id === item.productId);
            return sum + (product ? product.price * item.quantity : 0);
        }, 0);

        totalElement.textContent = `$${total.toLocaleString()}`;
    }

    setupFilters() {
        const categoryFilter = document.getElementById('categoryFilter');
        const priceFilter = document.getElementById('priceFilter');
        const sortFilter = document.getElementById('sortFilter');

        [categoryFilter, priceFilter, sortFilter].forEach(filter => {
            filter?.addEventListener('change', () => {
                this.applyFilters();
            });
        });
    }

    applyFilters() {
        const categoryFilter = document.getElementById('categoryFilter')?.value || '';
        const priceFilter = document.getElementById('priceFilter')?.value || '';
        const sortFilter = document.getElementById('sortFilter')?.value || '';

        let filteredProducts = [...this.products];

        // Category filter
        if (categoryFilter) {
            filteredProducts = filteredProducts.filter(p => p.category === categoryFilter);
        }

        // Price filter
        if (priceFilter) {
            const [min, max] = priceFilter.split('-').map(Number);
            if (max) {
                filteredProducts = filteredProducts.filter(p => p.price >= min && p.price <= max);
            } else {
                filteredProducts = filteredProducts.filter(p => p.price >= min);
            }
        }

        // Sort
        switch (sortFilter) {
            case 'price-low':
                filteredProducts.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                filteredProducts.sort((a, b) => b.price - a.price);
                break;
            case 'newest':
                filteredProducts.sort((a, b) => b.id - a.id);
                break;
            default:
                // Keep featured order
                break;
        }

        const container = document.getElementById('gemsGrid');
        if (container) {
            container.innerHTML = filteredProducts.slice(0, 20).map(product => 
                this.createProductCard(product)
            ).join('');
        }
    }

    handleSearch(query) {
        if (!query.trim()) {
            this.renderGemsGrid();
            return;
        }

        const searchResults = this.products.filter(product => 
            product.name.toLowerCase().includes(query.toLowerCase()) ||
            product.category.toLowerCase().includes(query.toLowerCase())
        );

        const container = document.getElementById('gemsGrid');
        if (container) {
            container.innerHTML = searchResults.map(product => 
                this.createProductCard(product)
            ).join('');
        }
    }

    renderOrderHistory() {
        const container = document.getElementById('ordersList');
        if (!container) return;

        container.innerHTML = this.orders.map(order => `
            <div class="order-card">
                <div class="order-header">
                    <div>
                        <div class="order-id">Order ${order.id}</div>
                        <div class="order-date">${new Date(order.date).toLocaleDateString()}</div>
                    </div>
                    <span class="order-status ${order.status}">${this.capitalizeFirst(order.status)}</span>
                </div>
                <div class="order-items">
                    ${order.items.map(item => `
                        <div class="order-item">
                            <img src="${item.image}" alt="${item.name}" class="order-item-image">
                            <div class="order-item-info">
                                <div class="order-item-name">${item.name}</div>
                                <div class="order-item-details">Quantity: ${item.quantity}</div>
                                <div class="order-item-price">$${(item.price * item.quantity).toLocaleString()}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <div class="order-footer">
                    <div class="order-total">Total: $${order.total.toLocaleString()}</div>
                    <div class="order-actions">
                        ${order.status === 'delivered' ? 
                            '<button class="btn btn-secondary">Write Review</button>' : ''}
                        ${order.status !== 'cancelled' ? 
                            `<button class="btn btn-primary" onclick="app.showOrderTracking('${order.id}')">Track Order</button>` : ''}
                    </div>
                </div>
                ${order.status !== 'cancelled' && order.status !== 'pending' ? `
                    <div class="tracking-info">
                        <div class="tracking-steps">
                            ${order.steps.map((step, index) => `
                                <div class="tracking-step ${step.completed ? 'completed' : ''} ${index === order.steps.findIndex(s => !s.completed) ? 'active' : ''}">
                                    <div class="step-icon">
                                        <i class="fas ${step.completed ? 'fa-check' : 'fa-circle'}"></i>
                                    </div>
                                    <div class="step-title">${step.title}</div>
                                </div>
                            `).join('')}
                        </div>
                        <p><strong>Tracking:</strong> ${order.tracking}</p>
                    </div>
                ` : ''}
            </div>
        `).join('');
    }

    filterOrders(status) {
        // Update active filter button
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-status="${status}"]`).classList.add('active');

        // Filter orders
        const filteredOrders = status === 'all' ? this.orders : 
            this.orders.filter(order => order.status === status);

        const container = document.getElementById('ordersList');
        if (container) {
            container.innerHTML = filteredOrders.map(order => `
                <div class="order-card">
                    <div class="order-header">
                        <div>
                            <div class="order-id">Order ${order.id}</div>
                            <div class="order-date">${new Date(order.date).toLocaleDateString()}</div>
                        </div>
                        <span class="order-status ${order.status}">${this.capitalizeFirst(order.status)}</span>
                    </div>
                    <div class="order-items">
                        ${order.items.map(item => `
                            <div class="order-item">
                                <img src="${item.image}" alt="${item.name}" class="order-item-image">
                                <div class="order-item-info">
                                    <div class="order-item-name">${item.name}</div>
                                    <div class="order-item-details">Quantity: ${item.quantity}</div>
                                    <div class="order-item-price">$${(item.price * item.quantity).toLocaleString()}</div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    <div class="order-footer">
                        <div class="order-total">Total: $${order.total.toLocaleString()}</div>
                        <div class="order-actions">
                            <button class="btn btn-primary">Track Order</button>
                            ${order.status === 'delivered' ? '<button class="btn btn-secondary">Review</button>' : ''}
                        </div>
                    </div>
                </div>
            `).join('');
        }
    }

    renderSellerDashboard() {
        this.renderSellerProducts();
        this.renderInventory();
        this.renderSellerOrders();
    }

    renderSellerProducts() {
        const container = document.getElementById('sellerProductsTable');
        if (!container) return;

        const sellerProducts = this.products.slice(0, 10);
        container.innerHTML = sellerProducts.map(product => `
            <tr>
                <td>
                    <div class="product-cell">
                        <img src="${product.image}" alt="${product.name}" class="product-thumbnail">
                        <div>
                            <div class="product-name">${product.name}</div>
                            <div class="product-sku">SKU: GEM${product.id.toString().padStart(6, '0')}</div>
                        </div>
                    </div>
                </td>
                <td>$${product.price.toLocaleString()}</td>
                <td>${product.stock}</td>
                <td>
                    <span class="stock-status ${product.stock > 10 ? 'in-stock' : product.stock > 0 ? 'low-stock' : 'out-of-stock'}">
                        ${product.stock > 10 ? 'In Stock' : product.stock > 0 ? 'Low Stock' : 'Out of Stock'}
                    </span>
                </td>
                <td>
                    <div class="table-actions">
                        <button class="action-btn edit" title="Edit">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-btn view" title="View">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="action-btn delete" title="Delete">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    renderInventory() {
        const container = document.getElementById('inventoryTable');
        if (!container) return;

        const inventoryItems = this.products.slice(0, 10);
        container.innerHTML = inventoryItems.map(product => {
            const reserved = Math.floor(Math.random() * 5);
            const available = product.stock - reserved;
            
            return `
                <tr>
                    <td>
                        <div class="product-cell">
                            <img src="${product.image}" alt="${product.name}" class="product-thumbnail">
                            <div>
                                <div class="product-name">${product.name}</div>
                                <div class="product-sku">SKU: GEM${product.id.toString().padStart(6, '0')}</div>
                            </div>
                        </div>
                    </td>
                    <td>${product.stock}</td>
                    <td>${reserved}</td>
                    <td>${available}</td>
                    <td>
                        <span class="stock-status ${available > 10 ? 'in-stock' : available > 0 ? 'low-stock' : 'out-of-stock'}">
                            ${available > 10 ? 'Good' : available > 0 ? 'Low' : 'Empty'}
                        </span>
                    </td>
                    <td>
                        <div class="table-actions">
                            <button class="action-btn edit" title="Update Stock">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    }

    renderSellerOrders() {
        const container = document.getElementById('sellerOrdersList');
        if (!container) return;

        container.innerHTML = this.orders.slice(0, 10).map(order => `
            <div class="seller-order-card">
                <div class="seller-order-info">
                    <div class="seller-order-id">Order ${order.id}</div>
                    <div class="seller-order-customer">Customer: John Doe</div>
                    <span class="order-status ${order.status}">${this.capitalizeFirst(order.status)}</span>
                </div>
                <div class="seller-order-amount">$${order.total.toLocaleString()}</div>
                <div class="seller-order-actions">
                    <button class="btn btn-primary btn-sm">View Details</button>
                    ${order.status === 'pending' ? '<button class="btn btn-success btn-sm">Process</button>' : ''}
                </div>
            </div>
        `).join('');
    }

    renderConversations() {
        const container = document.getElementById('conversationsList');
        if (!container) return;

        container.innerHTML = this.conversations.map(conv => `
            <div class="conversation-item" data-conversation-id="${conv.id}">
                <div class="conversation-user">${conv.user}</div>
                <div class="conversation-preview">${conv.lastMessage}</div>
                <div class="conversation-time">${conv.time}</div>
            </div>
        `).join('');

        // Add click handlers for conversations
        container.addEventListener('click', (e) => {
            const item = e.target.closest('.conversation-item');
            if (item) {
                this.selectConversation(parseInt(item.dataset.conversationId));
            }
        });
    }

    selectConversation(conversationId) {
        // Update active conversation
        document.querySelectorAll('.conversation-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-conversation-id="${conversationId}"]`).classList.add('active');

        const conversation = this.conversations.find(c => c.id === conversationId);
        if (!conversation) return;

        const chatArea = document.getElementById('chatArea');
        const messageInput = document.querySelector('.message-input');

        chatArea.innerHTML = conversation.messages.map(msg => `
            <div class="message ${msg.sender === 'seller' ? 'sent' : 'received'}">
                <div class="message-content">
                    ${msg.message}
                </div>
                <div class="message-time">${msg.time}</div>
            </div>
        `).join('');

        messageInput.style.display = 'flex';

        // Setup send message
        const sendBtn = document.getElementById('sendMessageBtn');
        const msgInput = document.getElementById('messageInput');

        sendBtn.onclick = () => {
            if (msgInput.value.trim()) {
                // Add message to conversation
                conversation.messages.push({
                    sender: 'seller',
                    message: msgInput.value,
                    time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
                });

                // Re-render messages
                this.selectConversation(conversationId);
                msgInput.value = '';
            }
        };

        msgInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendBtn.click();
            }
        });
    }

    renderPayoutHistory() {
        const container = document.getElementById('payoutHistory');
        if (!container) return;

        const payouts = [
            { id: 1, amount: 1250.00, date: '2025-02-01', status: 'completed' },
            { id: 2, amount: 890.50, date: '2025-05-15', status: 'completed' },
            { id: 3, amount: 2100.75, date: '2025-07-01', status: 'completed' }
        ];

        container.innerHTML = payouts.map(payout => `
            <div class="payout-item">
                <div class="payout-info">
                    <div class="payout-icon">
                        <i class="fas fa-check"></i>
                    </div>
                    <div class="payout-details">
                        <h5>Payout #${payout.id}</h5>
                        <p>${new Date(payout.date).toLocaleDateString()}</p>
                    </div>
                </div>
                <div class="payout-amount">$${payout.amount.toLocaleString()}</div>
            </div>
        `).join('');
    }

    renderAdminDashboard() {
        this.renderUsersTable();
        this.renderAdminProductsTable();
        this.renderAdminOrdersTable();
        this.renderCommissionsTable();
    }

    renderUsersTable() {
        const container = document.getElementById('usersTable');
        if (!container) return;

        const users = [
            { id: 1, name: 'mohamedrilwan', email: 'rilwanmohamed@example.com', role: 'buyer', status: 'active', joined: '2025-01-15' },
            { id: 2, name: 'fayal', email: 'fayal@example.com', role: 'seller', status: 'active', joined: '2025-02-20' },
            { id: 3, name: 'nasrullah', email: 'nasrullah@example.com', role: 'seller', status: 'inactive', joined: '2025-03-10' }
        ];

        container.innerHTML = users.map(user => `
            <tr>
                <td>
                    <div class="user-cell">
                        <img src="https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=100" 
                             alt="${user.name}" class="user-avatar">
                        <div class="user-info">
                            <h6>${user.name}</h6>
                            <p>ID: ${user.id}</p>
                        </div>
                    </div>
                </td>
                <td>${user.email}</td>
                <td><span class="role-badge ${user.role}">${this.capitalizeFirst(user.role)}</span></td>
                <td><span class="status-badge ${user.status}">${this.capitalizeFirst(user.status)}</span></td>
                <td>${new Date(user.joined).toLocaleDateString()}</td>
                <td>
                    <div class="table-actions">
                        <button class="action-btn edit" title="Edit User">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-btn view" title="View Profile">
                            <i class="fas fa-eye"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    renderAdminProductsTable() {
        const container = document.getElementById('adminProductsTable');
        if (!container) return;

        container.innerHTML = this.products.slice(0, 10).map(product => `
            <tr>
                <td>
                    <div class="product-cell">
                        <img src="${product.image}" alt="${product.name}" class="product-thumbnail">
                        <div>
                            <div class="product-name">${product.name}</div>
                            <div class="product-sku">SKU: GEM${product.id.toString().padStart(6, '0')}</div>
                        </div>
                    </div>
                </td>
                <td>${product.seller}</td>
                <td>$${product.price.toLocaleString()}</td>
                <td>
                    <span class="status-badge active">Active</span>
                </td>
                <td>${new Date().toLocaleDateString()}</td>
                <td>
                    <div class="table-actions">
                        <button class="action-btn view" title="View Product">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="action-btn edit" title="Edit Product">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-btn delete" title="Remove Product">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    renderAdminOrdersTable() {
        const container = document.getElementById('adminOrdersTable');
        if (!container) return;

        container.innerHTML = this.orders.slice(0, 10).map(order => `
            <tr>
                <td>${order.id}</td>
                <td>John Doe</td>
                <td>Seller ${Math.floor(Math.random() * 10) + 1}</td>
                <td>$${order.total.toLocaleString()}</td>
                <td><span class="order-status ${order.status}">${this.capitalizeFirst(order.status)}</span></td>
                <td>${new Date(order.date).toLocaleDateString()}</td>
                <td>
                    <div class="table-actions">
                        <button class="action-btn view" title="View Order">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="action-btn edit" title="Edit Order">
                            <i class="fas fa-edit"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    renderCommissionsTable() {
        const container = document.getElementById('commissionTable');
        if (!container) return;

        const commissions = this.orders.slice(0, 10).map(order => ({
            orderId: order.id,
            seller: `Seller ${Math.floor(Math.random() * 10) + 1}`,
            saleAmount: order.total,
            commissionRate: 5,
            commission: order.total * 0.05,
            date: order.date
        }));

        container.innerHTML = commissions.map(comm => `
            <tr>
                <td>${comm.orderId}</td>
                <td>${comm.seller}</td>
                <td>$${comm.saleAmount.toLocaleString()}</td>
                <td>${comm.commissionRate}%</td>
                <td>$${comm.commission.toLocaleString()}</td>
                <td>${new Date(comm.date).toLocaleDateString()}</td>
            </tr>
        `).join('');
    }

    renderProfileData() {
        this.renderAddresses();
        this.renderPaymentMethods();
    }

    renderAddresses() {
        const container = document.getElementById('addressesList');
        if (!container) return;

        container.innerHTML = this.addresses.map(address => `
            <div class="address-card ${address.isDefault ? 'default' : ''}">
                <div class="address-header">
                    <span class="address-type">${address.type}</span>
                    ${address.isDefault ? '<span class="default-badge">Default</span>' : ''}
                </div>
                <p>
                    ${address.name}<br>
                    ${address.address}<br>
                    ${address.city}, ${address.state} ${address.zipCode}<br>
                    ${address.phone}
                </p>
                <div class="address-actions">
                    <button class="btn btn-secondary btn-sm">Edit</button>
                    ${!address.isDefault ? '<button class="btn btn-danger btn-sm">Delete</button>' : ''}
                    ${!address.isDefault ? '<button class="btn btn-primary btn-sm">Set Default</button>' : ''}
                </div>
            </div>
        `).join('');
    }

    renderPaymentMethods() {
        const container = document.getElementById('paymentMethods');
        if (!container) return;

        container.innerHTML = this.paymentMethods.map(payment => `
            <div class="payment-card ${payment.isDefault ? 'default' : ''}">
                <div class="payment-icon">
                    <i class="fab fa-cc-${payment.brand.toLowerCase()}"></i>
                </div>
                <div class="payment-info">
                    <div class="card-number">**** **** **** ${payment.last4}</div>
                    <div class="card-expiry">Expires ${payment.expiryMonth}/${payment.expiryYear}</div>
                </div>
                <div class="payment-actions">
                    <button class="btn btn-secondary btn-sm">Edit</button>
                    ${!payment.isDefault ? '<button class="btn btn-danger btn-sm">Delete</button>' : ''}
                    ${!payment.isDefault ? '<button class="btn btn-primary btn-sm">Set Default</button>' : ''}
                </div>
            </div>
        `).join('');
    }

    setupModalHandlers() {
        // Product modal
        const productModal = document.getElementById('productModal');
        const closeProductModal = document.getElementById('closeProductModal');

        closeProductModal?.addEventListener('click', () => {
            productModal.classList.remove('active');
        });

        // Add product modal
        const addProductModal = document.getElementById('addProductModal');
        const closeAddProductModal = document.getElementById('closeAddProductModal');
        const cancelAddProduct = document.getElementById('cancelAddProduct');

        closeAddProductModal?.addEventListener('click', () => {
            addProductModal.classList.remove('active');
        });

        cancelAddProduct?.addEventListener('click', () => {
            addProductModal.classList.remove('active');
        });

        // Checkout modal
        const checkoutModal = document.getElementById('checkoutModal');
        const closeCheckoutModal = document.getElementById('closeCheckoutModal');

        closeCheckoutModal?.addEventListener('click', () => {
            checkoutModal.classList.remove('active');
        });

        // Close modals on backdrop click
        [productModal, addProductModal, checkoutModal].forEach(modal => {
            modal?.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('active');
                }
            });
        });

        // Add product form
        const addProductForm = document.getElementById('addProductForm');
        addProductForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleAddProduct(new FormData(addProductForm));
        });

        // Place order
        const placeOrderBtn = document.getElementById('placeOrderBtn');
        placeOrderBtn?.addEventListener('click', () => {
            this.handlePlaceOrder();
        });
    }

    openProductModal(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        const modal = document.getElementById('productModal');
        const content = document.getElementById('productDetailsContent');

        content.innerHTML = `
            <div class="product-gallery">
                <div>
                    <img src="${product.images[0]}" alt="${product.name}" class="main-image" id="mainImage">
                    <div class="product-thumbnails">
                        ${product.images.map((img, index) => `
                            <img src="${img}" alt="${product.name}" class="thumbnail ${index === 0 ? 'active' : ''}" 
                                 onclick="app.changeMainImage('${img}')">
                        `).join('')}
                    </div>
                </div>
                <div class="product-meta">
                    <div class="product-title-section">
                        <h2>${product.name}</h2>
                        <p class="product-category">${this.capitalizeFirst(product.category)}</p>
                        <div class="product-rating">
                            <div class="stars">${this.generateStars(product.rating)}</div>
                            <span class="rating-text">(${product.reviews} reviews)</span>
                        </div>
                    </div>
                    
                    <div class="product-price-section">
                        <div class="current-price">$${product.price.toLocaleString()}</div>
                        ${product.originalPrice > product.price ? 
                            `<div class="price-comparison">
                                <span>Originally $${product.originalPrice.toLocaleString()}</span>
                                <span style="color: var(--success-500); font-weight: 600;">
                                    Save $${(product.originalPrice - product.price).toLocaleString()}
                                </span>
                            </div>` : ''}
                    </div>
                    
                    <div class="product-description">
                        <h4>Description</h4>
                        <p>${product.description}</p>
                    </div>
                    
                    <div class="product-specs">
                        ${Object.entries(product.specifications).map(([key, value]) => `
                            <div class="spec-item">
                                <span class="spec-label">${key}:</span>
                                <span class="spec-value">${value}</span>
                            </div>
                        `).join('')}
                    </div>
                    
                    <div class="product-actions">
                        <button class="btn btn-primary" onclick="app.addToCart(${product.id})">
                            <i class="fas fa-shopping-cart"></i>
                            Add to Cart - $${product.price.toLocaleString()}
                        </button>
                        <button class="btn btn-secondary">
                            <i class="fas fa-heart"></i>
                            Add to Wishlist
                        </button>
                    </div>
                </div>
            </div>
        `;

        modal.classList.add('active');
    }

    changeMainImage(imageSrc) {
        const mainImage = document.getElementById('mainImage');
        if (mainImage) {
            mainImage.src = imageSrc;
        }

        // Update active thumbnail
        document.querySelectorAll('.thumbnail').forEach(thumb => {
            thumb.classList.remove('active');
            if (thumb.src === imageSrc) {
                thumb.classList.add('active');
            }
        });
    }

    openAddProductModal() {
        const modal = document.getElementById('addProductModal');
        modal.classList.add('active');
    }

    handleAddProduct(formData) {
        const productData = {
            id: this.products.length + 1,
            name: formData.get('name'),
            category: formData.get('category'),
            price: parseFloat(formData.get('price')),
            stock: parseInt(formData.get('stock')),
            description: formData.get('description'),
            image: 'https://images.pexels.com/photos/1616403/pexels-photo-1616403.jpeg?auto=compress&cs=tinysrgb&w=400',
            images: [
                'https://images.pexels.com/photos/1616403/pexels-photo-1616403.jpeg?auto=compress&cs=tinysrgb&w=800',
                'https://images.pexels.com/photos/1616403/pexels-photo-1616403.jpeg?auto=compress&cs=tinysrgb&w=800'
            ],
            rating: (4 + Math.random()).toFixed(1),
            reviews: Math.floor(Math.random() * 50) + 10,
            seller: this.currentUser.name,
            specifications: {
                'Carat Weight': '2.50 ct',
                'Cut': 'Excellent',
                'Color': 'Natural',
                'Clarity': 'VVS1'
            }
        };

        this.products.unshift(productData);
        this.renderSellerProducts();
        
        document.getElementById('addProductModal').classList.remove('active');
        this.showToast('Product added successfully', 'success');
    }

    openCheckoutModal() {
        if (this.cart.length === 0) {
            this.showToast('Your cart is empty', 'warning');
            return;
        }

        const modal = document.getElementById('checkoutModal');
        this.renderCheckoutItems();
        modal.classList.add('active');
    }

    renderCheckoutItems() {
        const container = document.getElementById('checkoutItems');
        if (!container) return;

        container.innerHTML = this.cart.map(item => {
            const product = this.products.find(p => p.id === item.productId);
            if (!product) return '';

            return `
                <div class="checkout-item">
                    <img src="${product.image}" alt="${product.name}" class="checkout-item-image">
                    <div class="checkout-item-info">
                        <div class="checkout-item-name">${product.name}</div>
                        <div class="checkout-item-details">Quantity: ${item.quantity}</div>
                        <div class="checkout-item-price">$${(product.price * item.quantity).toLocaleString()}</div>
                    </div>
                </div>
            `;
        }).join('');

        this.updateCheckoutTotals();
    }

    updateCheckoutTotals() {
        const subtotal = this.cart.reduce((sum, item) => {
            const product = this.products.find(p => p.id === item.productId);
            return sum + (product ? product.price * item.quantity : 0);
        }, 0);

        const shipping = 15.00;
        const tax = subtotal * 0.08;
        const total = subtotal + shipping + tax;

        document.getElementById('orderSubtotal').textContent = `$${subtotal.toLocaleString()}`;
        document.getElementById('orderShipping').textContent = `$${shipping.toLocaleString()}`;
        document.getElementById('orderTax').textContent = `$${tax.toLocaleString()}`;
        document.getElementById('orderTotal').textContent = `$${total.toLocaleString()}`;
    }

    handlePlaceOrder() {
        this.showLoading(true);
        
        // Simulate order processing
        setTimeout(() => {
            this.showLoading(false);
            
            // Clear cart
            this.cart = [];
            this.saveCart();
            this.updateCartBadge();
            this.renderCartItems();
            
            // Close modal
            document.getElementById('checkoutModal').classList.remove('active');
            
            this.showToast('Order placed successfully!', 'success');
            
            // Generate new order
            const newOrder = {
                id: `ORD-${String(this.orders.length + 1).padStart(5, '0')}`,
                date: new Date().toISOString().split('T')[0],
                status: 'pending',
                items: this.cart.map(item => {
                    const product = this.products.find(p => p.id === item.productId);
                    return {
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        quantity: item.quantity,
                        image: product.image
                    };
                }),
                total: this.cart.reduce((sum, item) => {
                    const product = this.products.find(p => p.id === item.productId);
                    return sum + (product ? product.price * item.quantity : 0);
                }, 0),
                tracking: `TRK-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
                steps: [
                    { title: 'Order Placed', completed: true },
                    { title: 'Processing', completed: false },
                    { title: 'Shipped', completed: false },
                    { title: 'Delivered', completed: false }
                ]
            };
            
            this.orders.unshift(newOrder);
        }, 2000);
    }

    showLoading(show) {
        const overlay = document.getElementById('loadingOverlay');
        if (overlay) {
            overlay.classList.toggle('active', show);
        }
    }

    showToast(message, type = 'info') {
        const container = document.getElementById('toastContainer');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const icons = {
            success: 'fas fa-check',
            error: 'fas fa-times',
            warning: 'fas fa-exclamation',
            info: 'fas fa-info'
        };

        toast.innerHTML = `
            <div class="toast-icon">
                <i class="${icons[type] || icons.info}"></i>
            </div>
            <div class="toast-content">
                <div class="toast-title">${this.capitalizeFirst(type)}</div>
                <div class="toast-message">${message}</div>
            </div>
            <button class="toast-close">
                <i class="fas fa-times"></i>
            </button>
        `;

        container.appendChild(toast);

        // Auto remove after 5 seconds
        setTimeout(() => {
            toast.remove();
        }, 5000);

        // Close button
        toast.querySelector('.toast-close').addEventListener('click', () => {
            toast.remove();
        });
    }

    capitalizeFirst(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    showOrderTracking(orderId) {
        const order = this.orders.find(o => o.id === orderId);
        if (!order) return;

        this.showToast(`Tracking: ${order.tracking}`, 'info');
    }
}

// Checkout step navigation
function nextCheckoutStep(step) {
    // Hide current step
    document.querySelectorAll('.checkout-step').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.step').forEach(s => s.classList.remove('active', 'completed'));
    
    // Show target step
    document.getElementById(`checkoutStep${step}`).classList.add('active');
    
    // Update progress
    for (let i = 1; i <= 3; i++) {
        const stepEl = document.querySelector(`[data-step="${i}"]`);
        if (i < step) {
            stepEl.classList.add('completed');
        } else if (i === step) {
            stepEl.classList.add('active');
        }
    }
    
    // Update previews for review step
    if (step === 3) {
        updateCheckoutPreviews();
    }
}

function prevCheckoutStep(step) {
    nextCheckoutStep(step);
}

function updateCheckoutPreviews() {
    // Update shipping preview
    const shippingPreview = document.getElementById('shippingPreview');
    const firstName = document.querySelector('input[name="firstName"]')?.value || '';
    const lastName = document.querySelector('input[name="lastName"]')?.value || '';
    const address1 = document.querySelector('input[name="address1"]')?.value || '';
    const city = document.querySelector('input[name="city"]')?.value || '';
    const state = document.querySelector('input[name="state"]')?.value || '';
    const zipCode = document.querySelector('input[name="zipCode"]')?.value || '';
    
    if (shippingPreview) {
        shippingPreview.innerHTML = `
            <p>${firstName} ${lastName}</p>
            <p>${address1}</p>
            <p>${city}, ${state} ${zipCode}</p>
        `;
    }
    
    // Update payment preview
    const paymentPreview = document.getElementById('paymentPreview');
    const cardNumber = document.querySelector('input[name="cardNumber"]')?.value || '';
    const last4 = cardNumber.slice(-4);
    
    if (paymentPreview) {
        paymentPreview.innerHTML = `
            <p>Credit Card ending in ${last4}</p>
        `;
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new GemVaultApp();
});