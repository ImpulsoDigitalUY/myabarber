// Cargar imágenes de la galería
document.addEventListener('DOMContentLoaded', function() {
    loadGallery();
    initializeScrollAnimations();
});

function loadGallery() {
    const galleryContainer = document.getElementById('galeryContainer');
    const corteImages = [
        'corte1.png',
        'corte2.png',
        'corte3.png',
        'corte4.png',
        'corte5.png',
        'corte6.png',
        'corte7.png',
        'corte8.png',
        'corte9.png'
    ];

    corteImages.forEach((image) => {
        const col = document.createElement('div');
        col.className = 'col-lg-4 col-md-6 col-sm-12';

        const itemDiv = document.createElement('div');
        itemDiv.className = 'galery-item';

        const img = document.createElement('img');
        img.src = `assets/${image}`;
        img.alt = `Corte ${image}`;

        const overlay = document.createElement('div');
        overlay.className = 'galery-overlay';

        const overlayText = document.createElement('div');
        overlayText.className = 'galery-overlay-text';
        overlayText.textContent = 'Nuestro Trabajo';

        overlay.appendChild(overlayText);
        itemDiv.appendChild(img);
        itemDiv.appendChild(overlay);
        col.appendChild(itemDiv);
        galleryContainer.appendChild(col);
    });
}

function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.galery-item').forEach(item => {
        observer.observe(item);
    });
}

// Smooth scroll para los links de navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
