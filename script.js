const modalTriggers = document.querySelectorAll('.modal-trigger');
const modal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const imageCounter = document.getElementById('imageCounter');

let currentImageIndex = 0;
let allImages = [];

function collectAllImages() {
    allImages = Array.from(document.querySelectorAll('.modal-trigger')).map(img => ({
        src: img.src,
        alt: img.alt
    }));
}

modalTriggers.forEach((img, index) => {
    img.addEventListener('click', () => {
        collectAllImages();
        currentImageIndex = allImages.findIndex(item => item.src === img.src && item.alt === img.alt);
        openModal();
    });
});

function openModal() {
    modal.classList.add('active');
    updateModalImage();
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function updateModalImage() {
    if (allImages.length > 0) {
        modalImage.src = allImages[currentImageIndex].src;
        modalImage.alt = allImages[currentImageIndex].alt;
        imageCounter.textContent = `${currentImageIndex + 1} / ${allImages.length}`;
    }
}

function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % allImages.length;
    updateModalImage();
}

function previousImage() {
    currentImageIndex = (currentImageIndex - 1 + allImages.length) % allImages.length;
    updateModalImage();
}

document.addEventListener('keydown', (e) => {
    if (modal.classList.contains('active')) {
        if (e.key === 'ArrowRight') nextImage();
        if (e.key === 'ArrowLeft') previousImage();
        if (e.key === 'Escape') closeModal();
    }
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});
