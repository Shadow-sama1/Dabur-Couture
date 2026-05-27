const gallery = (() => {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryGrid = document.getElementById('galleryGrid');
  const lightbox = document.getElementById('lightbox');
  const lightboxPanel = document.getElementById('lightboxPanel');
  const closeLightbox = document.getElementById('closeLightbox');

  const init = () => {
    filterButtons.forEach(button => button.addEventListener('click', handleFilter));
    galleryGrid?.addEventListener('click', handleItemClick);
    closeLightbox?.addEventListener('click', closeLightboxPanel);
    lightbox?.addEventListener('click', event => {
      if (event.target === lightbox) closeLightboxPanel();
    });
  };

  const handleFilter = event => {
    const filter = event.currentTarget.dataset.filter;
    filterButtons.forEach(btn => btn.classList.toggle('active', btn === event.currentTarget));
    const items = galleryGrid.querySelectorAll('.gallery-item');
    items.forEach(item => {
      item.hidden = filter !== 'all' && !item.classList.contains(filter.toLowerCase());
    });
  };

  const handleItemClick = event => {
    const item = event.target.closest('.gallery-item');
    if (!item) return;
    const label = item.dataset.label || 'Look';
    openLightbox(label);
  };

  const openLightbox = label => {
    lightboxPanel.innerHTML = `<div class="lightbox-item"><h3>${label}</h3><p>Swipe-worthy editorial look from Dabur Couture.</p></div>`;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  };

  const closeLightboxPanel = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  };

  return { init };
})();

export default gallery;
