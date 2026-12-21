const filterButtons = document.querySelectorAll('.buttons [data-filter]');
const filteredSections = document.querySelectorAll('main > .content[data-filter]');

function selectSection(filter) {
  filteredSections.forEach((section) => {
    section.hidden = section.dataset.filter !== filter;
  });
  filterButtons.forEach((button) => {
    const isSelected = button.dataset.filter === filter;
    button.classList.toggle('is-selected', isSelected);
    button.setAttribute('aria-pressed', String(isSelected));
  });
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => selectSection(button.dataset.filter));
});

selectSection('desenhos');

const lightbox = document.querySelector('.lightbox');

if (lightbox) {
  const lightboxImage = lightbox.querySelector('.lightbox-content img');
  const lightboxVideo = lightbox.querySelector('.lightbox-content video');
  const closeButton = lightbox.querySelector('.close');
  const previousButton = lightbox.querySelector('.prev');
  const nextButton = lightbox.querySelector('.next');
  let images = [];
  let currentIndex = 0;
  let returnFocusTo = null;

  function showImage(index) {
    if (!images.length) return;
    currentIndex = (index + images.length) % images.length;
    const media = images[currentIndex];
    lightboxVideo.pause();
    lightboxVideo.removeAttribute('src');
    lightboxVideo.load();

    if (media instanceof HTMLVideoElement) {
      lightboxImage.hidden = true;
      lightboxVideo.hidden = false;
      lightboxVideo.src = media.currentSrc || media.src;
      lightboxVideo.controls = true;
      lightboxVideo.preload = 'auto';
      lightboxVideo.load();
      lightboxVideo.removeAttribute('muted');
      lightboxVideo.defaultMuted = false;
      lightboxVideo.muted = false;
      lightboxVideo.volume = 1;
      lightboxVideo.play().catch(() => {
        // If autoplay is blocked, the visible video controls let the user start playback.
      });
    } else {
      lightboxVideo.hidden = true;
      lightboxImage.hidden = false;
      lightboxImage.src = media.currentSrc || media.src;
      lightboxImage.alt = media.alt || '';
    }
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    document.body.classList.remove('lightbox-open');
    lightboxImage.removeAttribute('src');
    lightboxVideo.pause();
    lightboxVideo.removeAttribute('src');
    lightboxVideo.load();
    returnFocusTo?.focus({ preventScroll: true });
  }

  document.querySelectorAll('.arts img, .arts video').forEach((media) => {
    media.tabIndex = 0;
    media.setAttribute('role', 'button');

    const open = () => {
      images = Array.from(media.closest('.arts').querySelectorAll('img, video'));
      returnFocusTo = media;
      showImage(images.indexOf(media));
      lightbox.classList.add('is-open');
      document.body.classList.add('lightbox-open');
      closeButton.focus();
    };

    media.addEventListener('click', open);
    media.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        open();
      }
    });
  });

  closeButton.addEventListener('click', closeLightbox);
  previousButton.addEventListener('click', () => showImage(currentIndex - 1));
  nextButton.addEventListener('click', () => showImage(currentIndex + 1));
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') showImage(currentIndex - 1);
    if (event.key === 'ArrowRight') showImage(currentIndex + 1);
  });
}
