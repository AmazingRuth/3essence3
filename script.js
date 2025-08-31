
        // =============================
        // MOBILE NAVIGATION TOGGLE
        // =============================
        const menuToggle = document.getElementById('menuToggle');
        const navLinks = document.getElementById('navLinks');

        // Toggle mobile menu visibility
        menuToggle.addEventListener('click', () => {
            const isActive = navLinks.classList.contains('active');
            navLinks.classList.toggle('active');
            
            // Update ARIA attribute for accessibility
            menuToggle.setAttribute('aria-expanded', !isActive);
            
            // Animate hamburger menu icon
            menuToggle.classList.toggle('active');
        });

        // Close mobile menu when clicking on navigation links
        navLinks.addEventListener('click', (e) => {
            if (e.target.tagName === 'A') {
                navLinks.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.classList.remove('active');
            }
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
                navLinks.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.classList.remove('active');
            }
        });

        // =============================
        // FORM VALIDATION AND WHATSAPP INTEGRATION
        // =============================
        const contactForm = document.getElementById('contactForm');
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');
        const submitBtn = document.getElementById('submitBtn');

        // Email validation regular expression
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Function to display error messages
        function showError(inputElement, errorElement, message) {
            errorElement.textContent = message;
            errorElement.style.display = 'block';
            inputElement.classList.add('invalid');
            inputElement.setAttribute('aria-invalid', 'true');
        }

        // Function to clear error messages
        function clearError(inputElement, errorElement) {
            errorElement.style.display = 'none';
            inputElement.classList.remove('invalid');
            inputElement.setAttribute('aria-invalid', 'false');
        }

        // Real-time validation for name field
        nameInput.addEventListener('input', () => {
            const nameError = document.getElementById('nameError');
            if (nameInput.value.trim().length > 0) {
                clearError(nameInput, nameError);
            }
        });

        // Real-time validation for email field
        emailInput.addEventListener('input', () => {
            const emailError = document.getElementById('emailError');
            if (emailRegex.test(emailInput.value.trim())) {
                clearError(emailInput, emailError);
            }
        });

        // Real-time validation for message field
        messageInput.addEventListener('input', () => {
            const messageError = document.getElementById('messageError');
            if (messageInput.value.trim().length > 0) {
                clearError(messageInput, messageError);
            }
        });

        // Form submission handler
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isFormValid = true;
            
            // Validate name field
            const nameError = document.getElementById('nameError');
            if (nameInput.value.trim().length === 0) {
                showError(nameInput, nameError, 'Please enter your full name');
                isFormValid = false;
            } else if (nameInput.value.trim().length < 2) {
                showError(nameInput, nameError, 'Name must be at least 2 characters long');
                isFormValid = false;
            } else {
                clearError(nameInput, nameError);
            }

            // Validate email field
            const emailError = document.getElementById('emailError');
            if (emailInput.value.trim().length === 0) {
                showError(emailInput, emailError, 'Please enter your email address');
                isFormValid = false;
            } else if (!emailRegex.test(emailInput.value.trim())) {
                showError(emailInput, emailError, 'Please enter a valid email address');
                isFormValid = false;
            } else {
                clearError(emailInput, emailError);
            }

            // Validate message field
            const messageError = document.getElementById('messageError');
            if (messageInput.value.trim().length === 0) {
                showError(messageInput, messageError, 'Please enter your message');
                isFormValid = false;
            } else if (messageInput.value.trim().length < 10) {
                showError(messageInput, messageError, 'Message must be at least 10 characters long');
                isFormValid = false;
            } else {
                clearError(messageInput, messageError);
            }

            // If form is valid, proceed with WhatsApp integration
            if (isFormValid) {
                // Disable submit button to prevent double submission
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i> Sending...';

                // Get form data
                const name = nameInput.value.trim();
                const email = emailInput.value.trim();
                const message = messageInput.value.trim();
                
                // Format message for WhatsApp
                const whatsappMessage = `Hello, my name is ${encodeURIComponent(name)}. My email is ${encodeURIComponent(email)}. ${encodeURIComponent(message)}`;
                
                // WhatsApp API URL with the specified phone number
                const whatsappUrl = `https://wa.me/2348119376334?text=${whatsappMessage}`;
                
                // Open WhatsApp in a new tab
                window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
                
                // Reset form and button after successful submission
                setTimeout(() => {
                    contactForm.reset();
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<i class="fab fa-whatsapp" aria-hidden="true"></i> Send Message via WhatsApp';
                    
                    // Show success message
                    alert('Thank you for your message! WhatsApp has been opened with your message ready to send to 3Essence Bakery.');
                }, 1500);
            } else {
                // Focus on the first invalid field
                const firstInvalidField = contactForm.querySelector('.invalid');
                if (firstInvalidField) {
                    firstInvalidField.focus();
                }
            }
        });

        // =============================
        // SMOOTH SCROLLING FOR NAVIGATION
        // =============================
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const headerHeight = document.querySelector('header').offsetHeight;
                    const targetPosition = target.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // =============================
        // HEADER BACKGROUND CHANGE ON SCROLL
        // =============================
        let lastScrollTop = 0;
        const header = document.querySelector('header');

        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            // Change header background based on scroll position
            if (scrollTop > 100) {
                header.style.background = 'rgba(245, 245, 220, 0.95)';
                header.style.backdropFilter = 'blur(10px)';
            } else {
                header.style.background = 'linear-gradient(135deg, var(--cream) 0%, var(--light-wheat) 100%)';
                header.style.backdropFilter = 'none';
            }

            // Optional: Hide/show header on scroll (uncomment if desired)
            /*
            if (scrollTop > lastScrollTop && scrollTop > 200) {
                header.style.transform = 'translateY(-100%)';
            } else {
                header.style.transform = 'translateY(0)';
            }
            */
            
            lastScrollTop = scrollTop;
        });

        // =============================
        // IMAGE LOADING OPTIMIZATION
        // =============================
        // Add loading animation for images
        document.querySelectorAll('img').forEach(img => {
            img.addEventListener('load', () => {
                img.style.opacity = '1';
            });
            
            // Set initial opacity and add transition
            img.style.opacity = '0';
            img.style.transition = 'opacity 0.5s ease';
            
            // If image is already loaded (cached), show it immediately
            if (img.complete) {
                img.style.opacity = '1';
            }
        });

        // =============================
        // ACCESSIBILITY ENHANCEMENTS
        // =============================
        
        // Handle keyboard navigation for mobile menu
        menuToggle.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                menuToggle.click();
            }
        });

        // Trap focus within mobile menu when open
        navLinks.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.focus();
            }
        });

        // =============================
        // PERFORMANCE OPTIMIZATIONS
        // =============================
        
        // Debounce scroll events for better performance
        function debounce(func, wait) {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
        }

        // Apply debounced scroll handler
        const debouncedScrollHandler = debounce(() => {
            // Any additional scroll-based functionality can go here
        }, 100);

        window.addEventListener('scroll', debouncedScrollHandler);

        // =============================
        // INTERSECTION OBSERVER FOR ANIMATIONS
        // =============================
        
        // Add scroll-triggered animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
                }
            });
        }, observerOptions);

        // Observe menu items for scroll animations
        document.querySelectorAll('.menu-item').forEach(item => {
            observer.observe(item);
        });

        // =============================
        // ERROR HANDLING AND FALLBACKS
        // =============================
        
        // Global error handler for WhatsApp functionality
        window.addEventListener('error', (e) => {
            console.error('An error occurred:', e.error);
            
            // If there's an issue with WhatsApp, provide fallback
            if (e.error.message && e.error.message.includes('whatsapp')) {
                alert('There was an issue opening WhatsApp. Please contact us directly at +2348119376334');
            }
        });

        // Check if WhatsApp is available (mobile devices)
        function isWhatsAppAvailable() {
            return /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        }

        // Enhance submit button text based on device
        if (!isWhatsAppAvailable()) {
            submitBtn.innerHTML = '<i class="fab fa-whatsapp" aria-hidden="true"></i> Open WhatsApp Web';
        }

        // =============================
        // PAGE LOAD COMPLETION
        // =============================
        
        // Remove any loading states once page is fully loaded
        window.addEventListener('load', () => {
            document.body.classList.add('loaded');
            
            // Announce to screen readers that page has loaded
            const announcement = document.createElement('div');
            announcement.setAttribute('aria-live', 'polite');
            announcement.setAttribute('aria-atomic', 'true');
            announcement.style.position = 'absolute';
            announcement.style.left = '-10000px';
            announcement.textContent = '3Essence Bakery website has loaded successfully';
            document.body.appendChild(announcement);
            
            // Remove the announcement after screen readers have time to read it
            setTimeout(() => {
                document.body.removeChild(announcement);
            }, 1000);
        });

        // =============================
        // CONSOLE MESSAGE FOR DEVELOPERS
        // =============================
        console.log('%c🥖 Welcome to 3Essence Bakery! 🥐', 'color: #8b4513; font-size: 16px; font-weight: bold;');
        console.log('%cThis website was crafted with love, just like our baked goods!', 'color: #daa520; font-size: 12px;');
    