/**
 * Serenity Spa & Wellness - About Page Scripts
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize team member hover effects
    initTeamMembers();

    // Initialize about page counter animation
    initCounterAnimation();

    // Initialize timeline scroll effects
    initTimelineEffects();
});

/**
 * Team member hover effects
 */
function initTeamMembers() {
    const teamMembers = document.querySelectorAll('.team-member');

    if (!teamMembers.length) return;

    teamMembers.forEach(member => {
        member.addEventListener('mouseenter', function() {
            this.classList.add('active');
        });

        member.addEventListener('mouseleave', function() {
            this.classList.remove('active');
        });
    });

    // Team member modal functionality
    const teamReadMoreButtons = document.querySelectorAll('.team-member .btn');

    teamReadMoreButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();

            // Get the parent team member element
            const teamMember = this.closest('.team-member');

            // Extract information
            const name = teamMember.querySelector('h3').textContent;
            const role = teamMember.querySelector('h4').textContent;
            const image = teamMember.querySelector('img').src;
            const shortBio = teamMember.querySelector('p').textContent;

            // Additional bio information (could be stored as data attributes on the button)
            const fullBio = this.getAttribute('data-full-bio') ||
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam in dui mauris. Vivamus hendrerit arcu sed erat molestie vehicula. Sed auctor neque eu tellus rhoncus ut eleifend nibh porttitor. Ut in nulla enim. Phasellus molestie magna non est bibendum non venenatis nisl tempor. Suspendisse dictum feugiat nisl ut dapibus. Mauris iaculis porttitor posuere. Praesent id metus massa, ut blandit odio. Proin quis tortor orci. Etiam at risus et justo dignissim congue.";

            const specialties = this.getAttribute('data-specialties') ||
                "Swedish Massage, Deep Tissue Massage, Hot Stone Therapy";

            const education = this.getAttribute('data-education') ||
                "Certified Massage Therapist - Wellness Institute (2015), Bachelor of Science in Kinesiology - State University (2013)";

            // Populate the modal
            const modal = document.getElementById('team-member-modal');

            if (modal) {
                modal.querySelector('.modal-team-image').src = image;
                modal.querySelector('.modal-team-name').textContent = name;
                modal.querySelector('.modal-team-role').textContent = role;
                modal.querySelector('.modal-team-bio').textContent = fullBio;
                modal.querySelector('.modal-team-specialties').textContent = specialties;
                modal.querySelector('.modal-team-education').textContent = education;

                // Show the modal
                modal.style.display = 'block';
            }
        });
    });

    // Close modal button
    const closeButtons = document.querySelectorAll('.modal-close');

    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            this.closest('.modal').style.display = 'none';
        });
    });
}

/**
 * Counter animation for stats
 */
function initCounterAnimation() {
    const counters = document.querySelectorAll('.counter-number');

    if (!counters.length) return;

    const speed = 200; // The lower the slower

    const animateCounter = function(counter) {
        const target = parseInt(counter.getAttribute('data-target'));
        let count = 0;
        const increment = Math.ceil(target / speed);

        const updateCount = () => {
            if (count < target) {
                count += increment;
                if (count > target) count = target;
                counter.innerText = count.toLocaleString();
                setTimeout(updateCount, 10);
            }
        };

        updateCount();
    };

    // Use Intersection Observer to start counter when visible
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => {
        observer.observe(counter);
    });
}

/**
 * Timeline scroll effects
 */
function initTimelineEffects() {
    const timelineItems = document.querySelectorAll('.timeline-item');

    if (!timelineItems.length) return;

    // Use Intersection Observer to animate timeline items
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.3 });

    timelineItems.forEach(item => {
        observer.observe(item);
    });
}