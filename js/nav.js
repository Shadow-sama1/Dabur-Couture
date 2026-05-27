const nav = (() => {
  const menuToggle = document.getElementById('menuToggle');
  const overlayNav = document.getElementById('overlayNav');
  const navLinks = document.querySelectorAll('.overlay-inner a, .nav-links a');
  const topbar = document.getElementById('topbar');

  const init = () => {
    menuToggle?.addEventListener('click', toggleNav);
    overlayNav?.addEventListener('click', closeNavOnOverlay);
    navLinks.forEach(link => link.addEventListener('click', handleSmoothScroll));
    window.addEventListener('scroll', handleScrollShrink);
  };

  const toggleNav = () => {
    const open = overlayNav.classList.toggle('open');
    overlayNav.setAttribute('aria-hidden', String(!open));
  };

  const closeNavOnOverlay = event => {
    if (event.target === overlayNav) {
      overlayNav.classList.remove('open');
      overlayNav.setAttribute('aria-hidden', 'true');
    }
  };

  const handleSmoothScroll = event => {
    if (event.target.hash) {
      event.preventDefault();
      const targetId = event.target.hash.slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      overlayNav.classList.remove('open');
      overlayNav.setAttribute('aria-hidden', 'true');
    }
  };

  const handleScrollShrink = () => {
    if (window.scrollY > 40) {
      topbar.classList.add('shrink');
    } else {
      topbar.classList.remove('shrink');
    }
  };

  return { init };
})();

export default nav;
