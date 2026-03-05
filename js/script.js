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
    initCareerSelector();
    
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

// ===== CAREER SELECTOR: cards con imagen, toggle y panel de contenido =====
// Comportamiento: click en card muestra contenido debajo; click en la misma card lo oculta (toggle).
// Click en otra card oculta el contenido anterior y muestra el nuevo.
function initCareerSelector() {
    const selector = document.getElementById('career-selector');
    const careerContent = document.getElementById('career-content');
    const placeholder = document.getElementById('career-content-placeholder');
    const cards = selector ? selector.querySelectorAll('.career-card') : [];
    const panels = {
        sistemas: document.getElementById('career-sistemas'),
        administracion: document.getElementById('career-administracion')
    };

    if (!cards.length || !panels.sistemas || !panels.administracion) return;

    // Animación de entrada: mostrar cards con stagger cuando la sección entra en viewport
    if (selector) {
        const careerSection = document.getElementById('la-carrera');
        if (careerSection) {
            const careerObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        selector.classList.add('is-visible');
                    }
                });
            }, { rootMargin: '0px 0px -80px 0px', threshold: 0.1 });
            careerObserver.observe(careerSection);
        }
    }

    /** Oculta todo el contenido de carrera y vuelve a mostrar el placeholder (toggle off). */
    function hideCareerContent() {
        cards.forEach(card => {
            card.classList.remove('active');
            card.setAttribute('aria-selected', 'false');
        });

        const activePanel = Object.values(panels).find(p => p && p.classList.contains('active'));
        const duration = 250;

        if (activePanel) {
            activePanel.classList.add('career-panel--closing');
            let done = false;
            const afterClose = () => {
                if (done) return;
                done = true;
                activePanel.classList.remove('active', 'career-panel-enter', 'career-panel--closing');
                activePanel.setAttribute('aria-hidden', 'true');
                activePanel.style.display = 'none';
                activePanel.removeEventListener('transitionend', afterClose);
                if (placeholder) {
                    placeholder.classList.remove('career-placeholder-hidden');
                    placeholder.setAttribute('aria-hidden', 'false');
                    placeholder.style.display = '';
                }
            };
            activePanel.addEventListener('transitionend', afterClose);
            setTimeout(afterClose, duration + 50);
        } else {
            Object.keys(panels).forEach(id => {
                const panel = panels[id];
                if (panel) {
                    panel.classList.remove('active', 'career-panel-enter', 'career-panel--closing');
                    panel.setAttribute('aria-hidden', 'true');
                    panel.style.display = 'none';
                }
            });
            if (placeholder) {
                placeholder.classList.remove('career-placeholder-hidden');
                placeholder.setAttribute('aria-hidden', 'false');
                placeholder.style.display = '';
            }
        }
    }

    /** Muestra el panel de la carrera elegida y oculta el resto. */
    function showCareer(careerId) {
        const currentPanel = panels[careerId];
        const isAlreadyActive = currentPanel && currentPanel.classList.contains('active');

        // Toggle: si la card ya estaba seleccionada, ocultar contenido y mostrar placeholder
        if (isAlreadyActive) {
            hideCareerContent();
            return;
        }

        // Quitar estado activo de todas las cards y marcar solo la elegida
        cards.forEach(card => {
            const isActive = card.dataset.career === careerId;
            card.classList.toggle('active', isActive);
            card.setAttribute('aria-selected', isActive);
        });

        // Ocultar placeholder y mostrar solo el panel de la carrera seleccionada
        if (placeholder) {
            placeholder.classList.add('career-placeholder-hidden');
            placeholder.setAttribute('aria-hidden', 'true');
            placeholder.style.display = 'none';
        }
        Object.keys(panels).forEach(id => {
            const panel = panels[id];
            if (!panel) return;
            const visible = id === careerId;
            panel.classList.remove('career-panel--closing');
            panel.classList.toggle('active', visible);
            panel.setAttribute('aria-hidden', !visible);
            panel.style.display = visible ? 'block' : 'none';
            if (visible) panel.classList.add('career-panel-enter');
        });

        // Scroll suave al contenedor de contenido (útil en móvil)
        if (careerContent) {
            requestAnimationFrame(() => {
                careerContent.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            });
        }
    }

    cards.forEach(card => {
        card.addEventListener('click', function () {
            showCareer(this.dataset.career);
        });
        card.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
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

// ===== DOCUMENTS DROPDOWN (compatibilidad) =====
function initDocumentsDropdown() {
    // Los documentos se muestran como botones en la sección de carrera
    // Esta función se mantiene por compatibilidad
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
}
// ===== CAMPUS VIRTUAL FUNCTIONALITY =====
function showCampusVirtual() {
    showNotification('Próximamente estará disponible el Campus Virtual. Estamos trabajando para ofrecerte un espacio completo de recursos, actividades y herramientas académicas. Muy pronto vas a poder acceder. ¡No te lo pierdas!', 'info');
    
    // Track campus virtual clicks
            if (typeof gtag !== 'undefined') {
        gtag('event', 'campus_virtual_click', {
            'content_type': 'campus_virtual',
            'status': 'coming_soon'
        });
    }
}

// ===== PLAN DE ESTUDIOS PDF DOWNLOAD =====
function downloadPlanEstudiosPDF() {
    // Get the button and add loading state
    const button = event.target;
    const originalText = button.innerHTML;
    
    // Add loading state
    button.classList.add('loading');
    button.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="me-2"><path d="M21 15V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V15" stroke="currentColor" stroke-width="2"/><polyline points="7,10 12,15 17,10" stroke="currentColor" stroke-width="2"/><line x1="12" y1="15" x2="12" y2="3" stroke="currentColor" stroke-width="2"/></svg>Generando PDF...';
    
    // Show loading notification
    showNotification('Generando PDF del Plan de Estudios...', 'info');
    
    try {
        // Create PDF using jsPDF directly
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF('p', 'mm', 'a4');
        
        // Set font
        doc.setFont('helvetica');
        
        // Colors
        const primaryColor = '#2f6c3a';
        const secondaryColor = '#e3b800';
        const textColor = '#333333';
        
        let yPosition = 20;
        
        // Header
        doc.setFontSize(20);
        doc.setTextColor(primaryColor);
        doc.text('Escuela Superior de Comercio Nº 45', 105, yPosition, { align: 'center' });
        yPosition += 10;
        
        doc.setFontSize(16);
        doc.text('"Dr. José Roberto González"', 105, yPosition, { align: 'center' });
        yPosition += 8;
        
        doc.setFontSize(14);
        doc.setTextColor(secondaryColor);
        doc.text('Técnico Superior en Análisis Funcional de Sistemas Informáticos', 105, yPosition, { align: 'center' });
        yPosition += 8;
        
        doc.setFontSize(12);
        doc.setTextColor(textColor);
        doc.text('1957 – Educación, Formación y Trabajo – 2025', 105, yPosition, { align: 'center' });
        yPosition += 20;
        
        // Información General
        doc.setFontSize(14);
        doc.setTextColor(primaryColor);
        doc.text('Información General', 20, yPosition);
        yPosition += 8;
        
        // Draw line
        doc.setDrawColor(secondaryColor);
        doc.setLineWidth(0.5);
        doc.line(20, yPosition, 190, yPosition);
        yPosition += 10;
        
        doc.setFontSize(11);
        doc.setTextColor(textColor);
        doc.text('Duración: 3 años', 20, yPosition);
        doc.text('Nivel: Superior No Universitario', 105, yPosition);
        doc.text('Validez: Nacional', 150, yPosition);
        yPosition += 6;
        
        doc.text('Modalidad: Presencial, Semipresencial y Libre', 20, yPosition);
        yPosition += 6;
        
        doc.text('Dirección: Av. Iriondo 3233, San Justo, Santa Fe', 20, yPosition);
        yPosition += 6;
        
        doc.text('Teléfono: 03498-427474', 20, yPosition);
        yPosition += 15;
        
        // Plan de Estudios
        doc.setFontSize(14);
        doc.setTextColor(primaryColor);
        doc.text('Plan de Estudios', 20, yPosition);
        yPosition += 8;
        
        // Draw line
        doc.line(20, yPosition, 190, yPosition);
        yPosition += 10;
        
        // Primer Año
        doc.setFontSize(12);
        doc.setTextColor(primaryColor);
        doc.text('PRIMER AÑO', 20, yPosition);
        yPosition += 8;
        
        const primerAnio = [
            '• Comunicación',
            '• Unidad de Definición Institucional I',
            '• Matemática',
            '• Inglés Técnico I',
            '• Psicosociología de las Organizaciones',
            '• Modelos de Negocios',
            '• Arquitectura de las Computadoras',
            '• Gestión de Software I',
            '• Análisis de Sistemas Organizacionales'
        ];
        
        doc.setFontSize(10);
        doc.setTextColor(textColor);
        primerAnio.forEach(materia => {
            doc.text(materia, 25, yPosition);
            yPosition += 5;
        });
        
        yPosition += 5;
        
        // Segundo Año
        doc.setFontSize(12);
        doc.setTextColor(primaryColor);
        doc.text('SEGUNDO AÑO', 20, yPosition);
        yPosition += 8;
        
        const segundoAnio = [
            '• Problemáticas Socio Contemporáneas',
            '• Unidad de Definición Institucional II',
            '• Inglés Técnico II',
            '• Estadística',
            '• Innovación y Desarrollo Emprendedor',
            '• Gestión de Software II',
            '• Estrategias de Negocios',
            '• Desarrollo de Sistemas',
            '• Práctica Profesionalizante I'
        ];
        
        doc.setFontSize(10);
        doc.setTextColor(textColor);
        segundoAnio.forEach(materia => {
            doc.text(materia, 25, yPosition);
            yPosition += 5;
        });
        
        yPosition += 5;
        
        // Tercer Año
        doc.setFontSize(12);
        doc.setTextColor(primaryColor);
        doc.text('TERCER AÑO', 20, yPosition);
        yPosition += 8;
        
        const tercerAnio = [
            '• Ética y Responsabilidad Social',
            '• Derecho y Legislación Laboral',
            '• Redes y Comunicaciones',
            '• Seguridad de los Sistemas',
            '• Bases de Datos',
            '• Sistema de Información Organizacional',
            '• Desarrollo de Sistemas Web',
            '• Práctica Profesionalizante II'
        ];
        
        doc.setFontSize(10);
        doc.setTextColor(textColor);
        tercerAnio.forEach(materia => {
            doc.text(materia, 25, yPosition);
            yPosition += 5;
        });
        
        yPosition += 15;
        
        // Perfil Profesional
        doc.setFontSize(14);
        doc.setTextColor(primaryColor);
        doc.text('Perfil Profesional', 20, yPosition);
        yPosition += 8;
        
        // Draw line
        doc.line(20, yPosition, 190, yPosition);
        yPosition += 10;
        
        doc.setFontSize(10);
        doc.setTextColor(textColor);
        const perfilText = 'El Técnico Superior en Análisis Funcional de Sistemas Informáticos está capacitado para comprender e interpretar los fines, negocios o actividades de una organización, analizar sus procesos, identificar necesidades de información y proponer mejoras. Puede especificar requisitos de software, elaborar manuales y procedimientos, y apoyar la implementación de sistemas actuando como nexo entre usuarios y el equipo de desarrollo.';
        
        const splitPerfil = doc.splitTextToSize(perfilText, 170);
        doc.text(splitPerfil, 20, yPosition);
        yPosition += splitPerfil.length * 5 + 10;
        
        // Competencias
        doc.setFontSize(12);
        doc.setTextColor(primaryColor);
        doc.text('Posee competencias para:', 20, yPosition);
        yPosition += 8;
        
        const competencias = [
            '• Relevar y documentar requerimientos funcionales y no funcionales',
            '• Modelar procesos organizacionales y representar la operatoria de la empresa',
            '• Definir el alcance funcional de proyectos y estimar su tamaño y complejidad',
            '• Analizar problemas, validar requisitos y transferirlos al equipo técnico',
            '• Planificar y ejecutar pruebas funcionales',
            '• Elaborar documentación técnica y de usuario',
            '• Capacitar usuarios y acompañar la puesta en marcha de soluciones',
            '• Gestionar cambios de requisitos y administrar solicitudes de mejora',
            '• Generar propuestas innovadoras y proyectos propios dentro del ámbito informático'
        ];
        
        doc.setFontSize(10);
        doc.setTextColor(textColor);
        competencias.forEach(competencia => {
            doc.text(competencia, 25, yPosition);
            yPosition += 5;
        });
        
        yPosition += 15;
        
        // Área Ocupacional
        doc.setFontSize(14);
        doc.setTextColor(primaryColor);
        doc.text('Área Ocupacional', 20, yPosition);
        yPosition += 8;
        
        // Draw line
        doc.line(20, yPosition, 190, yPosition);
        yPosition += 10;
        
        doc.setFontSize(10);
        doc.setTextColor(textColor);
        const areaText = 'Puede desempeñarse en organismos públicos, privados y del tercer sector, empresas de software, consultoras, o de forma independiente, participando en proyectos de informatización, optimización de procesos y adaptación a nuevos requerimientos.';
        
        const splitArea = doc.splitTextToSize(areaText, 170);
        doc.text(splitArea, 20, yPosition);
        yPosition += splitArea.length * 5 + 20;
        
        // Footer
        doc.setDrawColor(secondaryColor);
        doc.setLineWidth(0.5);
        doc.line(20, yPosition, 190, yPosition);
        yPosition += 10;
        
        doc.setFontSize(9);
        doc.setTextColor('#666666');
        doc.text('Escuela Superior de Comercio Nº 45 "Dr. José Roberto González"', 105, yPosition, { align: 'center' });
        yPosition += 5;
        doc.text('Av. Iriondo 3233, San Justo, Santa Fe - Tel: 03498-427474', 105, yPosition, { align: 'center' });
        yPosition += 5;
        doc.text('Sitio web: comercio45.edu.ar - Email: info@comercio45.edu.ar', 105, yPosition, { align: 'center' });
        
        // Save the PDF
        doc.save('Plan_de_Estudios_Comercio45.pdf');
        
        // Restore button state
        button.classList.remove('loading');
        button.innerHTML = originalText;
        
        // Show success notification
        showNotification('PDF del Plan de Estudios descargado exitosamente', 'success');
        
        // Track PDF download
        if (typeof gtag !== 'undefined') {
            gtag('event', 'pdf_download', {
                'content_type': 'plan_estudios',
                'file_name': 'Plan_de_Estudios_Comercio45.pdf'
            });
        }
        
    } catch (error) {
        // Restore button state
        button.classList.remove('loading');
        button.innerHTML = originalText;
        
        // Show error notification
        showNotification('Error al generar el PDF. Por favor, intentá nuevamente.', 'error');
        console.error('Error generating PDF:', error);
    }
}
