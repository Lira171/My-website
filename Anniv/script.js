const loadingScreen = document.getElementById('loadingScreen');
const startBtn = document.getElementById('startBtn');
const mainShell = document.querySelector('.main-shell');
const audio = document.getElementById('bgMusic');
const playPauseBtn = document.getElementById('playPauseBtn');
const volumeSlider = document.getElementById('volume');
const musicIcon = document.querySelector('.music-icon');
const letterLines = document.querySelectorAll('.letter-line');
const timelineItems = document.querySelectorAll('.timeline-item');
const scrapbookCards = document.querySelectorAll('.scrapbook-card');

function startExperience() {
  loadingScreen.classList.add('hidden');
  mainShell.classList.add('show');
  setTimeout(() => {
    audio.load();
    audio.play().catch(() => {
      console.warn('Music playback was blocked until the page was interacted with.');
    });
    updateMusicUi();
  }, 600);
  createBurst(window.innerWidth / 2, window.innerHeight / 2, 20);
}

startBtn.addEventListener('click', startExperience);

function updateMusicUi() {
  const isPlaying = !audio.paused;
  musicIcon.classList.toggle('playing', isPlaying);
  playPauseBtn.setAttribute('aria-label', isPlaying ? 'Pause music' : 'Play music');
}

playPauseBtn.addEventListener('click', () => {
  if (audio.paused) {
    audio.load();
    audio.play().catch(() => {
      console.warn('Music playback was blocked by the browser.');
    });
  } else {
    audio.pause();
  }
  updateMusicUi();
});

volumeSlider.addEventListener('input', (event) => {
  audio.volume = event.target.value;
});

audio.addEventListener('play', updateMusicUi);
audio.addEventListener('pause', updateMusicUi);

function typeLetter() {
  letterLines.forEach((line, index) => {
    const text = line.dataset.text || line.textContent;
    setTimeout(() => {
      line.textContent = '';
      let i = 0;
      const typing = setInterval(() => {
        line.textContent = text.slice(0, i);
        i += 1;
        if (i > text.length) {
          clearInterval(typing);
          line.classList.add('visible');
        }
      }, 35);
    }, 700 + index * 1200);
  });
}

typeLetter();

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.2 }
);

timelineItems.forEach((item) => observer.observe(item));
scrapbookCards.forEach((card) => observer.observe(card));

function createBurst(x, y, count = 12) {
  for (let i = 0; i < count; i += 1) {
    const heart = document.createElement('div');
    heart.className = 'heart-particle';
    heart.innerHTML = '♥';
    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;
    const angle = (i / count) * Math.PI * 2;
    const distance = 70 + Math.random() * 90;
    heart.style.setProperty('--x', `${Math.cos(angle) * distance}px`);
    heart.style.setProperty('--y', `${Math.sin(angle) * distance}px`);
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1100);
  }
}

function createSparkle(x, y) {
  const sparkle = document.createElement('div');
  sparkle.className = 'sparkle';
  sparkle.style.left = `${x}px`;
  sparkle.style.top = `${y}px`;
  document.body.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 700);
}

function createPetal(x, y) {
  const petal = document.createElement('div');
  petal.className = 'petal';
  petal.style.left = `${x}px`;
  petal.style.top = `${y}px`;
  petal.style.transform = `rotate(${Math.random() * 360}deg)`;
  document.body.appendChild(petal);
  setTimeout(() => petal.remove(), 5000);
}

function createFlower(x, y) {
  const flower = document.createElement('div');
  flower.className = 'flower';
  flower.style.left = `${x}px`;
  flower.style.top = `${y}px`;
  document.body.appendChild(flower);
  setTimeout(() => flower.remove(), 1400);
}

function createFloatingHearts() {
  const hearts = Array.from({ length: 8 }, () => {
    const el = document.createElement('div');
    el.className = 'heart-particle';
    el.innerHTML = '♡';
    el.style.left = `${Math.random() * window.innerWidth}px`;
    el.style.top = `${Math.random() * window.innerHeight}px`;
    el.style.fontSize = `${1 + Math.random() * 1.3}rem`;
    el.style.opacity = '0.5';
    document.body.appendChild(el);
    return el;
  });

  setTimeout(() => {
    hearts.forEach((heart) => heart.remove());
  }, 2200);
}

for (let i = 0; i < 12; i += 1) {
  const star = document.createElement('div');
  star.className = 'star';
  star.style.left = `${Math.random() * 100}vw`;
  star.style.top = `${Math.random() * 100}vh`;
  star.style.animationDelay = `${Math.random() * 2}s`;
  document.body.appendChild(star);
}

for (let i = 0; i < 5; i += 1) {
  const firefly = document.createElement('div');
  firefly.className = 'firefly';
  firefly.style.left = `${Math.random() * 100}vw`;
  firefly.style.top = `${Math.random() * 100}vh`;
  firefly.style.animationDuration = `${2.5 + Math.random() * 3}s`;
  firefly.style.animationDelay = `${Math.random() * 2}s`;
  document.body.appendChild(firefly);
}

for (let i = 0; i < 3; i += 1) {
  const balloon = document.createElement('div');
  balloon.className = 'balloon';
  balloon.innerHTML = '🎈';
  balloon.style.left = `${Math.random() * 100}vw`;
  balloon.style.top = `${Math.random() * 100}vh`;
  balloon.style.animationDelay = `${Math.random() * 3}s`;
  document.body.appendChild(balloon);
}

for (let i = 0; i < 2; i += 1) {
  const butterfly = document.createElement('div');
  butterfly.className = 'butterfly';
  butterfly.innerHTML = '🦋';
  butterfly.style.left = `${-20 - Math.random() * 30}vw`;
  butterfly.style.top = `${20 + Math.random() * 60}vh`;
  butterfly.style.animationDelay = `${Math.random() * 6}s`;
  document.body.appendChild(butterfly);
}

document.addEventListener('click', (event) => {
  createBurst(event.clientX, event.clientY, 14);
  createSparkle(event.clientX, event.clientY);
  createFlower(event.clientX, event.clientY);
  for (let i = 0; i < 8; i += 1) {
    createPetal(event.clientX + Math.random() * 12, event.clientY + Math.random() * 8);
  }
});

document.addEventListener('mousemove', (event) => {
  if (Math.random() > 0.96) {
    createSparkle(event.clientX, event.clientY);
  }
  if (Math.random() > 0.985) {
    createFloatingHearts();
  }
});

setInterval(() => {
  const x = Math.random() * window.innerWidth;
  const y = Math.random() * window.innerHeight;
  createPetal(x, y);
}, 700);

setInterval(() => {
  const x = Math.random() * window.innerWidth;
  const y = Math.random() * window.innerHeight;
  createFlower(x, y);
}, 2500);

window.addEventListener('scroll', () => {
  document.documentElement.style.setProperty('--scrollY', `${window.scrollY * 0.08}px`);
});
