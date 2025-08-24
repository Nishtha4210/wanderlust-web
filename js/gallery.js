// Gallery page specific JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Gallery filtering functionality
    const filterButtons = document.querySelectorAll('.gallery-filter');
    const galleryItems = document.querySelectorAll('.gallery-item');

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

            // Filter gallery items
            galleryItems.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.style.display = 'block';
                    item.classList.add('animate-scale-in');
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // Lightbox functionality
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const image = this.querySelector('img');
            openLightbox(image.src, image.alt);
        });
    });

    function openLightbox(src, alt) {
        const lightbox = document.createElement('div');
        lightbox.className = 'fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4';
        lightbox.innerHTML = `
            <div class="relative max-w-6xl w-full max-h-full">
                <img src="${src}" alt="${alt}" class="w-full h-auto max-h-full object-contain rounded-lg">
                <button class="absolute top-4 right-4 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full transition-colors duration-300">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
                <div class="absolute bottom-4 left-4 bg-white/90 text-gray-800 px-4 py-2 rounded-lg">
                    <p class="font-medium">${alt}</p>
                </div>
                <div class="absolute top-1/2 left-4 transform -translate-y-1/2">
                    <button class="lightbox-nav bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full transition-colors duration-300" data-direction="prev">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
                        </svg>
                    </button>
                </div>
                <div class="absolute top-1/2 right-4 transform -translate-y-1/2">
                    <button class="lightbox-nav bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full transition-colors duration-300" data-direction="next">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                        </svg>
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(lightbox);
        
        // Store current image info for navigation
        lightbox.currentImageSrc = src;
        lightbox.currentImageAlt = alt;
        
        // Close lightbox functionality
        const closeButton = lightbox.querySelector('button');
        closeButton.addEventListener('click', () => {
            lightbox.remove();
        });
        
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.remove();
            }
        });
        
        // Navigation functionality
        const prevButton = lightbox.querySelector('[data-direction="prev"]');
        const nextButton = lightbox.querySelector('[data-direction="next"]');
        
        if (prevButton && nextButton) {
            prevButton.addEventListener('click', () => navigateImage(lightbox, 'prev'));
            nextButton.addEventListener('click', () => navigateImage(lightbox, 'next'));
        }
        
        // Close on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                lightbox.remove();
            } else if (e.key === 'ArrowLeft') {
                navigateImage(lightbox, 'prev');
            } else if (e.key === 'ArrowRight') {
                navigateImage(lightbox, 'next');
            }
        });
    }

    // Navigate between images in lightbox
    function navigateImage(lightbox, direction) {
        const currentSrc = lightbox.currentImageSrc;
        const visibleItems = Array.from(galleryItems).filter(item => 
            item.style.display !== 'none'
        );
        
        let currentIndex = visibleItems.findIndex(item => 
            item.querySelector('img').src === currentSrc
        );
        
        if (direction === 'prev') {
            currentIndex = currentIndex > 0 ? currentIndex - 1 : visibleItems.length - 1;
        } else {
            currentIndex = currentIndex < visibleItems.length - 1 ? currentIndex + 1 : 0;
        }
        
        const newImage = visibleItems[currentIndex].querySelector('img');
        lightbox.currentImageSrc = newImage.src;
        lightbox.currentImageAlt = newImage.alt;
        
        // Update lightbox content
        const lightboxImg = lightbox.querySelector('img');
        const lightboxAlt = lightbox.querySelector('.bg-white\\/90 p');
        
        lightboxImg.src = newImage.src;
        lightboxImg.alt = newImage.alt;
        lightboxAlt.textContent = newImage.alt;
        
        // Add transition effect
        lightboxImg.style.opacity = '0';
        setTimeout(() => {
            lightboxImg.style.opacity = '1';
        }, 150);
    }

    // Enhanced hover effects for gallery items
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
            this.style.zIndex = '10';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.zIndex = '1';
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

    // Observe gallery items for animation
    galleryItems.forEach(item => {
        observer.observe(item);
    });

    // Observe filter buttons for animation
    filterButtons.forEach(button => {
        observer.observe(button);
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

    // Image lazy loading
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

    // Observe all gallery images for lazy loading
    document.querySelectorAll('.gallery-item img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });

    // Fullscreen functionality for lightbox
    function toggleFullscreen(lightbox) {
        if (!document.fullscreenElement) {
            lightbox.requestFullscreen().catch(err => {
                console.log(`Error attempting to enable fullscreen: ${err.message}`);
            });
        } else {
            document.exitFullscreen();
        }
    }

    // Add fullscreen button to lightbox (optional)
    function addFullscreenButton(lightbox) {
        const fullscreenBtn = document.createElement('button');
        fullscreenBtn.className = 'absolute top-4 left-4 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full transition-colors duration-300';
        fullscreenBtn.innerHTML = `
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"></path>
            </svg>
        `;
        
        fullscreenBtn.addEventListener('click', () => toggleFullscreen(lightbox));
        lightbox.querySelector('.relative').appendChild(fullscreenBtn);
    }

    // Console message for gallery page
    console.log('%c📸 Welcome to Photo Gallery! 📸', 'color: #8b5cf6; font-size: 16px; font-weight: bold;');
    console.log('%cBrowse through stunning travel photography and get inspired for your next adventure', 'color: #6b7280; font-size: 14px;');
});
