// === Lightbox amélioré ===
  const galleryImages = document.querySelectorAll('.gallery-img');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const closeLightbox = document.querySelector('.close-lightbox');
  const lightboxPrev = document.querySelector('.lightbox-prev');
  const lightboxNext = document.querySelector('.lightbox-next');
  let currentImgIndex = 0;

  function openLightbox(index) {
    currentImgIndex = index;
    lightboxImg.src = galleryImages[index].src;
    lightbox.classList.add('active');
  }

  galleryImages.forEach((img, i) => {
    img.addEventListener('click', () => openLightbox(i));
  });

  closeLightbox.addEventListener('click', () => {
    lightbox.classList.remove('active');
  });

  lightboxPrev.addEventListener('click', () => {
    currentImgIndex = (currentImgIndex - 1 + galleryImages.length) % galleryImages.length;
    lightboxImg.src = galleryImages[currentImgIndex].src;
  });

  lightboxNext.addEventListener('click', () => {
    currentImgIndex = (currentImgIndex + 1) % galleryImages.length;
    lightboxImg.src = galleryImages[currentImgIndex].src;
  });

  // Fermer lightbox si on clique sur fond noir
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove('active');
    }
  });

  // Fermer avec touche ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === "Escape") {
      lightbox.classList.remove('active');
    }
  });