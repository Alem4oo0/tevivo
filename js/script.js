(() => {
  const intro = document.getElementById('intro');
  const experience = document.getElementById('bookExperience');
  const yes = document.getElementById('yesButton');
  const no = document.getElementById('noButton');
  const gameArea = document.getElementById('gameArea');
  const message = document.getElementById('gameMessage');
  const countLabel = document.getElementById('attemptCount');
  const gameMusic = document.getElementById('gameMusic');
  const bookMusic = document.getElementById('bookMusic');
  const audioToggle = document.getElementById('audioToggle');
  const audioMute = document.getElementById('audioMute');
  const audioStatus = document.getElementById('audioStatus');
  const spread = document.getElementById('spread');
  const prev = document.getElementById('prevPage');
  const next = document.getElementById('nextPage');
  const indicator = document.getElementById('pageIndicator');

  const messages = [
    'Opa! Ainda não… tenta de novo.',
    'Ela quase deixou você chegar perto.',
    'Muito rápida! Mas o botão também é.',
    'Será que você consegue pegar?',
    'Mais uma fugidinha só pra testar.',
    'A carta está fazendo charme.',
    'Agora está ficando fácil… ou não?',
    'Tá bom, você venceu. Pode abrir. ♥'
  ];
  let attempts = 0;
  let audioStarted = false;
  const gameAudioRetry = document.getElementById('gameAudioRetry');
  let page = 0;
  let touchLock = false;
  const totalSpreads = 9;

  function startGameAudio() {
    if (audioStarted) return;
    gameMusic.volume = 0.10;
    const p = gameMusic.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        audioStarted = true;
        gameAudioRetry.hidden = true;
      }).catch(() => {
        message.textContent = 'O navegador bloqueou a música. Você pode ativá-la aqui.';
        gameAudioRetry.hidden = false;
      });
    } else {
      audioStarted = true;
    }
  }

  function moveButton() {
    if (attempts >= 8) return;
    startGameAudio();
    attempts += 1;
    const maxX = Math.max(0, gameArea.clientWidth - yes.offsetWidth);
    const maxY = Math.max(0, gameArea.clientHeight - yes.offsetHeight);
    // Posições alternadas em uma área segura, sem sair dos limites do cartão.
    const positions = [
      [0.68, 0.02], [0.02, 0.55], [0.61, 0.57], [0.28, 0.02],
      [0.03, 0.06], [0.67, 0.30], [0.30, 0.57], [0.46, 0.27]
    ];
    const [xRatio, yRatio] = positions[attempts - 1];
    yes.style.left = Math.round(maxX * xRatio) + 'px';
    yes.style.top = Math.round(maxY * yRatio) + 'px';
    message.textContent = messages[attempts - 1];
    countLabel.textContent = `${attempts} de 8 tentativas`;
    if (attempts === 8) {
      yes.textContent = 'Agora pode abrir ♥';
      yes.classList.add('ready');
      message.textContent = messages[7];
    }
  }

  yes.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse' && attempts < 8) moveButton();
  });
  yes.addEventListener('pointerdown', (event) => {
    if (attempts < 8) {
      event.preventDefault();
      if (event.pointerType !== 'mouse') moveButton();
      else if (!audioStarted) startGameAudio();
    }
  });
  yes.addEventListener('click', async (event) => {
    if (attempts < 8) {
      event.preventDefault();
      return;
    }
    await openBook();
  });

  gameAudioRetry.addEventListener('click', () => startGameAudio());

  no.addEventListener('click', () => {
    message.textContent = 'Tudo bem… mas a cartinha vai ficar aqui te esperando. ♥';
    no.animate([{transform:'rotate(0)'},{transform:'rotate(-5deg) translateY(-3px)'},{transform:'rotate(0)'}], {duration:420});
  });

  async function openBook() {
    if (attempts < 8 || !experience.hidden) return;
    // Mostra o livro imediatamente; a trilha da brincadeira termina em seguida.
    intro.hidden = true;
    experience.hidden = false;
    window.scrollTo(0, 0);
    updateNavigation();

    const fadeStart = gameMusic.volume || 0.10;
    if (!gameMusic.paused) {
      const steps = 12;
      for (let i = steps - 1; i >= 0; i--) {
        gameMusic.volume = fadeStart * i / steps;
        await new Promise(resolve => setTimeout(resolve, 24));
      }
    }
    gameMusic.pause();
    gameMusic.volume = 0.10;
    try { gameMusic.currentTime = 0; } catch (_) {}

    bookMusic.volume = 0.10;
    bookMusic.muted = false;
    const p = bookMusic.play();
    if (p && typeof p.catch === 'function') {
      p.then(() => {
        audioToggle.textContent = 'Ⅱ';
        audioStatus.textContent = '♪ trilha do livro';
      }).catch(() => {
        audioStatus.textContent = 'toque em ▶ para ouvir';
        audioToggle.textContent = '▶';
      });
    }
  }

  audioToggle.addEventListener('click', async () => {
    if (bookMusic.paused) {
      try { bookMusic.volume = 0.10; await bookMusic.play(); audioToggle.textContent = 'Ⅱ'; audioStatus.textContent = '♪ trilha do livro'; }
      catch (_) { audioStatus.textContent = 'toque novamente para ouvir'; }
    } else {
      bookMusic.pause();
      audioToggle.textContent = '▶';
      audioStatus.textContent = 'música pausada';
    }
  });
  audioMute.addEventListener('click', () => {
    bookMusic.muted = !bookMusic.muted;
    audioMute.textContent = bookMusic.muted ? '×' : '♫';
    audioStatus.textContent = bookMusic.muted ? 'som silenciado' : (bookMusic.paused ? 'música pausada' : '♪ trilha do livro');
  });

  function renderSpread() {
    const pages = [...spread.children];
    pages.forEach((el, i) => {
      el.style.display = (Math.floor(i / 2) === page) ? 'block' : 'none';
    });
    updateNavigation();
  }
  function updateNavigation() {
    prev.disabled = page === 0;
    next.disabled = page === totalSpreads - 1;
    indicator.textContent = `${page + 1} — ${totalSpreads}`;
  }
  function turn(direction) {
    const target = page + direction;
    if (target < 0 || target >= totalSpreads) return;
    page = target;
    spread.classList.remove('turn-next','turn-prev');
    void spread.offsetWidth;
    spread.classList.add(direction > 0 ? 'turn-next' : 'turn-prev');
    renderSpread();
  }
  prev.addEventListener('click', () => turn(-1));
  next.addEventListener('click', () => turn(1));
  document.addEventListener('keydown', (e) => {
    if (experience.hidden) return;
    if (e.key === 'ArrowRight') turn(1);
    if (e.key === 'ArrowLeft') turn(-1);
  });

  let startX = null, startY = null;
  spread.addEventListener('touchstart', e => {
    const t = e.changedTouches[0]; startX = t.clientX; startY = t.clientY;
  }, {passive:true});
  spread.addEventListener('touchend', e => {
    if (startX === null) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - startX, dy = t.clientY - startY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.2) turn(dx < 0 ? 1 : -1);
    startX = startY = null;
  }, {passive:true});

  renderSpread();
})();