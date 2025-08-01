/**
 * Serenity Spa & Wellness - Services Page Scripts
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize service tabs
    initServiceTabs();

    // Initialize packages accordion
    initPackagesAccordion();

    // Initialize gift card functions
    initGiftCards();
});

/**
 * Service tabs functionality
 */
function initServiceTabs() {
    const tabs = document.querySelectorAll('.tab-link');
    const tabContents = document.querySelectorAll('.tab-content');

    if (!tabs.length || !tabContents.length) return;

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Get the target tab content
            const targetId = tab.getAttribute('data-tab');
            const targetContent = document.getElementById(targetId);

            // Remove active class from all tabs and contents
            tabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to clicked tab and its content
            tab.classList.add('active');
            targetContent.classList.add('active');

            // Add animation class to tab content
            targetContent.classList.add('fade-in');
            setTimeout(() => {
                targetContent.classList.remove('fade-in');
            }, 500);
        });
    });
}

/**
 * Packages accordion functionality
 */
function initPackagesAccordion() {
    const accordionHeaders = document.querySelectorAll('.package-accordion-header');

    if (!accordionHeaders.length) return;

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            // Toggle active state of the clicked header
            header.classList.toggle('active');

            // Toggle the visibility of the content
            const content = header.nextElementSibling;

            if (content.style.maxHeight) {
                content.style.maxHeight = null;
            } else {
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });
}

/**
 * Gift card functionality
 */
function initGiftCards() {
    const giftCardAmounts = document.querySelectorAll('.gift-amount-option');
    const customAmountInput = document.getElementById('custom-amount');

    if (!giftCardAmounts.length) return;

    // Preset amount selection
    giftCardAmounts.forEach(option => {
        option.addEventListener('click', () => {
            // Remove active class from all options
            giftCardAmounts.forEach(opt => {
                opt.classList.remove('active');
            });

            // Add active class to clicked option
            option.classList.add('active');

            // Clear custom amount input
            if (customAmountInput) {
                customAmountInput.value = '';
            }
        });
    });

    // Custom amount input
    if (customAmountInput) {
        customAmountInput.addEventListener('focus', () => {
            // Remove active class from preset amounts
            giftCardAmounts.forEach(opt => {
                opt.classList.remove('active');
            });
        });
    }

    // Gift card form submission
    const giftCardForm = document.getElementById('gift-card-form');
    if (giftCardForm) {
        giftCardForm.addEventListener('submit', (e) => {
            e.preventDefault();

            let amount = 0;
            const selectedAmount = document.querySelector('.gift-amount-option.active');

            if (selectedAmount) {
                amount = selectedAmount.getAttribute('data-amount');
            } else if (customAmountInput && customAmountInput.value) {
                amount = parseFloat(customAmountInput.value);
            }

            if (!amount || amount < 10) {
                alert('Please select or enter a valid gift card amount (minimum $10).');
                return;
            }

            // Show confirmation modal
            showModal('gift-card-confirmation-modal');
        });
    }
}