        // Mobile menu functionality
        const menuToggle = document.getElementById('menu-toggle');
        const closeMenu = document.getElementById('close-menu');
        const mobileMenu = document.getElementById('mobile-menu');
        const menuOverlay = document.getElementById('menu-overlay');
        
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.add('open');
            menuOverlay.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        });
        
        closeMenu.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
            menuOverlay.classList.add('hidden');
            document.body.style.overflow = 'auto';
        });
        
        menuOverlay.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
            menuOverlay.classList.add('hidden');
            document.body.style.overflow = 'auto';
        });
        
        // Cart functionality
        let cart = [];
        const cartButton = document.getElementById('cart-button');
        const cartCount = document.getElementById('cart-count');
        const cartSidebar = document.getElementById('cart-sidebar');
        const closeCart = document.getElementById('close-cart');
        const cartOverlay = document.getElementById('cart-overlay');
        const cartItems = document.getElementById('cart-items');
        const cartTotal = document.getElementById('cart-total');
        const emptyCartMessage = document.getElementById('empty-cart-message');

        // Toggle cart sidebar
        cartButton.addEventListener('click', () => {
            cartSidebar.classList.remove('translate-x-full');
            cartOverlay.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        });

        closeCart.addEventListener('click', () => {
            cartSidebar.classList.add('translate-x-full');
            cartOverlay.classList.add('hidden');
            document.body.style.overflow = 'auto';
        });

        cartOverlay.addEventListener('click', () => {
            cartSidebar.classList.add('translate-x-full');
            cartOverlay.classList.add('hidden');
            document.body.style.overflow = 'auto';
        });

        // Add to cart function
        function addToCart(product) {
            // Add pulse animation to cart button
            cartButton.classList.add('cart-pulse');
            setTimeout(() => {
                cartButton.classList.remove('cart-pulse');
            }, 1500);
            
            // Check if product is already in cart
            const existingItem = cart.find(item => item.id === product.id);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({...product, quantity: 1});
            }
            
            updateCart();
        }

        // Update cart UI
        function updateCart() {
            // Update cart count
            const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
            cartCount.textContent = totalItems;
            
            if (totalItems > 0) {
                cartCount.classList.remove('hidden');
            } else {
                cartCount.classList.add('hidden');
            }
            
            // Update cart items
            cartItems.innerHTML = '';
            
            if (cart.length === 0) {
                cartItems.appendChild(emptyCartMessage);
            } else {
                emptyCartMessage.remove();
                
                cart.forEach(item => {
                    const cartItem = document.createElement('div');
                    cartItem.className = 'flex items-center py-4 border-b';
                    cartItem.innerHTML = `
                        <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded-lg">
                        <div class="ml-4 flex-grow">
                            <h4 class="font-semibold">${item.name}</h4>
                            <p class="text-gray-600">$${item.price.toFixed(2)} x ${item.quantity}</p>
                        </div>
                        <div class="flex items-center">
                            <button class="decrease-item text-gray-500 hover:text-primary" data-id="${item.id}">
                                <i class="fas fa-minus"></i>
                            </button>
                            <span class="mx-2">${item.quantity}</span>
                            <button class="increase-item text-gray-500 hover:text-primary" data-id="${item.id}">
                                <i class="fas fa-plus"></i>
                            </button>
                            <button class="remove-item text-gray-500 hover:text-red-500 ml-4" data-id="${item.id}">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    `;
                    cartItems.appendChild(cartItem);
                });
                
                // Add event listeners to cart item buttons
                document.querySelectorAll('.increase-item').forEach(button => {
                    button.addEventListener('click', (e) => {
                        const id = e.currentTarget.dataset.id;
                        const item = cart.find(item => item.id === id);
                        if (item) {
                            item.quantity += 1;
                            updateCart();
                        }
                    });
                });
                
                document.querySelectorAll('.decrease-item').forEach(button => {
                    button.addEventListener('click', (e) => {
                        const id = e.currentTarget.dataset.id;
                        const item = cart.find(item => item.id === id);
                        if (item) {
                            item.quantity -= 1;
                            if (item.quantity <= 0) {
                                cart = cart.filter(cartItem => cartItem.id !== id);
                            }
                            updateCart();
                        }
                    });
                });
                
                document.querySelectorAll('.remove-item').forEach(button => {
                    button.addEventListener('click', (e) => {
                        const id = e.currentTarget.dataset.id;
                        cart = cart.filter(item => item.id !== id);
                        updateCart();
                    });
                });
            }
            
            // Update cart total
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            cartTotal.textContent = `$${total.toFixed(2)}`;
        }

        // Sample products data
        const products = [
            {
                id: 1,
                name: "Premium Leather Jacket",
                price: 249.99,
                image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80",
                description: "High-quality leather jacket with perfect fit"
            },
            {
                id: 2,
                name: "Wireless Headphones",
                price: 179.99,
                image: "https://sony.scene7.com/is/image/sonyglobalsolutions/WH-CH520_Product_intro_Pink_01_M?$productIntroPlatemobile$&fmt=png-alpha",
                description: "Noise-cancelling wireless headphones"
            },
            {
                id: 3,
                name: "Designer Handbag",
                price: 299.99,
                image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=435&q=80",
                description: "Elegant handbag with premium finish"
            },
            {
                id: 4,
                name: "Smart Watch",
                price: 349.99,
                image: "https://www.gearbest.ma/wp-content/uploads/2024/03/LIGE-Smart-Watch-For-Women-Full-Touch-Screen-Bluetooth-Call-Waterproof-Watches-Sport-Fitness-Tracker-Smartwatch.webp",
                description: "Feature-rich smartwatch with health monitoring"
            },
            {
                id: 5,
                name: "Luxury Perfume",
                price: 129.99,
                image: "https://imaraperfumes.com/cdn/shop/files/silver-wood-luxury-perfume-for-men-50-ml-50ml-imara-perfumes-722528.jpg?v=1715418002&width=1946",
                description: "Elegant fragrance with long-lasting scent"
            },
            {
                id: 6,
                name: "Sunglasses",
                price: 159.99,
                image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=580&q=80",
                description: "Premium UV protection sunglasses"
            },
            {
                id: 7,
                name: "Running Shoes",
                price: 129.99,
                image: "https://bersache.com/cdn/shop/files/WhatsAppImage2024-05-08at13.24.46.jpg?v=1754653833&width=1080",
                description: "Comfortable running shoes with great support"
            },
            {
                id: 8,
                name: "Coffee Maker",
                price: 199.99,
                image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80",
                description: "Automatic coffee maker with grinder"
            }
        ];

        // Load products
        function loadProducts() {
            const productsContainer = document.querySelector('#products .grid');
            
            // Clear loading placeholders
            productsContainer.innerHTML = '';
            
            // Add products to the page
            products.forEach(product => {
                const productCard = document.createElement('div');
                productCard.className = 'product-card bg-white rounded-xl shadow-md overflow-hidden';
                productCard.innerHTML = `
                    <div class="relative overflow-hidden">
                        <img src="${product.image}" alt="${product.name}" class="w-full h-48 object-cover">
                        <button class="add-to-cart absolute top-4 right-4 bg-white p-2 rounded-full shadow-md hover:bg-primary hover:text-white transition duration-300" data-id="${product.id}">
                            <i class="fas fa-shopping-cart"></i>
                        </button>
                    </div>
                    <div class="p-4">
                        <h3 class="font-semibold text-lg mb-2">${product.name}</h3>
                        <p class="text-gray-600 text-sm mb-4 line-clamp-2">${product.description}</p>
                        <div class="flex justify-between items-center">
                            <span class="font-bold text-lg">$${product.price.toFixed(2)}</span>
                            <div class="flex text-yellow-400">
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star-half-alt"></i>
                            </div>
                        </div>
                    </div>
                `;
                productsContainer.appendChild(productCard);
                
                // Add event listener to the add to cart button
                const addButton = productCard.querySelector('.add-to-cart');
                addButton.addEventListener('click', () => {
                    addToCart(product);
                });
            });
        }

        // Initialize the page
        document.addEventListener('DOMContentLoaded', () => {
            loadProducts();
            updateCart();
            
            // Load more products button
            const loadMoreButton = document.getElementById('load-more');
            loadMoreButton.addEventListener('click', () => {
                // Add bounce animation
                loadMoreButton.classList.add('cart-bounce');
                setTimeout(() => {
                    loadMoreButton.classList.remove('cart-bounce');
                }, 500);
                
                // Simulate loading more products
                setTimeout(() => {
                    // In a real app, this would fetch more products from an API
                    alert('More products loaded!');
                }, 1000);
            });
        });