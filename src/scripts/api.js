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
                cart.push({
                    id: product.id,
                    title: product.title,
                    price: product.price,
                    image: product.images[0],
                    quantity: 1
                });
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
                emptyCartMessage.classList.add('hidden');
                
                cart.forEach(item => {
                    const cartItem = document.createElement('div');
                    cartItem.className = 'flex items-center py-4 border-b';
                    cartItem.innerHTML = `
                        <img src="${item.image}" alt="${item.title}" class="w-16 h-16 object-cover rounded">
                        <div class="ml-4 flex-grow">
                            <h3 class="font-semibold truncate">${item.title}</h3>
                            <p class="text-primary font-bold">$${item.price}</p>
                            <div class="flex items-center mt-1">
                                <button class="decrease-quantity text-gray-500 hover:text-primary" data-id="${item.id}">
                                    <i class="fas fa-minus-circle"></i>
                                </button>
                                <span class="mx-2">${item.quantity}</span>
                                <button class="increase-quantity text-gray-500 hover:text-primary" data-id="${item.id}">
                                    <i class="fas fa-plus-circle"></i>
                                </button>
                            </div>
                        </div>
                        <button class="remove-item text-gray-500 hover:text-red-500 ml-2" data-id="${item.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    `;
                    cartItems.appendChild(cartItem);
                });
                
                // Add event listeners to quantity buttons
                document.querySelectorAll('.increase-quantity').forEach(button => {
                    button.addEventListener('click', (e) => {
                        const id = parseInt(e.currentTarget.getAttribute('data-id'));
                        const item = cart.find(item => item.id === id);
                        item.quantity += 1;
                        updateCart();
                    });
                });
                
                document.querySelectorAll('.decrease-quantity').forEach(button => {
                    button.addEventListener('click', (e) => {
                        const id = parseInt(e.currentTarget.getAttribute('data-id'));
                        const item = cart.find(item => item.id === id);
                        
                        if (item.quantity > 1) {
                            item.quantity -= 1;
                        } else {
                            cart = cart.filter(item => item.id !== id);
                        }
                        
                        updateCart();
                    });
                });
                
                document.querySelectorAll('.remove-item').forEach(button => {
                    button.addEventListener('click', (e) => {
                        const id = parseInt(e.currentTarget.getAttribute('data-id'));
                        cart = cart.filter(item => item.id !== id);
                        updateCart();
                    });
                });
            }
            
            // Update cart total
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            cartTotal.textContent = `$${total.toFixed(2)}`;
        }

        // Product loading functionality
        let offset = 0;
        const limit = 8;
        
        async function fetchProducts(loadMore = false) {
            if (!loadMore) {
                offset = 0;
            }
            
            try {
                const response = await fetch(`https://api.escuelajs.co/api/v1/products?offset=${offset}&limit=${limit}`);
                const products = await response.json();
                
                const productsContainer = document.querySelector('#products .grid');
                console.log(productsContainer);
                if (!loadMore) {
                    productsContainer.innerHTML = '';
                }
                
                products.forEach(product => {
                    const productCard = document.createElement('div');
                    productCard.className = 'product-card bg-white rounded-xl shadow-md overflow-hidden';
                    productCard.innerHTML = `
                        <div class="relative overflow-hidden">
                            <img src="${product.images[0]}" alt="${product.title}" class="w-full h-48 object-cover transition duration-500 hover:scale-105">
                            <button class="add-to-cart absolute bottom-4 right-4 bg-primary text-white p-3 rounded-full shadow-md hover:bg-secondary transition duration-300" data-id="${product.id}">
                                <i class="fas fa-shopping-cart"></i>
                            </button>
                        </div>
                        <div class="p-4">
                            <h3 class="font-semibold text-lg mb-2 truncate">${product.title}</h3>
                            <p class="text-gray-600 mb-4 line-clamp-2">${product.description}</p>
                            <div class="flex justify-between items-center">
                                <span class="font-bold text-primary">$${product.price}</span>
                                <span class="text-sm text-gray-500"><i class="fas fa-star text-yellow-400 mr-1"></i>4.8</span>
                            </div>
                        </div>
                    `;
                    productsContainer.appendChild(productCard);
                    
                    // Add event listener to the add to cart button
                    const addButton = productCard.querySelector('.add-to-cart');
                    addButton.addEventListener('click', () => {
                        addToCart(product);
                        addButton.classList.add('cart-bounce');
                        setTimeout(() => {
                            addButton.classList.remove('cart-bounce');
                        }, 500);
                    });
                });
                
                offset += limit;
            } catch (error) {
                console.error('Error fetching products:', error);
            }
        }
        document.getElementById('load-more').addEventListener('click', () => fetchProducts(true));
        
        // Initial load
        fetchProducts();