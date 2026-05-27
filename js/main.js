import nav from './nav.js';
import collections from './collections.js';
import gallery from './gallery.js';
import carousel from './carousel.js';
import booking from './booking.js';
import animations from './animations.js';

window.addEventListener('DOMContentLoaded', () => {
  nav.init();
  collections.init();
  gallery.init();
  carousel.init();
  booking.init();
  animations.init();
});
