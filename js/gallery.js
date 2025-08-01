/**
 * Serenity Spa & Wellness - Gallery Page Scripts
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize gallery filter
    initGalleryFilter();

    // Initialize lightbox
    initLightbox();
});

/**
 * Gallery filter functionality
 */
function initGalleryFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (!filterBtns.length || !galleryItems.length) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(button => {
                button.classList.remove('active');
            });

            // Add active class to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            // Show/hide gallery items based on filter
            galleryItems.forEach(item => {
                if (filterValue === 'all') {
                    item.style.display = 'block';
                } else {
                    const itemCategory = item.getAttribute('data-category');
                    if (itemCategory === filterValue) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                }

                // Add a small delay for animation
                setTimeout(() => {
                    item.classList.add('show');
                }, 100);
            });
        });
    });
}

/**
 * Lightbox functionality
 */
function initLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.querySelector('.lightbox-container');
    const lightboxImg = document.querySelector('.lightbox-image');
    const lightboxCaption = document.querySelector('.lightbox-caption');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');

    if (!galleryItems.length || !lightbox) return;

    let currentIndex = 0;

    // Open lightbox when gallery item is clicked
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            currentIndex = index;
            const imgSrc = item.querySelector('img').src;
            const imgAlt = item.querySelector('img').alt;
            const title = item.querySelector('h3') ? .textContent || '';
            const description = item.querySelector('p') ? .textContent || '';

            lightboxImg.src = imgSrc;
            lightboxCaption.innerHTML = `<h3>${title}</h3><p>${description}</p>`;
            lightbox.style.display = 'block';
        });
    });

    // Close lightbox
    if (lightboxClose) {
        lightboxClose.addEventListener('click', () => {
            lightbox.style.display = 'none';
        });
    }

    // Click outside to close
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.style.display = 'none';
            }
        });
    }

    // Previous image
    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', (e) => {
            e.stopPropagation();
            currentIndex--;
            if (currentIndex < 0) {
                currentIndex = galleryItems.length - 1;
            }
            updateLightboxImage();
        });
    }

    // Next image
    if (lightboxNext) {
        lightboxNext.addEventListener('click', (e) => {
            e.stopPropagation();
            currentIndex++;
            if (currentIndex >= galleryItems.length) {
                currentIndex = 0;
            }
            updateLightboxImage();
        });
    }

    // Update lightbox image
    function updateLightboxImage() {
        const item = galleryItems[currentIndex];
        const imgSrc = item.querySelector('img').src;
        const imgAlt = item.querySelector('img').alt;
        const title = item.querySelector('h3') ? .textContent || '';
        const description = item.querySelector('p') ? .textContent || '';

        lightboxImg.src = imgSrc;
        lightboxCaption.innerHTML = `<h3>${title}</h3><p>${description}</p>`;
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (lightbox.style.display === 'block') {
            if (e.key === 'ArrowLeft') {
                currentIndex--;
                if (currentIndex < 0) {
                    currentIndex = galleryItems.length - 1;
                }
                updateLightboxImage();
            } else if (e.key === 'ArrowRight') {
                currentIndex++;
                if (currentIndex >= galleryItems.length) {
                    currentIndex = 0;
                }
                updateLightboxImage();
            } else if (e.key === 'Escape') {
                lightbox.style.display = 'none';
            }
        }
    });
}