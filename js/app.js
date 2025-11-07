// Main Application Controller
class CardFighterApp {
  constructor() {
    this.game = new GameEngine();
    this.audio = new AudioManager();

    this.selectedPlayer = null;
    this.selectedOpponent = null;
    this.currentScreen = 'main-menu';
    this.timerInterval = null;
    this.timeRemaining = 5;
    this.awaitingNextRound = false;

    this.settings = {
      difficulty: 'normal',
      soundEnabled: true,
      musicEnabled: true,
      vibrationEnabled: true,
      timerMode: 'normal'
    };

    this.init();
  }

  init() {
    // Load settings
    this.loadSettings();
    this.audio.loadSettings();

    // Set up event listeners
    this.setupEventListeners();

    // Populate character select screen
    this.populateCharacterSelect();

    // Show main menu
    this.showScreen('main-menu');

    // Register service worker
    this.registerServiceWorker();

    // Check for install prompt
    this.setupInstallPrompt();

    console.log('Card Fighter initialized');
  }

  // Load settings from localStorage
  loadSettings() {
    try {
      const saved = localStorage.getItem('gameSettings');
      if (saved) {
        this.settings = { ...this.settings, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.warn('Could not load settings:', e);
    }

    // Apply settings to UI
    this.applySettingsToUI();
  }

  // Save settings to localStorage
  saveSettings() {
    try {
      localStorage.setItem('gameSettings', JSON.stringify(this.settings));
    } catch (e) {
      console.warn('Could not save settings:', e);
    }
  }

  // Apply settings to UI elements
  applySettingsToUI() {
    const difficultySelect = document.getElementById('difficulty-select');
    const soundToggle = document.getElementById('sound-toggle');
    const musicToggle = document.getElementById('music-toggle');
    const vibrationToggle = document.getElementById('vibration-toggle');
    const timerMode = document.getElementById('timer-mode');

    if (difficultySelect) difficultySelect.value = this.settings.difficulty;
    if (soundToggle) soundToggle.checked = this.settings.soundEnabled;
    if (musicToggle) musicToggle.checked = this.settings.musicEnabled;
    if (vibrationToggle) vibrationToggle.checked = this.settings.vibrationEnabled;
    if (timerMode) timerMode.value = this.settings.timerMode;
  }

  // Set up all event listeners
  setupEventListeners() {
    // Main menu buttons
    document.querySelectorAll('[data-action]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const action = e.currentTarget.getAttribute('data-action');
        this.handleAction(action, e.currentTarget);
      });
    });

    // Settings toggles
    document.getElementById('sound-toggle')?.addEventListener('change', (e) => {
      this.settings.soundEnabled = e.target.checked;
      this.audio.toggleSound(e.target.checked);
      this.saveSettings();
    });

    document.getElementById('music-toggle')?.addEventListener('change', (e) => {
      this.settings.musicEnabled = e.target.checked;
      this.audio.toggleMusic(e.target.checked);
      this.saveSettings();
    });

    document.getElementById('vibration-toggle')?.addEventListener('change', (e) => {
      this.settings.vibrationEnabled = e.target.checked;
      this.audio.toggleVibration(e.target.checked);
      this.saveSettings();
    });

    document.getElementById('difficulty-select')?.addEventListener('change', (e) => {
      this.settings.difficulty = e.target.value;
      this.saveSettings();
    });

    document.getElementById('timer-mode')?.addEventListener('change', (e) => {
      this.settings.timerMode = e.target.value;
      this.saveSettings();
    });

