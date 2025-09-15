// A single object to hold all functions for better organization
const Portfolio = {

    // --- Core Initialization ---
    init() {
        // Run core setup when the DOM is fully loaded
        document.addEventListener('DOMContentLoaded', () => {
            this.showLoader();
            this.loadTheme();
            this.initNavigation();
            this.addEventHandlers();
            this.trackActiveSection();
            this.addScrollAnimations();
        });

        // Run other setup tasks after the window has fully loaded
        window.addEventListener('load', () => {
            this.hideLoader();
            this.addTypingEffect();
            this.animateSkillBars();
            this.animateStats();
        });

        // Add event listener for window resize to handle mobile menu state
        window.addEventListener('resize', () => this.handleWindowResize());

        // Add other utility features
        this.addParticleEffect();
        this.addCardHoverEffects();
        this.addKeyboardShortcuts();
        this.addLazyLoading();
        this.addSmoothScrolling();
        this.addAccessibilityFeatures();
        this.addPerformanceMonitoring();
    },

    // --- Theme & Accessibility ---
    loadTheme() {
        const savedTheme = localStorage.getItem('theme');
        const body = document.body;
        const themeIcon = document.querySelector('.theme-toggle i');

        if (savedTheme) {
            body.dataset.theme = savedTheme;
            themeIcon.className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
            body.dataset.theme = 'dark';
            themeIcon.className = 'fas fa-sun';
        }
    },

    toggleTheme() {
        const body = document.body;
        const themeIcon = document.querySelector('.theme-toggle i');
        const newTheme = body.dataset.theme === 'dark' ? 'light' : 'dark';

        body.dataset.theme = newTheme;
        themeIcon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        localStorage.setItem('theme', newTheme);
    },

    // --- Navigation & Mobile Sidebar ---
    initNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.activateSection(link.dataset.section);
                // Close the mobile sidebar after a link is clicked
                this.closeMobileSidebar();
            });
        });

        const heroButtons = document.querySelectorAll('.hero-buttons a');
        heroButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = btn.getAttribute('href').substring(1);
                this.activateSection(targetId);
            });
        });
    },

    toggleMobileSidebar() {
        const sidebar = document.querySelector('.sidebar');
  const overlay = document.querySelector('.sidebar-overlay');
  const toggle = document.querySelector('.mobile-toggle');

  sidebar.classList.toggle('active');
  overlay.classList.toggle('active');
  toggle.classList.toggle('active'); // animate hamburger to "X"
    },

    openMobileSidebar() {
        const sidebar = document.querySelector('.sidebar');
        const overlay = document.querySelector('.sidebar-overlay');
        const mobileToggleIcon = document.querySelector('.mobile-toggle i');

        sidebar.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        mobileToggleIcon.className = 'fas fa-times';
    },

  closeMobileSidebar() {
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.querySelector('.sidebar-overlay');
  const toggle = document.querySelector('.mobile-toggle');

  sidebar.classList.remove('active');
  overlay.classList.remove('active');
  toggle.classList.remove('active'); // reset hamburger
},


    handleWindowResize() {
        const sidebar = document.querySelector('.sidebar');
        const overlay = document.querySelector('.sidebar-overlay');
        if (window.innerWidth > 1024 && sidebar.classList.contains('active')) {
            this.closeMobileSidebar();
        }
    },
    
    // Reusable function to handle smooth scrolling and active class
    activateSection(targetId) {
        const sections = document.querySelectorAll('.section');
        const navLinks = document.querySelectorAll('.nav-link');
        
        sections.forEach(s => s.classList.remove('active'));
        navLinks.forEach(nl => nl.classList.remove('active'));
        
        const section = document.getElementById(targetId);
        const link = document.querySelector(`.nav-link[data-section="${targetId}"]`);

        if (section) {
            section.classList.add('active');
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        
        if (link) {
            link.classList.add('active');
        }
    },
    
    // --- Event Listeners ---
    addEventHandlers() {
        document.querySelector('.theme-toggle').addEventListener('click', () => this.toggleTheme());
        document.querySelector('.mobile-toggle').addEventListener('click', () => this.toggleMobileSidebar());
        document.querySelector('.sidebar-overlay').addEventListener('click', () => this.closeMobileSidebar());
        
        // Form submission
        const contactForm = document.getElementById('contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => this.handleSubmit(e));
        }

        // CV download
        const downloadBtn = document.querySelector('.cv-download-btn');
        if (downloadBtn) {
            downloadBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.downloadCV();
            });
        }
    },

    // --- Animations and Effects ---
    addTypingEffect() {
        const nameElement = document.querySelector('.name-highlight');
        if (!nameElement) return;

        const text = nameElement.textContent;
        nameElement.textContent = '';
        nameElement.style.borderRight = '2px solid var(--primary-color)';

        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                nameElement.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                setTimeout(() => {
                    nameElement.style.borderRight = 'none';
                }, 500);
            }
        };
        setTimeout(typeWriter, 1000);
    },

    animateSkillBars() {
        const skillBars = document.querySelectorAll('.skill-progress');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const width = entry.target.dataset.width + '%';
                    entry.target.style.width = width;
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.5
        });
        skillBars.forEach(bar => observer.observe(bar));
    },

    addScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        const elementsToAnimate = document.querySelectorAll(
            '.skill-card, .project-card, .exp-card, .contact-card, .about-text, .hero-visual'
        );
        elementsToAnimate.forEach(el => observer.observe(el));
    },

    animateStats() {
        const statNumbers = document.querySelectorAll('.stat-number');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    const finalValue = target.textContent;
                    const numericValue = parseInt(finalValue);
                    
                    if (!isNaN(numericValue)) {
                        let currentValue = 0;
                        const increment = numericValue / 30;
                        const counter = setInterval(() => {
                            currentValue += increment;
                            if (currentValue >= numericValue) {
                                target.textContent = finalValue;
                                clearInterval(counter);
                            } else {
                                target.textContent = Math.floor(currentValue) + (finalValue.includes('%') ? '%' : '+');
                            }
                        }, 50);
                    }
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.5
        });
        statNumbers.forEach(stat => observer.observe(stat));
    },

    addParticleEffect() {
        const hero = document.querySelector('.hero');
        if (!hero) return;
        const particlesContainer = document.createElement('div');
        particlesContainer.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            overflow: hidden;
            z-index: -1;
        `;
        hero.appendChild(particlesContainer);
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: var(--primary-color);
                border-radius: 50%;
                animation: float-particles ${Math.random() * 4 + 3}s linear infinite;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation-delay: ${Math.random() * 3}s;
                opacity: 0.3;
            `;
            particlesContainer.appendChild(particle);
        }
        const style = document.createElement('style');
        style.textContent = `
            @keyframes float-particles {
                0% { transform: translateY(0px) translateX(0px) rotate(0deg); opacity: 0; }
                10% { opacity: 0.3; }
                90% { opacity: 0.3; }
                100% { transform: translateY(-100px) translateX(50px) rotate(360deg); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    },

    addCardHoverEffects() {
        const cards = document.querySelectorAll('.skill-card, .project-card, .exp-card, .contact-card');
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-5px) scale(1.02)';
            });
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });
    },

    trackActiveSection() {
        const sections = document.querySelectorAll('.section');
        const navLinks = document.querySelectorAll('.nav-link');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const sectionId = entry.target.id;
                    navLinks.forEach(link => link.classList.remove('active'));
                    const activeLink = document.querySelector(`.nav-link[data-section="${sectionId}"]`);
                    if (activeLink) activeLink.classList.add('active');
                }
            });
        }, {
            threshold: 0.6,
            rootMargin: '-100px 0px -50px 0px'
        });
        sections.forEach(section => observer.observe(section));
    },

    addKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeMobileSidebar();
            }
            if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
                e.preventDefault();
                this.downloadCV();
            }
        });
    },

    addLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });
        images.forEach(img => imageObserver.observe(img));
    },

    addSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    },
    
    showLoader() {
        const loader = document.createElement('div');
        loader.id = 'page-loader';
        loader.innerHTML = `
            <div class="loader-content">
                <div class="loader-spinner"></div>
                <p>Loading Portfolio...</p>
            </div>
        `;
        loader.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: var(--bg-primary);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            transition: opacity 0.5s ease;
        `;
        const loaderContent = `
            <style id="loader-style">
                .loader-content { text-align: center; }
                .loader-spinner {
                    width: 50px; height: 50px;
                    border: 3px solid var(--border-color);
                    border-top: 3px solid var(--primary-color);
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                    margin: 0 auto 1rem;
                }
                .loader-content p { color: var(--text-secondary); font-weight: 500; }
                @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
            </style>
        `;
        document.head.insertAdjacentHTML('beforeend', loaderContent);
        document.body.appendChild(loader);
    },

    hideLoader() {
        const loader = document.getElementById('page-loader');
        const loaderStyle = document.getElementById('loader-style');
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.remove();
                if (loaderStyle) {
                    loaderStyle.remove();
                }
            }, 500);
        }
    },

    addAccessibilityFeatures() {
        const skipLink = document.createElement('a');
        skipLink.href = '#main-content';
        skipLink.textContent = 'Skip to main content';
        skipLink.style.cssText = `
            position: absolute; top: -40px; left: 6px;
            background: var(--primary-color); color: white;
            padding: 8px; text-decoration: none; border-radius: 4px; z-index: 10001;
            transition: top 0.3s ease;
        `;
        skipLink.addEventListener('focus', () => { skipLink.style.top = '6px'; });
        skipLink.addEventListener('blur', () => { skipLink.style.top = '-40px'; });
        document.body.insertBefore(skipLink, document.body.firstChild);
    },

    addPerformanceMonitoring() {
        if ('performance' in window) {
            window.addEventListener('load', () => {
                const perfData = performance.timing;
                const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
                if (pageLoadTime > 3000) {
                    console.warn('Page load time is slow:', pageLoadTime + 'ms');
                }
            });
        }
    },

    // --- Utility Functions ---
    downloadCV() {
        const link = document.createElement('a');
        link.href = 'assets/documents/resume.pdf';
        link.download = 'Tharindu Dissanayake Resume.pdf';
        
        fetch(link.href)
            .then(response => {
                if (response.ok) {
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                    this.showNotification('CV downloaded successfully!', 'success');
                } else {
                    this.showNotification('CV file not found. Please contact me directly.', 'error');
                }
            })
            .catch(() => {
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                this.showNotification('CV download initiated. If it fails, please contact me directly.', 'info');
            });
    },

    handleSubmit(event) {
    event.preventDefault();
    
    // Clear all previous inline error messages
    document.querySelectorAll('.error-message').forEach(el => el.textContent = '');

    const formData = new FormData(event.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');
    
     // Simple validation
    if (!name || !email || !subject || !message) {
        showNotification('Please fill in all required fields.', 'error');
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Please enter a valid email address.', 'error');
        return;
    }

    // Show loading state
    const submitBtn = event.target.querySelector('.form-submit');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;

    // Send email via EmailJS
    emailjs.sendForm('service_1w01g7f', 'template_60kd3bs', event.target, 'n38aGb8H0yHek0ih5')
        .then(function() {
            showNotification(`Thank you, ${name}! Your message has been sent. I'll get back to you soon.`, 'success');
            event.target.reset();
        }, function(error) {
            showNotification('Failed to send message. Please try again later.', 'error');
            console.error(error);
        })
        .finally(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        });
   
},

    showNotification(message, type = 'success') {
         // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    // Set icon based on type
    let icon = 'fas fa-check-circle';
    if (type === 'error') icon = 'fas fa-exclamation-circle';
    if (type === 'info') icon = 'fas fa-info-circle';
    
    notification.innerHTML = `
        <i class="${icon}"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        min-width: 300px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        ${type === 'success' ? 'background: linear-gradient(135deg, #10b981, #059669);' : ''}
        ${type === 'error' ? 'background: linear-gradient(135deg, #ef4444, #dc2626);' : ''}
        ${type === 'info' ? 'background: linear-gradient(135deg, #3b82f6, #2563eb);' : ''}
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 5000);
    }
};

// Initialize the entire application
Portfolio.init();

