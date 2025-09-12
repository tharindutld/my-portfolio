// Performance optimized and mobile-fixed version

// Debounce function to optimize performance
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
        if (themeIcon) themeIcon.className = 'fas fa-sun';
    } else if (savedTheme === 'light') {
        body.dataset.theme = 'light';
        if (themeIcon) themeIcon.className = 'fas fa-moon';
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        body.dataset.theme = 'dark';
        if (themeIcon) themeIcon.className = 'fas fa-sun';
    }
}

// Fixed Mobile Sidebar Toggle - simplified and more reliable
function toggleMobileSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    const mobileToggleIcon = document.querySelector('.mobile-toggle i');
    
    if (!sidebar || !overlay || !mobileToggleIcon) return;
    
    const isActive = sidebar.classList.contains('active');
    
    if (isActive) {
        // Close sidebar
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
        mobileToggleIcon.className = 'fas fa-bars';
        document.body.style.overflow = '';
    } else {
        // Open sidebar
        sidebar.classList.add('active');
        overlay.classList.add('active');
        mobileToggleIcon.className = 'fas fa-times';
        document.body.style.overflow = 'hidden';
    }
}

// Navigation functionality - optimized
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (!navLinks.length) return;
    
    navLinks.forEach(link => {
        link.addEventListener('click', handleNavClick, { passive: false });
    });
}

function handleNavClick(e) {
    e.preventDefault();
    const targetId = this.dataset.section;
    
    if (!targetId) return;
    
    // Handle section activation
    activateSection(targetId);

    // Close mobile sidebar if open
    const sidebar = document.querySelector('.sidebar');
    if (window.innerWidth <= 1024 && sidebar?.classList.contains('active')) {
        toggleMobileSidebar();
    }
}

function initHeroButtons() {
    const letsTalkBtn = document.querySelector('.hero-buttons .btn-secondary');
    const viewWorkBtn = document.querySelector('.hero-buttons .btn-primary');

    if (letsTalkBtn) {
        letsTalkBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = letsTalkBtn.getAttribute('href')?.substring(1);
            if (targetId) activateSection(targetId);
        });
    }

    if (viewWorkBtn) {
        viewWorkBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = viewWorkBtn.getAttribute('href')?.substring(1);
            if (targetId) activateSection(targetId);
        });
    }
}

// Optimized section activation
function activateSection(targetId) {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Remove active class from all
    sections.forEach(s => s.classList.remove('active'));
    navLinks.forEach(nl => nl.classList.remove('active'));
    
    // Add active class to target
    const section = document.getElementById(targetId);
    const link = document.querySelector(`.nav-link[data-section="${targetId}"]`);

    if (section) {
        section.classList.add('active');
    }
    
    if (link) {
        link.classList.add('active');
    }
}

// Optimized skill bars animation
function initSkillBars() {
    const skillsContainer = document.querySelector('.skills-container');
    if (!skillsContainer) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBars = entry.target.querySelectorAll('.skill-progress');
                skillBars.forEach(bar => {
                    const width = bar.getAttribute('data-width');
                    if (width) {
                        bar.style.width = width + '%';
                    }
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    observer.observe(skillsContainer);
}

// CV Download Functionality - simplified
function downloadCV() {
    const link = document.createElement('a');
    link.href = 'assets/documents/resume.pdf';
    link.download = 'Tharindu Dissanayake Resume.pdf';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showNotification('CV download initiated!', 'success');
}

// Form submission handler - optimized
function handleSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        subject: formData.get('subject'),
        message: formData.get('message')
    };

    // Validation
    if (!data.name || !data.email || !data.subject || !data.message) {
        showNotification('Please fill in all required fields.', 'error');
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showNotification('Please enter a valid email address.', 'error');
        return;
    }

    const submitBtn = event.target.querySelector('.form-submit');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;

    // EmailJS integration
    if (typeof emailjs !== 'undefined') {
        emailjs.sendForm('service_1w01g7f', 'template_60kd3bs', event.target, 'n38aGb8H0yHek0ih5')
            .then(() => {
                showNotification(`Thank you, ${data.name}! Your message has been sent.`, 'success');
                event.target.reset();
            })
            .catch((error) => {
                showNotification('Failed to send message. Please try again later.', 'error');
                console.error('EmailJS Error:', error);
            })
            .finally(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            });
    } else {
        // Fallback if EmailJS isn't loaded
        setTimeout(() => {
            showNotification('Email service not available. Please contact directly.', 'info');
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 1000);
    }
}

