document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.desktop-nav');

    // Toggle navigation menu visibility on mobile
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            // This is a simple mobile menu approach:
            // The CSS would need a .mobile-nav-open class to show/hide the menu.
            nav.classList.toggle('mobile-nav-open');
        });
    }

    // Scroll-to-section smooth behavior (Optional, but good practice)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }

            // Close mobile menu after clicking a link (if open)
            if (nav.classList.contains('mobile-nav-open')) {
                nav.classList.remove('mobile-nav-open');
            }
        });
    });
});