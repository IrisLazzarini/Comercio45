// ===== GLOBAL VARIABLES =====
let isLoaded = false;
let isDarkMode = false;
let easterEggSequence = [];
const easterEggCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];

// ===== DOM CONTENT LOADED =====
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initLoader();
    initNavigation();
    initScrollAnimations();
    initBackToTop();
    initForms();
    initDarkMode();
    initEasterEgg();
    initSmoothScrolling();
    initIntersectionObserver();
    initAdvancedAnimations();
    initParallaxEffects();
    initEntranceAnimations();
    initDocumentsDropdown();
    
    // Set loaded flag
    setTimeout(() => {
        isLoaded = true;
        document.body.classList.add('loaded');
    }, 1000);
});

// ===== ADVANCED ANIMATIONS =====
function initAdvancedAnimations() {
    // Add interactive effects to cards
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add hover effects to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.classList.add('interactive-element');
        });
    });
    
    // Add loading skeleton effect
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (!img.complete) {
            img.classList.add('loading-skeleton');
            img.addEventListener('load', function() {
                this.classList.remove('loading-skeleton');
            });
        }
    });
}

// ===== ENTRANCE ANIMATIONS =====
function initEntranceAnimations() {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.animationPlayState = 'running';
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(element => {
        animationObserver.observe(element);
    });
}

// ===== PARALLAX EFFECTS =====
function initParallaxEffects() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        
        parallaxElements.forEach(element => {
            const speed = element.dataset.parallax || 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// ===== ENHANCED LOADER =====
function initLoader() {
    const loader = document.getElementById('loader');
    const loaderText = loader.querySelector('.loader-text');
    const messages = [
        'Preparando el contenido...',
        'Cargando experiencias...',
        'Casi listo...',
        '¡Bienvenido!'
    ];
    
    let messageIndex = 0;
    const messageInterval = setInterval(() => {
        if (messageIndex < messages.length) {
            loaderText.textContent = messages[messageIndex];
            messageIndex++;
        } else {
            clearInterval(messageInterval);
        }
    }, 800);
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('fade-out');
            setTimeout(() => {
                loader.style.display = 'none';
                // Trigger entrance animations
                document.body.classList.add('content-loaded');
            }, 800);
        }, 3000);
    });
}

// ===== ENHANCED NAVIGATION =====
function initNavigation() {
    const navbar = document.querySelector('.custom-navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Initialize dropdown functionality
    initDropdowns();
    
    // Handle scroll effect on navbar with enhanced animations
    let lastScrollY = window.scrollY;
    let isScrollingDown = false;
    
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        isScrollingDown = currentScrollY > lastScrollY;
        
        if (currentScrollY > 100) {
            navbar.classList.add('scrolled');
            navbar.style.background = 'linear-gradient(135deg, rgba(47, 108, 58, 0.98), rgba(36, 90, 45, 0.98))';
            navbar.style.backdropFilter = 'blur(25px)';
            navbar.style.borderBottom = '1px solid rgba(227, 184, 0, 0.3)';
        } else {
            navbar.classList.remove('scrolled');
            navbar.style.background = 'linear-gradient(135deg, var(--primary-color), var(--accent-color))';
            navbar.style.backdropFilter = 'blur(20px)';
            navbar.style.borderBottom = '1px solid rgba(227, 184, 0, 0.15)';
        }
        
        // Hide/show navbar on scroll
        if (isScrollingDown && currentScrollY > 200) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollY = currentScrollY;
    });
    
    // Enhanced nav link interactions
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
            this.style.boxShadow = '0 4px 15px rgba(227, 184, 0, 0.3)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = 'none';
        });
        
        link.addEventListener('click', function(e) {
            // Smooth scroll to section with offset for navbar
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - navbar.offsetHeight - 20;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                    
                    // Update active link
                    navLinks.forEach(link => link.classList.remove('active'));
                    this.classList.add('active');
                }
            }
        });
    });
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// ===== SMOOTH SCROLLING =====
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Scroll indicator click
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            const aboutSection = document.getElementById('sobre-nosotros');
            if (aboutSection) {
                aboutSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.career-info-card, .card, .gallery-item');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideInUp 0.6s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.animationDelay = `${index * 0.1}s`;
        observer.observe(el);
    });
    
    // Parallax effect for hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
}

function initIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    animateElements.forEach(element => {
        observer.observe(element);
    });
}

// ===== BACK TO TOP BUTTON =====
// ===== ENHANCED BACK TO TOP =====
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    let scrollProgress = 0;
    
    // Create progress indicator
    const progressRing = document.createElement('div');
    progressRing.className = 'scroll-progress-ring';
    progressRing.innerHTML = '<svg width="60" height="60"><circle cx="30" cy="30" r="25" fill="transparent" stroke="rgba(227, 184, 0, 0.3)" stroke-width="3"></circle><circle cx="30" cy="30" r="25" fill="transparent" stroke="var(--secondary-color)" stroke-width="3" stroke-dasharray="157" stroke-dashoffset="157" class="progress-circle"></circle></svg>';
    backToTopBtn.appendChild(progressRing);
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        scrollProgress = (scrollTop / docHeight) * 100;
        
        // Update progress circle
        const progressCircle = backToTopBtn.querySelector('.progress-circle');
        if (progressCircle) {
            const offset = 157 - (157 * scrollProgress) / 100;
            progressCircle.style.strokeDashoffset = offset;
        }
        
        if (scrollTop > 300) {
            backToTopBtn.classList.add('show');
            backToTopBtn.style.transform = 'scale(1) rotate(0deg)';
        } else {
            backToTopBtn.classList.remove('show');
            backToTopBtn.style.transform = 'scale(0.8) rotate(-180deg)';
        }
    });
    
    backToTopBtn.addEventListener('click', () => {
        // Add click animation
        backToTopBtn.style.transform = 'scale(0.9)';
        setTimeout(() => {
            backToTopBtn.style.transform = 'scale(1)';
        }, 150);
        
        // Smooth scroll to top with easing
        const scrollToTop = () => {
            const currentScroll = window.pageYOffset;
            if (currentScroll > 0) {
                window.requestAnimationFrame(scrollToTop);
                window.scrollTo(0, currentScroll - (currentScroll / 8));
            }
        };
        scrollToTop();
    });
    
    // Add hover effects
    backToTopBtn.addEventListener('mouseenter', () => {
        backToTopBtn.style.transform = 'translateY(-3px) scale(1.1)';
    });
    
    backToTopBtn.addEventListener('mouseleave', () => {
        backToTopBtn.style.transform = 'translateY(0) scale(1)';
    });
}

// ===== FORM FUNCTIONALITY =====
function initForms() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
        
        // Real-time validation
        const inputs = contactForm.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', validateField);
            input.addEventListener('input', removeValidationError);
        });
    }
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    
    // Validate all fields
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        if (!validateField({ target: field })) {
            isValid = false;
        }
    });
    
    if (isValid) {
        // Show success message
        showNotification('¡Mensaje enviado correctamente! Te responderemos pronto.', 'success');
        form.reset();
    } else {
        showNotification('Por favor, completá todos los campos requeridos.', 'error');
    }
}

