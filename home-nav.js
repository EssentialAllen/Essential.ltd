const menuButton = document.querySelector('.menu-toggle');
const navigation = menuButton.closest('nav');
const menuLinks = document.getElementById(menuButton.getAttribute('aria-controls'));
const mobileViewport = window.matchMedia('(max-width: 46rem)');

function closeMenu() {
    menuButton.setAttribute('aria-expanded', 'false');
}

menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
});

menuLinks.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        menuButton.focus();
    }
});

document.addEventListener('click', (event) => {
    if (!navigation.contains(event.target)) closeMenu();
});

mobileViewport.addEventListener('change', closeMenu);
navigation.setAttribute('data-menu-ready', '');
