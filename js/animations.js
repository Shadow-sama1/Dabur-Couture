const animations = (() => {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  const init = () => {
    document.querySelectorAll('.reveal, .reveal-logo').forEach(el => observer.observe(el));
    const marquee = document.getElementById('marquee');
    const marqueeWrap = document.getElementById('marqueeWrap');
    marqueeWrap?.addEventListener('mouseenter', () => marquee?.style.setProperty('animation-play-state', 'paused'));
    marqueeWrap?.addEventListener('mouseleave', () => marquee?.style.setProperty('animation-play-state', 'running'));
  };

  return { init };
})();

export default animations;
