const FORMSPREE_URL = 'https://formspree.io/f/moewypjk';

const envelope = document.getElementById('envelope');
const letter = document.getElementById('letter');
const openBtn = document.getElementById('openBtn');
const closeBtn = document.getElementById('closeBtn');

const datePicker = document.getElementById('datePicker');
const timeNote = document.getElementById('timeNote');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const rsvpMessage = document.getElementById('rsvpMessage');
const inviteQuestion = document.querySelector('.invite-question');

let noClicks = 0;

// Prevent picking past dates (uses local timezone)
const now = new Date();
const minDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
datePicker.min = minDate;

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

  noBtn.style.position = '';
  noBtn.style.left = '';
  noBtn.style.top = '';
});

yesBtn.addEventListener('click', async () => {
  // Make sure she picked a date first
  if (!datePicker.value) {
    rsvpMessage.textContent = 'pick a day first! 🍓';
    rsvpMessage.classList.remove('hidden', 'accepted');
    datePicker.focus();
    return;
  }

  yesBtn.disabled = true;
  yesBtn.textContent = 'Sending...';

  try {
    const response = await fetch(FORMSPREE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        chosen_date: datePicker.value,
        time_or_note: timeNote.value || 'No note added'
      })
    });

    if (response.ok) {
      // Format YYYY-MM-DD into a readable date like "Dec 29"
      const [year, month, day] = datePicker.value.split('-');
      const formattedDate = new Date(year, month - 1, day).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      });

      rsvpMessage.textContent = `see you on ${formattedDate} :) - Juan`;
      rsvpMessage.classList.remove('hidden');
      rsvpMessage.classList.add('accepted');

      // Lock the inputs and hide the question + buttons
      datePicker.disabled = true;
      timeNote.disabled = true;
      inviteQuestion.classList.add('hidden');
      yesBtn.classList.add('hidden');
      noBtn.classList.add('hidden');
    } else {
      throw new Error('Form submission failed');
    }
  } catch (error) {
    yesBtn.disabled = false;
    yesBtn.textContent = 'Yes 🍓';
    rsvpMessage.textContent = 'something went wrong — try clicking Yes again!';
    rsvpMessage.classList.remove('hidden', 'accepted');
  }
});

noBtn.addEventListener('click', () => {
  noClicks++;
  rsvpMessage.classList.remove('hidden', 'accepted');

  if (noClicks === 1) {
    rsvpMessage.textContent = 'ahem, misclick?';
  } else if (noClicks === 2) {
    rsvpMessage.textContent = 'we went over this';
  } else if (noClicks === 3) {
    rsvpMessage.textContent = "just say you hate me 🥲";
  } else if (noClicks === 4) {
    rsvpMessage.textContent = 'porfa porfis 🥹';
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
