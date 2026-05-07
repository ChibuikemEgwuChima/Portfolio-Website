const themeToggle = document.getElementById('theme-toggle');
const themeSvg = document.getElementById('theme-svg');
const body = document.body;

const menuToggle = document.getElementById('menu-toggle');
const primaryNav = document.getElementById('primary-navigation');

function setMenuOpen(isOpen) {
    body.classList.toggle('menu-open', isOpen);
    if (menuToggle) {
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    }
}

// SVG paths for switching icons
const moonPath = "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z";
const sunPath = "M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0z";

// Theme toggle
themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    const isDark = body.classList.contains('dark-theme');
    
    // Change SVG icon based on theme
    themeSvg.innerHTML = `<path d="${isDark ? sunPath : moonPath}"></path>`;
    
    // Save preference
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// Check for saved theme
if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-theme');
    themeSvg.innerHTML = `<path d="${sunPath}"></path>`;
}

// Mobile menu toggle
if (menuToggle && primaryNav) {
    menuToggle.addEventListener('click', () => {
        const isOpen = body.classList.contains('menu-open');
        setMenuOpen(!isOpen);
    });

    primaryNav.addEventListener('click', (e) => {
        const target = e.target;
        if (target && target.closest && target.closest('a[data-close-menu]')) {
            setMenuOpen(false);
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            setMenuOpen(false);
        }
    });

    // Close if resizing to desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768) setMenuOpen(false);
    });
}

document.getElementById('year').textContent = new Date().getFullYear();
