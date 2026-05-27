const carousel = (() => {
  const slides = Array.from(document.querySelectorAll('.testimonial-slide'));
  const prevButton = document.getElementById('prevTestimonial');
  const nextButton = document.getElementById('nextTestimonial');
  let activeIndex = 0;
  let intervalId;

  const init = () => {
    prevButton?.addEventListener('click', showPrev);
    nextButton?.addEventListener('click', showNext);
    startAutoAdvance();
  };

  const showSlide = index => {
    slides.forEach((slide, idx) => {
      slide.classList.toggle('active', idx === index);
    });
    activeIndex = index;
  };

  const showNext = () => {
    const nextIndex = (activeIndex + 1) % slides.length;
    showSlide(nextIndex);
    resetInterval();
  };

  const showPrev = () => {
    const prevIndex = (activeIndex - 1 + slides.length) % slides.length;
    showSlide(prevIndex);
    resetInterval();
  };

  const startAutoAdvance = () => {
    intervalId = window.setInterval(showNext, 5000);
  };

  const resetInterval = () => {
    if (intervalId) {
      clearInterval(intervalId);
    }
    startAutoAdvance();
  };

  return { init };
})();

export default carousel;
