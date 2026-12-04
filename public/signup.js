const form = document.getElementById('signup-form');
const error = document.getElementById('form-error');
const welcome = document.getElementById('welcome');
const welcomeName = document.getElementById('welcome-name');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();

  if (!name || !email) {
    error.textContent = 'Please fill in your name and email.';
    error.hidden = false;
    return;
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    error.textContent = 'Please enter a valid email address.';
    error.hidden = false;
    return;
  }

  error.hidden = true;
  welcomeName.textContent = name;
  welcome.hidden = false;
  form.hidden = true;
});
