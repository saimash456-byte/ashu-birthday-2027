
const screens = [...document.querySelectorAll('.screen')];

function show(id) {
  screens.forEach(screen => {
    screen.classList.toggle('active', screen.id === id);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// OPEN CURTAINS

document.getElementById('open-curtain').addEventListener('click', () => {
  document.querySelector('.curtain-stage').classList.add('open');

  setTimeout(() => {
    show('question-screen');
  }, 1500);
});

// YES / NO QUESTION

const answer = document.getElementById('answer-message');
const next = document.getElementById('question-next');

document.getElementById('yes-button').addEventListener('click', () => {
  answer.textContent =
    "Oh nooo! Surprise kharab ho gaya! 😂❤️ Ab kisi ko mat batana!";

  next.classList.remove('hidden');
});

document.getElementById('no-button').addEventListener('click', () => {
  answer.textContent =
    "Yayyy! Chalo phir, aage barhte hain! 🙈💗";

  next.classList.remove('hidden');
});

next.addEventListener('click', () => {
  show('cake-screen');
});

// SCREEN NAVIGATION

document.getElementById('cake-next').addEventListener('click', () => {
  show('wishes-screen');
});

document.getElementById('wishes-next').addEventListener('click', () => {
  show('countdown-screen');
});

// REPLAY

document.getElementById('restart').addEventListener('click', () => {
  document.querySelector('.curtain-stage').classList.remove('open');

  answer.textContent = '';
  next.classList.add('hidden');

  show('curtain-screen');
});

// LIVE COUNTDOWN

const target = new Date('2027-02-19T00:00:00+05:00').getTime();

function updateCountdown() {
  let diff = Math.max(0, target - Date.now());

  const day = 86400000;
  const hour = 3600000;
  const minute = 60000;

  const values = {
    days: Math.floor(diff / day),
    hours: Math.floor((diff % day) / hour),
    minutes: Math.floor((diff % hour) / minute),
    seconds: Math.floor((diff % minute) / 1000)
  };

  Object.entries(values).forEach(([id, value]) => {
    document.getElementById(id).textContent =
      String(value).padStart(2, '0');
  });

  if (diff === 0) {
    document.querySelector('.final-line').innerHTML =
      "It's your special day, Ashu! Happy Birthday! 🎂❤️";
  }
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ORIGINAL GENTLE CHIME MUSIC

let audioCtx = null;
let musicTimer = null;
let musicOn = false;
let noteIndex = 0;

const notes = [
  523.25, 659.25, 783.99, 659.25,
  587.33, 698.46, 880, 698.46
];

function playNote() {
  if (!audioCtx || !musicOn) return;

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = 'sine';
  osc.frequency.value = notes[noteIndex++ % notes.length];

  gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(
    0.035, audioCtx.currentTime + 0.08
  );
  gain.gain.exponentialRampToValueAtTime(
    0.0001, audioCtx.currentTime + 1.1
  );

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start();
  osc.stop(audioCtx.currentTime + 1.15);
}

const musicButton = document.getElementById('music-toggle');

musicButton.addEventListener('click', async () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }

  if (audioCtx.state === 'suspended') {
    await audioCtx.resume();
  }

  musicOn = !musicOn;

  if (musicOn) {
    playNote();
    musicTimer = setInterval(playNote, 650);
    musicButton.textContent = '♫ Music: On';
  } else {
    clearInterval(musicTimer);
    musicButton.textContent = '♫ Music: Off';
  }
});
