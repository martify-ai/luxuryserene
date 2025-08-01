/**
 * Serenity Spa & Wellness - Blog Page Scripts
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize blog search
    initBlogSearch();

    // Initialize blog pagination
    initBlogPagination();
});

/**
 * Blog search functionality
 */
function initBlogSearch() {
    const searchForm = document.querySelector('.search-form');
    const searchInput = document.querySelector('.search-form input');
    const blogPosts = document.querySelectorAll('.blog-post');
    const nothingFound = document.querySelector('.nothing-found');

    if (!searchForm || !searchInput || !blogPosts.length) return;

    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const searchTerm = searchInput.value.toLowerCase().trim();

        if (!searchTerm) {
            // Reset search if empty
            blogPosts.forEach(post => {
                post.style.display = 'block';
            });

            if (nothingFound) {
                nothingFound.style.display = 'none';
            }

            return;
        }

        let foundAny = false;

        // Filter blog posts based on search term
        blogPosts.forEach(post => {
            const title = post.querySelector('h3').textContent.toLowerCase();
            const excerpt = post.querySelector('.post-excerpt').textContent.toLowerCase();

            if (title.includes(searchTerm) || excerpt.includes(searchTerm)) {
                post.style.display = 'block';
                foundAny = true;
            } else {
                post.style.display = 'none';
            }
        });

        // Show/hide "nothing found" message
        if (nothingFound) {
            nothingFound.style.display = foundAny ? 'none' : 'block';
        }
    });

    // Reset search when input is cleared
    searchInput.addEventListener('input', () => {
        if (!searchInput.value) {
            blogPosts.forEach(post => {
                post.style.display = 'block';
            });

            if (nothingFound) {
                nothingFound.style.display = 'none';
            }
        }
    });
}

/**
 * Blog pagination functionality
 */
function initBlogPagination() {
    const pageItems = document.querySelectorAll('.page-item');
    const blogPosts = document.querySelectorAll('.blog-post');
    const postsPerPage = 6; // Number of posts per page

    if (!pageItems.length || !blogPosts.length) return;

    // Initially show only the first page of posts
    showPage(1);

    // Add click event to pagination items
    pageItems.forEach(item => {
        item.addEventListener('click', function() {
            const pageNum = this.getAttribute('data-page');

            if (pageNum) {
                // Remove active class from all page items
                pageItems.forEach(page => {
                    page.classList.remove('active');
                });

                // Add active class to clicked page
                this.classList.add('active');

                // Show the selected page
                showPage(parseInt(pageNum));

                // Scroll to top of blog grid
                scrollToElement('.blog-grid');
            }
        });
    });

    // Previous page button
    const prevBtn = document.querySelector('.page-prev');
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            const activePage = document.querySelector('.page-item.active');
            if (activePage) {
                const currentPage = parseInt(activePage.getAttribute('data-page'));

                if (currentPage > 1) {
                    const prevPage = document.querySelector(`.page-item[data-page="${currentPage - 1}"]`);
                    if (prevPage) {
                        prevPage.click();
                    }
                }
            }
        });
    }

    // Next page button
    const nextBtn = document.querySelector('.page-next');
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            const activePage = document.querySelector('.page-item.active');
            if (activePage) {
                const currentPage = parseInt(activePage.getAttribute('data-page'));
                const totalPages = Math.ceil(blogPosts.length / postsPerPage);

                if (currentPage < totalPages) {
                    const nextPage = document.querySelector(`.page-item[data-page="${currentPage + 1}"]`);
                    if (nextPage) {
                        nextPage.click();
                    }
                }
            }
        });
    }

    /**
     * Show a specific page of blog posts
     * @param {number} pageNum - The page number to show
     */
    function showPage(pageNum) {
        const startIndex = (pageNum - 1) * postsPerPage;
        const endIndex = startIndex + postsPerPage;

        blogPosts.forEach((post, index) => {
            if (index >= startIndex && index < endIndex) {
                post.style.display = 'block';
            } else {
                post.style.display = 'none';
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
}