// Optimized notification system
function showNotification(message, type = 'success') {
    // Remove existing notifications
    document.querySelectorAll('.notification').forEach(n => n.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    const icons = {
        success: 'fas fa-check-circle',
        error: 'fas fa-exclamation-circle',
        info: 'fas fa-info-circle'
    };
    
    const colors = {
        success: 'background: linear-gradient(135deg, #10b981, #059669);',
        error: 'background: linear-gradient(135deg, #ef4444, #dc2626);',
        info: 'background: linear-gradient(135deg, #3b82f6, #2563eb);'
    };
    
    notification.innerHTML = `<i class="${icons[type] || icons.info}"></i><span>${message}</span>`;
    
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
        min-width: 280px;
        max-width: 400px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        ${colors[type] || colors.info}
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    requestAnimationFrame(() => {
        notification.style.transform = 'translateX(0)';
    });
    
    // Auto remove
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// Optimized stats animation
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    if (!statNumbers.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalText = target.textContent;
                const numericValue = parseInt(finalText);
                
                if (!isNaN(numericValue) && numericValue > 0) {
                    let currentValue = 0;
                    const increment = Math.ceil(numericValue / 20);
                    const suffix = finalText.includes('+') ? '+' : '';
                    
                    const counter = setInterval(() => {
                        currentValue += increment;
                        if (currentValue >= numericValue) {
                            target.textContent = numericValue + suffix;
                            clearInterval(counter);
                        } else {
                            target.textContent = currentValue + suffix;
                        }
                    }, 50);
                }
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => observer.observe(stat));
}

// Simplified scroll animations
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
        rootMargin: '0px 0px -30px 0px'
    });

    const elementsToAnimate = document.querySelectorAll(
        '.skill-card, .project-card, .exp-card, .contact-card'
    );
    
    elementsToAnimate.forEach(el => observer.observe(el));
}

// Optimized typing effect
function addTypingEffect() {
    const nameElement = document.querySelector('.name-highlight');
    if (!nameElement) return;
    
    const text = nameElement.textContent.trim();
    if (!text) return;
    
    nameElement.textContent = '';
    nameElement.style.borderRight = '2px solid var(--primary-color)';
    
    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            nameElement.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 80);
        } else {
            setTimeout(() => {
                nameElement.style.borderRight = 'none';
            }, 1000);
        }
    };
    
    setTimeout(typeWriter, 500);
}

// Keyboard shortcuts - essential only
function addKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // Escape to close mobile sidebar
        if (e.key === 'Escape') {
            const sidebar = document.querySelector('.sidebar');
            if (sidebar?.classList.contains('active')) {
                toggleMobileSidebar();
            }
        }
        
        // Ctrl/Cmd + D to download CV
        if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
            e.preventDefault();
            downloadCV();
        }
    });
}

// Handle window resize - debounced for performance
const handleResize = debounce(() => {
    const sidebar = document.querySelector('.sidebar');
    
    if (window.innerWidth > 1024 && sidebar?.classList.contains('active')) {
        toggleMobileSidebar();
    }
}, 250);

// Main initialization function
function initializePortfolio() {
    // Core functionality
    loadTheme();
    initNavigation();
    initHeroButtons();
    
    // Mobile menu setup
    const mobileToggle = document.querySelector('.mobile-toggle');
    const overlay = document.querySelector('.sidebar-overlay');
    
    if (mobileToggle) {
        // Remove any existing listeners and add fresh one
        mobileToggle.replaceWith(mobileToggle.cloneNode(true));
        const newMobileToggle = document.querySelector('.mobile-toggle');
        newMobileToggle.addEventListener('click', toggleMobileSidebar);
    }
    
    if (overlay) {
        overlay.addEventListener('click', toggleMobileSidebar);
    }
    
    // Theme toggle setup
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Animations and effects
    initSkillBars();
    addScrollAnimations();
    animateStats();
    addTypingEffect();
    addKeyboardShortcuts();
    
    // Window event listeners
    window.addEventListener('resize', handleResize);
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializePortfolio);
} else {
    initializePortfolio();
}