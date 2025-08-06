// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu functionality
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links li');
    
    // Enhanced mobile menu toggle with animations
    hamburger.addEventListener('click', () => {
        // Toggle active class on nav links
        navLinks.classList.toggle('active');
        
        // Hamburger animation
        hamburger.classList.toggle('toggle');
        
        // Animate nav items when menu opens
        if (navLinks.classList.contains('active')) {
            navLinksItems.forEach((item, index) => {
                // Stagger the animation delay for each item
                item.style.animation = `fadeInDown 0.3s ease forwards ${index / 7 + 0.1}s`;
            });
        } else {
            // Reset animation when closing
            navLinksItems.forEach((item, index) => {
                item.style.animation = 'none';
            });
        }
    });
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('toggle');
            
            // Reset animation
            navLinksItems.forEach((item) => {
                item.style.animation = 'none';
            });
        });
    });
    
    // Scroll animations for sections
    const sections = document.querySelectorAll('section');
    
    // Create observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Stop observing after animation
            }
        });
    }, observerOptions);
    
    // Observe all sections
    sections.forEach(section => {
        observer.observe(section);
    });
    
    // Add animation classes to sections for initial hidden state
    sections.forEach(section => {
        section.classList.add('animate-section');
    });
    
    // Special offer card animations
    const offerCards = document.querySelectorAll('.offer-card');
    
    offerCards.forEach(card => {
        // Add hover effect
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.3)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)';
        });
    });
    
    // Button hover effects
    const buttons = document.querySelectorAll('button');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // "Make Your Choice" button animation
    const chooseButton = document.getElementById('choose-button');
    
    if (chooseButton) {
        chooseButton.addEventListener('click', function() {
            // Add pulse animation
            this.classList.add('pulse');
            
            // Remove class after animation completes
            setTimeout(() => {
                this.classList.remove('pulse');
            }, 600);
            
            // Scroll to special offer section
            const specialOfferSection = document.querySelector('.special-offer');
            if (specialOfferSection) {
                specialOfferSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
    
    // Order button functionality
    const orderButtons = document.querySelectorAll('.order-btn');
    
    orderButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Get the product name
            const card = this.closest('.offer-card');
            const productName = card ? card.querySelector('h3').textContent : 'this product';
            
            // Add visual feedback
            this.textContent = 'Added!';
            this.style.backgroundColor = '#8FBC8F';
            
            // Reset after delay
            setTimeout(() => {
                this.textContent = 'Order Now';
                this.style.backgroundColor = '#432818';
            }, 2000);
            
            // Show alert (in a real app, this might add to a cart)
            alert(`Added ${productName} to your order!`);
        });
    });
    
    // Subscribe form animation
    const subscribeForm = document.querySelector('.subscribe form');
    const emailInput = document.querySelector('.subscribe form input');
    
    if (subscribeForm) {
        emailInput.addEventListener('focus', function() {
            subscribeForm.style.transform = 'scale(1.02)';
        });
        
        emailInput.addEventListener('blur', function() {
            subscribeForm.style.transform = 'scale(1)';
        });
        
        // Form submission
        subscribeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = emailInput.value;
            
            if (email) {
                // Visual feedback
                const button = this.querySelector('button');
                const originalText = button.textContent;
                button.textContent = 'Subscribed!';
                button.style.backgroundColor = '#8FBC8F';
                
                // Reset after delay
                setTimeout(() => {
                    button.textContent = originalText;
                    button.style.backgroundColor = '#432818';
                    emailInput.value = '';
                }, 2000);
                
                // Show confirmation
                alert(`Thank you for subscribing with ${email}! You'll receive our newsletter soon.`);
            }
        });
    }
    
    // Add scroll to top button
    const scrollToTopButton = document.createElement('button');
    scrollToTopButton.innerHTML = '&uarr;';
    scrollToTopButton.classList.add('scroll-to-top');
    document.body.appendChild(scrollToTopButton);
    
    // Scroll to top button functionality
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollToTopButton.classList.add('visible');
        } else {
            scrollToTopButton.classList.remove('visible');
        }
    });
    
    scrollToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Initialize animations for elements already in view
    setTimeout(() => {
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (sectionTop < windowHeight - 100) {
                section.classList.add('visible');
            }
        });
    }, 100);

    // Coffee search functionality
    const coffeeSearchInput = document.getElementById('coffee-search');
    const coffeeList = document.getElementById('coffee-list');

    if (coffeeSearchInput && coffeeList) {
        coffeeSearchInput.addEventListener('input', () => {
            const filter = coffeeSearchInput.value.toLowerCase();
            const coffeeCards = coffeeList.querySelectorAll('.offer-card');

            coffeeCards.forEach(card => {
                const name = card.getAttribute('data-name').toLowerCase();
                if (name.includes(filter)) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
});
