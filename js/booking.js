/**
 * Serenity Spa & Wellness - Booking Page Scripts
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize booking form steps
    initBookingSteps();

    // Initialize service selection
    initServiceSelection();

    // Initialize therapist selection
    initTherapistSelection();

    // Initialize date picker
    initDatePicker();

    // Initialize time slots
    initTimeSlots();

    // Initialize booking form submission
    initBookingForm();
});

/**
 * Booking form steps functionality
 */
function initBookingSteps() {
    const steps = document.querySelectorAll('.step');
    const bookingTabs = document.querySelectorAll('.booking-tab');
    const nextBtns = document.querySelectorAll('.next-step');
    const prevBtns = document.querySelectorAll('.prev-step');

    if (!steps.length || !bookingTabs.length) return;

    // Set first step as active
    steps[0].classList.add('active');
    bookingTabs[0].classList.add('active');

    // Next button clicks
    nextBtns.forEach((btn, index) => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();

            // Validate current step (simplified validation for demo)
            if (validateStep(index)) {
                // Mark current step as completed
                steps[index].classList.add('completed');

                // Hide current tab and show next tab
                bookingTabs[index].classList.remove('active');
                bookingTabs[index + 1].classList.add('active');

                // Update step indicators
                steps[index].classList.remove('active');
                steps[index + 1].classList.add('active');

                // Update booking summary
                updateBookingSummary();

                // Scroll to top of form
                scrollToElement('.booking-form-container');
            }
        });
    });

    // Previous button clicks
    prevBtns.forEach((btn, index) => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();

            // Calculate the previous step index
            const prevIndex = index - 1;

            // Hide current tab and show previous tab
            bookingTabs[index].classList.remove('active');
            bookingTabs[prevIndex].classList.add('active');

            // Update step indicators
            steps[index].classList.remove('active');
            steps[prevIndex].classList.add('active');

            // Scroll to top of form
            scrollToElement('.booking-form-container');
        });
    });
}

/**
 * Validate each step of the booking form
 * @param {number} stepIndex - The index of the step to validate
 * @return {boolean} Whether the step is valid
 */
