/**
 * MODERN PAINTING GALLERY - INTERACTIVE BEHAVIOR
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Scroll Animations
    initScrollAnimations();
    
    // Initialize Navigation specific behaviors
    initNavigation();
    
    // Initialize Form Animations (if forms exist)
    initFormAnimations();
    
    // Initialize Image Upload Previews
    initImagePreview();
});

/**
 * Handle scroll animations using Intersection Observer
 */
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const animateOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once visible to run animation only once
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Target elements to animate
    document.querySelectorAll('.painting-card, .page-header, .form-container').forEach(el => {
        el.style.opacity = '0';
        el.classList.add('animate-on-scroll');
        animateOnScroll.observe(el);
    });

    // Add CSS transition class dynamically
    const style = document.createElement('style');
    style.textContent = `
        .animate-on-scroll {
            transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        .animate-on-scroll.visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
}

/**
 * Navigation Bar Logic
 */
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', () => {
            link.style.transform = 'translateY(-2px)';
        });
        
        link.addEventListener('mouseleave', () => {
            link.style.transform = 'translateY(0)';
        });
    });

    // Active link handling based on current URL
    const currentPath = window.location.pathname;
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });
}

/**
 * Form Animations & Interactions
 */
function initFormAnimations() {
    const inputs = document.querySelectorAll('.form-input, .form-select, .form-textarea');
    
    inputs.forEach(input => {
        // Float label logic or focus effects
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('input-focused');
        });
        
        input.addEventListener('blur', () => {
            input.parentElement.classList.remove('input-focused');
        });
    });
}

/**
 * Image Upload Preview
 */
function initImagePreview() {
    const imageInput = document.getElementById('image');
    if (!imageInput) return;

    // Create preview container if not exists (for Add page)
    let previewContainer = document.querySelector('.image-preview');
    if (!previewContainer) {
        previewContainer = document.createElement('div');
        previewContainer.className = 'image-preview';
        // Insert after the input's container
        imageInput.closest('.file-upload-container')?.appendChild(previewContainer);
    }

    imageInput.addEventListener('change', function(e) {
        const file = this.files[0];
        
        if (file) {
            const reader = new FileReader();
            
            reader.addEventListener('load', function() {
                // Check if preview image exists, otherwise create it
                let img = previewContainer.querySelector('img');
                if (!img) {
                    img = document.createElement('img');
                    previewContainer.appendChild(img);
                }
                
                img.src = this.result;
                img.style.display = 'block';
                
                // Add fade in animation
                img.style.opacity = '0';
                setTimeout(() => {
                    img.style.transition = 'opacity 0.5s ease';
                    img.style.opacity = '1';
                }, 50);
            });
            
            reader.readAsDataURL(file);
        }
    });
}

/**
 * Confirmation for Delete Actions
 */
function confirmDelete(event, entityName) {
    if (!confirm(`Êtes-vous sûr de vouloir supprimer cette ${entityName || 'entrée'} ?`)) {
        event.preventDefault();
        return false;
    }
    return true;
}

// Expose to window for inline onclick handlers if needed
window.confirmDelete = confirmDelete;
