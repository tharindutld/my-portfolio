// Theme Toggle Functionality
function toggleTheme() {
    const body = document.body;
    const themeIcon = document.querySelector('.theme-toggle i');
    
    if (body.dataset.theme === 'dark') {
        body.dataset.theme = 'light';
        themeIcon.className = 'fas fa-moon';
        localStorage.setItem('theme', 'light');
    } else {
        body.dataset.theme = 'dark';
        themeIcon.className = 'fas fa-sun';
        localStorage.setItem('theme', 'dark');
    }
}

// Load saved theme on page load
function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    const body = document.body;
    const themeIcon = document.querySelector('.theme-toggle i');
    
    if (savedTheme === 'dark') {
        body.dataset.theme = 'dark';
        themeIcon.className = 'fas fa-sun';
    } else if (savedTheme === 'light') {
        body.dataset.theme = 'light';
        themeIcon.className = 'fas fa-moon';
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        body.dataset.theme = 'dark';
        themeIcon.className = 'fas fa-sun';
    }
}

// Mobile Sidebar Toggle

function toggleMobileSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    const mobileToggleIcon = document.querySelector('.mobile-toggle i');

    // Check if the sidebar is currently open
    const isOpen = sidebar.classList.contains('active');
    
    if (isOpen) {
        // If it's open, close it
        closeMenu(sidebar, overlay, mobileToggleIcon);
    } else {
        // If it's closed, open it
        openMenu(sidebar, overlay, mobileToggleIcon);
    }
}

const mobileToggle = document.querySelector('.mobile-toggle');
const navMenu = document.querySelector('.nav-menu');

mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active'); // toggle menu visibility

    // Toggle icon
    const icon = mobileToggle.querySelector('i');
    if (navMenu.classList.contains('active')) {
        icon.className = 'fas fa-times';
    } else {
        icon.className = 'fas fa-bars';
    }
});

 
// Separate functions for clarity and reuse
function openMenu(sidebar, overlay, mobileToggleIcon) {
    sidebar.classList.add('active');
    overlay.classList.add('active');
    // Hide body scroll when menu is open
    document.body.style.overflow = 'hidden'; 
    mobileToggleIcon.className = 'fas fa-times';
}

function closeMenu(sidebar, overlay, mobileToggleIcon) {
    sidebar.classList.remove('active');
    overlay.classList.remove('active');
    // Restore body scroll when menu is closed
    document.body.style.overflow = ''; 
    mobileToggleIcon.className = 'fas fa-bars';
}


// Navigation functionality
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initHeroButtons(); // Call the new function
    initSkillBars(); // Assuming you have a function to animate skill bars
    
    // Theme toggle function
    const themeToggleBtn = document.querySelector('.theme-toggle');
    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
    });

    // Mobile sidebar toggle function
    const mobileToggleBtn = document.querySelector('.mobile-toggle');
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    
    mobileToggleBtn.addEventListener('click', () => {
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
        document.body.style.overflow = sidebar.classList.contains('active') ? 'hidden' : '';
    });
    
    overlay.addEventListener('click', () => {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    });
});

function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.dataset.section;
            
            // Handle section activation and scrolling
            activateSection(targetId);

            // Close mobile sidebar if open
            const sidebar = document.querySelector('.sidebar');
            if (window.innerWidth <= 1024 && sidebar.classList.contains('active')) {
                const overlay = document.querySelector('.sidebar-overlay');
                sidebar.classList.remove('active');
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });
}

function initHeroButtons() {
    // Select the "Let's Talk" button
    const letsTalkBtn = document.querySelector('.hero-buttons .btn-secondary');

    if (letsTalkBtn) {
        letsTalkBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = letsTalkBtn.getAttribute('href').substring(1);
            
            // Activate the corresponding section and nav link
            activateSection(targetId);
        });
    }

    // Select the "View My Work" button
    const viewWorkBtn = document.querySelector('.hero-buttons .btn-primary');

    if (viewWorkBtn) {
        viewWorkBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = viewWorkBtn.getAttribute('href').substring(1);

            // Activate the corresponding section and nav link
            activateSection(targetId);
        });
    }
}