function validateField(e) {
    const field = e.target;
    const value = field.value.trim();
    let isValid = true;
    
    // Remove existing error styles
    field.classList.remove('is-invalid');
    removeFieldError(field);
    
    // Required field validation
    if (field.hasAttribute('required') && !value) {
        showFieldError(field, 'Este campo es requerido.');
        isValid = false;
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showFieldError(field, 'Por favor, ingresá un email válido.');
            isValid = false;
        }
    }
    
    // Phone validation
    if (field.type === 'tel' && value) {
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        if (!phoneRegex.test(value)) {
            showFieldError(field, 'Por favor, ingresá un teléfono válido.');
            isValid = false;
        }
    }
    
    return isValid;
}

function showFieldError(field, message) {
    field.classList.add('is-invalid');
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'invalid-feedback';
    errorDiv.textContent = message;
    
    field.parentNode.appendChild(errorDiv);
}

function removeFieldError(field) {
    const errorDiv = field.parentNode.querySelector('.invalid-feedback');
    if (errorDiv) {
        errorDiv.remove();
    }
}

function removeValidationError(e) {
    const field = e.target;
    field.classList.remove('is-invalid');
    removeFieldError(field);
}

// ===== DARK MODE FUNCTIONALITY =====
function initDarkMode() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const savedTheme = localStorage.getItem('theme');
    
    // Apply saved theme or default to light
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
        isDarkMode = savedTheme === 'dark';
        updateDarkModeToggle();
    }
    
    darkModeToggle.addEventListener('click', toggleDarkMode);
}

function toggleDarkMode() {
    isDarkMode = !isDarkMode;
    const theme = isDarkMode ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    updateDarkModeToggle();
    
    // Add transition effect
    document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
    setTimeout(() => {
        document.body.style.transition = '';
    }, 300);
}

function updateDarkModeToggle() {
    const toggle = document.getElementById('darkModeToggle');
    const icon = toggle.querySelector('svg');
    
    if (isDarkMode) {
        toggle.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="5" stroke="currentColor" stroke-width="2"/>
                <line x1="12" y1="1" x2="12" y2="3" stroke="currentColor" stroke-width="2"/>
                <line x1="12" y1="21" x2="12" y2="23" stroke="currentColor" stroke-width="2"/>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" stroke="currentColor" stroke-width="2"/>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" stroke="currentColor" stroke-width="2"/>
                <line x1="1" y1="12" x2="3" y2="12" stroke="currentColor" stroke-width="2"/>
                <line x1="21" y1="12" x2="23" y2="12" stroke="currentColor" stroke-width="2"/>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" stroke="currentColor" stroke-width="2"/>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" stroke="currentColor" stroke-width="2"/>
            </svg>
            Modo Claro
        `;
    } else {
        toggle.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 12.79A9 9 0 1 1 11.21 3A7 7 0 0 0 21 12.79Z" stroke="currentColor" stroke-width="2"/>
            </svg>
            Modo Oscuro
        `;
    }
}

// ===== DROPDOWN FUNCTIONALITY =====
function initDropdowns() {
    const dropdowns = document.querySelectorAll('.career-info-card .dropdown');
    const isMobile = () => window.innerWidth < 768;

    dropdowns.forEach(dropdown => {
        const menu = dropdown.querySelector('.dropdown-menu');
        const button = dropdown.querySelector('.dropdown-toggle');
        let backdrop = document.querySelector('.dropdown-backdrop');

        // Create backdrop if it doesn't exist
        if (!backdrop) {
            backdrop = document.createElement('div');
            backdrop.className = 'dropdown-backdrop';
            document.body.appendChild(backdrop);
        }

        // Handle dropdown show
        button.addEventListener('click', (e) => {
            if (isMobile()) {
                e.stopPropagation();
                backdrop.classList.add('show');
                document.body.style.overflow = 'hidden';
                
                // Ensure dropdown is shown
                menu.classList.add('show');
                button.classList.add('show');
                button.setAttribute('aria-expanded', 'true');
            }
        });

        // Handle backdrop click
        backdrop.addEventListener('click', () => {
            if (isMobile()) {
                closeDropdown();
            }
        });

        // Handle dropdown items
        menu.querySelectorAll('.dropdown-item').forEach(item => {
            item.addEventListener('click', () => {
                if (isMobile()) {
                    closeDropdown();
                }
            });
        });

        // Close dropdown function
        function closeDropdown() {
            backdrop.classList.remove('show');
            menu.classList.remove('show');
            button.classList.remove('show');
            button.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }

        // Handle escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && isMobile() && menu.classList.contains('show')) {
                closeDropdown();
            }
        });

        // Handle window resize
        window.addEventListener('resize', () => {
            if (!isMobile() && backdrop.classList.contains('show')) {
                closeDropdown();
            }
        });
    });
}

// ===== EASTER EGG FUNCTIONALITY =====
function initEasterEgg() {
    document.addEventListener('keydown', handleEasterEgg);
}

function handleEasterEgg(e) {
    easterEggSequence.push(e.code);
    
    // Keep only last 10 keys
    if (easterEggSequence.length > 10) {
        easterEggSequence.shift();
    }
    
    // Check if sequence matches
    if (arraysEqual(easterEggSequence, easterEggCode)) {
        triggerEasterEgg();
        easterEggSequence = [];
    }
}

function arraysEqual(a, b) {
    return a.length === b.length && a.every((val, i) => val === b[i]);
}

