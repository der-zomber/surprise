const envelope = document.getElementById('envelope');
const letter = document.getElementById('letter');
const openBtn = document.getElementById('openBtn');
const closeBtn = document.getElementById('closeBtn');

const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const rsvpMessage = document.getElementById('rsvpMessage');
const inviteQuestion = document.querySelector('.invite-question');

let noClicks = 0;

openBtn.addEventListener('click', () => {
  envelope.classList.add('opening');
  setTimeout(() => {
    envelope.classList.add('hidden');
    letter.classList.remove('hidden');
  }, 400);
});

closeBtn.addEventListener('click', () => {
  letter.classList.add('hidden');
  envelope.classList.remove('opening', 'hidden');

  // Put the No button back in place if it was floating around
  noBtn.style.position = '';
  noBtn.style.left = '';
  noBtn.style.top = '';
});

yesBtn.addEventListener('click', () => {
  rsvpMessage.textContent = 'YAYY, see you then :) - Juan';
  rsvpMessage.classList.remove('hidden');
  rsvpMessage.classList.add('accepted');

  // Hide the No button so it stops floating if she clicked it earlier
  yesBtn.classList.add('hidden');
  noBtn.classList.add('hidden');
  inviteQuestion.classList.add('hidden');
});

noBtn.addEventListener('click', () => {
  noClicks++;
  rsvpMessage.classList.remove('hidden', 'accepted');

  if (noClicks === 1) {
    rsvpMessage.textContent = 'umm';
  } else if (noClicks === 2) {
    rsvpMessage.textContent = 'erm';
  } else if (noClicks === 3) {
    rsvpMessage.textContent = "you can't back down now >:(";
  } else if (noClicks === 4) {
    rsvpMessage.textContent = 'pretty please';
  } else {
    moveNoButton();
  }
});

function moveNoButton() {
  const padding = 20;
  const maxX = window.innerWidth - noBtn.offsetWidth - padding;
  const maxY = window.innerHeight - noBtn.offsetHeight - padding;

  const randomX = Math.max(padding, Math.floor(Math.random() * maxX));
  const randomY = Math.max(padding, Math.floor(Math.random() * maxY));

  noBtn.style.position = 'fixed';
  noBtn.style.left = `${randomX}px`;
  noBtn.style.top = `${randomY}px`;
  noBtn.style.zIndex = '999';
}