// Reusable function to handle section and nav link activation
function activateSection(targetId) {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Remove active class from all
    sections.forEach(s => s.classList.remove('active'));
    navLinks.forEach(nl => nl.classList.remove('active'));
    
    // Add active class to the target section and link
    const section = document.getElementById(targetId);
    const link = document.querySelector(`.nav-link[data-section="${targetId}"]`);

    if (section) {
        section.classList.add('active');
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    
    if (link) {
        link.classList.add('active');
    }
}

// Function to animate skill bars (recommended)
function initSkillBars() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('.skill-progress').forEach(bar => {
                    const width = bar.getAttribute('data-width');
                    bar.style.width = width + '%';
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.skills-container').forEach(section => {
        observer.observe(section);
    });
}


// CV Download Functionality
function downloadCV() {
    // Create a temporary link element
    const link = document.createElement('a');
    link.href = 'assets/documents/resume.pdf'; // Path to your CV file
    link.download = 'Tharindu Dissanayake Resume.pdf'; // Name for the downloaded file
    
    // Check if file exists before attempting download
    fetch(link.href)
        .then(response => {
            if (response.ok) {
                // File exists, proceed with download
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                
                // Show success notification
                showNotification('CV downloaded successfully!', 'success');
            } else {
                // File doesn't exist
                showNotification('CV file not found. Please contact me directly.', 'error');
            }
        })
        .catch(() => {
            // Fallback: attempt download anyway
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            showNotification('CV download initiated. If it fails, please contact me directly.', 'info');
        });
}

// Form submission handler
function handleSubmit(event) {
    event.preventDefault();
    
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
            showNotification(`Thank you, ${name} ! Your message has been sent. I'll get back to you soon.`, 'success');
            event.target.reset();
        }, function(error) {
            showNotification('Failed to send message. Please try again later.', 'error');
            console.error(error);
        })
        .finally(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        });
}


