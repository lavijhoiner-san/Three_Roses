/* ============================================================
   INTERACTIVE BOUQUET - ROMANTIC JAVASCRIPT ENGINE
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Remove loading class from body
  document.body.classList.remove('container');

  // 2. Love notes data for each blossom
  const loveNotes = {
    1: {
      title: "My Peaceful Garden",
      message: "“In a world that is often loud and chaotic, you are my quiet sanctuary. Your smile brings warmth to even my coldest days.”",
      icon: "🌹"
    },
    2: {
      title: "My Favorite Memory",
      message: "“Every single moment with you turns into a cherished treasure. You make life feel like a beautiful fairy tale.”",
      icon: "💖"
    },
    3: {
      title: "Forever Blooming",
      message: "“Just like these midnight velvet roses, my love for you never fades — it only blooms deeper and stronger each passing day.”",
      icon: "✨"
    }
  };

  // 3. Setup Interactive Flower Clicks
  const flowers = [
    { el: document.querySelector('.flower--1 .flower__leafs'), id: 1 },
    { el: document.querySelector('.flower--2 .flower__leafs'), id: 2 },
    { el: document.querySelector('.flower--3 .flower__leafs'), id: 3 }
  ];

    const beeFlowers = flowers
    .map(({ el }) => el)
    .filter((el) => el !== null);

    const occupiedFlowers = new Set();

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  function getFlowerPoint(flower) {
    const rect = flower.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2
    };
  }

async function moveBee(bee, startIndex) {
  let currentIndex = startIndex;
  const initialFlower = getFlowerPoint(beeFlowers[currentIndex]);

  bee.style.left = `${initialFlower.x}px`;
  bee.style.top = `${initialFlower.y}px`;

  await wait(1800);

  while (true) {
    occupiedFlowers.delete(currentIndex);

    // Volar aleatoriamente durante 5–10 segundos
    const randomFlightEnd = Date.now() + (5000 + Math.random() * 5000);

    while (Date.now() < randomFlightEnd) {
      const randomPoint = {
        x: 80 + Math.random() * (window.innerWidth - 160),
        y: 100 + Math.random() * (window.innerHeight - 220)
      };

      const from = {
        x: parseFloat(bee.style.left),
        y: parseFloat(bee.style.top)
      };

      // Puntos intermedios hacen el vuelo en zigzag
      const middleOne = {
        x: from.x + (randomPoint.x - from.x) * 0.33,
        y: from.y + (Math.random() - 0.5) * 180
      };

      const middleTwo = {
        x: from.x + (randomPoint.x - from.x) * 0.66,
        y: randomPoint.y + (Math.random() - 0.5) * 180
      };

      const flight = bee.animate(
        [
          { left: `${from.x}px`, top: `${from.y}px` },
          { left: `${middleOne.x}px`, top: `${middleOne.y}px` },
          { left: `${middleTwo.x}px`, top: `${middleTwo.y}px` },
          { left: `${randomPoint.x}px`, top: `${randomPoint.y}px` }
        ],
        {
          duration: 2400 + Math.random() * 1800,
          easing: 'cubic-bezier(.45, 0, .55, 1)'
        }
      );

      await flight.finished;
      bee.style.left = `${randomPoint.x}px`;
      bee.style.top = `${randomPoint.y}px`;
    }

    // Buscar una flor libre
    const availableIndexes = beeFlowers
      .map((_, index) => index)
      .filter((index) => (
        index !== currentIndex &&
        !occupiedFlowers.has(index)
      ));

    let nextIndex;

    if (availableIndexes.length > 0) {
      const randomPosition = Math.floor(Math.random() * availableIndexes.length);
      nextIndex = availableIndexes[randomPosition];
    } else {
      await wait(500);
      continue;
    }

    occupiedFlowers.add(nextIndex);

    const flowerPoint = getFlowerPoint(beeFlowers[nextIndex]);
    const from = {
      x: parseFloat(bee.style.left),
      y: parseFloat(bee.style.top)
    };

    // Viaje en zigzag hasta la flor
    const middlePoint = {
      x: (from.x + flowerPoint.x) / 2,
      y: Math.min(from.y, flowerPoint.y) - 100 - Math.random() * 100
    };

    const flightToFlower = bee.animate(
      [
        { left: `${from.x}px`, top: `${from.y}px` },
        { left: `${middlePoint.x}px`, top: `${middlePoint.y}px` },
        { left: `${flowerPoint.x}px`, top: `${flowerPoint.y}px` }
      ],
      {
        duration: 2800 + Math.random() * 1200,
        easing: 'cubic-bezier(.45, 0, .55, 1)'
      }
    );

    await flightToFlower.finished;
    bee.style.left = `${flowerPoint.x}px`;
    bee.style.top = `${flowerPoint.y}px`;

    currentIndex = nextIndex;

    const dance = bee.animate(
      [
        { left: `${flowerPoint.x - 12}px`, top: `${flowerPoint.y - 8}px` },
        { left: `${flowerPoint.x + 10}px`, top: `${flowerPoint.y + 5}px` },
        { left: `${flowerPoint.x - 8}px`, top: `${flowerPoint.y + 10}px` },
        { left: `${flowerPoint.x + 12}px`, top: `${flowerPoint.y - 6}px` },
        { left: `${flowerPoint.x}px`, top: `${flowerPoint.y}px` }
      ],
      {
        duration: 1800,
        iterations: 2,
        easing: 'ease-in-out'
      }
    );

    await dance.finished;

    const pollenInterval = setInterval(() => {
      const beeX = parseFloat(bee.style.left);
      const beeY = parseFloat(bee.style.top);

      createHeartBurst(beeX, beeY, 3);
    }, 180);

    await wait(3000 + Math.random() * 2000);
    clearInterval(pollenInterval);
  }
}
 
  async function startBees() {
    if (beeFlowers.length !== 3) return;

    await wait(3000);

    beeFlowers.forEach((_, index) => {
      const bee = document.createElement('span');
      bee.className = 'flying-bee';
      bee.textContent = '🐝';
      bee.setAttribute('aria-hidden', 'true');
      document.body.appendChild(bee);

      void moveBee(bee, index);
    });
  }

  void startBees();

  const modalOverlay = document.getElementById('loveModal');
  const modalIcon = document.getElementById('modalIcon');
  const modalTitle = document.getElementById('modalTitle');
  const modalMessage = document.getElementById('modalMessage');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  const openedFlowers = new Set();

  flowers.forEach(({ el, id }) => {
    if (!el) return;

    // Append a small glowing hint badge on each flower
    const badge = document.createElement('div');
    badge.className = 'flower-hint-badge';
    badge.innerHTML = `✨ Note #${id}`;
    el.parentElement.appendChild(badge);

    el.addEventListener('click', (e) => {
      e.stopPropagation();
      openedFlowers.add(id);
      
      // Spawn burst of hearts at flower position
      const rect = el.getBoundingClientRect();
      createHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 18);

      const note = loveNotes[id];
      modalIcon.textContent = note.icon;
      modalTitle.textContent = note.title;
      modalMessage.innerHTML = note.message;
      modalOverlay.classList.add('active');
    });
  });

  // Close modal on button or backdrop click
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
    });
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
      }
    });
  }

  // 4. Background Music Controller
  const audio = new Audio('./img/img_Floricienta.mp3');
  audio.loop = true;
  audio.volume = 0.65;

  const musicWidget = document.getElementById('musicWidget');
  const musicStatus = document.getElementById('musicStatus');
  let isPlaying = false;

  function tryPlayMusic() {
    audio.play().then(() => {
      isPlaying = true;
      if (musicWidget) musicWidget.classList.add('playing');
      if (musicStatus) musicStatus.textContent = 'Playing ♪';
    }).catch(() => {
      isPlaying = false;
      if (musicWidget) musicWidget.classList.remove('playing');
      if (musicStatus) musicStatus.textContent = 'Tap to Play';
    });
  }

  // Auto-attempt playback on first user interaction
  const startAudioOnInteraction = () => {
    if (!isPlaying) {
      tryPlayMusic();
    }
    document.removeEventListener('click', startAudioOnInteraction);
    document.removeEventListener('touchstart', startAudioOnInteraction);
  };
  document.addEventListener('click', startAudioOnInteraction);
  document.addEventListener('touchstart', startAudioOnInteraction);

  // Toggle music on widget click
  if (musicWidget) {
    musicWidget.addEventListener('click', (e) => {
      e.stopPropagation();
      if (isPlaying) {
        audio.pause();
        isPlaying = false;
        musicWidget.classList.remove('playing');
        musicStatus.textContent = 'Paused';
      } else {
        tryPlayMusic();
      }
    });
  }

  // 5. Fullscreen Particle Trail Canvas (Hearts & Sparkles)
  const canvas = document.getElementById('particlesCanvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  let particles = [];

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  const heartSymbols = ['🌻','☀️', '🌞','❤️', '💖', '💕', '🌹', '✨', '🌸','🌻','☀️', '🌞'];

  class Particle {
    constructor(x, y, symbol = null) {
      this.x = x;
      this.y = y;
      this.symbol = symbol || heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
      this.size = Math.random() * 18 + 14;
      this.vx = (Math.random() - 0.5) * 3.5;
      this.vy = -(Math.random() * 3 + 2);
      this.opacity = 1;
      this.fade = Math.random() * 0.015 + 0.015;
      this.rotation = (Math.random() - 0.5) * 0.5;
      this.angle = 0;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.vy += 0.03; // slight gravity
      this.angle += this.rotation;
      this.opacity -= this.fade;
    }

    draw(ctx) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, this.opacity);
      ctx.translate(this.x, this.y);
      ctx.rotate(this.angle);
      ctx.font = `${this.size}px serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(this.symbol, 0, 0);
      ctx.restore();
    }
  }

  function createHeartBurst(x, y, count = 12) {
    for (let i = 0; i < count; i++) {
      particles.push(new Particle(x + (Math.random() - 0.5) * 20, y + (Math.random() - 0.5) * 20));
    }
  }

  // Spawn particle on mouse/touch move and click
  window.addEventListener('pointerdown', (e) => {
    createHeartBurst(e.clientX, e.clientY, 8);
  });

  let throttleMove = 0;
  window.addEventListener('pointermove', (e) => {
    throttleMove++;
    if (throttleMove % 4 === 0) {
      particles.push(new Particle(e.clientX, e.clientY));
    }
  });

  function animateParticles() {
    if (ctx && canvas) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.update();
        p.draw(ctx);
        if (p.opacity <= 0 || p.y > canvas.height + 50) {
          particles.splice(i, 1);
        }
      }
    }
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  // 6. Ambient Floating Background Hearts
  function spawnAmbientHeart() {
    const heart = document.createElement('div');
    heart.className = 'ambient-heart';
    heart.textContent = Math.random() > 0.5 ? '💖' : '🌹';
    heart.style.left = Math.random() * 95 + 'vw';
    heart.style.fontSize = (Math.random() * 16 + 12) + 'px';
    const duration = Math.random() * 8 + 7;
    heart.style.animationDuration = duration + 's';
    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, duration * 1000);
  }
  setInterval(spawnAmbientHeart, 1200);

  // 7. Grand Finale Modal & Surprise Prompt
  const finaleBtn = document.getElementById('finaleBtn');
  const finaleModal = document.getElementById('finaleModal');
  const finaleCloseBtn = document.getElementById('finaleCloseBtn');
  const finaleOption1 = document.getElementById('finaleOption1');
  const finaleOption2 = document.getElementById('finaleOption2');
  const celebrationMsg = document.getElementById('celebrationMsg');
  const finaleOptionsBox = document.getElementById('finaleOptionsBox');

  function showFinale() {
    if (finaleModal) {
      finaleModal.classList.add('active');
      createHeartBurst(window.innerWidth / 2, window.innerHeight / 2, 25);
    }
  }

  if (finaleBtn) {
    finaleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      showFinale();
    });
  }

  if (finaleCloseBtn) {
    finaleCloseBtn.addEventListener('click', () => {
      if (finaleModal) finaleModal.classList.remove('active');
    });
  }

  if (finaleModal) {
    finaleModal.addEventListener('click', (e) => {
      if (e.target === finaleModal) {
        finaleModal.classList.remove('active');
      }
    });
  }

  function handleFinaleCelebration(responseText) {
    if (finaleOptionsBox) finaleOptionsBox.style.display = 'none';
    if (celebrationMsg) {
      celebrationMsg.style.display = 'block';
      celebrationMsg.textContent = responseText;
    }

    // Shower of hearts
    let showerCount = 0;
    const interval = setInterval(() => {
      createHeartBurst(Math.random() * window.innerWidth, Math.random() * window.innerHeight * 0.7, 10);
      showerCount++;
      if (showerCount > 15) clearInterval(interval);
    }, 150);
  }

  if (finaleOption1) {
    finaleOption1.addEventListener('click', (e) => {
      e.stopPropagation();
      handleFinaleCelebration("Forever & Always In Love With You! 💖");
    });
  }

  if (finaleOption2) {
    finaleOption2.addEventListener('click', (e) => {
      e.stopPropagation();
      handleFinaleCelebration("You Have My Whole Heart, Always! 🥰");
    });
  }
});