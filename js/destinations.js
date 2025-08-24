// Destinations page specific JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Filter functionality
    const filterButtons = document.querySelectorAll('.filter-btn');
    const destinationCards = document.querySelectorAll('.destination-card');
    const searchInput = document.getElementById('destination-search');

    // Filter by category
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.dataset.filter;
            
            // Update active button
            filterButtons.forEach(btn => {
                btn.classList.remove('active', 'bg-blue-600', 'text-white');
                btn.classList.add('bg-white', 'text-gray-700');
            });
            this.classList.add('active', 'bg-blue-600', 'text-white');
            this.classList.remove('bg-white', 'text-gray-700');

            // Filter destinations
            destinationCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.style.display = 'block';
                    card.classList.add('animate-scale-in');
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            
            destinationCards.forEach(card => {
                const title = card.querySelector('h3').textContent.toLowerCase();
                const location = card.querySelector('p').textContent.toLowerCase();
                const description = card.querySelector('.p-6 p').textContent.toLowerCase();
                
                if (title.includes(searchTerm) || location.includes(searchTerm) || description.includes(searchTerm)) {
                    card.style.display = 'block';
                    card.classList.add('animate-scale-in');
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    // Enhanced card interactions
    destinationCards.forEach(card => {
        const viewButton = card.querySelector('button');
        
        if (viewButton) {
            viewButton.addEventListener('click', function() {
                // Add click animation
                this.classList.add('scale-95');
                setTimeout(() => {
                    this.classList.remove('scale-95');
                }, 150);
                
                // Show destination details modal (placeholder)
                showDestinationModal(card);
            });
        }
    });

    // Destination modal functionality
    function showDestinationModal(card) {
        const title = card.querySelector('h3').textContent;
        const location = card.querySelector('p').textContent;
        const description = card.querySelector('.p-6 p').textContent;
        const image = card.querySelector('img').src;
        const category = card.dataset.category;
        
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
                        <span class="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">${category}</span>
                    </div>
                </div>
                <div class="p-8">
                    <h2 class="text-3xl font-playfair font-bold text-gray-900 mb-2">${title}</h2>
                    <p class="text-xl text-blue-600 mb-6">${location}</p>
                    <p class="text-gray-600 mb-8 text-lg leading-relaxed">${description}</p>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                        <div class="bg-gray-50 p-6 rounded-xl">
                            <h3 class="font-semibold text-gray-900 mb-3">Best Time to Visit</h3>
                            <p class="text-gray-600">March to October</p>
                        </div>
                        <div class="bg-gray-50 p-6 rounded-xl">
                            <h3 class="font-semibold text-gray-900 mb-3">Average Temperature</h3>
                            <p class="text-gray-600">22°C - 28°C</p>
                        </div>
                        <div class="bg-gray-50 p-6 rounded-xl">
                            <h3 class="font-semibold text-gray-900 mb-3">Language</h3>
                            <p class="text-gray-600">English, Local</p>
                        </div>
                        <div class="bg-gray-50 p-6 rounded-xl">
                            <h3 class="font-semibold text-gray-900 mb-3">Currency</h3>
                            <p class="text-gray-600">USD, Local</p>
                        </div>
                    </div>
                    
                    <div class="flex flex-col sm:flex-row gap-4">
                        <button class="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105">
                            Book This Destination
                        </button>
                        <button class="bg-transparent border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300">
                            View Packages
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

    // Lazy loading for images
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.remove('opacity-0');
                    imageObserver.unobserve(img);
                }
            }
        });
    });

    // Observe all destination images
    document.querySelectorAll('.destination-card img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });

    // Smooth scroll to destinations section
    const exploreButton = document.querySelector('a[href="#destinations"]');
    if (exploreButton) {
        exploreButton.addEventListener('click', function(e) {
            e.preventDefault();
            const destinationsSection = document.querySelector('#destinations-grid');
            if (destinationsSection) {
                destinationsSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }

    // Add loading states to buttons
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', function() {
            if (this.textContent.includes('View Details')) {
                this.innerHTML = '<div class="loading-spinner"></div>';
                setTimeout(() => {
                    this.innerHTML = 'View Details';
                }, 1000);
            }
        });
    });

    // Enhanced hover effects for destination cards
    destinationCards.forEach(card => {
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

    // Observe destination cards for animation
    destinationCards.forEach(card => {
        observer.observe(card);
    });

    // Console message for destinations page
    console.log('%c🗺️ Welcome to Destinations Page! 🗺️', 'color: #3b82f6; font-size: 16px; font-weight: bold;');
    console.log('%cFilter and search through amazing destinations around the world', 'color: #6b7280; font-size: 14px;');
});