    // Prevent double-tap zoom on buttons
    document.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('touchend', (e) => {
        e.preventDefault();
        btn.click();
      }, { passive: false });
    });

    // Initialize audio on first user interaction
    document.addEventListener('touchstart', () => {
      if (!this.audio.initialized) {
        this.audio.init();
      }
    }, { once: true });

    document.addEventListener('click', () => {
      if (!this.audio.initialized) {
        this.audio.init();
      }
    }, { once: true });
  }

  // Handle button actions
  handleAction(action, button) {
    this.audio.playSound('tap');
    this.audio.vibrateTap();

    switch (action) {
      case 'start-game':
        this.showScreen('character-select');
        break;
      case 'how-to-play':
        this.showScreen('how-to-play');
        break;
      case 'settings':
        this.showScreen('settings-screen');
        break;
      case 'about':
        this.showScreen('about-screen');
        break;
      case 'back':
        this.goBack();
        break;
      case 'start-battle':
        this.startBattle();
        break;
      case 'pause':
        this.pauseGame();
        break;
      case 'quit':
        this.quitBattle();
        break;
      case 'rematch':
        this.rematch();
        break;
      case 'character-select':
        this.showScreen('character-select');
        break;
      case 'main-menu':
        this.showScreen('main-menu');
        break;
      case 'reset-stats':
        this.resetStats();
        break;
    }
  }

  // Show a specific screen
  showScreen(screenId) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(screen => {
      screen.classList.remove('active');
    });

    // Show target screen
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
      targetScreen.classList.add('active');
      this.currentScreen = screenId;
    }
  }

  // Go back to previous screen
  goBack() {
    const backMap = {
      'character-select': 'main-menu',
      'how-to-play': 'main-menu',
      'settings-screen': 'main-menu',
      'about-screen': 'main-menu',
      'battle-screen': 'main-menu'
    };

    const previousScreen = backMap[this.currentScreen] || 'main-menu';
    this.showScreen(previousScreen);
  }

  // Populate character select screen
  populateCharacterSelect() {
    const grid = document.querySelector('.character-grid');
    if (!grid) return;

    grid.innerHTML = '';

    Object.values(CHARACTERS).forEach(character => {
      const card = document.createElement('div');
      card.className = 'character-card';
      card.dataset.characterId = character.id;

      card.innerHTML = `
        <div class="character-portrait-bg" style="background: linear-gradient(135deg, ${character.colors.primary}, ${character.colors.secondary})"></div>
        <div class="character-info-overlay">
          <h3>${character.name}</h3>
          <p class="character-title">${character.title}</p>
          <p class="character-quote">"${character.quote}"</p>
          <div class="character-moves">
            <div class="move-preview">
              <span>${character.moves.rock.icon}</span>
              <span>${character.moves.rock.name}</span>
            </div>
            <div class="move-preview">
              <span>${character.moves.paper.icon}</span>
              <span>${character.moves.paper.name}</span>
            </div>
            <div class="move-preview">
              <span>${character.moves.scissors.icon}</span>
              <span>${character.moves.scissors.name}</span>
            </div>
          </div>
        </div>
      `;

      card.addEventListener('click', () => {
        this.selectCharacter(character.id, card);
      });

      grid.appendChild(card);
    });
  }

  // Select a character
  selectCharacter(characterId, cardElement) {
    this.audio.playSound('select');
    this.audio.vibrateSelect();

    // Remove previous selection
    document.querySelectorAll('.character-card').forEach(card => {
      card.classList.remove('selected');
    });

    // Mark as selected
    cardElement.classList.add('selected');
    this.selectedPlayer = characterId;

    // Auto-select random opponent
    const characters = Object.keys(CHARACTERS);
    const availableOpponents = characters.filter(id => id !== characterId);
    this.selectedOpponent = availableOpponents[Math.floor(Math.random() * availableOpponents.length)];

    // Update selection display
    const playerSelection = document.querySelector('#player-selection .selected-character');
    const opponentSelection = document.querySelector('#opponent-selection .selected-character');

    if (playerSelection) {
      playerSelection.textContent = CHARACTERS[characterId].name;
    }

    if (opponentSelection) {
      opponentSelection.textContent = CHARACTERS[this.selectedOpponent].name;
    }

    // Enable start battle button
    const startBtn = document.getElementById('start-battle-btn');
    if (startBtn) {
      startBtn.disabled = false;
    }
  }

  // Start the battle
  startBattle() {
    if (!this.selectedPlayer || !this.selectedOpponent) {
      this.showToast('Please select a character first!');
      return;
    }

    this.audio.playSound('round-start');
    this.audio.vibrateSelect();

    // Initialize game
    this.game.initGame(this.selectedPlayer, this.selectedOpponent, this.settings);

    // Set up battle UI
    this.setupBattleUI();

    // Show battle screen
    this.showScreen('battle-screen');

    // Start first round
    this.startRound();
  }

  // Set up battle screen UI
  setupBattleUI() {
    const state = this.game.getState();

    // Player info
    const playerArea = document.querySelector('.player-area');
    const playerName = playerArea.querySelector('.fighter-name');
    const playerPortrait = playerArea.querySelector('.player-portrait');
    const playerHealthBar = playerArea.querySelector('.player-health .health-fill');
    const playerHealthText = playerArea.querySelector('.player-area .health-text');

    if (playerName) playerName.textContent = state.player.name;
    if (playerPortrait) {
      playerPortrait.style.background = `linear-gradient(135deg, ${state.player.colors.primary}, ${state.player.colors.secondary})`;
      playerPortrait.textContent = state.player.name[0];
    }
    if (playerHealthBar) playerHealthBar.style.width = '100%';
    if (playerHealthText) playerHealthText.textContent = `${state.playerHealth}/10`;

    // Opponent info
    const opponentArea = document.querySelector('.opponent-area');
    const opponentName = opponentArea.querySelector('.fighter-name');
    const opponentPortrait = opponentArea.querySelector('.opponent-portrait');
    const opponentHealthBar = opponentArea.querySelector('.opponent-health .health-fill');
    const opponentHealthText = opponentArea.querySelector('.opponent-area .health-text');

    if (opponentName) opponentName.textContent = state.opponent.name;
    if (opponentPortrait) {
      opponentPortrait.style.background = `linear-gradient(135deg, ${state.opponent.colors.primary}, ${state.opponent.colors.secondary})`;
      opponentPortrait.textContent = state.opponent.name[0];
    }
    if (opponentHealthBar) opponentHealthBar.style.width = '100%';
    if (opponentHealthText) opponentHealthText.textContent = `${state.opponentHealth}/10`;

    // Create move buttons
    this.createMoveButtons();

    // Update round counter
    this.updateRoundCounter();
  }

  // Create move selection buttons
  createMoveButtons() {
    const container = document.getElementById('move-buttons');
    if (!container) return;

    container.innerHTML = '';

    const state = this.game.getState();
    const moves = state.player.moves;

    Object.keys(moves).forEach(moveType => {
      const move = moves[moveType];
      const button = document.createElement('button');
      button.className = `btn move-btn move-${moveType}`;
      button.dataset.moveType = moveType;
      button.innerHTML = `
        <span class="move-icon">${move.icon}</span>
        <span class="move-name">${move.name}</span>
        <span class="move-damage">${move.damage} DMG</span>
      `;

      button.addEventListener('click', () => {
        this.selectMove(moveType);
      });

      container.appendChild(button);
    });
  }

  // Start a new round
  startRound() {
    this.awaitingNextRound = false;

    // Reset move display
    const moveDisplay = document.getElementById('move-display');
    const resultDisplay = document.getElementById('result-display');
    const timerDisplay = document.getElementById('timer-display');

    if (moveDisplay) moveDisplay.style.display = 'none';
    if (resultDisplay) {
      resultDisplay.classList.add('hidden');
    }
    if (timerDisplay) {
      timerDisplay.style.display = 'flex';
    }

    // Enable move buttons
    document.querySelectorAll('.move-btn').forEach(btn => {
      btn.disabled = false;
      btn.classList.remove('selected');
    });

    // Update round counter
    this.updateRoundCounter();

    // Start timer
    const state = this.game.getState();
    this.timeRemaining = state.timerDuration;
    this.startTimer();
  }

  // Select a move
  selectMove(moveType) {
    if (this.awaitingNextRound) return;

    this.audio.playSound('select');
    this.audio.vibrateSelect();

    // Select player move
    this.game.selectPlayerMove(moveType);

    // Highlight selected button
    document.querySelectorAll('.move-btn').forEach(btn => {
      btn.classList.remove('selected');
      if (btn.dataset.moveType === moveType) {
        btn.classList.add('selected');
      }
    });

    // Stop timer and resolve round
    this.stopTimer();
    this.resolveRound();
  }

  // Start countdown timer
  startTimer() {
    const timerText = document.querySelector('.timer-text');
    const timerCircle = document.querySelector('.timer-circle');

    if (!timerCircle || !timerText) return;

    const updateTimer = () => {
      if (timerText) timerText.textContent = this.timeRemaining;

      // Update circle
      const state = this.game.getState();
      const maxTime = state.timerDuration;
      const percentage = (this.timeRemaining / maxTime) * 100;
      const circumference = 2 * Math.PI * 45;
      const offset = circumference - (percentage / 100) * circumference;

      if (timerCircle) {
        timerCircle.style.strokeDashoffset = offset;
      }

      // Play tick sound
      if (this.timeRemaining <= 3 && this.timeRemaining > 0) {
        this.audio.playSound('tick');
      }

      this.timeRemaining--;

      // Time's up
      if (this.timeRemaining < 0) {
        this.stopTimer();
        // Auto-select random move
        const moves = ['rock', 'paper', 'scissors'];
        const randomMove = moves[Math.floor(Math.random() * moves.length)];
        this.game.selectPlayerMove(randomMove);
        this.resolveRound();
      }
    };

    // Initial update
    updateTimer();

    // Start interval
    this.timerInterval = setInterval(updateTimer, 1000);
  }

  // Stop timer
  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  // Resolve the round
  resolveRound() {
    this.awaitingNextRound = true;

    // Disable move buttons
    document.querySelectorAll('.move-btn').forEach(btn => {
      btn.disabled = true;
    });

    // Hide timer
    const timerDisplay = document.getElementById('timer-display');
    if (timerDisplay) {
      timerDisplay.style.display = 'none';
    }

    // Get opponent move
    this.game.selectOpponentMove();

    // Show moves
    setTimeout(() => {
      this.showMoves();
    }, 500);

    // Evaluate round
    setTimeout(() => {
      const result = this.game.evaluateRound();
      this.displayResult(result);
    }, 1500);

    // Update health and check game over
    setTimeout(() => {
      this.updateHealthBars();
      this.checkGameOver();
    }, 2500);
  }

  // Show selected moves
  showMoves() {
    const moveDisplay = document.getElementById('move-display');
    if (!moveDisplay) return;

    const state = this.game.getState();
    const playerMove = state.playerMove;
    const opponentMove = state.opponentMove;

    // Update player move card
    const playerCard = moveDisplay.querySelector('.player-move-card');
    const playerIcon = playerCard.querySelector('.move-icon');
    const playerName = playerCard.querySelector('.move-name');

    if (playerIcon) playerIcon.textContent = playerMove.icon;
    if (playerName) playerName.textContent = playerMove.name;
    playerCard.style.borderColor = state.player.colors.primary;

    // Update opponent move card
    const opponentCard = moveDisplay.querySelector('.opponent-move-card');
    const opponentIcon = opponentCard.querySelector('.move-icon');
    const opponentName = opponentCard.querySelector('.move-name');

    if (opponentIcon) opponentIcon.textContent = opponentMove.icon;
    if (opponentName) opponentName.textContent = opponentMove.name;
    opponentCard.style.borderColor = state.opponent.colors.primary;

    // Show move display
    moveDisplay.style.display = 'flex';
    moveDisplay.classList.add('animate-collision');

    // Play collision sound based on move types
    const maxDamage = Math.max(playerMove.damage, opponentMove.damage);
    if (maxDamage === 5) {
      this.audio.playSound('heavy-hit');
      this.audio.vibrateHeavyHit();
    } else if (maxDamage === 3) {
      this.audio.playSound('hit');
      this.audio.vibrateHit();
    } else {
      this.audio.playSound('light-hit');
      this.audio.vibrateTap();
    }
  }

  // Display round result
  displayResult(result) {
    const resultDisplay = document.getElementById('result-display');
    if (!resultDisplay) return;

    const resultText = resultDisplay.querySelector('.result-text');
    const damageText = resultDisplay.querySelector('.damage-text');

    let message = '';
    let damage = '';

    if (result.winner === 'tie') {
      message = 'TIE!';
      damage = 'No damage';
      this.audio.playSound('tap');
    } else if (result.winner === 'player') {
      message = 'YOU WIN!';
      damage = `${result.totalDamage} damage to opponent`;
      this.audio.playSound('select');
    } else {
      message = 'OPPONENT WINS!';
      damage = `${result.totalDamage} damage to you`;
      this.audio.playSound('hit');
      this.audio.vibrateHit();
    }

    if (resultText) resultText.textContent = message;
    if (damageText) damageText.textContent = damage;

    resultDisplay.classList.remove('hidden');
  }

  // Update health bars
  updateHealthBars() {
    const state = this.game.getState();

    // Player health
    const playerHealthBar = document.querySelector('.player-health .health-fill');
    const playerHealthText = document.querySelector('.player-area .health-text');

    if (playerHealthBar) {
      const percentage = (state.playerHealth / 10) * 100;
      playerHealthBar.style.width = `${percentage}%`;
    }
    if (playerHealthText) {
      playerHealthText.textContent = `${state.playerHealth}/10`;
    }

    // Opponent health
    const opponentHealthBar = document.querySelector('.opponent-health .health-fill');
    const opponentHealthText = document.querySelector('.opponent-area .health-text');

    if (opponentHealthBar) {
      const percentage = (state.opponentHealth / 10) * 100;
      opponentHealthBar.style.width = `${percentage}%`;
    }
    if (opponentHealthText) {
      opponentHealthText.textContent = `${state.opponentHealth}/10`;
    }
  }

  // Update round counter
  updateRoundCounter() {
    const roundCounter = document.getElementById('round-counter');
    if (roundCounter) {
      const state = this.game.getState();
      roundCounter.textContent = `Round ${state.currentRound}/${state.maxRounds}`;
    }
  }

  // Check if game is over
  checkGameOver() {
    const gameOverStatus = this.game.checkGameOver();

    if (gameOverStatus.suddenDeath) {
      // Sudden death - continue to next round
      this.showToast(gameOverStatus.message);
      this.game.nextRound();
      setTimeout(() => {
        this.startRound();
      }, 2000);
      return;
    }

    if (gameOverStatus.gameOver) {
      // Game over
      setTimeout(() => {
        this.showGameOver(gameOverStatus);
      }, 1500);
    } else {
      // Next round
      this.game.nextRound();
      setTimeout(() => {
        this.startRound();
      }, 2000);
    }
  }

  // Show game over screen
  showGameOver(result) {
    const state = this.game.getState();

    // Play victory/defeat sound
    if (result.winner === 'player') {
      this.audio.playSound('victory');
      this.audio.vibrateVictory();
    } else {
      this.audio.playSound('defeat');
      this.audio.vibrateDefeat();
    }

    // Update game over screen
    const title = document.getElementById('game-over-title');
    const message = document.getElementById('game-over-message');
    const roundsPlayed = document.getElementById('rounds-played');
    const finalHealth = document.getElementById('final-health');

    if (title) {
      title.textContent = result.winner === 'player' ? 'VICTORY!' : 'DEFEAT!';
      title.style.color = result.winner === 'player' ? '#00ff88' : '#ff4444';
    }

    if (message) message.textContent = result.message;
    if (roundsPlayed) roundsPlayed.textContent = state.currentRound - 1;
    if (finalHealth) finalHealth.textContent = state.playerHealth;

    this.showScreen('game-over-screen');
  }

  // Pause game
  pauseGame() {
    this.stopTimer();
    this.showToast('Game paused');
  }

  // Quit battle
  quitBattle() {
    if (confirm('Are you sure you want to quit?')) {
      this.stopTimer();
      this.game.reset();
      this.showScreen('main-menu');
    }
  }

  // Rematch with same characters
  rematch() {
    this.startBattle();
  }

  // Reset all stats
  resetStats() {
    if (confirm('Reset all stats and settings?')) {
      localStorage.clear();
      this.showToast('All data reset!');
      location.reload();
    }
  }

  // Show toast notification
  showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;

    toast.textContent = message;
    toast.classList.remove('hidden');
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => {
        toast.classList.add('hidden');
      }, 300);
    }, 2000);
  }

  // Register service worker
  async registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      try {
        const registration = await navigator.serviceWorker.register('/service-worker.js');
        console.log('Service Worker registered:', registration);
      } catch (error) {
        console.error('Service Worker registration failed:', error);
      }
    }
  }

  // Set up install prompt
  setupInstallPrompt() {
    let deferredPrompt;
    const installPrompt = document.getElementById('install-prompt');
    const installBtn = document.getElementById('install-btn');
    const dismissBtn = document.getElementById('dismiss-install');

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;

      // Show install prompt
      if (installPrompt) {
        installPrompt.classList.remove('hidden');
      }
    });

    if (installBtn) {
      installBtn.addEventListener('click', async () => {
        if (!deferredPrompt) return;

        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;

        console.log(`Install prompt outcome: ${outcome}`);
        deferredPrompt = null;

        if (installPrompt) {
          installPrompt.classList.add('hidden');
        }
      });
    }

    if (dismissBtn) {
      dismissBtn.addEventListener('click', () => {
        if (installPrompt) {
          installPrompt.classList.add('hidden');
        }
      });
    }
  }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.app = new CardFighterApp();
});
