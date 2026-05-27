const collections = (() => {
  const modal = document.getElementById('collectionModal');
  const modalGrid = document.getElementById('modalGrid');
  const closeModal = document.getElementById('closeModal');
  const collectionButtons = document.querySelectorAll('.collection-card button');

  const items = {
    corporate: [
      { name: 'Executive Blazer', price: '₦78,000', tags: ['Tailoring', 'Power'] },
      { name: 'Sculpted Waistcoat', price: '₦45,000', tags: ['Layered', 'Luxury'] },
      { name: 'Champagne Suit', price: '₦95,000', tags: ['Modern', 'Polished'] },
      { name: 'Structured Trousers', price: '₦32,000', tags: ['Signature', 'Comfort'] },
    ],
    african: [
      { name: 'Aso-Oke Shift', price: '₦68,000', tags: ['Heritage', 'Texture'] },
      { name: 'Mixed Ankara Ensemble', price: '₦54,000', tags: ['Bold', 'Cultural'] },
      { name: 'Beaded Peplum Top', price: '₦42,000', tags: ['Craft', 'Statement'] },
      { name: 'Adire Kaftan', price: '₦38,000', tags: ['Drape', 'Storytelling'] },
    ],
    street: [
      { name: 'Wrap Hoodie', price: '₦52,000', tags: ['Urban', 'Layered'] },
      { name: 'Utility Cargo Pants', price: '₦36,000', tags: ['Edgy', 'Functional'] },
      { name: 'Asymmetrical Jacket', price: '₦72,000', tags: ['Bold', 'Texture'] },
      { name: 'Signature Graphic Tee', price: '₦18,000', tags: ['Modern', 'Attitude'] },
    ],
  };

  const init = () => {
    collectionButtons.forEach(button => button.addEventListener('click', openModal));
    closeModal?.addEventListener('click', closeCollectionModal);
    modal?.addEventListener('click', event => {
      if (event.target === modal) closeCollectionModal();
    });
  };

  const openModal = event => {
    const target = event.currentTarget.dataset.target;
    const key = target?.toLowerCase();
    if (!key || !items[key]) return;
    renderCollection(key);
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  };

  const closeCollectionModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  };

  const renderCollection = key => {
    const data = items[key];
    modalGrid.innerHTML = `<h3 class="modal-title">${key.charAt(0).toUpperCase() + key.slice(1)} Collection</h3>`;
    data.forEach(item => {
      const card = document.createElement('article');
      card.className = 'collection-card-art';
      card.innerHTML = `
        <h3>${item.name}</h3>
        <p class="price">${item.price}</p>
        <p>${item.tags.map(tag => `<strong>${tag}</strong>`).join(' · ')}</p>
      `;
      modalGrid.appendChild(card);
    });
  };

  return { init };
})();

export default collections;
