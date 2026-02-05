/* =====================================================
   SRI RAM TROPHIES & GIFTS - JAVASCRIPT
   =====================================================
   
   TABLE OF CONTENTS:
   1. DOM Elements
   2. Navbar Functions
   3. Mobile Menu
   4. Smooth Scrolling
   5. Gallery Filter & Lightbox
   6. Testimonials Slider
   7. Contact Form
   8. Scroll Effects
   9. Utility Functions
   10. Initialization
   ===================================================== */

// =====================================================
// 1. DOM ELEMENTS
// =====================================================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const scrollTopBtn = document.getElementById('scrollTop');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.querySelector('.lightbox-close');
const galleryItems = document.querySelectorAll('.gallery-item');
const filterBtns = document.querySelectorAll('.filter-btn');
const testimonialsTrack = document.querySelector('.testimonials-track');
const testimonialCards = document.querySelectorAll('.testimonial-card');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const sliderDots = document.getElementById('sliderDots');
const contactForm = document.getElementById('contactForm');

// =====================================================
// 2. NAVBAR FUNCTIONS
// =====================================================

/**
 * Handle navbar scroll effect
 * Adds 'scrolled' class when page is scrolled down
 */
function handleNavbarScroll() {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

/**
 * Update active navigation link based on scroll position
 */
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (navLink) {
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
                navLink.classList.add('active');
            }
        }
    });
}

// =====================================================
// 3. MOBILE MENU
// =====================================================

/**
 * Toggle mobile menu visibility
 */
function openMobileMenu() {
    hamburger.classList.add('active');
    navLinks.classList.add('active');
    document.body.classList.add('menu-open');
}




/**
 * Close mobile menu
 */

function closeMobileMenu() {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
    document.body.classList.remove('menu-open');

    // mobile repaint safety
    document.body.style.overflow = '';
    document.body.offsetHeight;
}

// Event listeners for mobile menu
hamburger.addEventListener('click',()=>{
    if(document.body.classList.contains('menu-open')) {
        closeMobileMenu()
    }else{
        openMobileMenu()
    }
});



// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        closeMobileMenu();
    }
});

// =====================================================
// 4. SMOOTH SCROLLING
// =====================================================

/**
 * Smooth scroll to target section
 * @param {string} targetId - The ID of the target section
 */
function smoothScrollTo(targetId) {
    const target = document.querySelector(targetId);
    if (target) {
        const navbarHeight = navbar.offsetHeight;
        const targetPosition = target.offsetTop - navbarHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// Add smooth scroll to all anchor links
document.querySelectorAll('.nav-link[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        closeMobileMenu();
        const targetId = this.getAttribute('href');
        // allow menu animation to finish
        setTimeout(() => {
            smoothScrollTo(targetId);
        }, 50);
    });
});

// =====================================================
// 5. GALLERY FILTER & LIGHTBOX
// =====================================================

/**
 * Filter gallery items by category
 * @param {string} category - The category to filter by
 */
function filterGallery(category) {
    galleryItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        
        if (category === 'all' || itemCategory === category) {
            item.style.display = 'block';
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
            }, 50);
        } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.8)';
            setTimeout(() => {
                item.style.display = 'none';
            }, 300);
        }
    });
}

// Filter button click handlers
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Filter gallery
        const category = btn.getAttribute('data-filter');
        filterGallery(category);
    });
});

/**
 * Open lightbox with selected image
 * @param {string} imageSrc - Source of the image
 * @param {string} caption - Caption for the image
 */
function openLightbox(imageSrc, caption) {
    lightboxImage.src = imageSrc;
    lightboxCaption.textContent = caption;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

/**
 * Close lightbox
 */
function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

// Gallery item click handlers
galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const title = item.querySelector('h4');
        openLightbox(img.src, title ? title.textContent : '');
    });
});

// Lightbox close handlers
lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Close lightbox on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeLightbox();
        closeMobileMenu();
    }
});

// =====================================================
// 6. TESTIMONIALS SLIDER
// =====================================================

let currentSlide = 0;
const totalSlides = testimonialCards.length;
let autoSlideInterval;

/**
 * Create slider dots
 */
function createSliderDots() {
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('button');
        dot.classList.add('slider-dot');
        if (i === 0) dot.classList.add('active');
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dot.addEventListener('click', () => goToSlide(i));
        sliderDots.appendChild(dot);
    }
}

/**
 * Update slider dots
 */
function updateSliderDots() {
    const dots = sliderDots.querySelectorAll('.slider-dot');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

/**
 * Go to specific slide
 * @param {number} index - Slide index
 */
function goToSlide(index) {
    currentSlide = index;
    
    if (currentSlide >= totalSlides) currentSlide = 0;
    if (currentSlide < 0) currentSlide = totalSlides - 1;
    
    const offset = currentSlide * -100;
    testimonialsTrack.style.transform = `translateX(${offset}%)`;
    
    updateSliderDots();
    resetAutoSlide();
}

/**
 * Go to next slide
 */
function nextSlide() {
    goToSlide(currentSlide + 1);
}

/**
 * Go to previous slide
 */
function prevSlide() {
    goToSlide(currentSlide - 1);
}

/**
 * Start auto-slide
 */
function startAutoSlide() {
    autoSlideInterval = setInterval(nextSlide, 5000);
}

/**
 * Reset auto-slide timer
 */
function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
}

// Slider button event listeners
prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);

// Touch/swipe support for slider
let touchStartX = 0;
let touchEndX = 0;

testimonialsTrack.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
}, { passive: true });

