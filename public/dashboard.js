const upgrade = document.getElementById('upgrade');
const note = document.getElementById('upgrade-note');
const status = document.getElementById('status');

upgrade.addEventListener('click', () => {
  status.textContent = 'You are on the Pro plan.';
  note.hidden = false;
});
