// Packages page specific JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Package card interactions
    const packageCards = document.querySelectorAll('.package-card');
    const categoryButtons = document.querySelectorAll('.bg-white.rounded-2xl button');

    // Enhanced hover effects for package cards
    packageCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
            this.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '';
        });
    });

    // Category button interactions
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.closest('.bg-white.rounded-2xl').querySelector('h3').textContent;
            showCategoryPackages(category);
        });
    });

    // View Details button functionality
    packageCards.forEach(card => {
        const viewButton = card.querySelector('button');
        if (viewButton && viewButton.textContent.includes('View Details')) {
            viewButton.addEventListener('click', function() {
                showPackageDetails(card);
            });
        }
    });

    // Package details modal
    function showPackageDetails(card) {
        const title = card.querySelector('h3').textContent;
        const description = card.querySelector('p').textContent;
        const image = card.querySelector('img').src;
        const price = card.querySelector('.bg-blue-600').textContent;
        const duration = card.querySelector('.text-sm').textContent;
        const location = card.querySelectorAll('.text-sm')[1].textContent;

        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4';
        modal.innerHTML = `
            <div class="bg-white rounded-2xl max-w-4xl w-full max-h-full overflow-y-auto">
                <div class="relative">
                    <img src="${image}" alt="${title}" class="w-full h-64 object-cover rounded-t-2xl">
                    <button class="absolute top-4 right-4 bg-white/90 hover:bg-white text-gray-800 p-2 rounded-full transition-colors duration-300">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                    <div class="absolute bottom-4 left-4">
                        <span class="bg-blue-600 text-white px-4 py-2 rounded-full text-lg font-bold">${price}</span>
                    </div>
                </div>
                <div class="p-8">
                    <h2 class="text-3xl font-playfair font-bold text-gray-900 mb-2">${title}</h2>
                    <p class="text-gray-600 mb-6 text-lg leading-relaxed">${description}</p>
                    
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div class="bg-gray-50 p-6 rounded-xl">
                            <h3 class="font-semibold text-gray-900 mb-3">Duration</h3>
                            <p class="text-gray-600">${duration}</p>
                        </div>
                        <div class="bg-gray-50 p-6 rounded-xl">
                            <h3 class="font-semibold text-gray-900 mb-3">Destination</h3>
                            <p class="text-gray-600">${location}</p>
                        </div>
                        <div class="bg-gray-50 p-6 rounded-xl">
                            <h3 class="font-semibold text-gray-900 mb-3">Price</h3>
                            <p class="text-gray-600">${price}</p>
                        </div>
                    </div>
                    
                    <div class="mb-8">
                        <h3 class="text-xl font-semibold text-gray-900 mb-4">What's Included</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div class="flex items-center">
                                <svg class="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                                </svg>
                                <span>Accommodation</span>
                            </div>
                            <div class="flex items-center">
                                <svg class="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                                </svg>
                                <span>Transportation</span>
                            </div>
                            <div class="flex items-center">
                                <svg class="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                                </svg>
                                <span>Guided Tours</span>
                            </div>
                            <div class="flex items-center">
                                <svg class="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                                </svg>
                                <span>24/7 Support</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="flex flex-col sm:flex-row gap-4">
                        <button class="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105">
                            Book This Package
                        </button>
                        <button class="bg-transparent border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300">
                            Download Itinerary
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Close modal functionality
        const closeButton = modal.querySelector('button');
        closeButton.addEventListener('click', () => {
            modal.remove();
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
        
        // Close on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                modal.remove();
            }
        });
    }

    // Category package filtering
    function showCategoryPackages(category) {
        // This would typically filter packages by category
        // For now, we'll show a notification
        showNotification(`Showing ${category} packages`);
        
        // Add animation to category cards
        const categoryCards = document.querySelectorAll('.bg-white.rounded-2xl');
        categoryCards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('animate-scale-in');
            }, index * 100);
        });
    }

    // Notification system
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'fixed top-20 right-4 bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300';
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Slide in
        setTimeout(() => {
            notification.classList.remove('translate-x-full');
        }, 100);
        
        // Slide out and remove
        setTimeout(() => {
            notification.classList.add('translate-x-full');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }

    // Enhanced button interactions
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
        
        button.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        button.addEventListener('mouseup', function() {
            this.style.transform = 'scale(1.05)';
        });
    });

    // Category card hover effects
    document.querySelectorAll('.bg-white.rounded-2xl').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
            this.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '';
        });
    });

    // Parallax effect for hero section
    const heroSection = document.querySelector('.bg-gradient-to-r');
    if (heroSection) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.3;
            heroSection.style.transform = `translateY(${rate}px)`;
        });
    }

    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe package cards for animation
    packageCards.forEach(card => {
        observer.observe(card);
    });

    // Observe category cards for animation
    document.querySelectorAll('.bg-white.rounded-2xl').forEach(card => {
        observer.observe(card);
    });

    // Newsletter form enhancement
    const newsletterForm = document.querySelector('footer form');
    if (newsletterForm) {
        const emailInput = newsletterForm.querySelector('input[type="email"]');
        const submitBtn = newsletterForm.querySelector('button');
        
        if (emailInput && submitBtn) {
            emailInput.addEventListener('input', function() {
                if (this.value.length > 0) {
                    submitBtn.classList.add('bg-blue-700');
                    submitBtn.classList.remove('bg-blue-600');
                } else {
                    submitBtn.classList.remove('bg-blue-700');
                    submitBtn.classList.add('bg-blue-600');
                }
            });
            
            newsletterForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Add loading state
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<div class="loading-spinner"></div>';
                submitBtn.disabled = true;
                
                // Simulate form submission
                setTimeout(() => {
                    submitBtn.innerHTML = '✓ Subscribed!';
                    submitBtn.classList.add('bg-green-600');
                    
                    setTimeout(() => {
                        submitBtn.innerHTML = originalText;
                        submitBtn.disabled = false;
                        submitBtn.classList.remove('bg-green-600');
                        newsletterForm.reset();
                    }, 2000);
                }, 1500);
            });
        }
    }

    // Price formatting and currency conversion (placeholder)
    function formatPrice(price, currency = 'USD') {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: currency
        }).format(price);
    }

    // Package comparison functionality (placeholder)
    function comparePackages() {
        // This would allow users to compare multiple packages
        showNotification('Package comparison feature coming soon!');
    }

    // Wishlist functionality (placeholder)
    function addToWishlist(packageId) {
        // This would add packages to a wishlist
        showNotification('Added to wishlist!');
    }

    // Console message for packages page
    console.log('%c🎒 Welcome to Travel Packages Page! 🎒', 'color: #3b82f6; font-size: 16px; font-weight: bold;');
    console.log('%cExplore our curated travel experiences and find your perfect adventure', 'color: #6b7280; font-size: 14px;');
});
