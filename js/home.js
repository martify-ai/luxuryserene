/**
 * Serenity Spa & Wellness - Home Page Scripts
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize testimonials carousel
    initTestimonialCarousel();
});

/**
 * Testimonial carousel functionality
 */
function initTestimonialCarousel() {
    const testimonials = document.querySelectorAll('.testimonial');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    if (!testimonials.length || !dots.length) return;

    let currentIndex = 0;

    // Set the first testimonial as active
    testimonials[0].classList.add('active');
    dots[0].classList.add('active');

    // Function to show a specific testimonial
    function showTestimonial(index) {
        // Hide all testimonials
        testimonials.forEach(testimonial => {
            testimonial.classList.remove('active');
        });

        // Remove active class from all dots
        dots.forEach(dot => {
            dot.classList.remove('active');
        });

        // Show the selected testimonial
        testimonials[index].classList.add('active');
        dots[index].classList.add('active');

        // Update current index
        currentIndex = index;
    }

    // Previous button click
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            let newIndex = currentIndex - 1;
            if (newIndex < 0) {
                newIndex = testimonials.length - 1;
            }
            showTestimonial(newIndex);
        });
    }

    // Next button click
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            let newIndex = currentIndex + 1;
            if (newIndex >= testimonials.length) {
                newIndex = 0;
            }
            showTestimonial(newIndex);
        });
    }

    // Dot clicks
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showTestimonial(index);
        });
    });

    // Auto-advance testimonials every 5 seconds
    setInterval(() => {
        let newIndex = currentIndex + 1;
        if (newIndex >= testimonials.length) {
            newIndex = 0;
        }
        showTestimonial(newIndex);
    }, 5000);
}