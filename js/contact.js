/**
 * Serenity Spa & Wellness - Contact Page Scripts
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize map
    initMap();

    // Initialize contact form submission
    initContactForm();
});

/**
 * Google Maps integration
 */
function initMap() {
    // This function will be called by the Google Maps API script
    // Implementation depends on having a Google Maps API key
    const mapContainer = document.getElementById('google-map');

    if (!mapContainer) return;

    // For demonstration purposes, we'll show a placeholder message
    // In a real implementation, you would use the Google Maps JavaScript API
    mapContainer.innerHTML = `
        <div class="map-placeholder">
            <i class="fas fa-map-marker-alt"></i>
            <p>Interactive map would be displayed here with Google Maps API</p>
            <p>Serenity Spa & Wellness<br>123 Relaxation Avenue<br>Wellness District, WD 12345</p>
        </div>
    `;
}

/**
 * Contact form submission
 */
function initContactForm() {
    const contactForm = document.getElementById('contact-form');

    if (!contactForm) return;

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Simple form validation
        const name = contactForm.querySelector('#name').value.trim();
        const email = contactForm.querySelector('#email').value.trim();
        const subject = contactForm.querySelector('#subject').value.trim();
        const message = contactForm.querySelector('#message').value.trim();

        if (!name || !email || !subject || !message) {
            alert('Please fill out all fields in the contact form.');
            return;
        }

        if (!isValidEmail(email)) {
            alert('Please enter a valid email address.');
            return;
        }

        // Show success message (in a real implementation, you would send the form data to a server)
        const formContainer = document.querySelector('.form-container');
        const successMessage = document.querySelector('.contact-success-message');

        if (formContainer && successMessage) {
            formContainer.style.display = 'none';
            successMessage.style.display = 'block';
        } else {
            alert('Thank you! Your message has been sent successfully. We will get back to you soon.');
        }
    });
}

/**
 * Validate email format
 * @param {string} email - The email to validate
 * @return {boolean} Whether the email is valid
 */
function isValidEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(email);
}