// Show notification function
function showNotification(message, type = 'success') {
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

// Animate skill bars on scroll
function animateSkillBars() {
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
}

// Add scroll-based animations
function addScrollAnimations() {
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

    // Observe elements for animation
    const elementsToAnimate = document.querySelectorAll(
        '.skill-card, .project-card, .exp-card, .contact-card, .about-text, .hero-visual'
    );
    
    elementsToAnimate.forEach(el => observer.observe(el));
}

// Add typing effect to hero title
function addTypingEffect() {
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
}

// Update stats with animation
function animateStats() {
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
}

// Add particle effect to hero section
function addParticleEffect() {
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
    
    // Create particles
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
    
    // Add CSS for particle animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float-particles {
            0% { 
                transform: translateY(0px) translateX(0px) rotate(0deg); 
                opacity: 0; 
            }
            10% { 
                opacity: 0.3; 
            }
            90% { 
                opacity: 0.3; 
            }
            100% { 
                transform: translateY(-100px) translateX(50px) rotate(360deg); 
                opacity: 0; 
            }
        }
    `;
    document.head.appendChild(style);
}

// Add smooth hover effects to cards
function addCardHoverEffects() {
    const cards = document.querySelectorAll('.skill-card, .project-card, .exp-card, .contact-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Add active navigation tracking
function trackActiveSection() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.id;

                // Remove active from all links
                navLinks.forEach(link => link.classList.remove('active'));

                // Add active to the corresponding link
                const activeLink = document.querySelector(`.nav-link[data-section="${sectionId}"]`);
                if (activeLink) activeLink.classList.add('active');
            }
        });
    }, {
        threshold: 0.6,            // 60% of the section must be visible
        rootMargin: '-100px 0px -50px 0px' // adjust if you have a fixed header
    });

    // Observe all sections
    sections.forEach(section => observer.observe(section));
}


// Add keyboard shortcuts
function addKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // Escape to close mobile sidebar
        if (e.key === 'Escape') {
            const sidebar = document.querySelector('.sidebar');
            const overlay = document.querySelector('.sidebar-overlay');
            const mobileToggle = document.querySelector('.mobile-toggle i');
            
            if (sidebar.classList.contains('active')) {
                sidebar.classList.remove('active');
                overlay.classList.remove('active');
                mobileToggle.className = 'fas fa-bars';
                document.body.style.overflow = '';
            }
        }
        
        // Ctrl/Cmd + D to download CV
        if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
            e.preventDefault();
            downloadCV();
        }
        
        // Number keys (1-5) for navigation
        if (e.key >= '1' && e.key <= '5') {
            const sectionIndex = parseInt(e.key) - 1;
            const navLinks = document.querySelectorAll('.nav-link');
            if (navLinks[sectionIndex]) {
                navLinks[sectionIndex].click();
            }
        }
    });
}

// Add lazy loading for images
function addLazyLoading() {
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
}

// Add smooth scrolling for internal links
function addSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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
}

// Add loading animation
function showLoader() {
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
        <style>
            .loader-content {
                text-align: center;
            }
            .loader-spinner {
                width: 50px;
                height: 50px;
                border: 3px solid var(--border-color);
                border-top: 3px solid var(--primary-color);
                border-radius: 50%;
                animation: spin 1s linear infinite;
                margin: 0 auto 1rem;
            }
            .loader-content p {
                color: var(--text-secondary);
                font-weight: 500;
            }
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        </style>
    `;
    
    document.head.insertAdjacentHTML('beforeend', loaderContent);
    document.body.appendChild(loader);
    
    // Hide loader after page load
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                if (loader.parentNode) {
                    loader.remove();
                }
            }, 500);
        }, 1000);
    });
}

// Add focus management for accessibility
function addAccessibilityFeatures() {
    // Add skip to main content link
    const skipLink = document.createElement('a');
    skipLink.href = '#home';
    skipLink.textContent = 'Skip to main content';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 6px;
        background: var(--primary-color);
        color: white;
        padding: 8px;
        text-decoration: none;
        border-radius: 4px;
        z-index: 10001;
        transition: top 0.3s ease;
    `;
    
    skipLink.addEventListener('focus', () => {
        skipLink.style.top = '6px';
    });
    
    skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Add focus outlines
    const focusableElements = document.querySelectorAll(
        'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
    );
    
    focusableElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '2px solid var(--primary-color)';
            this.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = '';
            this.style.outlineOffset = '';
        });
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Show loader first
    showLoader();
    
    // Initialize core functionality
    loadTheme();
    initNavigation();
    
    // Add effects and animations
    addTypingEffect();
    animateSkillBars();
    addScrollAnimations();
    animateStats();
    addParticleEffect();
    addCardHoverEffects();
    trackActiveSection();
    
    // Add utility features
    addKeyboardShortcuts();
    addLazyLoading();
    addSmoothScrolling();
    addAccessibilityFeatures();
    
    // Performance optimizations
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js').catch(() => {
            // Service worker registration failed, but don't break the app
        });
    }
});

// Handle window resize
window.addEventListener('resize', function() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    const mobileToggle = document.querySelector('.mobile-toggle i');
    
    if (window.innerWidth > 1024 && sidebar.classList.contains('active')) {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
        mobileToggle.className = 'fas fa-bars';
        document.body.style.overflow = '';
    }
});

// Add performance monitoring
function addPerformanceMonitoring() {
    // Monitor page load performance
    window.addEventListener('load', () => {
        if ('performance' in window) {
            const perfData = performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            
            if (pageLoadTime > 3000) {
                console.warn('Page load time is slow:', pageLoadTime + 'ms');
            }
        }
    });
}


