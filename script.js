function highlightActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

function setCurrentYear() {
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = String(new Date().getFullYear());
    }
}

function animateContent() {
    const main = document.querySelector('.main-container');
    if (main) {
        main.classList.add('fade-in');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    highlightActiveNavLink();
    setCurrentYear();
    animateContent();
});

