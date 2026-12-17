const dropdownLI = document.querySelector('#dropdown');
const dropdownToggle = dropdownLI.querySelector('.nav__dropdown-toggle');

dropdownToggle.addEventListener('click', () => {
    const isOpen = dropdownLI.classList.toggle('clicked');
    dropdownToggle.setAttribute('aria-expanded', isOpen);
});

document.addEventListener('click', () => {
    dropdownLI.classList.remove('clicked');
    dropdownToggle.setAttribute('aria-expanded', 'false');
});

dropdownLI.addEventListener('click', (event) => {
    event.stopPropagation();
});

dropdownLI.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        dropdownLI.classList.remove('clicked');
        dropdownToggle.setAttribute('aria-expanded', 'false');
        dropdownToggle.focus();
    }
});

const iframes = document.querySelectorAll('iframe');

iframes.forEach(iframe => {
    iframe.addEventListener('touchstart', () => {
        dropdownLI.classList.remove('clicked');
        dropdownToggle.setAttribute('aria-expanded', 'false');
    });
});
