const envelope = document.getElementById('envelope');
const letter = document.getElementById('letter');
const instruction = document.getElementById('instruction');
const message = document.getElementById('message');

envelope.addEventListener('click', () => {
  const opened = envelope.classList.toggle('open');
  if (opened) {
    instruction.textContent = 'The letter is yours to read';
    window.setTimeout(() => {
      letter.classList.add('visible');
      letter.setAttribute('aria-hidden', 'false');
      message.textContent = window.birthdayMessage || '';
      letter.scrollIntoView({behavior:'smooth', block:'center'});
    }, 650);
  } else {
    letter.classList.remove('visible');
    letter.setAttribute('aria-hidden', 'true');
    instruction.textContent = 'Tap the seal to open';
  }
});