testimonialsTrack.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].clientX;
    handleSwipe();
}, { passive: true });

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            nextSlide();
        } else {
            prevSlide();
        }
    }
}

// =====================================================
// 7. CONTACT FORM
// =====================================================

/**
 * Handle contact form submission
 * NOTE: This is a client-side handler. You'll need to integrate
 * with a backend service or form handling service like:
 * - Formspree
 * - Netlify Forms
 * - EmailJS
 * - Your own backend API
 */
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const data = {
        name: formData.get('name'),
        phone: formData.get('phone'),
        email: formData.get('email'),
        message: formData.get('message')
    };
    
    // Basic validation
    if (!data.name || !data.phone || !data.message) {
        showFormMessage('Please fill in all required fields.', 'error');
        return;
    }
    
    // Phone validation (basic)
    const phoneRegex = /^[0-9+\-\s()]{10,}$/;
    if (!phoneRegex.test(data.phone)) {
        showFormMessage('Please enter a valid phone number.', 'error');
        return;
    }
    
    // Email validation (if provided)
    if (data.email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showFormMessage('Please enter a valid email address.', 'error');
            return;
        }
    }
    
    // Show loading state
    const submitBtn = this.querySelector('.btn-submit');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = 'Sending...';
    submitBtn.disabled = true;
    
    // Simulate form submission (replace with actual submission logic)
    // REPLACE: Integrate with your preferred form handling service
    setTimeout(() => {
        // Success message
        showFormMessage('Thank you! Your enquiry has been sent. We will contact you soon.', 'success');
        
        // Reset form
        this.reset();
        
        // Restore button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 1500);
    
    // Example integration with Formspree:
    /*
    fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        body: formData,
        headers: {
            'Accept': 'application/json'
        }
    })
    .then(response => {
        if (response.ok) {
            showFormMessage('Thank you! Your enquiry has been sent.', 'success');
            this.reset();
        } else {
            throw new Error('Form submission failed');
        }
    })
    .catch(error => {
        showFormMessage('Oops! Something went wrong. Please try again.', 'error');
    })
    .finally(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    });
    */
});

/**
 * Show form message
 * @param {string} message - Message to display
 * @param {string} type - 'success' or 'error'
 */
function showFormMessage(message, type) {
    // Remove existing message
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create message element
    const messageEl = document.createElement('div');
    messageEl.className = `form-message ${type}`;
    messageEl.textContent = message;
    messageEl.style.cssText = `
        padding: 1rem;
        margin-bottom: 1rem;
        border-radius: 8px;
        font-weight: 500;
        text-align: center;
        background: ${type === 'success' ? '#d4edda' : '#f8d7da'};
        color: ${type === 'success' ? '#155724' : '#721c24'};
        border: 1px solid ${type === 'success' ? '#c3e6cb' : '#f5c6cb'};
        animation: fadeIn 0.3s ease;
    `;
    
    // Insert before submit button
    const submitBtn = contactForm.querySelector('.btn-submit');
    submitBtn.parentNode.insertBefore(messageEl, submitBtn);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (messageEl.parentNode) {
            messageEl.style.opacity = '0';
            setTimeout(() => messageEl.remove(), 300);
        }
    }, 5000);
}

// =====================================================
// 8. SCROLL EFFECTS
// =====================================================

/**
 * Show/hide scroll to top button
 */
function handleScrollTopBtn() {
    if (window.scrollY > 500) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
}

// Scroll to top button click
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

/**
 * Reveal elements on scroll
 */
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    const windowHeight = window.innerHeight;
    
    reveals.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
        }
    });
}

// Add reveal class to sections for scroll animation
document.querySelectorAll('.section-header, .feature-card, .gallery-item, .testimonial-card').forEach(el => {
    el.classList.add('reveal');
});

// =====================================================
// 9. UTILITY FUNCTIONS
// =====================================================

/**
 * Set current year in footer
 */
function setCurrentYear() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

/**
 * Lazy load images
 * Uses Intersection Observer for better performance
 */
function initLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.src; // Trigger load
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px'
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
}

/**
 * Smooth scroll polyfill check
 * Falls back to instant scroll if smooth scroll is not supported
 */
function checkSmoothScrollSupport() {
    if (!('scrollBehavior' in document.documentElement.style)) {
        console.log('Smooth scroll not supported, using fallback');
    }
}

// =====================================================
// 10. INITIALIZATION
// =====================================================

/**
 * Initialize all functionality when DOM is loaded
 */
function init() {
    // Set current year
    setCurrentYear();
    
    // Check smooth scroll support
    checkSmoothScrollSupport();
    
    // Initialize lazy loading
    initLazyLoading();
    
    // Create slider dots
    createSliderDots();
    
    // Start auto-slide for testimonials
    startAutoSlide();
    
    // Initial scroll check
    handleNavbarScroll();
    handleScrollTopBtn();
    
    console.log('Sri Ram Trophies Website initialized successfully!');
}

// Scroll event listeners (throttled for performance)
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (!scrollTimeout) {
        scrollTimeout = setTimeout(() => {
            handleNavbarScroll();
            handleScrollTopBtn();
            updateActiveNavLink();
            revealOnScroll();
            scrollTimeout = null;
        }, 10);
    }
}, { passive: true });

// Window resize handler
let resizeTimeout;
window.addEventListener('resize', () => {
    if (!resizeTimeout) {
        resizeTimeout = setTimeout(() => {
            // Close mobile menu on resize
            if (window.innerWidth > 768) {
                closeMobileMenu();
            }
            resizeTimeout = null;
        }, 100);
    }
}, { passive: true });

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', init);