function triggerEasterEgg() {
    // Create easter egg modal
    const modal = document.createElement('div');
    modal.className = 'easter-egg-modal';
    modal.innerHTML = `
        <div class="easter-egg-content">
            <div class="easter-egg-animation">
                🎓📚✨
            </div>
            <h2>¡ARRIBA LA EDUCACIÓN PÚBLICA!</h2>
            <p>Has descubierto el easter egg secreto de la Escuela Superior de Comercio Nº 45</p>
            <p>¡Gracias por explorar nuestro sitio web!</p>
            <button onclick="closeEasterEgg()" class="btn btn-primary">¡Genial!</button>
        </div>
    `;
    
    // Add styles
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
        animation: fadeIn 0.5s ease;
    `;
    
    const content = modal.querySelector('.easter-egg-content');
    content.style.cssText = `
        background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
        padding: 3rem;
        border-radius: 20px;
        text-align: center;
        color: white;
        max-width: 500px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        animation: slideIn 0.5s ease;
    `;
    
    const animation = modal.querySelector('.easter-egg-animation');
    animation.style.cssText = `
        font-size: 3rem;
        margin-bottom: 1rem;
        animation: bounce 1s infinite;
    `;
    
    document.body.appendChild(modal);
    
    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        @keyframes slideIn {
            from { transform: scale(0.8) translateY(-50px); opacity: 0; }
            to { transform: scale(1) translateY(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    
    // Make closeEasterEgg globally available
    window.closeEasterEgg = () => {
        modal.style.animation = 'fadeIn 0.3s ease reverse';
        setTimeout(() => {
            document.body.removeChild(modal);
            document.head.removeChild(style);
            delete window.closeEasterEgg;
        }, 300);
    };
}

// ===== UTILITY FUNCTIONS =====
function showNotification(message, type = 'info') {
    // Remove any existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification alert alert-${type === 'success' ? 'success' : type === 'error' ? 'danger' : 'info'} alert-dismissible fade show`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        max-width: 400px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        border: none;
        border-radius: 12px;
        animation: slideInRight 0.3s ease-out;
    `;
    
    notification.innerHTML = `
        <div class="d-flex align-items-center">
            <div class="me-2">
                ${type === 'success' ? 
                    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M9 12L11 14L15 10" stroke="currentColor" stroke-width="2" fill="none"/></svg>' :
                    type === 'error' ?
                    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><line x1="15" y1="9" x2="9" y2="15" stroke="currentColor" stroke-width="2"/><line x1="9" y1="9" x2="15" y2="15" stroke="currentColor" stroke-width="2"/></svg>' :
                    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><line x1="12" y1="16" x2="12" y2="12" stroke="currentColor" stroke-width="2"/><line x1="12" y1="8" x2="12.01" y2="8" stroke="currentColor" stroke-width="2"/></svg>'
                }
            </div>
            <div class="flex-grow-1">${message}</div>
            <button type="button" class="btn-close btn-close-${type === 'success' ? 'white' : ''}" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
    `;
    
    // Add CSS animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.classList.add('fade');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 150);
        }
    }, 5000);
}

// ===== DIRECT PDF DOWNLOAD FUNCTIONALITY =====
function downloadPdfDirectly(pdfUrl, title) {
    const link = document.createElement('a');
    link.href = pdfUrl;
    // Use the title for a more descriptive filename if possible, or fallback to URL filename
    // Sanitize title to be a valid filename
    const sanitizedTitle = title ? title.replace(/[^a-zA-Z0-9_\- ]/g, '').trim() : '';
    const filename = sanitizedTitle ? `${sanitizedTitle}.pdf` : pdfUrl.split('/').pop();
    
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Show a notification
    showNotification(`Descargando: ${filename}`, 'info');

    // Track downloads
    if (typeof gtag !== 'undefined') {
        gtag('event', 'pdf_download', {
            'pdf_url': pdfUrl,
            'pdf_title': title,
            'download_method': 'direct'
        });
    }
}

// ===== ENHANCED FORM HANDLING =====
function initForms() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };
        
        // Validate form
        if (!formData.name || !formData.email || !formData.subject || !formData.message) {
            showNotification('Por favor, completá todos los campos obligatorios.', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            showNotification('Por favor, ingresá un email válido.', 'error');
            return;
        }
        
        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = `
            <span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
            Enviando...
        `;
        submitBtn.disabled = true;
        
        // Simulate form submission (replace with actual form handling)
        setTimeout(() => {
            // Reset form
            contactForm.reset();
            
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Show success message
            showNotification('¡Mensaje enviado correctamente! Te contactaremos pronto.', 'success');
            
            // Track form submission
            if (typeof gtag !== 'undefined') {
                gtag('event', 'form_submit', {
                    'form_name': 'contact_form',
                    'subject': formData.subject
                });
            }
        }, 2000);
    });
    
    // Real-time validation
    const inputs = contactForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
    });
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let message = '';
    
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        message = 'Este campo es obligatorio';
    } else if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            message = 'Ingresá un email válido';
        }
    }
    
    // Remove existing feedback
    const existingFeedback = field.parentNode.querySelector('.invalid-feedback');
    if (existingFeedback) {
        existingFeedback.remove();
    }
    
    if (isValid) {
        field.classList.remove('is-invalid');
        field.classList.add('is-valid');
    } else {
        field.classList.remove('is-valid');
        field.classList.add('is-invalid');
        
        const feedback = document.createElement('div');
        feedback.className = 'invalid-feedback';
        feedback.textContent = message;
        field.parentNode.appendChild(feedback);
    }
}

// ===== ERROR HANDLING =====
window.addEventListener('error', (e) => {
    console.error('Error occurred:', e.error);
    // In production, you might want to send this to a logging service
});

// ===== ANALYTICS AND PERFORMANCE =====
if ('performance' in window) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const perfData = performance.getEntriesByType('navigation')[0];
            console.log('Page load time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
        }, 0);
    });
}

// ===== INITIALIZE WHEN DOM IS READY =====
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        console.log('Escuela Superior de Comercio Nº 45 - Website Loaded Successfully! 🎓');
    });
} else {
    console.log('Escuela Superior de Comercio Nº 45 - Website Loaded Successfully! 🎓');
}

// ===== DOCUMENTS FUNCTIONALITY =====
function initDocumentsDropdown() {
    const documentsDropdown = document.getElementById('resolutionDropdown');
    const documentsMenu = document.querySelector('.dropdown-menu-documents');
    const documentItems = document.querySelectorAll('.document-item');
    
    if (!documentsDropdown || !documentsMenu) return;
    
    // Add click tracking for documents
    documentItems.forEach(item => {
        item.addEventListener('click', function(e) {
            const documentTitle = this.querySelector('.document-title').textContent;
            console.log(`Document accessed: ${documentTitle}`);
            
            // Add visual feedback
            this.style.background = 'linear-gradient(135deg, rgba(47, 108, 58, 0.1), rgba(227, 184, 0, 0.1))';
            setTimeout(() => {
                this.style.background = '';
            }, 300);
            
            // Optional: Track document downloads
            if (typeof gtag !== 'undefined') {
                gtag('event', 'document_download', {
                    'document_title': documentTitle,
                    'document_url': this.href
                });
            }
        });
        
        // Add hover sound effect (optional)
        item.addEventListener('mouseenter', function() {
            // You can add a subtle sound effect here if desired
            this.style.transform = 'translateX(5px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    // Improve dropdown positioning on mobile
    if (window.innerWidth <= 768) {
        documentsDropdown.addEventListener('click', function() {
            setTimeout(() => {
                const rect = this.getBoundingClientRect();
                const dropdown = this.nextElementSibling;
                
                if (dropdown && dropdown.classList.contains('show')) {
                    // Ensure dropdown is visible on mobile
                    const viewportHeight = window.innerHeight;
                    const dropdownHeight = dropdown.offsetHeight;
                    
                    if (rect.bottom + dropdownHeight > viewportHeight) {
                        dropdown.style.top = 'auto';
                        dropdown.style.bottom = '100%';
                        dropdown.style.marginBottom = '0.5rem';
                    }
                }
            }, 10);
        });
    }
}

// ===== PLAN DE ESTUDIOS FUNCTIONALITY =====
function showPlanDeEstudios() {
    const modal = new bootstrap.Modal(document.getElementById('planEstudiosModal'));
    modal.show();
    
    // Track plan de estudios views
    if (typeof gtag !== 'undefined') {
        gtag('event', 'plan_estudios_view', {
            'content_type': 'plan_estudios',
            'content_id': 'plan_completo'
        });
    }
}

function downloadMateriasFolleto() {
    // Generar un folleto específico de las materias
    const materias = {
        primerAño: [
            'Comunicación',
            'Unidad de Definición Institucional I',
            'Matemática',
            'Inglés Técnico I',
            'Psicosociología de las Organizaciones',
            'Modelos de Negocios',
            'Arquitectura de las Computadoras',
            'Gestión de Software I',
            'Análisis de Sistemas Organizacionales'
        ],
        segundoAño: [
            'Problemáticas Socio Contemporáneas',
            'Unidad de Definición Institucional II',
            'Inglés Técnico II',
            'Estadística',
            'Innovación y Desarrollo Emprendedor',
            'Gestión de Software II',
            'Estrategias de Negocios',
            'Desarrollo de Sistemas',
            'Práctica Profesionalizante I'
        ],
        tercerAño: [
            'Ética y Responsabilidad Social',
            'Derecho y Legislación Laboral',
            'Redes y Comunicaciones',
            'Seguridad de los Sistemas',
            'Bases de Datos',
            'Sistema de Información Organizacional',
            'Desarrollo de Sistemas Web',
            'Práctica Profesionalizante II'
        ]
    };

    // Función para convertir imagen a base64
    function convertImageToBase64(imagePath) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.crossOrigin = 'Anonymous';
            img.onload = function() {
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');
                canvas.width = img.width;
                canvas.height = img.height;
                ctx.drawImage(img, 0, 0);
                const dataURL = canvas.toDataURL('image/jpeg');
                resolve(dataURL);
            };
            img.onerror = reject;
            img.src = imagePath;
        });
    }

    // Convertir la imagen del logo a base64
    convertImageToBase64('Img/logo-comercio45.jpeg')
        .then(logoBase64 => {
            // Crear contenido HTML para el folleto
            const folletoHTML = `
                <!DOCTYPE html>
                <html lang="es">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>Folleto - Plan de Estudios</title>
                    <style>
                        body { 
                            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
                            margin: 20px; 
                            line-height: 1.6;
                            color: #333;
                            background: linear-gradient(135deg, #2f6c3a 0%, #4CAF50 50%, #e3b800 100%);
                            min-height: 100vh;
                        }
                        
                        .container {
                            background: white;
                            border-radius: 20px;
                            padding: 30px;
                            box-shadow: 0 20px 40px rgba(0,0,0,0.1);
                            margin: 20px auto;
                            max-width: 900px;
                        }
                        
                        .logo-section {
                            text-align: center;
                            margin-bottom: 30px;
                            padding: 25px 0;
                            background: linear-gradient(135deg, #2f6c3a 0%, #4CAF50 100%);
                            border-radius: 15px;
                            position: relative;
                            overflow: hidden;
                        }
                        
                        .logo-section::before {
                            content: '';
                            position: absolute;
                            top: -50%;
                            left: -50%;
                            width: 200%;
                            height: 200%;
                            background: radial-gradient(circle, rgba(227, 184, 0, 0.2) 0%, transparent 70%);
                            animation: logoShimmer 4s ease-in-out infinite;
                        }
                        
                        @keyframes logoShimmer {
                            0%, 100% { transform: rotate(0deg) scale(1); }
                            50% { transform: rotate(180deg) scale(1.1); }
                        }
                        
                        .logo-container {
                            position: relative;
                            z-index: 2;
                            display: inline-block;
                            padding: 15px;
                            background: rgba(227, 184, 0, 0.15);
                            border-radius: 15px;
                            backdrop-filter: blur(10px);
                            border: 3px solid rgba(227, 184, 0, 0.5);
                            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
                            margin-bottom: 15px;
                        }
                        
                        .logo {
                            width: 120px;
                            height: auto;
                            border-radius: 10px;
                            object-fit: contain;
                            border: 2px solid #e3b800;
                            box-shadow: 0 0 20px rgba(227, 184, 0, 0.6);
                            animation: logoPulse 2s ease-in-out infinite alternate;
                            background: white;
                            padding: 5px;
                        }
                        
                        @keyframes logoPulse {
                            0% { box-shadow: 0 0 20px rgba(227, 184, 0, 0.6); }
                            100% { box-shadow: 0 0 30px rgba(227, 184, 0, 0.9), 0 0 40px rgba(227, 184, 0, 0.4); }
                        }
                        
                        .logo-text {
                            color: white;
                            position: relative;
                            z-index: 2;
                        }
                        
                        .logo-text h1 {
                            font-size: 2.2em;
                            margin: 0;
                            text-shadow: 3px 3px 6px rgba(0,0,0,0.8), 1px 1px 2px rgba(0,0,0,0.9);
                            font-weight: 900;
                            color: #ffffff;
                            letter-spacing: 1px;
                            text-transform: uppercase;
                            line-height: 1.2;
                        }
                        
                        .logo-text h2 {
                            font-size: 1.2em;
                            margin: 8px 0;
                            font-style: italic;
                            opacity: 1;
                            color: #e3b800;
                            text-shadow: 2px 2px 4px rgba(0,0,0,0.7);
                            font-weight: 600;
                            letter-spacing: 0.5px;
                        }
                        
                        .header { 
                            text-align: center; 
                            margin-bottom: 30px;
                            border-bottom: 3px solid #2f6c3a;
                            padding-bottom: 20px;
                        }
                        .career-title { 
                            color: #2f6c3a; 
                            font-size: 22px; 
                            font-weight: 900;
                            text-shadow: 1px 1px 2px rgba(0,0,0,0.1);
                            letter-spacing: 0.5px;
                            text-transform: uppercase;
                        }
                        .year-section { 
                            margin: 30px 0; 
                            page-break-inside: avoid;
                        }
                        .year-title { 
                            background: linear-gradient(135deg, #2f6c3a 0%, #4CAF50 100%); 
                            color: white; 
                            padding: 15px; 
                            font-size: 20px; 
                            font-weight: 900;
                            border-radius: 8px;
                            text-align: center;
                            box-shadow: 0 4px 8px rgba(47, 108, 58, 0.3);
                            border: 2px solid #e3b800;
                            text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
                            letter-spacing: 1px;
                            text-transform: uppercase;
                        }
                        .subjects { 
                            display: grid; 
                            grid-template-columns: 1fr 1fr; 
                            gap: 10px; 
                            margin-top: 15px;
                        }
                        .subject { 
                            padding: 12px 15px; 
                            background: linear-gradient(135deg, #f8f9fa 0%, #e8f5e8 100%); 
                            border-left: 4px solid #e3b800;
                            border-radius: 6px;
                            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                            transition: all 0.3s ease;
                            border-top: 1px solid #2f6c3a;
                            font-weight: 600;
                            color: #2f6c3a;
                            font-size: 14px;
                        }
                        
                        .subject:hover {
                            transform: translateX(5px);
                            background: linear-gradient(135deg, #e8f5e8 0%, #d4edda 100%);
                            box-shadow: 0 4px 8px rgba(47, 108, 58, 0.2);
                        }
                        .footer {
                            margin-top: 40px;
                            text-align: center;
                            font-size: 14px;
                            color: #2f6c3a;
                            border-top: 2px solid #e3b800;
                            padding-top: 20px;
                            background: linear-gradient(135deg, #f8f9fa 0%, #e8f5e8 100%);
                            border-radius: 8px;
                            padding: 20px;
                            box-shadow: 0 2px 8px rgba(47, 108, 58, 0.1);
                        }
                        
                        .footer strong {
                            color: #2f6c3a;
                            font-size: 16px;
                            font-weight: 900;
                            text-shadow: 1px 1px 2px rgba(0,0,0,0.1);
                        }
                        .info-box {
                            background: #e8f4f8;
                            border: 1px solid #b3d9e6;
                            border-radius: 5px;
                            padding: 15px;
                            margin: 20px 0;
                            font-weight: 600;
                            color: #2f6c3a;
                        }
                        @media print {
                            body { margin: 15px; }
                            .year-section { page-break-inside: avoid; }
                        }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <div class="logo-section">
                            <div class="logo-container">
                                <img src="${logoBase64}" alt="Logo Escuela Superior de Comercio Nº 45" class="logo">
                            </div>
                            <div class="logo-text">
                                <h1>Escuela Superior de Comercio Nº 45</h1>
                                <h2>"Dr. José Roberto González"</h2>
                            </div>
                        </div>
                        
                        <div class="header">
                            <div class="career-title">Técnico Superior en Análisis Funcional de Sistemas Informáticos</div>
                        </div>

                    <div class="info-box">
                        <strong>Información General:</strong><br>
                        • Duración: 3 años<br>
                        • Modalidad: Presencial, Semipresencial y Libre<br>
                        • Validez: Nacional<br>
                        • Nivel: Superior No Universitario
                    </div>

                    <div class="year-section">
                        <div class="year-title">Primer Año</div>
                        <div class="subjects">
                            ${materias.primerAño.map(materia => `<div class="subject">• ${materia}</div>`).join('')}
                        </div>
                    </div>

                    <div class="year-section">
                        <div class="year-title">Segundo Año</div>
                        <div class="subjects">
                            ${materias.segundoAño.map(materia => `<div class="subject">• ${materia}</div>`).join('')}
                        </div>
                    </div>

                    <div class="year-section">
                        <div class="year-title">Tercer Año</div>
                        <div class="subjects">
                            ${materias.tercerAño.map(materia => `<div class="subject">• ${materia}</div>`).join('')}
                        </div>
                    </div>

                    <div class="footer">
                        <p><strong>Escuela Superior de Comercio Nº 45 - "Dr. José Roberto González"</strong></p>
                        <p>Av. Iriondo 3233, San Justo, Santa Fe | Tel: 03498-427474</p>
                        <p>Generado el ${new Date().toLocaleDateString('es-AR')}</p>
                    </div>
                    </div>
                </body>
                </html>
            `;

            // Generar y descargar PDF usando html2pdf con un iframe oculto para asegurar estilos y layout
            const iframe = document.createElement('iframe');
            iframe.style.position = 'fixed';
            iframe.style.left = '-9999px';
            iframe.style.top = '-9999px';
            iframe.style.width = '1px';
            iframe.style.height = '1px';
            iframe.style.visibility = 'hidden';
            iframe.setAttribute('aria-hidden', 'true');
            iframe.srcdoc = folletoHTML;
            document.body.appendChild(iframe);

            iframe.onload = () => {
                const doc = iframe.contentDocument || iframe.contentWindow.document;

                // Si la librería no está cargada, abortar para evitar PDFs en blanco
                if (typeof html2pdf === 'undefined') {
                    document.body.removeChild(iframe);
                    console.error('html2pdf no está disponible. Verifica la conexión o el CDN.');
                    showNotification('No se pudo cargar el generador de PDF. Reintenta más tarde.', 'error');
                    return;
                }

                // Ajustar el tamaño del iframe al tamaño del contenido para capturarlo completamente
                const width = Math.max(doc.documentElement.scrollWidth, doc.body.scrollWidth);
                const height = Math.max(doc.documentElement.scrollHeight, doc.body.scrollHeight);
                iframe.style.width = width + 'px';
                iframe.style.height = height + 'px';

                const opt = {
                    margin: [10, 10, 10, 10],
                    filename: 'Folleto_Plan_de_Estudios_Comercio45.pdf',
                    image: { type: 'jpeg', quality: 0.98 },
                    html2canvas: { scale: 2, useCORS: true, allowTaint: true, windowWidth: width, windowHeight: height },
                    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
                };

                const waitFonts = doc.fonts && doc.fonts.ready ? doc.fonts.ready : Promise.resolve();
                const imgs = Array.from(doc.images || []);
                const waitImages = Promise.all(imgs.map(img => img.complete ? Promise.resolve() : new Promise(res => { img.onload = res; img.onerror = res; })));

                Promise.all([waitFonts, waitImages]).then(() => {
                    html2pdf().set(opt).from(doc.body).save().then(() => {
                        document.body.removeChild(iframe);
                        showNotification('¡Folleto PDF descargado correctamente!', 'success');

                        // Track folleto download
                        if (typeof gtag !== 'undefined') {
                            gtag('event', 'folleto_download', {
                                'content_type': 'folleto_materias',
                                'download_method': 'pdf_generation'
                            });
                        }
                    }).catch(err => {
                        document.body.removeChild(iframe);
                        console.error('Error generando PDF:', err);
                        showNotification('Ocurrió un error al generar el PDF del folleto.', 'error');
                    });
                });
            };
        })
        .catch(error => {
            console.error('Error al convertir la imagen:', error);
            showNotification('Error al procesar la imagen del logo. Descargando folleto sin imagen.', 'warning');
            
            // Descargar folleto sin imagen como fallback
            const folletoHTML = `
                <!DOCTYPE html>
                <html lang="es">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>Folleto - Plan de Estudios</title>
                    <style>
                        body { 
                            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
                            margin: 20px; 
                            line-height: 1.6;
                            color: #333;
                            background: linear-gradient(135deg, #2f6c3a 0%, #4CAF50 50%, #e3b800 100%);
                            min-height: 100vh;
                        }
                        
                        .container {
                            background: white;
                            border-radius: 20px;
                            padding: 30px;
                            box-shadow: 0 20px 40px rgba(0,0,0,0.1);
                            margin: 20px auto;
                            max-width: 900px;
                        }
                        
                        .logo-section {
                            text-align: center;
                            margin-bottom: 30px;
                            padding: 25px 0;
                            background: linear-gradient(135deg, #2f6c3a 0%, #4CAF50 100%);
                            border-radius: 15px;
                            position: relative;
                            overflow: hidden;
                        }
                        
                        .logo-text {
                            color: white;
                            position: relative;
                            z-index: 2;
                        }
                        
                        .logo-text h1 {
                            font-size: 2.2em;
                            margin: 0;
                            text-shadow: 3px 3px 6px rgba(0,0,0,0.8), 1px 1px 2px rgba(0,0,0,0.9);
                            font-weight: 900;
                            color: #ffffff;
                            letter-spacing: 1px;
                            text-transform: uppercase;
                            line-height: 1.2;
                        }
                        
                        .logo-text h2 {
                            font-size: 1.2em;
                            margin: 8px 0;
                            font-style: italic;
                            opacity: 1;
                            color: #e3b800;
                            text-shadow: 2px 2px 4px rgba(0,0,0,0.7);
                            font-weight: 600;
                            letter-spacing: 0.5px;
                        }
                        
                        .header { 
                            text-align: center; 
                            margin-bottom: 30px;
                            border-bottom: 3px solid #2f6c3a;
                            padding-bottom: 20px;
                        }
                        .career-title { 
                            color: #e3b800; 
                            font-size: 20px; 
                            font-weight: bold;
                        }
                        .year-section { 
                            margin: 30px 0; 
                            page-break-inside: avoid;
                        }
                        .year-title { 
                            background: linear-gradient(135deg, #2f6c3a 0%, #4CAF50 100%); 
                            color: white; 
                            padding: 15px; 
                            font-size: 20px; 
                            font-weight: 900;
                            border-radius: 8px;
                            text-align: center;
                            box-shadow: 0 4px 8px rgba(47, 108, 58, 0.3);
                            border: 2px solid #e3b800;
                            text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
                            letter-spacing: 1px;
                            text-transform: uppercase;
                        }
                        .subjects { 
                            display: grid; 
                            grid-template-columns: 1fr 1fr; 
                            gap: 10px; 
                            margin-top: 15px;
                        }
                        .subject { 
                            padding: 12px 15px; 
                            background: linear-gradient(135deg, #f8f9fa 0%, #e8f5e8 100%); 
                            border-left: 4px solid #e3b800;
                            border-radius: 6px;
                            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                            transition: all 0.3s ease;
                            border-top: 1px solid #2f6c3a;
                        }
                        
                        .footer {
                            margin-top: 40px;
                            text-align: center;
                            font-size: 14px;
                            color: #2f6c3a;
                            border-top: 2px solid #e3b800;
                            padding-top: 20px;
                            background: linear-gradient(135deg, #f8f9fa 0%, #e8f5e8 100%);
                            border-radius: 8px;
                            padding: 20px;
                            box-shadow: 0 2px 8px rgba(47, 108, 58, 0.1);
                        }
                        
                        .footer strong {
                            color: #2f6c3a;
                            font-size: 16px;
                            font-weight: 900;
                            text-shadow: 1px 1px 2px rgba(0,0,0,0.1);
                        }
                        .info-box {
                            background: #e8f4f8;
                            border: 1px solid #b3d9e6;
                            border-radius: 5px;
                            padding: 15px;
                            margin: 20px 0;
                        }
                        @media print {
                            body { margin: 15px; }
                            .year-section { page-break-inside: avoid; }
                        }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <div class="logo-section">
                            <div class="logo-text">
                                <h1>Escuela Superior de Comercio Nº 45</h1>
                                <h2>"Dr. José Roberto González"</h2>
                            </div>
                        </div>
                        
                        <div class="header">
                            <div class="career-title">Técnico Superior en Análisis Funcional de Sistemas Informáticos</div>
                        </div>

                    <div class="info-box">
                        <strong>Información General:</strong><br>
                        • Duración: 3 años<br>
                        • Modalidad: Presencial, Semipresencial y Libre<br>
                        • Validez: Nacional<br>
                        • Nivel: Superior No Universitario
                    </div>

                    <div class="year-section">
                        <div class="year-title">Primer Año</div>
                        <div class="subjects">
                            ${materias.primerAño.map(materia => `<div class="subject">• ${materia}</div>`).join('')}
                        </div>
                    </div>

                    <div class="year-section">
                        <div class="year-title">Segundo Año</div>
                        <div class="subjects">
                            ${materias.segundoAño.map(materia => `<div class="subject">• ${materia}</div>`).join('')}
                        </div>
                    </div>

                    <div class="year-section">
                        <div class="year-title">Tercer Año</div>
                        <div class="subjects">
                            ${materias.tercerAño.map(materia => `<div class="subject">• ${materia}</div>`).join('')}
                        </div>
                    </div>

                    <div class="footer">
                        <p><strong>Escuela Superior de Comercio Nº 45 - "Dr. José Roberto González"</strong></p>
                        <p>Av. Iriondo 3233, San Justo, Santa Fe | Tel: 03498-427474</p>
                        <p>Generado el ${new Date().toLocaleDateString('es-AR')}</p>
                    </div>
                    </div>
                </body>
                </html>
            `;

            // Generar y descargar PDF (sin imagen) usando html2pdf con iframe oculto
            const iframe = document.createElement('iframe');
            iframe.style.position = 'fixed';
            iframe.style.left = '-9999px';
            iframe.style.top = '-9999px';
            iframe.style.width = '1px';
            iframe.style.height = '1px';
            iframe.style.visibility = 'hidden';
            iframe.setAttribute('aria-hidden', 'true');
            iframe.srcdoc = folletoHTML;
            document.body.appendChild(iframe);

            iframe.onload = () => {
                const doc = iframe.contentDocument || iframe.contentWindow.document;

                // Si la librería no está cargada, abortar para evitar PDFs en blanco
                if (typeof html2pdf === 'undefined') {
                    document.body.removeChild(iframe);
                    console.error('html2pdf no está disponible. Verifica la conexión o el CDN.');
                    showNotification('No se pudo cargar el generador de PDF. Reintenta más tarde.', 'error');
                    return;
                }

                // Ajustar el tamaño del iframe al tamaño del contenido para capturarlo completamente
                const width = Math.max(doc.documentElement.scrollWidth, doc.body.scrollWidth);
                const height = Math.max(doc.documentElement.scrollHeight, doc.body.scrollHeight);
                iframe.style.width = width + 'px';
                iframe.style.height = height + 'px';

                const opt = {
                    margin: [10, 10, 10, 10],
                    filename: 'Folleto_Plan_de_Estudios_Comercio45.pdf',
                    image: { type: 'jpeg', quality: 0.98 },
                    html2canvas: { scale: 2, useCORS: true, allowTaint: true, windowWidth: width, windowHeight: height },
                    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
                };

                const waitFonts = doc.fonts && doc.fonts.ready ? doc.fonts.ready : Promise.resolve();
                const imgs = Array.from(doc.images || []);
                const waitImages = Promise.all(imgs.map(img => img.complete ? Promise.resolve() : new Promise(res => { img.onload = res; img.onerror = res; })));

                Promise.all([waitFonts, waitImages]).then(() => {
                    html2pdf().set(opt).from(doc.body).save().then(() => {
                        document.body.removeChild(iframe);
                        showNotification('¡Folleto PDF (sin imagen) descargado correctamente!', 'success');
                    }).catch(err => {
                        document.body.removeChild(iframe);
                        console.error('Error generando PDF (sin imagen):', err);
                        showNotification('Ocurrió un error al generar el PDF del folleto (sin imagen).', 'error');
                    });
                });
            };
        });
}

// ==== Conversión de HTML externo a PDF ====
function convertExternalHtmlToPdf() {
    try {
        const externalHtmlPath = 'Img/Folleto_Plan_de_Estudios_Comercio45.html';

        // Crear un iframe oculto que cargue el HTML externo
        const iframe = document.createElement('iframe');
        iframe.style.position = 'fixed';
        // Mantener el iframe dentro del viewport para evitar capturas en blanco
        iframe.style.left = '0';
        iframe.style.top = '0';
        iframe.style.width = '1px';
        iframe.style.height = '1px';
        // Mantener visible para que html2canvas lo renderice correctamente
        iframe.style.opacity = '0';
        iframe.style.pointerEvents = 'none';
        iframe.setAttribute('aria-hidden', 'true');
        iframe.src = externalHtmlPath;
        document.body.appendChild(iframe);

        // Avisar que comenzó la generación
        try { showNotification('Generando PDF del folleto...', 'info'); } catch (_) {}

        iframe.onload = () => {
            const doc = iframe.contentDocument || iframe.contentWindow.document;

            // Verificar disponibilidad de html2pdf para evitar PDFs en blanco
            if (typeof html2pdf === 'undefined') {
                document.body.removeChild(iframe);
                console.error('html2pdf no está disponible. Verifica la conexión o el CDN.');
                showNotification('No se pudo cargar el generador de PDF. Reintenta más tarde.', 'error');
                return;
            }

            // Asegurar que los recursos relativos se resuelvan correctamente estableciendo <base> absoluto
            // Usar URL absoluta evita que se resuelva como "Img/Img/" al estar dentro de /Img/
            const externalUrl = new URL(externalHtmlPath, window.location.href);
            const absoluteBaseHref = externalUrl.href.substring(0, externalUrl.href.lastIndexOf('/') + 1);
            let baseTag = doc.querySelector('base');
            if (!baseTag) {
                baseTag = doc.createElement('base');
                doc.head.prepend(baseTag);
            }
            baseTag.href = absoluteBaseHref;

            // Ajustar el tamaño del iframe al tamaño del contenido para capturarlo completamente
            let width = Math.max(doc.documentElement.scrollWidth, doc.body.scrollWidth, doc.documentElement.clientWidth);
            let height = Math.max(doc.documentElement.scrollHeight, doc.body.scrollHeight, doc.documentElement.clientHeight);
            if (!width || !height) {
                // Fallback de seguridad si las dimensiones no se calcularon
                width = 1024;
                height = 1448; // aprox A4 @ 96dpi
            }
            iframe.style.width = width + 'px';
            iframe.style.height = height + 'px';

            const opt = {
                margin: [10, 10, 10, 10],
                filename: 'Folleto_Plan_de_Estudios_Comercio45.pdf',
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: {
                    scale: 2,
                    useCORS: true,
                    allowTaint: true,
                    windowWidth: width,
                    windowHeight: height,
                    backgroundColor: '#ffffff'
                },
                jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
            };

            const waitFonts = doc.fonts && doc.fonts.ready ? doc.fonts.ready : Promise.resolve();
            const imgs = Array.from(doc.images || []);
            const waitImages = Promise.all(imgs.map(img => img.complete ? Promise.resolve() : new Promise(res => { img.onload = res; img.onerror = res; })));

            Promise.all([waitFonts, waitImages]).then(() => {
                // Esperar un frame para asegurar layout estable antes de capturar
                requestAnimationFrame(() => {
                    html2pdf().set(opt).from(doc.documentElement).save().then(() => {
                        document.body.removeChild(iframe);
                        showNotification('¡Folleto PDF descargado correctamente!', 'success');

                        // Track folleto download
                        if (typeof gtag !== 'undefined') {
                            gtag('event', 'folleto_download', {
                                'content_type': 'folleto_materias',
                                'download_method': 'external_html'
                            });
                        }
                    }).catch(err => {
                        document.body.removeChild(iframe);
                        console.error('Error generando PDF:', err);
                        // Fallback: intentar vía fetch si falla la captura del iframe
                        try {
                            convertExternalHtmlToPdfViaFetch();
                        } catch (e) {
                            showNotification('Ocurrió un error al generar el PDF del folleto.', 'error');
                        }
                    });
                });
            });
        };

        iframe.onerror = () => {
            document.body.removeChild(iframe);
            // Fallback inmediato al no poder cargar el HTML externo en iframe
            try {
                convertExternalHtmlToPdfViaFetch();
            } catch (e) {
                showNotification('No se pudo cargar el folleto HTML externo.', 'error');
            }
        };
    } catch (e) {
        console.error('Error preparando la conversión del HTML a PDF:', e);
        showNotification('Error al preparar la conversión del folleto.', 'error');
    }
}

// Fallback: convertir HTML externo a PDF vía fetch y render en contenedor temporal
function convertExternalHtmlToPdfViaFetch() {
    const externalHtmlPath = 'Img/Folleto_Plan_de_Estudios_Comercio45.html';
    const externalUrl = new URL(externalHtmlPath, window.location.href);
    const absoluteBaseHref = externalUrl.href.substring(0, externalUrl.href.lastIndexOf('/') + 1);

    fetch(externalHtmlPath, { cache: 'no-cache' })
        .then(resp => resp.text())
        .then(htmlText => {
            const parser = new DOMParser();
            const parsed = parser.parseFromString(htmlText, 'text/html');

            const container = document.createElement('div');
            container.style.position = 'absolute';
            container.style.left = '0';
            container.style.top = '0';
            container.style.opacity = '0';
            container.style.pointerEvents = 'none';
            container.style.zIndex = '-1';

            // Inyectar estilos y cuerpo del HTML
            const shadow = document.createElement('div');
            shadow.innerHTML = (parsed.head ? parsed.head.innerHTML : '') + (parsed.body ? parsed.body.innerHTML : htmlText);
            container.appendChild(shadow);
            document.body.appendChild(container);

            // Reescribir rutas relativas de imágenes a absolutas
            Array.from(container.querySelectorAll('img[src]')).forEach(img => {
                try {
                    const src = img.getAttribute('src');
                    const url = new URL(src, absoluteBaseHref);
                    img.src = url.href;
                } catch (_) {}
            });

            // Medir dimensiones para html2canvas
            const width = Math.max(container.scrollWidth, container.clientWidth, document.documentElement.clientWidth);
            const height = Math.max(container.scrollHeight, container.clientHeight, document.documentElement.clientHeight);

            const opt = {
                margin: [10, 10, 10, 10],
                filename: 'Folleto_Plan_de_Estudios_Comercio45.pdf',
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: {
                    scale: 2,
                    useCORS: true,
                    allowTaint: true,
                    windowWidth: width,
                    windowHeight: height,
                    backgroundColor: '#ffffff'
                },
                jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
            };

            const waitFonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
            const imgs = Array.from(container.querySelectorAll('img'));
            const waitImages = Promise.all(imgs.map(img => img.complete ? Promise.resolve() : new Promise(res => { img.onload = res; img.onerror = res; })));            

            Promise.all([waitFonts, waitImages]).then(() => {
                requestAnimationFrame(() => {
                    html2pdf().set(opt).from(container).save().then(() => {
                        document.body.removeChild(container);
                        showNotification('¡Folleto PDF descargado correctamente!', 'success');
                        if (typeof gtag !== 'undefined') {
                            gtag('event', 'folleto_download', {
                                'content_type': 'folleto_materias',
                                'download_method': 'external_html_fetch'
                            });
                        }
                    }).catch(err => {
                        document.body.removeChild(container);
                        console.error('Error generando PDF (fallback):', err);
                        showNotification('Ocurrió un error al generar el PDF del folleto.', 'error');
                    });
                });
            });
        })
        .catch(err => {
            console.error('No se pudo obtener el HTML externo vía fetch:', err);
            showNotification('No se pudo obtener el folleto para convertir a PDF.', 'error');
        });
}

// ===== PDF VIEWER FUNCTIONALITY =====
let currentPdfUrl = '';

function openPdfViewer(pdfUrl, title) {
    currentPdfUrl = pdfUrl;
    const modal = new bootstrap.Modal(document.getElementById('pdfModal'));
    const modalTitle = document.getElementById('pdfModalLabel');
    const pdfViewer = document.getElementById('pdfViewer');
    const pdfLoading = document.getElementById('pdfLoading');
    
    // Update modal title
    modalTitle.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="me-2">
            <path d="M14 2H6A2 2 0 0 0 4 4V20A2 2 0 0 0 6 22H18A2 2 0 0 0 20 20V8L14 2Z" stroke="currentColor" stroke-width="2"/>
            <polyline points="14,2 14,8 20,8" stroke="currentColor" stroke-width="2"/>
        </svg>
        ${title}
    `;
    
    // Show loading and hide iframe
    pdfLoading.style.display = 'flex';
    pdfViewer.style.display = 'none';
    
    // Load PDF
    pdfViewer.src = pdfUrl;
    
    // Show modal
    modal.show();
    
    // Track PDF views
    if (typeof gtag !== 'undefined') {
        gtag('event', 'pdf_view', {
            'pdf_title': title,
            'pdf_url': pdfUrl
        });
    }
}

function hidePdfLoading() {
    const pdfViewer = document.getElementById('pdfViewer');
    const pdfLoading = document.getElementById('pdfLoading');
    
    pdfLoading.style.display = 'none';
    pdfViewer.style.display = 'block';
}

function downloadCurrentPdf() {
    if (currentPdfUrl) {
        const link = document.createElement('a');
        // Manejar espacios y caracteres especiales en la URL
        link.href = encodeURI(currentPdfUrl);
        link.download = currentPdfUrl.split('/').pop();
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Track downloads
        if (typeof gtag !== 'undefined') {
            gtag('event', 'pdf_download', {
                'pdf_url': currentPdfUrl
            });
        }
    }
}

// Enhanced download brochure function
function downloadBrochure() {
    // Create a comprehensive brochure with all information
    const brochureContent = {
        title: "Técnico Superior en Análisis Funcional de Sistemas Informáticos",
        institution: "Escuela Superior de Comercio Nº 45 - Dr. José Roberto González",
        documents: [
            'Resolucion/Diseño_Curricular_Analisis_Funcional_de_Sistemas_Informaticos.pdf',
            'Resolucion/Dec-1559-7-1-Prác-Profesionalizantes.pdf',
            'Resolucion/Dec-4199-15-Reglamento-Académico-Marco-RAM.pdf',
            'Resolucion/RAI esc45 san justo version final.pdf'
        ]
    };
    
    // For now, download the main curriculum document
    openPdfViewer('Resolucion/Diseño_Curricular_Analisis_Funcional_de_Sistemas_Informaticos.pdf', 'Folleto Informativo - Plan de Estudios');
    
    // Show success message
    showNotification('¡Folleto informativo abierto! Puedes descargarlo usando el botón de descarga.', 'success');
}

// ===== NOTIFICATION SYSTEM =====
// (This function is already defined above, keeping it here for completeness if it were separate)
// function showNotification(message, type = 'info') { ... }

// ===== ENHANCED FORM HANDLING =====
function initForms() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };
        
        // Validate form
        if (!formData.name || !formData.email || !formData.subject || !formData.message) {
            showNotification('Por favor, completá todos los campos obligatorios.', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            showNotification('Por favor, ingresá un email válido.', 'error');
            return;
        }
        
        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = `
            <span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
            Enviando...
        `;
        submitBtn.disabled = true;
        
        // Simulate form submission (replace with actual form handling)
        setTimeout(() => {
            // Reset form
            contactForm.reset();
            
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Show success message
            showNotification('¡Mensaje enviado correctamente! Te contactaremos pronto.', 'success');
            
            // Track form submission
            if (typeof gtag !== 'undefined') {
                gtag('event', 'form_submit', {
                    'form_name': 'contact_form',
                    'subject': formData.subject
                });
            }
        }, 2000);
    });
    
    // Real-time validation
    const inputs = contactForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
    });
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let message = '';
    
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        message = 'Este campo es obligatorio';
    } else if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            message = 'Ingresá un email válido';
        }
    }
    
    // Remove existing feedback
    const existingFeedback = field.parentNode.querySelector('.invalid-feedback');
    if (existingFeedback) {
        existingFeedback.remove();
    }
    
    if (isValid) {
        field.classList.remove('is-invalid');
        field.classList.add('is-valid');
    } else {
        field.classList.remove('is-valid');
        field.classList.add('is-invalid');
        
        const feedback = document.createElement('div');
        feedback.className = 'invalid-feedback';
        feedback.textContent = message;
        field.parentNode.appendChild(feedback);
    }
}

// ===== ERROR HANDLING =====
window.addEventListener('error', (e) => {
    console.error('Error occurred:', e.error);
    // In production, you might want to send this to a logging service
});

// ===== ANALYTICS AND PERFORMANCE =====
if ('performance' in window) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const perfData = performance.getEntriesByType('navigation')[0];
            console.log('Page load time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
        }, 0);
    });
}

// ===== INITIALIZE WHEN DOM IS READY =====
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        console.log('Escuela Superior de Comercio Nº 45 - Website Loaded Successfully! 🎓');
    });
} else {
    console.log('Escuela Superior de Comercio Nº 45 - Website Loaded Successfully! 🎓');
}