function validateStep(stepIndex) {
    // Step 1: Service Selection
    if (stepIndex === 0) {
        const selectedService = document.querySelector('.service-option.selected');
        if (!selectedService) {
            alert('Please select a service to continue.');
            return false;
        }
        return true;
    }

    // Step 2: Therapist & Date/Time Selection
    if (stepIndex === 1) {
        const selectedTherapist = document.querySelector('.therapist-option.selected');
        const selectedDate = document.querySelector('.date-cell.active:not(.date-header)');
        const selectedTime = document.querySelector('.time-slot.active:not(.booked)');

        if (!selectedTherapist) {
            alert('Please select a therapist to continue.');
            return false;
        }
        if (!selectedDate) {
            alert('Please select a date to continue.');
            return false;
        }
        if (!selectedTime) {
            alert('Please select an available time slot to continue.');
            return false;
        }

        return true;
    }

    // Step 3: Personal Details
    if (stepIndex === 2) {
        const form = document.getElementById('personal-details-form');

        // Check required fields
        const name = form.querySelector('#full-name').value.trim();
        const email = form.querySelector('#email').value.trim();
        const phone = form.querySelector('#phone').value.trim();

        if (!name) {
            alert('Please enter your full name.');
            return false;
        }
        if (!email) {
            alert('Please enter your email address.');
            return false;
        }
        if (!isValidEmail(email)) {
            alert('Please enter a valid email address.');
            return false;
        }
        if (!phone) {
            alert('Please enter your phone number.');
            return false;
        }

        return true;
    }

    return true;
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

/**
 * Service selection functionality
 */
function initServiceSelection() {
    const serviceOptions = document.querySelectorAll('.service-option');

    serviceOptions.forEach(option => {
        option.addEventListener('click', () => {
            // Remove selected class from all options
            serviceOptions.forEach(opt => {
                opt.classList.remove('selected');
            });

            // Add selected class to clicked option
            option.classList.add('selected');

            // Check the radio button
            const radio = option.querySelector('input[type="radio"]');
            if (radio) {
                radio.checked = true;
            }
        });
    });
}

/**
 * Therapist selection functionality
 */
function initTherapistSelection() {
    const therapistOptions = document.querySelectorAll('.therapist-option');

    therapistOptions.forEach(option => {
        option.addEventListener('click', () => {
            // Remove selected class from all options
            therapistOptions.forEach(opt => {
                opt.classList.remove('selected');
            });

            // Add selected class to clicked option
            option.classList.add('selected');

            // Check the radio button
            const radio = option.querySelector('input[type="radio"]');
            if (radio) {
                radio.checked = true;
            }
        });
    });
}

/**
 * Date picker functionality
 */
function initDatePicker() {
    const dateGrid = document.querySelector('.date-grid');

    if (!dateGrid) return;

    // Get current date
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    // Create date cells for the next 14 days
    for (let i = 0; i < 14; i++) {
        const date = new Date(now);
        date.setDate(now.getDate() + i);

        // Skip past dates and Sundays (closed)
        if (i === 0 && date.getHours() >= 18) {
            continue; // Skip today if it's after 6pm
        }
        if (date.getDay() === 0) { // Sunday is 0
            continue;
        }

        const dateCell = document.createElement('div');
        dateCell.classList.add('date-cell');

        // Format date
        const day = date.getDate();
        const month = date.toLocaleString('default', { month: 'short' });

        dateCell.innerHTML = `
            <div>${day}</div>
            <small>${month}</small>
        `;

        // Add click event
        dateCell.addEventListener('click', function() {
            // Remove active class from all date cells
            document.querySelectorAll('.date-cell').forEach(cell => {
                cell.classList.remove('active');
            });

            // Add active class to clicked cell
            this.classList.add('active');

            // Update available time slots based on selected date
            updateTimeSlots(date);
        });

        dateGrid.appendChild(dateCell);
    }
}

/**
 * Update time slots based on selected date
 * @param {Date} selectedDate - The selected date
 */
function updateTimeSlots(selectedDate) {
    const timeSlots = document.querySelector('.time-slots');

    if (!timeSlots) return;

    // Clear existing time slots
    timeSlots.innerHTML = '';

    // Generate time slots from 9am to 7pm (with some random slots marked as booked)
    const startHour = 9; // 9am
    const endHour = 19; // 7pm

    for (let hour = startHour; hour < endHour; hour++) {
        for (let minute = 0; minute < 60; minute += 30) {
            // Format time
            const timeString = `${hour % 12 || 12}:${minute === 0 ? '00' : minute} ${hour < 12 ? 'AM' : 'PM'}`;

            const timeSlot = document.createElement('div');
            timeSlot.classList.add('time-slot');
            timeSlot.textContent = timeString;

            // Randomly mark some slots as booked (about 30% chance)
            const isBooked = Math.random() < 0.3;
            if (isBooked) {
                timeSlot.classList.add('booked');
            } else {
                // Add click event for available slots
                timeSlot.addEventListener('click', function() {
                    // Remove active class from all time slots
                    document.querySelectorAll('.time-slot').forEach(slot => {
                        slot.classList.remove('active');
                    });

                    // Add active class to clicked slot
                    this.classList.add('active');
                });
            }

            timeSlots.appendChild(timeSlot);
        }
    }
}

/**
 * Time slots functionality
 */
function initTimeSlots() {
    // Initial time slots will be populated when a date is selected
}

/**
 * Update booking summary
 */
function updateBookingSummary() {
    const summary = document.querySelector('.booking-summary');

    if (!summary) return;

    // Get selected service
    const selectedService = document.querySelector('.service-option.selected');
    const serviceName = selectedService ? selectedService.querySelector('h4').textContent : 'None selected';
    const servicePrice = selectedService ? selectedService.querySelector('.price').textContent : '$0';

    // Get selected therapist
    const selectedTherapist = document.querySelector('.therapist-option.selected');
    const therapistName = selectedTherapist ? selectedTherapist.querySelector('h4').textContent : 'None selected';

    // Get selected date
    const selectedDate = document.querySelector('.date-cell.active:not(.date-header)');
    const dateText = selectedDate ? selectedDate.textContent.trim() : 'None selected';

    // Get selected time
    const selectedTime = document.querySelector('.time-slot.active');
    const timeText = selectedTime ? selectedTime.textContent : 'None selected';

    // Update summary
    const serviceValue = summary.querySelector('[data-summary="service"]');
    const therapistValue = summary.querySelector('[data-summary="therapist"]');
    const dateValue = summary.querySelector('[data-summary="date"]');
    const timeValue = summary.querySelector('[data-summary="time"]');
    const priceValue = summary.querySelector('[data-summary="price"]');

    if (serviceValue) serviceValue.textContent = serviceName;
    if (therapistValue) therapistValue.textContent = therapistName;
    if (dateValue) dateValue.textContent = dateText;
    if (timeValue) timeValue.textContent = timeText;
    if (priceValue) priceValue.textContent = servicePrice;
}

/**
 * Initialize booking form submission
 */
function initBookingForm() {
    const bookingForm = document.getElementById('booking-form');

    if (!bookingForm) return;

    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Show confirmation modal
        const modal = document.getElementById('booking-confirmation-modal');
        if (modal) {
            modal.style.display = 'block';
        }
    });
}

/**
 * Scroll to element
 * @param {string} selector - The selector of the element to scroll to
 */
function scrollToElement(selector) {
    const element = document.querySelector(selector);

    if (element) {
        const navbarHeight = document.getElementById('navbar').offsetHeight;
        const elementTop = element.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 20;

        window.scrollTo({
            top: elementTop,
            behavior: 'smooth'
        });
    }
}