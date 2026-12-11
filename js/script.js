/* ==========================================================================
   MEGHANA'S 23RD BIRTHDAY SURPRISE — INTERACTIVE SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const overlay = document.getElementById('surprise-overlay');
  const openBtn = document.getElementById('open-surprise-btn');
  const bgMusic = document.getElementById('bg-music');
  const musicToggle = document.getElementById('music-toggle');
  const musicBars = document.getElementById('music-bars');
  const musicLabel = document.getElementById('music-label');
  const memoryVideo = document.getElementById('memory-video');
  const celebrateAgainBtn = document.getElementById('celebrate-again-btn');

  // Lock scrolling until the user taps the surprise button
  body.classList.add('locked');

  let isMusicPlaying = false;
  let fallbackSynthInterval = null;
  let audioCtx = null;

  // Gentle soft music-box melody fallback if user hasn't placed birthday-song.mp3 yet
  function startFallbackMusicBox() {
    if (fallbackSynthInterval) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContext();
      // Happy Birthday notes in Hz (soft warm sine + triangle)
      const notes = [
        261.63, 261.63, 293.66, 261.63, 349.23, 329.63,
        261.63, 261.63, 293.66, 261.63, 392.00, 349.23,
        261.63, 261.63, 523.25, 440.00, 349.23, 329.63, 293.66,
        466.16, 466.16, 440.00, 349.23, 392.00, 349.23
      ];
      let step = 0;
      const playNote = () => {
        if (!isMusicPlaying || !audioCtx) return;
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(notes[step % notes.length], now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.06, now + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.6);
        step++;
      };
      playNote();
      fallbackSynthInterval = setInterval(playNote, 520);
    } catch (e) {
      console.log('Audio context unavailable:', e);
    }
  }

  function stopFallbackMusicBox() {
    if (fallbackSynthInterval) {
      clearInterval(fallbackSynthInterval);
      fallbackSynthInterval = null;
    }
  }

  function updateMusicUI(playing) {
    isMusicPlaying = playing;
    if (playing) {
      musicBars.classList.add('playing');
      musicLabel.textContent = 'Music Playing';
    } else {
      musicBars.classList.remove('playing');
      musicLabel.textContent = 'Music Paused';
    }
  }

  function startBackgroundAudio() {
    bgMusic.volume = 0.75;
    const playPromise = bgMusic.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          stopFallbackMusicBox();
          updateMusicUI(true);
        })
        .catch(() => {
          // If music/birthday-song.mp3 is not uploaded yet, play gentle music-box chime
          updateMusicUI(true);
          startFallbackMusicBox();
        });
    }
  }

  function pauseBackgroundAudio() {
    bgMusic.pause();
    stopFallbackMusicBox();
    updateMusicUI(false);
  }

  // 1. Open Surprise Tap Handler
  openBtn.addEventListener('click', () => {
    overlay.classList.add('opened');
    body.classList.remove('locked');
    musicToggle.classList.remove('hidden');
    startBackgroundAudio();
    launchConfetti(180);
  });

  // Toggle Music Pill
  musicToggle.addEventListener('click', () => {
    if (isMusicPlaying) {
      pauseBackgroundAudio();
    } else {
      startBackgroundAudio();
    }
  });

  // Keep video muted (sound off) & apply dreamy slow-motion exactly during the sparkler burst (0.8s - 5.2s)
  // Background music keeps playing continuously in a loop without pausing!
  const videoWrapper = document.querySelector('.video-frame-wrapper');
  const slowmoBadge = document.getElementById('slowmo-badge');

  if (memoryVideo) {
    memoryVideo.muted = true;
    memoryVideo.volume = 0;

    // Ensure video remains muted even if user toggles video controls
    memoryVideo.addEventListener('volumechange', () => {
      if (!memoryVideo.muted || memoryVideo.volume > 0) {
        memoryVideo.muted = true;
        memoryVideo.volume = 0;
      }
    });

    // Dynamic slow-motion right where the candle spark erupts (0.8s to 5.2s)
    const updateSparkSlowMotion = () => {
      const t = memoryVideo.currentTime;
      if (t >= 0.8 && t <= 5.2) {
        if (memoryVideo.playbackRate !== 0.4) {
          memoryVideo.playbackRate = 0.4;
        }
        if (videoWrapper) videoWrapper.classList.add('spark-active');
        if (slowmoBadge) slowmoBadge.textContent = '✨ Slow-Motion Sparkler Glow (0.4x) ✨';
      } else {
        if (memoryVideo.playbackRate !== 1.0) {
          memoryVideo.playbackRate = 1.0;
        }
        if (videoWrapper) videoWrapper.classList.remove('spark-active');
        if (slowmoBadge) slowmoBadge.textContent = '✨ Cherished Birthday Moment ✨';
      }
    };

    memoryVideo.addEventListener('timeupdate', updateSparkSlowMotion);
    memoryVideo.addEventListener('play', updateSparkSlowMotion);
  }

  // 2. Live Age & Milestone Counter (Born: December 12, 2003)
  const birthDate = new Date(2003, 11, 12, 0, 0, 0); // Month is 0-indexed (11 = December)

  function updateLifeClock() {
    const now = new Date();

    // Calculate exact calendar Years, Months, Days, Hours, Minutes, Seconds
    let years = now.getFullYear() - birthDate.getFullYear();
    let months = now.getMonth() - birthDate.getMonth();
    let days = now.getDate() - birthDate.getDate();
    let hours = now.getHours() - birthDate.getHours();
    let minutes = now.getMinutes() - birthDate.getMinutes();
    let seconds = now.getSeconds() - birthDate.getSeconds();

    if (seconds < 0) {
      seconds += 60;
      minutes--;
    }
    if (minutes < 0) {
      minutes += 60;
      hours--;
    }
    if (hours < 0) {
      hours += 24;
      days--;
    }
    if (days < 0) {
      const prevMonthDays = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
      days += prevMonthDays;
      months--;
    }
    if (months < 0) {
      months += 12;
      years--;
    }

    document.getElementById('age-years').textContent = Math.max(0, years);
    document.getElementById('age-months').textContent = Math.max(0, months);
    document.getElementById('age-days').textContent = Math.max(0, days);
    document.getElementById('age-hours').textContent = String(Math.max(0, hours)).padStart(2, '0');
    document.getElementById('age-minutes').textContent = String(Math.max(0, minutes)).padStart(2, '0');
    document.getElementById('age-seconds').textContent = String(Math.max(0, seconds)).padStart(2, '0');

    // Cumulative totals
    const diffMs = Math.max(0, now - birthDate);
    const totalSeconds = Math.floor(diffMs / 1000);
    const totalMinutes = Math.floor(totalSeconds / 60);
    const totalHours = Math.floor(totalMinutes / 60);
    const totalDays = Math.floor(totalHours / 24);
    const totalMonths = years * 12 + months;

    document.getElementById('total-months').textContent = totalMonths.toLocaleString();
    document.getElementById('total-days').textContent = totalDays.toLocaleString();
    document.getElementById('total-hours').textContent = totalHours.toLocaleString();

    // Dynamic Birthday Banner Message
    const bannerText = document.getElementById('birthday-status-text');
    if (now.getMonth() === 11 && now.getDate() === 12) {
      bannerText.textContent = `🎉 Today is December 12! Happy ${years}th Birthday, Meghana! Wishing you infinite joy!`;
    } else {
      let nextBday = new Date(now.getFullYear(), 11, 12, 0, 0, 0);
      if (now > nextBday) {
        nextBday = new Date(now.getFullYear() + 1, 11, 12, 0, 0, 0);
      }
      const remMs = nextBday - now;
      const remDays = Math.floor(remMs / (1000 * 60 * 60 * 24));
      const remHours = Math.floor((remMs / (1000 * 60 * 60)) % 24);
      const remMins = Math.floor((remMs / (1000 * 60)) % 60);
      const remSecs = Math.floor((remMs / 1000) % 60);
      bannerText.textContent = `Celebrating 23 Years of Meghana! Next birthday celebration in ${remDays}d ${remHours}h ${remMins}m ${remSecs}s 🎂`;
    }
  }

  updateLifeClock();
  setInterval(updateLifeClock, 1000);

  // 3. Create Floating Petals / Sparkles in Hero
  const petalsContainer = document.getElementById('hero-petals');
  const symbols = ['✨', '🌸', '💛', '✿', '💫'];
  for (let i = 0; i < 18; i++) {
    const span = document.createElement('span');
    span.className = 'petal';
    span.textContent = symbols[i % symbols.length];
    span.style.left = `${Math.random() * 100}%`;
    span.style.animationDuration = `${8 + Math.random() * 9}s`;
    span.style.animationDelay = `${Math.random() * 7}s`;
    span.style.fontSize = `${0.9 + Math.random() * 0.8}rem`;
    petalsContainer.appendChild(span);
  }

  // 4. Scroll Reveal Observer & Active Nav Dots
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-scale');
  const sections = document.querySelectorAll('section[id]');
  const navDots = document.querySelectorAll('.nav-dot');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.14 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 220;
      if (window.scrollY >= top) {
        current = sec.getAttribute('id');
      }
    });
    navDots.forEach((dot) => {
      dot.classList.remove('active');
      if (dot.getAttribute('href') === `#${current}`) {
        dot.classList.add('active');
      }
    });
  });

  // 5. Photo Lightbox Modal
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  document.querySelectorAll('.memory-card').forEach((card) => {
    card.addEventListener('click', () => {
      const img = card.querySelector('img');
      lightboxImg.src = img.src;
      lightboxCaption.textContent = card.dataset.caption || '';
      lightboxModal.classList.add('open');
    });
  });

  lightboxClose.addEventListener('click', () => {
    lightboxModal.classList.remove('open');
  });

  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) {
      lightboxModal.classList.remove('open');
    }
  });

  // 6. Confetti Celebration Engine
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animFrameId = null;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  function launchConfetti(count = 140) {
    const colors = ['#f6d38b', '#d49a3a', '#c95d74', '#ff9ebb', '#ffffff', '#6ee7b7'];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * canvas.height * 0.4,
        w: 7 + Math.random() * 7,
        h: 10 + Math.random() * 8,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 4,
        vy: 2.5 + Math.random() * 4.5,
        rot: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 8
      });
    }
    if (!animFrameId) {
      animateConfetti();
    }
  }

  function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vRot;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    particles = particles.filter((p) => p.y < canvas.height + 30);
    if (particles.length > 0) {
      animFrameId = requestAnimationFrame(animateConfetti);
    } else {
      animFrameId = null;
    }
  }

  if (celebrateAgainBtn) {
    celebrateAgainBtn.addEventListener('click', () => launchConfetti(180));
  }
});
