// Interface para las imágenes de la galería
interface GalleryImage {
    filename: string;
    alt: string;
}

// Clase para manejar la galería
class BarberGallery {
    private galleryContainer: HTMLElement | null;
    private corteImages: GalleryImage[];

    constructor() {
        this.galleryContainer = document.getElementById('galeryContainer');
        this.corteImages = [
            { filename: 'corte1.png', alt: 'Corte 1' },
            { filename: 'corte2.png', alt: 'Corte 2' },
            { filename: 'corte3.png', alt: 'Corte 3' },
            { filename: 'corte4.png', alt: 'Corte 4' },
            { filename: 'corte5.png', alt: 'Corte 5' },
            { filename: 'corte6.png', alt: 'Corte 6' },
            { filename: 'corte7.png', alt: 'Corte 7' },
            { filename: 'corte8.png', alt: 'Corte 8' },
            { filename: 'corte9.png', alt: 'Corte 9' }
        ];
    }

    loadGallery(): void {
        if (!this.galleryContainer) return;

        this.corteImages.forEach((image) => {
            const col = document.createElement('div');
            col.className = 'col-lg-4 col-md-6 col-sm-12';

            const itemDiv = document.createElement('div');
            itemDiv.className = 'galery-item';

            const img = document.createElement('img');
            img.src = `assets/${image.filename}`;
            img.alt = image.alt;

            const overlay = document.createElement('div');
            overlay.className = 'galery-overlay';

            const overlayText = document.createElement('div');
            overlayText.className = 'galery-overlay-text';
            overlayText.textContent = 'Nuestro Trabajo';

            overlay.appendChild(overlayText);
            itemDiv.appendChild(img);
            itemDiv.appendChild(overlay);
            col.appendChild(itemDiv);
            this.galleryContainer?.appendChild(col);
        });
    }

    initializeScrollAnimations(): void {
        const observerOptions: IntersectionObserverInit = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    (entry.target as HTMLElement).style.opacity = '1';
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        document.querySelectorAll('.galery-item').forEach(item => {
            observer.observe(item);
        });
    }

    initializeSmoothScroll(): void {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e: Event) => {
                e.preventDefault();
                const href = (anchor as HTMLAnchorElement).getAttribute('href');
                if (href) {
                    const target = document.querySelector(href);
                    if (target) {
                        target.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                }
            });
        });
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    const gallery = new BarberGallery();
    gallery.loadGallery();
    gallery.initializeScrollAnimations();
    gallery.initializeSmoothScroll();
});
