/**
 * Lógica principal del Juego Interactivo de Ascenso - Karate-Do Budokan Panamá
 */
(function () {
  'use strict';

  const STORAGE_LEADERBOARD_KEY = 'budokan_ascenso_leaderboard_v1';
  const STORAGE_LAST_NAME_KEY = 'budokan_ascenso_last_player';
  const LETTERS = ['A', 'B', 'C', 'D'];

  // Estado del juego
  const state = {
    selectedBeltId: window.BELT_LEVELS[0].id,
    playerName: '',
    currentBelt: null,
    questions: [],
    currentIndex: 0,
    score: 0,
    correctCount: 0,
    streak: 0,
    bestStreak: 0,
    lives: 3,
    timeLeft: 30,
    timerId: null,
    answered: false,
    lastSavedEntryId: null,
    leaderboardFilter: 'all'
  };

  // Referencias al DOM
  const els = {
    screens: {
      home: document.getElementById('screen-home'),
      quiz: document.getElementById('screen-quiz'),
      results: document.getElementById('screen-results')
    },
    btnHomeBrand: document.getElementById('btn-home-brand'),
    btnSoundToggle: document.getElementById('btn-sound-toggle'),
    soundIcon: document.getElementById('sound-icon'),
    soundLabel: document.getElementById('sound-label'),
    btnOpenLeaderboard: document.getElementById('btn-open-leaderboard'),

    // Home
    playerNameInput: document.getElementById('player-name'),
    nameError: document.getElementById('name-error'),
    beltGrid: document.getElementById('belt-grid'),
    btnStartGame: document.getElementById('btn-start-game'),

    // Quiz HUD
    hudBeltDot: document.getElementById('hud-belt-dot'),
    hudPlayerName: document.getElementById('hud-player-name'),
    hudBeltName: document.getElementById('hud-belt-name'),
    hudLives: document.getElementById('hud-lives'),
    hudStreak: document.getElementById('hud-streak'),
    hudScore: document.getElementById('hud-score'),
    hudTimerBox: document.getElementById('hud-timer-box'),
    hudTimer: document.getElementById('hud-timer'),
    progressText: document.getElementById('progress-text'),
    multiplierBadge: document.getElementById('multiplier-badge'),
    progressFill: document.getElementById('progress-fill'),

    // Quiz Question
    questionTag: document.getElementById('question-tag'),
    questionText: document.getElementById('question-text'),
    optionsGrid: document.getElementById('options-grid'),
    feedbackBox: document.getElementById('feedback-box'),
    feedbackIcon: document.getElementById('feedback-icon'),
    feedbackTitle: document.getElementById('feedback-title'),
    feedbackPoints: document.getElementById('feedback-points'),
    feedbackExplanation: document.getElementById('feedback-explanation'),
    btnNextQuestion: document.getElementById('btn-next-question'),
    btnQuitQuiz: document.getElementById('btn-quit-quiz'),

    // Results
    resultsStatusBadge: document.getElementById('results-status-badge'),
    resultsTitle: document.getElementById('results-title'),
    resultsSubtitle: document.getElementById('results-subtitle'),
    resultsRankBanner: document.getElementById('results-rank-banner'),
    resScore: document.getElementById('res-score'),
    resCorrect: document.getElementById('res-correct'),
    resAccuracy: document.getElementById('res-accuracy'),
    resStreak: document.getElementById('res-streak'),
    btnPlayAgain: document.getElementById('btn-play-again'),
    btnResultsLeaderboard: document.getElementById('btn-results-leaderboard'),
    btnChangeBelt: document.getElementById('btn-change-belt'),

    // Leaderboard Modal
    leaderboardModal: document.getElementById('leaderboard-modal'),
    leaderboardModeBadge: document.getElementById('leaderboard-mode-badge'),
    btnRefreshLeaderboard: document.getElementById('btn-refresh-leaderboard'),
    btnCloseLeaderboard: document.getElementById('btn-close-leaderboard'),
    btnCloseLeaderboardBottom: document.getElementById('btn-close-leaderboard-bottom'),
    leaderboardFilters: document.getElementById('leaderboard-filters'),
    leaderboardBody: document.getElementById('leaderboard-body'),
    leaderboardLoading: document.getElementById('leaderboard-loading'),
    leaderboardEmpty: document.getElementById('leaderboard-empty'),
    btnClearLeaderboard: document.getElementById('btn-clear-leaderboard'),

    // Confetti
    confettiCanvas: document.getElementById('confetti-canvas')
  };

  // ==================== UTILIDADES ====================
  function shuffle(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  function showScreen(screenName) {
    Object.entries(els.screens).forEach(([key, el]) => {
      el.classList.toggle('active', key === screenName);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /**
   * Genera un SVG estilizado de un cinturón de Karate (Obi) con su nudo central.
   */
  function createBeltSVG(belt) {
    const c1 = belt.beltColor;
    const c2 = belt.beltSecondary || belt.beltColor;
    const isShodan = belt.id === 'shodan';
    const stitchColor = isShodan ? 'rgba(245,184,46,0.45)' : 'rgba(255,255,255,0.28)';

    return `
      <svg viewBox="0 0 260 46" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="grad-${belt.id}" x1="0" y1="0" x2="260" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="${c1}" />
            <stop offset="49%" stop-color="${c1}" />
            <stop offset="51%" stop-color="${c2}" />
            <stop offset="100%" stop-color="${c2}" />
          </linearGradient>
        </defs>
        <!-- Banda principal izquierda y derecha -->
        <rect x="4" y="13" width="252" height="18" rx="5" fill="url(#grad-${belt.id})" stroke="rgba(0,0,0,0.45)" stroke-width="1.5"/>
        <!-- Costuras horizontales -->
        <line x1="12" y1="18" x2="248" y2="18" stroke="${stitchColor}" stroke-width="1" stroke-dasharray="4 3"/>
        <line x1="12" y1="26" x2="248" y2="26" stroke="${stitchColor}" stroke-width="1" stroke-dasharray="4 3"/>
        ${isShodan ? `
          <!-- Franja dorada de 1er Dan -->
          <rect x="218" y="13.5" width="12" height="17" fill="#F5B82E"/>
        ` : ''}
        <!-- Caídas del nudo -->
        <path d="M124 27 L106 43 L119 44 L132 30 Z" fill="${c1}" stroke="rgba(0,0,0,0.45)" stroke-width="1.2"/>
        <path d="M136 27 L154 43 L141 44 L128 30 Z" fill="${c2}" stroke="rgba(0,0,0,0.45)" stroke-width="1.2"/>
        <!-- Nudo central -->
        <rect x="116" y="9" width="28" height="25" rx="6" fill="url(#grad-${belt.id})" stroke="rgba(0,0,0,0.55)" stroke-width="1.6"/>
        <path d="M120 14 L140 29" stroke="rgba(0,0,0,0.28)" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `;
  }

  // ==================== RENDERIZADO DE CINTURONES ====================
  function renderBeltCards() {
    els.beltGrid.innerHTML = '';
    window.BELT_LEVELS.forEach((belt) => {
      const isSelected = belt.id === state.selectedBeltId;
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `belt-card${isSelected ? ' selected' : ''}`;
      card.setAttribute('role', 'radio');
      card.setAttribute('aria-checked', String(isSelected));
      card.dataset.beltId = belt.id;

      card.innerHTML = `
        <div class="belt-card-top">
          <span class="belt-diff-pill">${belt.difficulty}</span>
          <span class="belt-check">${isSelected ? '✓' : ''}</span>
        </div>
        <div class="belt-visual">${createBeltSVG(belt)}</div>
        <h3 class="belt-title">${belt.name}</h3>
        <div class="belt-sub">${belt.subtitle}</div>
        <p class="belt-desc">${belt.description}</p>
        <div class="belt-meta">
          <span>📝 ${belt.questionCount} preg.</span>
          <span>⏱️ ${belt.timePerQuestion}s</span>
          <span>❤️ ${belt.lives} vidas</span>
          <span>⭐ x${belt.multiplier}</span>
        </div>
      `;

      card.addEventListener('click', () => {
        window.dojoSound.playClick();
        state.selectedBeltId = belt.id;
        renderBeltCards();
      });

      els.beltGrid.appendChild(card);
    });
  }

  // ==================== INICIO DE PARTIDA ====================
  function startGame() {
    const rawName = els.playerNameInput.value.trim();
    if (!rawName) {
      els.nameError.hidden = false;
      els.playerNameInput.focus();
      window.dojoSound.playWrong();
      return;
    }
    els.nameError.hidden = true;
    localStorage.setItem(STORAGE_LAST_NAME_KEY, rawName);

    const belt = window.BELT_LEVELS.find((b) => b.id === state.selectedBeltId) || window.BELT_LEVELS[0];
    const bank = window.QUESTION_BANK[belt.id] || [];

    // Barajamos preguntas y también barajamos el orden de las opciones en cada pregunta
    const preparedQuestions = shuffle(bank)
      .slice(0, belt.questionCount)
      .map((q) => {
        const indexedOptions = q.options.map((text, idx) => ({
          text,
          isCorrect: idx === q.correctIndex
        }));
        const shuffledOptions = shuffle(indexedOptions);
        return {
          ...q,
          shuffledOptions
        };
      });

    state.playerName = rawName;
    state.currentBelt = belt;
    state.questions = preparedQuestions;
    state.currentIndex = 0;
    state.score = 0;
    state.correctCount = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.lives = belt.lives;
    state.answered = false;
    state.lastSavedEntryId = null;

    // Actualizar HUD inicial
    els.hudPlayerName.textContent = state.playerName;
    els.hudBeltName.textContent = `${belt.name} (${belt.difficulty})`;
    els.hudBeltDot.style.background = belt.beltSecondary
      ? `linear-gradient(135deg, ${belt.beltColor} 50%, ${belt.beltSecondary} 50%)`
      : belt.beltColor;
    els.multiplierBadge.textContent = `Multiplicador x${belt.multiplier}`;

    updateHUD();
    showScreen('quiz');
    renderQuestion();
  }

  function updateHUD() {
    const totalLives = state.currentBelt.lives;
    let hearts = '';
    for (let i = 0; i < totalLives; i++) {
      hearts += i < state.lives ? '❤️' : '🖤';
    }
    els.hudLives.textContent = hearts;
    els.hudStreak.textContent = `🔥 ${state.streak}`;
    els.hudScore.textContent = state.score.toLocaleString('es-PA');
  }

  // ==================== PREGUNTAS Y TEMPORIZADOR ====================
  function renderQuestion() {
    clearInterval(state.timerId);
    state.answered = false;

    const q = state.questions[state.currentIndex];
    const total = state.questions.length;

    els.progressText.textContent = `Pregunta ${state.currentIndex + 1} de ${total}`;
    els.progressFill.style.width = `${(state.currentIndex / total) * 100}%`;

    els.questionTag.textContent = q.tag || 'Conocimiento General';
    els.questionText.textContent = q.question;
    els.feedbackBox.hidden = true;
    els.feedbackBox.className = 'feedback-box';

    els.optionsGrid.innerHTML = '';
    q.shuffledOptions.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.dataset.index = String(idx);
      btn.innerHTML = `
        <span class="option-letter">${LETTERS[idx]}</span>
        <span class="option-text">${escapeHtml(opt.text)}</span>
      `;
      btn.addEventListener('click', () => handleAnswer(idx));
      els.optionsGrid.appendChild(btn);
    });

    // Iniciar temporizador
    state.timeLeft = state.currentBelt.timePerQuestion;
    updateTimerDisplay();

    state.timerId = setInterval(() => {
      state.timeLeft -= 1;
      updateTimerDisplay();

      if (state.timeLeft <= 5 && state.timeLeft > 0) {
        window.dojoSound.playTick();
      }

      if (state.timeLeft <= 0) {
        clearInterval(state.timerId);
        handleTimeout();
      }
    }, 1000);
  }

  function updateTimerDisplay() {
    els.hudTimer.textContent = `${Math.max(0, state.timeLeft)}s`;
    els.hudTimerBox.classList.remove('warning', 'danger');
    if (state.timeLeft <= 5) {
      els.hudTimerBox.classList.add('danger');
    } else if (state.timeLeft <= 10) {
      els.hudTimerBox.classList.add('warning');
    }
  }

  function handleAnswer(selectedIndex) {
    if (state.answered) return;
    state.answered = true;
    clearInterval(state.timerId);

    const q = state.questions[state.currentIndex];
    const buttons = Array.from(els.optionsGrid.querySelectorAll('.option-btn'));
    const chosenOption = q.shuffledOptions[selectedIndex];
    const correctIndex = q.shuffledOptions.findIndex((o) => o.isCorrect);

    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === correctIndex) {
        btn.classList.add('correct');
      } else if (idx === selectedIndex && !chosenOption.isCorrect) {
        btn.classList.add('wrong');
      } else {
        btn.classList.add('dimmed');
      }
    });

    if (chosenOption.isCorrect) {
      state.correctCount += 1;
      state.streak += 1;
      if (state.streak > state.bestStreak) state.bestStreak = state.streak;

      const basePoints = 100;
      const timeBonus = state.timeLeft * 5;
      const streakBonus = (state.streak - 1) * 25;
      const earned = Math.round((basePoints + timeBonus + streakBonus) * state.currentBelt.multiplier);
      state.score += earned;

      window.dojoSound.playCorrect(state.streak);
      showFeedback(
        true,
        state.streak >= 3 ? `¡Imparable! Racha de ${state.streak} 🔥` : '¡Correcto! ¡Oss!',
        `+${earned} puntos (incluye bono de rapidez y rango)`,
        q.explanation
      );
    } else {
      state.streak = 0;
      state.lives -= 1;
      window.dojoSound.playWrong();
      showFeedback(
        false,
        'Respuesta incorrecta',
        `Respuesta correcta: ${q.shuffledOptions[correctIndex].text}`,
        q.explanation
      );
    }

    updateHUD();
  }

  function handleTimeout() {
    if (state.answered) return;
    state.answered = true;

    const q = state.questions[state.currentIndex];
    const buttons = Array.from(els.optionsGrid.querySelectorAll('.option-btn'));
    const correctIndex = q.shuffledOptions.findIndex((o) => o.isCorrect);

    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === correctIndex) {
        btn.classList.add('correct');
      } else {
        btn.classList.add('dimmed');
      }
    });

    state.streak = 0;
    state.lives -= 1;
    window.dojoSound.playWrong();

    showFeedback(
      false,
      '⏱️ ¡Se acabó el tiempo!',
      `Respuesta correcta: ${q.shuffledOptions[correctIndex].text}`,
      q.explanation
    );
    updateHUD();
  }

  function showFeedback(isCorrect, title, pointsText, explanation) {
    els.feedbackBox.hidden = false;
    els.feedbackBox.classList.toggle('is-correct', isCorrect);
    els.feedbackBox.classList.toggle('is-wrong', !isCorrect);

    els.feedbackIcon.textContent = isCorrect ? '✅' : '❌';
    els.feedbackTitle.textContent = title;
    els.feedbackPoints.textContent = pointsText;
    els.feedbackExplanation.textContent = explanation;

    const isLast = state.currentIndex >= state.questions.length - 1 || state.lives <= 0;
    els.btnNextQuestion.textContent = isLast ? 'Ver Resultados 🏆' : 'Siguiente pregunta →';
  }

  function nextQuestion() {
    window.dojoSound.playClick();
    if (state.lives <= 0 || state.currentIndex >= state.questions.length - 1) {
      finishGame();
      return;
    }
    state.currentIndex += 1;
    renderQuestion();
  }

  // ==================== RESULTADOS Y CONFETI ====================
  async function finishGame() {
    clearInterval(state.timerId);
    els.progressFill.style.width = '100%';

    const total = state.questions.length;
    const accuracy = Math.round((state.correctCount / total) * 100);
    const passed = accuracy >= 70 && state.lives > 0;

    // Actualizar pantalla de resultados de inmediato
    els.resultsStatusBadge.className = `results-badge ${passed ? 'passed' : 'retry'}`;
    els.resultsStatusBadge.textContent = passed
      ? `🏆 ¡ASCENSO APROBADO! · ${state.currentBelt.name.toUpperCase()}`
      : state.lives <= 0
        ? '🥋 SIN VIDAS RESTANTES · ¡SIGUE ENTRENANDO!'
        : '🥋 ¡CASI LO LOGRAS! · PRACTICA UN POCO MÁS';

    els.resultsTitle.textContent = passed
      ? `¡Excelente trabajo, ${state.playerName}!`
      : `¡Buen esfuerzo, ${state.playerName}!`;

    els.resultsSubtitle.textContent = passed
      ? `Has demostrado estar preparado para el examen de ${state.currentBelt.name} en Karate-Do Budokan Panamá. ¡Oss!`
      : `Necesitas al menos 70% de aciertos y conservar al menos 1 vida para aprobar ${state.currentBelt.name}. ¡Vuelve a intentarlo!`;

    els.resultsRankBanner.hidden = true;
    els.resScore.textContent = state.score.toLocaleString('es-PA');
    els.resCorrect.textContent = `${state.correctCount} / ${total}`;
    els.resAccuracy.textContent = `${accuracy}%`;
    els.resStreak.textContent = `🔥 ${state.bestStreak}`;

    showScreen('results');

    if (passed) {
      window.dojoSound.playVictory();
      launchConfetti();
    } else {
      window.dojoSound.playTryAgain();
    }

    // Guardar en la tabla de posiciones (global en Firebase si está configurado, o local)
    const rankPosition = await saveToLeaderboard({
      name: state.playerName,
      beltId: state.currentBelt.id,
      beltName: state.currentBelt.name,
      beltColor: state.currentBelt.beltColor,
      beltSecondary: state.currentBelt.beltSecondary || null,
      beltTextColor: state.currentBelt.textColor,
      score: state.score,
      correct: state.correctCount,
      total,
      accuracy,
      bestStreak: state.bestStreak,
      passed,
      date: new Date().toLocaleDateString('es-PA', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      })
    });

    if (rankPosition > 0 && rankPosition <= 10) {
      const medal = rankPosition === 1 ? '🥇' : rankPosition === 2 ? '🥈' : rankPosition === 3 ? '🥉' : '🏅';
      const label = isGlobalLeaderboardEnabled() ? 'Tabla Global' : 'Tabla General';
      els.resultsRankBanner.textContent = `${medal} ¡Te ubicaste en el puesto #${rankPosition} de la ${label}!`;
      els.resultsRankBanner.hidden = false;
    }
  }

  // ==================== TABLA DE POSICIONES (GLOBAL FIREBASE + LOCAL) ====================
  function getFirebaseBaseUrl() {
    const raw = (window.DOJO_CONFIG && window.DOJO_CONFIG.firebaseDatabaseUrl) || '';
    const cleaned = raw.trim().replace(/\/+$/, '');
    return /^https:\/\/.+/.test(cleaned) ? cleaned : '';
  }

  function isGlobalLeaderboardEnabled() {
    return Boolean(getFirebaseBaseUrl());
  }

  function sortLeaderboardEntries(list) {
    return [...list].sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      if (b.accuracy !== a.accuracy) return b.accuracy - a.accuracy;
      return b.correct - a.correct;
    });
  }

  function getLocalLeaderboard() {
    try {
      const raw = localStorage.getItem(STORAGE_LEADERBOARD_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? sortLeaderboardEntries(parsed) : [];
    } catch {
      return [];
    }
  }

  function saveLocalLeaderboard(list) {
    const trimmed = sortLeaderboardEntries(list).slice(0, 60);
    localStorage.setItem(STORAGE_LEADERBOARD_KEY, JSON.stringify(trimmed));
    return trimmed;
  }

  function updateLeaderboardModeBadge(usingGlobal) {
    if (!els.leaderboardModeBadge) return;
    if (usingGlobal) {
      els.leaderboardModeBadge.className = 'mode-badge mode-global';
      els.leaderboardModeBadge.textContent = '🌐 Global en Vivo';
    } else {
      els.leaderboardModeBadge.className = 'mode-badge mode-local';
      els.leaderboardModeBadge.textContent = '💻 Modo Local';
    }
  }

  async function fetchLeaderboard() {
    const baseUrl = getFirebaseBaseUrl();
    if (!baseUrl) {
      updateLeaderboardModeBadge(false);
      return getLocalLeaderboard();
    }

    try {
      const res = await fetch(`${baseUrl}/leaderboard.json`);
      if (!res.ok) throw new Error('Error de red al leer Firebase');
      const data = await res.json();
      const entries = data && typeof data === 'object' ? Object.values(data) : [];
      const sorted = sortLeaderboardEntries(entries);
      saveLocalLeaderboard(sorted);
      updateLeaderboardModeBadge(true);
      return sorted;
    } catch {
      updateLeaderboardModeBadge(false);
      return getLocalLeaderboard();
    }
  }

  async function saveToLeaderboard(entry) {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const fullEntry = { id, ...entry };
    state.lastSavedEntryId = id;

    // Respaldo inmediato en localStorage
    const localList = getLocalLeaderboard();
    localList.push(fullEntry);
    const localSorted = saveLocalLeaderboard(localList);

    const baseUrl = getFirebaseBaseUrl();
    if (!baseUrl) {
      const idx = localSorted.findIndex((item) => item.id === id);
      return idx === -1 ? -1 : idx + 1;
    }

    try {
      const res = await fetch(`${baseUrl}/leaderboard.json`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fullEntry)
      });
      if (!res.ok) throw new Error('Error al guardar en Firebase');
      const globalList = await fetchLeaderboard();
      const idx = globalList.findIndex((item) => item.id === id);
      return idx === -1 ? -1 : idx + 1;
    } catch {
      const idx = localSorted.findIndex((item) => item.id === id);
      return idx === -1 ? -1 : idx + 1;
    }
  }

  let cachedLeaderboard = [];

  function renderLeaderboardFilters() {
    const filters = [
      { id: 'all', label: 'Todos los rangos' },
      ...window.BELT_LEVELS.map((b) => ({ id: b.id, label: b.name.replace('Cinturón ', '') }))
    ];

    els.leaderboardFilters.innerHTML = '';
    filters.forEach((f) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-pill${state.leaderboardFilter === f.id ? ' active' : ''}`;
      btn.textContent = f.label;
      btn.addEventListener('click', () => {
        window.dojoSound.playClick();
        state.leaderboardFilter = f.id;
        renderLeaderboardFilters();
        renderLeaderboardRows(cachedLeaderboard);
      });
      els.leaderboardFilters.appendChild(btn);
    });
  }

  function renderLeaderboardRows(entries = cachedLeaderboard) {
    const filtered =
      state.leaderboardFilter === 'all'
        ? entries
        : entries.filter((e) => e.beltId === state.leaderboardFilter);

    els.leaderboardBody.innerHTML = '';

    if (filtered.length === 0) {
      els.leaderboardEmpty.hidden = false;
      return;
    }

    els.leaderboardEmpty.hidden = true;

    filtered.slice(0, 30).forEach((entry, idx) => {
      const tr = document.createElement('tr');
      if (entry.id === state.lastSavedEntryId) {
        tr.classList.add('highlight-row');
      }

      const rankDisplay = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`;
      const beltBg = entry.beltSecondary
        ? `linear-gradient(135deg, ${entry.beltColor} 50%, ${entry.beltSecondary} 50%)`
        : entry.beltColor;

      tr.innerHTML = `
        <td class="rank-cell">${rankDisplay}</td>
        <td>
          <span class="player-cell-name">${escapeHtml(entry.name)}</span>
          <span class="player-cell-date">${escapeHtml(entry.date || '')}</span>
        </td>
        <td>
          <span class="belt-pill-sm" style="background:${beltBg}; color:${entry.beltTextColor || '#fff'};">
            ${escapeHtml(entry.beltName.replace('Cinturón ', ''))}
          </span>
        </td>
        <td>${entry.correct}/${entry.total} (${entry.accuracy}%)</td>
        <td class="points-cell">${entry.score.toLocaleString('es-PA')}</td>
      `;
      els.leaderboardBody.appendChild(tr);
    });
  }

  async function loadAndRenderLeaderboard() {
    els.leaderboardEmpty.hidden = true;
    els.leaderboardBody.innerHTML = '';
    els.leaderboardLoading.hidden = false;

    cachedLeaderboard = await fetchLeaderboard();
    els.leaderboardLoading.hidden = true;
    renderLeaderboardRows(cachedLeaderboard);
  }

  function openLeaderboard(filterId = 'all') {
    window.dojoSound.playClick();
    state.leaderboardFilter = filterId;
    renderLeaderboardFilters();
    els.leaderboardModal.hidden = false;
    loadAndRenderLeaderboard();
  }

  function closeLeaderboard() {
    window.dojoSound.playClick();
    els.leaderboardModal.hidden = true;
  }

  // ==================== ANIMACIÓN DE CONFETI ====================
  function launchConfetti() {
    const canvas = els.confettiCanvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#E11D2E', '#F5B82E', '#FFFFFF', '#10B981', '#F97316'];
    const particles = Array.from({ length: 110 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height * 0.5,
      w: Math.random() * 9 + 5,
      h: Math.random() * 5 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 3.2,
      vy: Math.random() * 3.5 + 2.5,
      rot: Math.random() * 360,
      vrot: (Math.random() - 0.5) * 9
    }));

    let frames = 0;
    function step() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      frames += 1;
      if (frames < 155) {
        requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(step);
  }

  // ==================== EVENTOS ====================
  function bindEvents() {
    els.btnStartGame.addEventListener('click', startGame);

    els.playerNameInput.addEventListener('input', () => {
      if (els.playerNameInput.value.trim()) {
        els.nameError.hidden = true;
      }
    });

    els.playerNameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        startGame();
      }
    });

    els.btnNextQuestion.addEventListener('click', nextQuestion);

    els.btnQuitQuiz.addEventListener('click', () => {
      window.dojoSound.playClick();
      clearInterval(state.timerId);
      showScreen('home');
    });

    els.btnHomeBrand.addEventListener('click', () => {
      window.dojoSound.playClick();
      clearInterval(state.timerId);
      showScreen('home');
    });

    els.btnPlayAgain.addEventListener('click', () => {
      window.dojoSound.playClick();
      startGame();
    });

    els.btnChangeBelt.addEventListener('click', () => {
      window.dojoSound.playClick();
      showScreen('home');
    });

    els.btnOpenLeaderboard.addEventListener('click', () => openLeaderboard('all'));
    els.btnResultsLeaderboard.addEventListener('click', () => openLeaderboard(state.currentBelt?.id || 'all'));
    els.btnCloseLeaderboard.addEventListener('click', closeLeaderboard);
    els.btnCloseLeaderboardBottom.addEventListener('click', closeLeaderboard);

    els.leaderboardModal.addEventListener('click', (e) => {
      if (e.target === els.leaderboardModal) {
        closeLeaderboard();
      }
    });

    els.btnRefreshLeaderboard.addEventListener('click', () => {
      window.dojoSound.playClick();
      loadAndRenderLeaderboard();
    });

    els.btnClearLeaderboard.addEventListener('click', async () => {
      const baseUrl = getFirebaseBaseUrl();
      if (baseUrl) {
        const expectedPin = (window.DOJO_CONFIG && window.DOJO_CONFIG.senseiPin) || 'budokan';
        const entered = window.prompt('Clave del Sensei para borrar la Tabla Global:');
        if (entered === null) return;
        if (entered.trim().toLowerCase() !== expectedPin.toLowerCase()) {
          window.alert('Clave incorrecta. Solo el Sensei puede reiniciar la tabla global.');
          return;
        }
        try {
          await fetch(`${baseUrl}/leaderboard.json`, { method: 'DELETE' });
        } catch {
          window.alert('No se pudo conectar con Firebase para limpiar la tabla.');
          return;
        }
      } else {
        const confirmed = window.confirm('¿Seguro que deseas borrar todos los puntajes de la Tabla de Posiciones?');
        if (!confirmed) return;
      }

      localStorage.removeItem(STORAGE_LEADERBOARD_KEY);
      state.lastSavedEntryId = null;
      cachedLeaderboard = [];
      renderLeaderboardRows([]);
    });

    els.btnSoundToggle.addEventListener('click', () => {
      const muted = window.dojoSound.toggleMute();
      els.soundIcon.textContent = muted ? '🔇' : '🔊';
      els.soundLabel.textContent = muted ? 'Silencio' : 'Sonido';
      if (!muted) {
        window.dojoSound.playClick();
      }
    });

    // Atajos de teclado durante el quiz
    document.addEventListener('keydown', (e) => {
      if (!els.leaderboardModal.hidden && e.key === 'Escape') {
        closeLeaderboard();
        return;
      }

      if (!els.screens.quiz.classList.contains('active')) return;

      if (!state.answered && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < state.questions[state.currentIndex].shuffledOptions.length) {
          handleAnswer(idx);
        }
      } else if (state.answered && e.key === 'Enter') {
        e.preventDefault();
        nextQuestion();
      }
    });
  }

  // ==================== INICIALIZACIÓN ====================
  function init() {
    const savedName = localStorage.getItem(STORAGE_LAST_NAME_KEY);
    if (savedName) {
      els.playerNameInput.value = savedName;
    }
    renderBeltCards();
    bindEvents();
  }

  init();
})();
