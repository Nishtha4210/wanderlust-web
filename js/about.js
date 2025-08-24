// About page specific JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Team card interactions
    const teamCards = document.querySelectorAll('.team-card');
    const valueCards = document.querySelectorAll('.bg-white.rounded-2xl');
    const statsItems = document.querySelectorAll('.group');

    // Enhanced hover effects for team cards
    teamCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
            this.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '';
        });
    });

    // Enhanced hover effects for value cards
    valueCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
            this.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '';
        });
    });

    // Stats counter animation
    function animateCounters() {
        statsItems.forEach(item => {
            const counter = item.querySelector('.text-4xl');
            if (counter) {
                const target = parseInt(counter.textContent.replace(/[^\d]/g, ''));
                const duration = 2000; // 2 seconds
                const increment = target / (duration / 16); // 60fps
                let current = 0;
                
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    
                    // Format the number based on the original text
                    if (counter.textContent.includes('K+')) {
                        counter.textContent = Math.floor(current) + 'K+';
                    } else if (counter.textContent.includes('+')) {
                        counter.textContent = Math.floor(current) + '+';
                    } else if (counter.textContent.includes('%')) {
                        counter.textContent = Math.floor(current) + '%';
                    } else {
                        counter.textContent = Math.floor(current);
                    }
                }, 16);
            }
        });
    }

    // Trigger counter animation when stats section is visible
    const statsSection = document.querySelector('.bg-gradient-to-r.from-blue-600');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(statsSection);
    }

    // Parallax effect for hero section
    const heroSection = document.querySelector('.bg-gradient-to-r.from-indigo-600');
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

    // Observe team cards for animation
    teamCards.forEach(card => {
        observer.observe(card);
    });

    // Observe value cards for animation
    valueCards.forEach(card => {
        observer.observe(card);
    });

    // Observe stats items for animation
    statsItems.forEach(item => {
        observer.observe(item);
    });

    // Team member modal functionality
    teamCards.forEach(card => {
        card.addEventListener('click', function() {
            const name = this.querySelector('h3').textContent;
            const role = this.querySelector('p').textContent;
            const bio = this.querySelector('.text-sm').textContent;
            const image = this.querySelector('img').src;
            
            showTeamMemberModal(name, role, bio, image);
        });
    });

    function showTeamMemberModal(name, role, bio, image) {
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4';
        modal.innerHTML = `
            <div class="bg-white rounded-2xl max-w-2xl w-full max-h-full overflow-y-auto">
                <div class="p-8">
                    <div class="text-center mb-8">
                        <img src="${image}" alt="${name}" class="w-32 h-32 rounded-full mx-auto mb-6 object-cover">
                        <h2 class="text-3xl font-playfair font-bold text-gray-900 mb-2">${name}</h2>
                        <p class="text-xl text-blue-600 font-medium">${role}</p>
                    </div>
                    <p class="text-gray-600 text-lg leading-relaxed mb-8">${bio}</p>
                    
                    <div class="bg-gray-50 p-6 rounded-xl mb-8">
                        <h3 class="text-lg font-semibold text-gray-900 mb-4">Professional Background</h3>
                        <ul class="space-y-2 text-gray-600">
                            <li class="flex items-center">
                                <svg class="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                                </svg>
                                Extensive experience in the travel industry
                            </li>
                            <li class="flex items-center">
                                <svg class="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                                </svg>
                                Passionate about creating authentic experiences
                            </li>
                            <li class="flex items-center">
                                <svg class="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                                </svg>
                                Committed to customer satisfaction
                            </li>
                        </ul>
                    </div>
                    
                    <div class="flex justify-center">
                        <button class="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300">
                            Close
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

    // Enhanced button interactions
    document.querySelectorAll('button, a').forEach(element => {
        if (element.tagName === 'BUTTON' || element.tagName === 'A') {
            element.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.05)';
            });
            
            element.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
            });
            
            if (element.tagName === 'BUTTON') {
                element.addEventListener('mousedown', function() {
                    this.style.transform = 'scale(0.95)';
                });
                
                element.addEventListener('mouseup', function() {
                    this.style.transform = 'scale(1.05)';
                });
            }
        }
    });

    // Timeline animation for company story
    const storySection = document.querySelector('.grid.grid-cols-1.lg\\:grid-cols-2');
    if (storySection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.3 });
        
        // Add initial styles
        storySection.style.opacity = '0';
        storySection.style.transform = 'translateY(30px)';
        storySection.style.transition = 'all 0.8s ease-out';
        
        observer.observe(storySection);
    }

    // Console message for about page
    console.log('%c🏢 Welcome to About Us Page! 🏢', 'color: #4f46e5; font-size: 16px; font-weight: bold;');
    console.log('%cLearn about our team, values, and the story behind Wanderlust', 'color: #6b7280; font-size: 14px;');
});
