const STORAGE_KEYS = {
        user: 'sf_currentUser',
        products: 'sf_products'
      };

      let currentUser = null;
      let products = [
        {
          id: 1,
          name: "Premium Rice",
          price: 45,
          unit: "kg",
          description: "High-quality basmati rice, freshly harvested",
          icon: "🌾",
          seller: "Ram Kumar",
          category: "food-crops"
        },
        {
          id: 2,
          name: "Fresh Vegetables",
          price: 30,
          unit: "kg",
          description: "Organic vegetables from local farms",
          icon: "🥕",
          seller: "Sita Devi",
          category: "vegetables"
        },
        {
          id: 3,
          name: "Sweet Corn",
          price: 25,
          unit: "kg",
          description: "Fresh sweet corn, perfect for consumption",
          icon: "🌽",
          seller: "Mohan Singh",
          category: "food-crops"
        },
        {
          id: 4,
          name: "Tomatoes",
          price: 20,
          unit: "kg",
          description: "Red ripe tomatoes, farm fresh",
          icon: "🍅",
          seller: "Priya Sharma",
          category: "vegetables"
        }
      ];

      // Additional products for all categories
      const additionalProducts = [
        {
          id: 5,
          name: "Wheat (গম)",
          price: 40,
          unit: "kg",
          description: "Organic wheat grains, perfect for flour",
          icon: "🌾",
          seller: "Farmer Singh",
          category: "food-crops"
        },
        {
          id: 6,
          name: "Maize (ভুট্টা)",
          price: 25,
          unit: "kg",
          description: "Fresh sweet corn, perfect for consumption",
          icon: "🌽",
          seller: "Corn Farmer",
          category: "food-crops"
        },
        {
          id: 7,
          name: "Lentils (ডাল)",
          price: 80,
          unit: "kg",
          description: "Various types of protein-rich lentils",
          icon: "🥜",
          seller: "Pulse Producer",
          category: "food-crops"
        },
        {
          id: 8,
          name: "Sesame (তিল)",
          price: 120,
          unit: "kg",
          description: "Organic sesame seeds for oil extraction",
          icon: "🌱",
          seller: "Oil Seeds Co",
          category: "oil-crops"
        },
        {
          id: 9,
          name: "Soybean (সয়াবিন)",
          price: 60,
          unit: "kg",
          description: "High-quality soybeans for oil and food",
          icon: "🌱",
          seller: "Soy Producer",
          category: "oil-crops"
        },
        {
          id: 10,
          name: "Sunflower (সূর্যমুখী)",
          price: 90,
          unit: "kg",
          description: "Sunflower seeds for oil production",
          icon: "🌻",
          seller: "Sunflower Farm",
          category: "oil-crops"
        },
        {
          id: 11,
          name: "Peanut (চিনাবাদাম)",
          price: 85,
          unit: "kg",
          description: "Fresh peanuts for oil and direct consumption",
          icon: "🥜",
          seller: "Nut Producer",
          category: "oil-crops"
        },
        {
          id: 12,
          name: "Jute (পাট)",
          price: 55,
          unit: "kg",
          description: "High-quality jute fiber for various uses",
          icon: "🌿",
          seller: "Jute Producer",
          category: "cash-crops"
        },
        {
          id: 13,
          name: "Cotton (তুলা)",
          price: 110,
          unit: "kg",
          description: "Organic cotton, freshly harvested",
          icon: "🌿",
          seller: "Cotton Farm",
          category: "cash-crops"
        },
        {
          id: 14,
          name: "Litchi (লিচু)",
          price: 120,
          unit: "kg",
          description: "Fresh and juicy litchi from Rajshahi",
          icon: "🍒",
          seller: "Fruit Garden",
          category: "fruits"
        },
        {
          id: 15,
          name: "Papaya (পেঁপে)",
          price: 40,
          unit: "kg",
          description: "Ripe and nutritious papaya",
          icon: "🍈",
          seller: "Tropical Fruits",
          category: "fruits"
        },
        {
          id: 16,
          name: "Guava (পেয়ারা)",
          price: 60,
          unit: "kg",
          description: "Fresh guava with excellent taste",
          icon: "🍐",
          seller: "Guava Farm",
          category: "fruits"
        },
        {
          id: 17,
          name: "Cabbage (বাঁধাকপি)",
          price: 30,
          unit: "kg",
          description: "Fresh green cabbage, pesticide-free",
          icon: "🥬",
          seller: "Vegetable Grower",
          category: "vegetables"
        },
        {
          id: 18,
          name: "Cauliflower (ফুলকপি)",
          price: 35,
          unit: "kg",
          description: "Organic cauliflower, farm fresh",
          icon: "🥦",
          seller: "Veggie Farm",
          category: "vegetables"
        },
        {
          id: 19,
          name: "Brinjal (বেগুন)",
          price: 40,
          unit: "kg",
          description: "Fresh purple brinjal, various types available",
          icon: "🍆",
          seller: "Eggplant Producer",
          category: "vegetables"
        }
      ];

      // Merge products
      products = [...products, ...additionalProducts];

      function showPage(pageId) {
        const pages = document.querySelectorAll('.page');
        pages.forEach(page => {
          page.classList.remove('active-page');
          page.classList.add('hidden');
        });
        
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
          targetPage.classList.remove('hidden');
          targetPage.classList.add('active-page');
        }
        
        updateNavigation();
      }

      function updateNavigation() {
        const authButtons = document.getElementById('auth-buttons');
        const userInfo = document.getElementById('user-info');
        
        if (currentUser) {
          authButtons.classList.add('hidden');
          userInfo.classList.remove('hidden');
          document.getElementById('username').textContent = `Welcome, ${currentUser.name}!`;
        } else {
          authButtons.classList.remove('hidden');
          userInfo.classList.add('hidden');
        }
      }

      // Email validation function
      function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
      }

      // Password validation function
      function validatePassword(password) {
        // At least 8 characters, 1 uppercase, 1 lowercase, 1 number, 1 special character
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        return passwordRegex.test(password);
      }

      // Show validation error
      function showValidationError(elementId, message) {
        const element = document.getElementById(elementId);
        const errorDiv = document.getElementById(elementId + '-error') || createErrorElement(elementId);
        errorDiv.textContent = message;
        errorDiv.style.display = 'block';
        element.style.borderColor = '#ff4444';
      }

      // Hide validation error
      function hideValidationError(elementId) {
        const element = document.getElementById(elementId);
        const errorDiv = document.getElementById(elementId + '-error');
        if (errorDiv) {
          errorDiv.style.display = 'none';
        }
        element.style.borderColor = '#ddd';
      }

      // Create error element
      function createErrorElement(elementId) {
        const element = document.getElementById(elementId);
        const errorDiv = document.createElement('div');
        errorDiv.id = elementId + '-error';
        errorDiv.className = 'validation-error';
        errorDiv.style.cssText = 'color: #ff4444; font-size: 0.8rem; margin-top: 0.25rem; display: none;';
        element.parentNode.appendChild(errorDiv);
        return errorDiv;
      }

      const loginForm = document.getElementById('login-form');
      if (loginForm) loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('login-email').value.trim();
        const password = document.getElementById('login-password').value;
        
        // Reset previous errors
        hideValidationError('login-email');
        hideValidationError('login-password');
        
        let isValid = true;
        
        // Email validation
        if (!email) {
          showValidationError('login-email', 'Email is required');
          isValid = false;
        } else if (!validateEmail(email)) {
          showValidationError('login-email', 'Please enter a valid email address');
          isValid = false;
        }
        
        // Password validation
        if (!password) {
          showValidationError('login-password', 'Password is required');
          isValid = false;
        } else if (password.length < 6) {
          showValidationError('login-password', 'Password must be at least 6 characters long');
          isValid = false;
        }
        
        if (isValid) {
          // Try to find complete user data from registration
          let userData = {
            name: email.split('@')[0],
            email: email
          };
          
          try {
            const registeredUsers = JSON.parse(localStorage.getItem('sf_registeredUsers') || '[]');
            const foundUser = registeredUsers.find(user => user.email === email);
            
            if (foundUser) {
              // Use complete registration data for login
              userData = {
                name: foundUser.name,
                email: foundUser.email,
                phone: foundUser.phone,
                location: foundUser.location
              };
            }
          } catch (e) {
            console.error('Error loading registered user data:', e);
          }
          
          // Reset form and perform login with welcome animation
          document.getElementById('login-form').reset();
          performLogin(userData);
        }
      });

      const registerForm = document.getElementById('register-form');
      if (registerForm) registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('register-name').value.trim();
        const email = document.getElementById('register-email').value.trim();
        const phone = document.getElementById('register-phone').value.trim();
        const location = document.getElementById('register-location').value.trim();
        const password = document.getElementById('register-password').value;
        
        // Reset previous errors
        hideValidationError('register-name');
        hideValidationError('register-email');
        hideValidationError('register-phone');
        hideValidationError('register-location');
        hideValidationError('register-password');
        
        let isValid = true;
        
        // Name validation
        if (!name) {
          showValidationError('register-name', 'Full name is required');
          isValid = false;
        } else if (name.length < 2) {
          showValidationError('register-name', 'Name must be at least 2 characters long');
          isValid = false;
        }
        
        // Email validation
        if (!email) {
          showValidationError('register-email', 'Email is required');
          isValid = false;
        } else if (!validateEmail(email)) {
          showValidationError('register-email', 'Please enter a valid email address');
          isValid = false;
        }
        
        // Phone validation
        if (!phone) {
          showValidationError('register-phone', 'Phone number is required');
          isValid = false;
        } else if (!/^[\+]?[0-9\s\-\(\)]{10,15}$/.test(phone)) {
          showValidationError('register-phone', 'Please enter a valid phone number');
          isValid = false;
        }
        
        // Location validation
        if (!location) {
          showValidationError('register-location', 'Farm location is required');
          isValid = false;
        } else if (location.length < 3) {
          showValidationError('register-location', 'Location must be at least 3 characters long');
          isValid = false;
        }
        
        // Password validation
        if (!password) {
          showValidationError('register-password', 'Password is required');
          isValid = false;
        } else if (password.length < 8) {
          showValidationError('register-password', 'Password must be at least 8 characters long');
          isValid = false;
        } else if (!validatePassword(password)) {
          showValidationError('register-password', 'Password must contain at least 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character');
          isValid = false;
        }
        
        if (isValid) {
          const userData = {
            name: name,
            email: email,
            phone: phone,
            location: location
          };
          
          document.getElementById('register-form').reset();
          // Show welcome popup for new registration too
          performRegistration(userData);
        }
      });

      function updateProfile() {
        if (currentUser) {
          const profileName = document.getElementById('profile-name');
          const profileLocation = document.getElementById('profile-location');
          const profileFullname = document.getElementById('profile-fullname');
          const profileEmail = document.getElementById('profile-email');
          const profilePhone = document.getElementById('profile-phone');
          const profileFarmLocation = document.getElementById('profile-farm-location');
          
          // Update header information
          if (profileName) profileName.textContent = currentUser.name || 'User Name';
          if (profileLocation) profileLocation.textContent = currentUser.location || 'Location not set';
          
          // Auto-populate all form fields with user data from registration
          if (profileFullname) profileFullname.value = currentUser.name || '';
          if (profileEmail) profileEmail.value = currentUser.email || '';
          if (profilePhone) profilePhone.value = currentUser.phone || '';
          if (profileFarmLocation) profileFarmLocation.value = currentUser.location || '';
          
          // Set form fields as readonly for email to prevent accidental changes
          if (profileEmail) {
            profileEmail.setAttribute('readonly', 'true');
            profileEmail.style.backgroundColor = '#f5f5f5';
            profileEmail.style.cursor = 'not-allowed';
          }
        }
      }

      const profileForm = document.getElementById('profile-form');
      if (profileForm) profileForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (currentUser) {
          currentUser.name = document.getElementById('profile-fullname').value;
          currentUser.email = document.getElementById('profile-email').value;
          currentUser.phone = document.getElementById('profile-phone').value;
          currentUser.location = document.getElementById('profile-farm-location').value;
          
          document.getElementById('profile-name').textContent = currentUser.name;
          document.getElementById('profile-location').textContent = currentUser.location;
          document.getElementById('username').textContent = `Welcome, ${currentUser.name}!`;
          
          saveUser();
          alert('Profile updated successfully!');
        }
      });

      function logout() {
        currentUser = null;
        try { localStorage.removeItem(STORAGE_KEYS.user); } catch (e) {}
        updateNavigation();
        alert('You have been logged out successfully!');
        goHome();
      }

      function showAddProductForm() {
        if (!currentUser) {
          alert('Please login first to add products.');
          navigateToPage('login.html');
          return;
        }
        
        const form = document.getElementById('add-product-form');
        form.classList.remove('hidden');
        form.scrollIntoView({ behavior: 'smooth' });
      }

      function hideAddProductForm() {
        const form = document.getElementById('add-product-form');
        form.classList.add('hidden');
        document.getElementById('product-form').reset();
      }

      const productForm = document.getElementById('product-form');
      if (productForm) productForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('product-name').value;
        const price = document.getElementById('product-price').value;
        const quantity = document.getElementById('product-quantity').value;
        const description = document.getElementById('product-description').value;
        const category = document.getElementById('product-category').value;
        
        const newProduct = {
          id: products.length + 1,
          name: name,
          price: parseFloat(price),
          unit: quantity,
          description: description,
          icon: "🌾",
          seller: currentUser.name,
          category: category
        };
        
        products.push(newProduct);
        saveProducts();
        
        renderProducts();
        
        alert('Product added successfully!');
        hideAddProductForm();
      });

      function renderProducts() {
        const productsGrid = document.getElementById('products-grid');
        if (!productsGrid) return;
        
        productsGrid.innerHTML = '';
        
        products.forEach(product => {
          const productCard = document.createElement('div');
          productCard.className = 'product-card';
          productCard.setAttribute('data-category', product.category || '');
          productCard.innerHTML = `
            <div class="product-image">${product.icon}</div>
            <div class="product-info">
              <h4>${product.name}</h4>
              <p>${product.description}</p>
              <p class="price">BDT ${product.price}/${product.unit}</p>
              <p style="font-size: 0.8rem; color: #666;">Seller: ${product.seller}</p>
              <button class="btn btn-primary" onclick="contactSeller('${product.seller}', '${product.name}')">Contact Seller</button>
            </div>
          `;
          productsGrid.appendChild(productCard);
        });
      }

      function contactSeller(sellerName, productName) {
        if (!currentUser) {
          alert('Please login first to contact sellers.');
          navigateToPage('login.html');
          return;
        }
        
        alert(`Contacting ${sellerName} about ${productName}.\nIn a real application, this would open a chat or send a message.`);
      }

      function buyMedicine(productName, price) {
        if (!currentUser) {
          alert('Please login first to make purchases.');
          navigateToPage('login.html');
          return;
        }
        
        const confirmed = confirm(`Do you want to buy ${productName} for ${price}?`);
        if (confirmed) {
          alert(`Purchase initiated for ${productName}.\nIn a real application, this would process the payment.`);
        }
      }

      document.addEventListener('DOMContentLoaded', function() {
        loadState();
        updateNavigation();
        
        const buyButtons = document.querySelectorAll('#medicine .btn-primary');
        buyButtons.forEach(button => {
          if (button.textContent === 'Buy Now') {
            button.addEventListener('click', function(e) {
              const productCard = e.target.closest('.product-card');
              const productName = productCard.querySelector('h4').textContent;
              const price = productCard.querySelector('.price').textContent;
              buyMedicine(productName, price);
            });
          }
        });
        
        renderProducts();
        
        // NEW FUNCTIONALITY: Category filtering
        const categoryButtons = document.querySelectorAll('.category-btn');
        const productCards = document.querySelectorAll('.product-card');
        const searchInput = document.getElementById('search-input');
        const searchButton = document.querySelector('.search-btn');
        
        // Category filter functionality
        categoryButtons.forEach(button => {
          button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            // Update active button
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter products
            productCards.forEach(card => {
              if (category === 'all' || card.getAttribute('data-category') === category) {
                card.style.display = 'block';
              } else {
                card.style.display = 'none';
              }
            });
          });
        });
        
        // Search functionality
        function performSearch() {
          const searchTerm = searchInput.value.toLowerCase();
          
          productCards.forEach(card => {
            const productName = card.querySelector('h4').textContent.toLowerCase();
            const productDesc = card.querySelector('p').textContent.toLowerCase();
            
            if (productName.includes(searchTerm) || productDesc.includes(searchTerm)) {
              card.style.display = 'block';
            } else {
              card.style.display = 'none';
            }
          });
        }
        
        searchButton.addEventListener('click', performSearch);
        searchInput.addEventListener('keyup', function(event) {
          if (event.key === 'Enter') {
            performSearch();
          }
        });
      });

      function searchProducts(query) {
        const filteredProducts = products.filter(product => 
          product.name.toLowerCase().includes(query.toLowerCase()) ||
          product.description.toLowerCase().includes(query.toLowerCase())
        );
        
        renderFilteredProducts(filteredProducts);
      }

      function renderFilteredProducts(filteredProducts) {
        const productsGrid = document.getElementById('products-grid');
        productsGrid.innerHTML = '';
        
        if (filteredProducts.length === 0) {
          productsGrid.innerHTML = '<p style="text-align: center; grid-column: 1 / -1;">No products found.</p>';
          return;
        }
        
        filteredProducts.forEach(product => {
          const productCard = document.createElement('div');
          productCard.className = 'product-card';
          productCard.setAttribute('data-category', product.category || '');
          productCard.innerHTML = `
            <div class="product-image">${product.icon}</div>
            <div class="product-info">
              <h4>${product.name}</h4>
              <p>${product.description}</p>
              <p class="price">₹${product.price}/${product.unit}</p>
              <p style="font-size: 0.8rem; color: #666;">Seller: ${product.seller}</p>
              <button class="btn btn-primary" onclick="contactSeller('${product.seller}', '${product.name}')">Contact Seller</button>
            </div>
          `;
          productsGrid.appendChild(productCard);
        });
      }

      // Weather API simulation
      function updateWeatherInfo() {
        const weatherInfo = {
          current: "Partly cloudy, 28°C",
          tomorrow: "Light rain expected, 25°C",
          tip: "Good time for transplanting rice seedlings"
        };
        
        const weatherCard = document.querySelector('#agri-info .feature-card');
        if (weatherCard) {
          console.log('Weather updated:', weatherInfo);
        }
      }

      // Market prices simulation
      function updateMarketPrices() {
        const prices = {
          wheat: "₹2,145/quintal",
          rice: "₹1,940/quintal",
          onion: "₹3,200/quintal",
          potato: "₹1,850/quintal"
        };
        
        console.log('Market prices updated:', prices);
      }

      // Initialize the application
      document.addEventListener('DOMContentLoaded', function() {
        console.log('Smart Farmer Website Loaded');
        updateWeatherInfo();
        updateMarketPrices();
        
        if (document.getElementById('home')) {
          showPage('home');
          // Check if we need to show welcome popup
          checkForWelcomePopup();
        }
      });

      // Mobile menu functionality
      function toggleMobileMenu() {
        const navLinks = document.querySelector('.nav-links');
        navLinks.classList.toggle('mobile-active');
      }

      // State persistence helpers
      function loadState() {
        try {
          const savedUser = localStorage.getItem(STORAGE_KEYS.user);
          if (savedUser) currentUser = JSON.parse(savedUser);
        } catch (e) {}
        try {
          const savedProducts = localStorage.getItem(STORAGE_KEYS.products);
          if (savedProducts) {
            const parsed = JSON.parse(savedProducts);
            if (Array.isArray(parsed) && parsed.length > 0) {
              products = parsed;
            }
          }
        } catch (e) {}
      }

      function saveUser() {
        try { localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(currentUser)); } catch (e) {}
      }

      function saveProducts() {
        try { localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products)); } catch (e) {}
      }

      // Navigation helpers for multi-page setup
      function isInPagesDir() {
        return window.location.pathname.indexOf('/pages/') !== -1;
      }

      function navigateToPage(pageFile) {
        const prefix = isInPagesDir() ? '' : 'pages/';
        window.location.href = prefix + pageFile;
      }

      function goHome(showWelcome = false) {
        const prefix = isInPagesDir() ? '../' : '';
        const url = prefix + 'index.html' + (showWelcome ? '?welcome=true' : '');
        window.location.href = url;
      }

      // Welcome Popup Functions
      function showWelcomePopup(userName) {
        const popup = document.getElementById('welcome-popup');
        const welcomeUsername = document.getElementById('welcome-username');
        
        if (popup && welcomeUsername) {
          // Set the username in the popup
          welcomeUsername.textContent = userName;
          
          // Show the popup with animation
          popup.classList.remove('hidden');
          
          // Use setTimeout to ensure the element is rendered before adding the show class
          setTimeout(() => {
            popup.classList.add('show');
          }, 10);
        }
      }

      function closeWelcomePopup() {
        const popup = document.getElementById('welcome-popup');
        
        if (popup) {
          // Remove show class to trigger fade out animation
          popup.classList.remove('show');
          
          // After animation completes, hide the element
          setTimeout(() => {
            popup.classList.add('hidden');
          }, 300); // Match the CSS transition duration
        }
      }

      // Check if user just logged in and show welcome popup on home page
      function checkForWelcomePopup() {
        const urlParams = new URLSearchParams(window.location.search);
        const justLoggedIn = urlParams.get('welcome');
        
        if (justLoggedIn === 'true' && currentUser) {
          // Show welcome popup after a brief delay
          setTimeout(() => {
            showWelcomePopup(currentUser.name);
          }, 500);
          
          // Clean up URL parameter
          window.history.replaceState({}, document.title, window.location.pathname);
        }
      }

      // Add real-time validation for input fields
      function addRealTimeValidation() {
        // Login form real-time validation
        const loginEmail = document.getElementById('login-email');
        const loginPassword = document.getElementById('login-password');
        
        if (loginEmail) {
          loginEmail.addEventListener('blur', function() {
            const email = this.value.trim();
            if (email && !validateEmail(email)) {
              showValidationError('login-email', 'Please enter a valid email address');
            } else {
              hideValidationError('login-email');
            }
          });
          
          loginEmail.addEventListener('input', function() {
            if (this.value.trim()) {
              hideValidationError('login-email');
            }
          });
        }
        
        if (loginPassword) {
          loginPassword.addEventListener('blur', function() {
            const password = this.value;
            if (password && password.length < 6) {
              showValidationError('login-password', 'Password must be at least 6 characters long');
            } else {
              hideValidationError('login-password');
            }
          });
          
          loginPassword.addEventListener('input', function() {
            if (this.value.length >= 6) {
              hideValidationError('login-password');
            }
          });
        }
        
        // Register form real-time validation
        const registerName = document.getElementById('register-name');
        const registerEmail = document.getElementById('register-email');
        const registerPhone = document.getElementById('register-phone');
        const registerLocation = document.getElementById('register-location');
        const registerPassword = document.getElementById('register-password');
        
        if (registerName) {
          registerName.addEventListener('blur', function() {
            const name = this.value.trim();
            if (name && name.length < 2) {
              showValidationError('register-name', 'Name must be at least 2 characters long');
            } else {
              hideValidationError('register-name');
            }
          });
          
          registerName.addEventListener('input', function() {
            if (this.value.trim().length >= 2) {
              hideValidationError('register-name');
            }
          });
        }
        
        if (registerEmail) {
          registerEmail.addEventListener('blur', function() {
            const email = this.value.trim();
            if (email && !validateEmail(email)) {
              showValidationError('register-email', 'Please enter a valid email address');
            } else {
              hideValidationError('register-email');
            }
          });
          
          registerEmail.addEventListener('input', function() {
            if (this.value.trim() && validateEmail(this.value.trim())) {
              hideValidationError('register-email');
            }
          });
        }
        
        if (registerPhone) {
          registerPhone.addEventListener('blur', function() {
            const phone = this.value.trim();
            if (phone && !/^[\+]?[0-9\s\-\(\)]{10,15}$/.test(phone)) {
              showValidationError('register-phone', 'Please enter a valid phone number');
            } else {
              hideValidationError('register-phone');
            }
          });
          
          registerPhone.addEventListener('input', function() {
            if (this.value.trim() && /^[\+]?[0-9\s\-\(\)]{10,15}$/.test(this.value.trim())) {
              hideValidationError('register-phone');
            }
          });
        }
        
        if (registerLocation) {
          registerLocation.addEventListener('blur', function() {
            const location = this.value.trim();
            if (location && location.length < 3) {
              showValidationError('register-location', 'Location must be at least 3 characters long');
            } else {
              hideValidationError('register-location');
            }
          });
          
          registerLocation.addEventListener('input', function() {
            if (this.value.trim().length >= 3) {
              hideValidationError('register-location');
            }
          });
        }
        
        if (registerPassword) {
          registerPassword.addEventListener('blur', function() {
            const password = this.value;
            if (password && password.length < 8) {
              showValidationError('register-password', 'Password must be at least 8 characters long');
            } else if (password && !validatePassword(password)) {
              showValidationError('register-password', 'Password must contain at least 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character');
            } else {
              hideValidationError('register-password');
            }
          });
          
          registerPassword.addEventListener('input', function() {
            if (this.value.length >= 8 && validatePassword(this.value)) {
              hideValidationError('register-password');
            }
          });
        }
      }

      // Initialize validation when DOM is loaded
      document.addEventListener('DOMContentLoaded', () => {
        addRealTimeValidation();
        checkForNewUserWelcome();
        
        // Auto-populate profile if on profile page and user is logged in
        if (window.location.pathname.includes('profile.html') && currentUser) {
          updateProfile();
        }
      });
      
      // Check if user just registered and show welcome message on login page
      function checkForNewUserWelcome() {
        const urlParams = new URLSearchParams(window.location.search);
        const isNewUser = urlParams.get('newuser');
        
        if (isNewUser === 'true') {
          const welcomeMessage = document.getElementById('new-user-welcome');
          if (welcomeMessage) {
            welcomeMessage.classList.remove('hidden');
            
            // Scroll to the message to ensure it's visible
            setTimeout(() => {
              welcomeMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 100);
          }
          
          // Clean up URL parameter
          window.history.replaceState({}, document.title, window.location.pathname);
        }
      }
      
      // Enhanced login with welcome animation
      function performLogin(userData) {
        currentUser = userData;
        saveUser();
        updateProfile();
        updateNavigation();
        
        // Redirect to home with welcome parameter
        goHome(true);
      }
      
      // Enhanced registration - save user data but don't auto-login
      function performRegistration(userData) {
        // Save the registered user data to localStorage for future login
        try {
          let registeredUsers = JSON.parse(localStorage.getItem('sf_registeredUsers') || '[]');
          // Check if user already exists
          const existingUser = registeredUsers.find(user => user.email === userData.email);
          if (!existingUser) {
            registeredUsers.push(userData);
            localStorage.setItem('sf_registeredUsers', JSON.stringify(registeredUsers));
          }
        } catch (e) {
          console.error('Error saving user data:', e);
        }
        
        // Show success popup instead of auto-login
        showRegistrationSuccessPopup(userData.name);
      }
      
      // Registration Success Popup Functions
      function showRegistrationSuccessPopup(userName) {
        const popup = document.getElementById('registration-success-popup');
        const successUsername = document.getElementById('success-username');
        
        if (popup && successUsername) {
          // Set the username in the popup
          successUsername.textContent = userName;
          
          // Show the popup with animation
          popup.classList.remove('hidden');
          
          // Use setTimeout to ensure the element is rendered before adding the show class
          setTimeout(() => {
            popup.classList.add('show');
          }, 10);
        }
      }
      
      function redirectToLogin() {
        const popup = document.getElementById('registration-success-popup');
        
        if (popup) {
          // Remove show class to trigger fade out animation
          popup.classList.remove('show');
          
          // After animation completes, redirect to login
          setTimeout(() => {
            popup.classList.add('hidden');
            // Redirect to login page with success parameter
            window.location.href = 'login.html?newuser=true';
          }, 300); // Match the CSS transition duration
        } else {
          // Fallback direct redirect
          window.location.href = 'login.html?newuser=true';
        }
      }
      
      // Password Toggle Functionality with Font Awesome Icons
      function togglePassword(inputId, toggleElement) {
        const passwordInput = document.getElementById(inputId);
        const eyeIcon = toggleElement.querySelector('i');
        
        if (passwordInput && eyeIcon) {
          if (passwordInput.type === 'password') {
            // Show password
            passwordInput.type = 'text';
            eyeIcon.className = 'fas fa-eye-slash';
            toggleElement.classList.add('active');
            toggleElement.title = 'Hide password';
          } else {
            // Hide password
            passwordInput.type = 'password';
            eyeIcon.className = 'fas fa-eye';
            toggleElement.classList.remove('active');
            toggleElement.title = 'Show password';
          }
        }
      }
      
      // Initialize password toggle functionality
      document.addEventListener('DOMContentLoaded', () => {
        // Set initial tooltips and accessibility for password toggle buttons
        const passwordToggles = document.querySelectorAll('.password-toggle');
        passwordToggles.forEach(toggle => {
          toggle.title = 'Show password';
          toggle.setAttribute('aria-label', 'Toggle password visibility');
          toggle.setAttribute('role', 'button');
          toggle.setAttribute('tabindex', '0');
          
          // Add keyboard support
          toggle.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              const inputId = this.parentElement.querySelector('input').id;
              togglePassword(inputId, this);
            }
          });
        });
      });
