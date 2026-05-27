const booking = (() => {
  const form = document.getElementById('bookingForm');
  const toast = document.getElementById('toast');
  const fields = ['name', 'email', 'phone', 'service', 'date', 'message'];

  const init = () => {
    form?.addEventListener('submit', handleSubmit);
    fields.forEach(field => {
      const input = document.getElementById(field);
      input?.addEventListener('input', () => validateField(input));
      input?.addEventListener('blur', () => validateField(input));
    });
    const phoneInput = document.getElementById('phone');
    phoneInput?.addEventListener('input', maskPhone);
  };

  const validateField = input => {
    if (!input) return false;
    const error = input.parentElement.querySelector('.error-message');
    let message = '';
    if (!input.value.trim()) {
      message = 'This field is required.';
    } else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
      message = 'Please enter a valid email address.';
    } else if (input.id === 'phone' && !/^\d{10,12}$/.test(input.value.replace(/\D/g, ''))) {
      message = 'Enter a valid local number.';
    }
    error.textContent = message;
    return !message;
  };

  const maskPhone = event => {
    const input = event.target;
    const numbers = input.value.replace(/\D/g, '').slice(0, 11);
    const formatted = numbers.replace(/(\d{4})(\d{3})(\d{0,4})/, (match, a, b, c) => `${a} ${b}${c ? ' ' + c : ''}`);
    input.value = formatted.trim();
  };

  const handleSubmit = event => {
    event.preventDefault();
    const isValid = fields.every(field => validateField(document.getElementById(field)));
    if (!isValid) return;
    showToast('Your styling request has been sent. We will contact you soon.');
    form.reset();
  };

  const showToast = message => {
    toast.textContent = message;
    toast.classList.add('show');
    window.setTimeout(() => toast.classList.remove('show'), 3800);
  };

  return { init };
})();

export default booking;
