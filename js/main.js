/**
 * Serenity Spa & Wellness - Main JavaScript
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize navigation
    initNavigation();

    // Smooth scrolling for anchor links
    initSmoothScroll();

    // Initialize animations
    initAnimations();

    // Handle modals
    initModals();
});

/**
 * Navigation functionality
 */
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    // Toggle mobile menu
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');

            // Toggle hamburger animation
            this.classList.toggle('active');

            // If menu is open, set the bars to dark color regardless of scroll position
            const bars = this.querySelectorAll('.bar');
            if (navLinks.classList.contains('active')) {
                bars.forEach(bar => {
                    bar.style.backgroundColor = '#3a3a3a';
                });
            } else {
                // Restore colors based on scroll position
                const scrolled = window.scrollY > 50;
                bars.forEach(bar => {
                    bar.style.backgroundColor = scrolled ? '#3a3a3a' : '#fff';
                });
            }
        });
    }

    // Close mobile menu when a link is clicked
    const navLinkElements = document.querySelectorAll('.nav-links li a');
    navLinkElements.forEach(link => {
        link.addEventListener('click', function() {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                if (menuToggle) menuToggle.classList.remove('active');
            }
        });
    });

    // Change navbar background on scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Initial check for scroll position on page load
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    }

    // Set active link based on current page
    const currentPage = window.location.pathname.split("/").pop() || 'index.html';
    navLinkElements.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });
}

/**
 * Smooth scrolling for anchor links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');

            // Skip if it's just "#" or empty
            if (targetId === "#" || !targetId) return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                e.preventDefault();

                const navbarHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Animation on scroll
 */
function initAnimations() {
    const revealElements = document.querySelectorAll('.reveal-on-scroll');

    function revealOnScroll() {
        const windowHeight = window.innerHeight;
        const revealPoint = 150;

        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;

            if (elementTop < windowHeight - revealPoint) {
                element.classList.add('active');
            }
        });
    }

    // Initial check on page load
    revealOnScroll();

    // Check on scroll
    window.addEventListener('scroll', revealOnScroll);
}

/**
 * Modal functionality
 */
function initModals() {
    const modals = document.querySelectorAll('.modal');

    modals.forEach(modal => {
        // Get all close elements for this modal
        const closeElements = modal.querySelectorAll('.modal-close, .modal-close-btn');

        // Close the modal when any close element is clicked
        closeElements.forEach(element => {
            element.addEventListener('click', () => {
                modal.style.display = 'none';
            });
        });

        // Close the modal when clicking outside of the content
        modal.addEventListener('click', event => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    });

    // Close modals on escape key
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            modals.forEach(modal => {
                modal.style.display = 'none';
            });
        }
    });
}

/**
 * Shows a modal by its ID
 * @param {string} modalId - The ID of the modal to show
 */
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
    }
}