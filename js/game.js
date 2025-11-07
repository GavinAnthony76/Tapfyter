// Game state management and logic
class GameEngine {
  constructor() {
    this.state = {
      player: null,
      opponent: null,
      playerHealth: 10,
      opponentHealth: 10,
      currentRound: 1,
      maxRounds: 3,
      playerMove: null,
      opponentMove: null,
      roundHistory: [],
      gameMode: 'ai', // 'ai', 'local', 'practice'
      difficulty: 'normal', // 'easy', 'normal', 'hard'
      timerDuration: 5, // seconds
      isPractice: false
    };

    this.moveHistory = {
      player: [],
      opponent: []
    };
  }

  // Initialize new game
  initGame(playerCharacter, opponentCharacter, settings = {}) {
    this.state.player = CHARACTERS[playerCharacter];
    this.state.opponent = CHARACTERS[opponentCharacter];
    this.state.playerHealth = 10;
    this.state.opponentHealth = 10;
    this.state.currentRound = 1;
    this.state.playerMove = null;
    this.state.opponentMove = null;
    this.state.roundHistory = [];

    // Apply settings
    this.state.difficulty = settings.difficulty || 'normal';
    this.state.timerDuration = settings.timerMode === 'hard' ? 3 :
                               settings.timerMode === 'practice' ? 999 : 5;
    this.state.isPractice = settings.timerMode === 'practice';

    this.moveHistory = {
      player: [],
      opponent: []
    };
  }

  // Select a move for the player
  selectPlayerMove(moveType) {
    if (!this.state.player) return null;
    this.state.playerMove = this.state.player.moves[moveType];
    this.moveHistory.player.push(moveType);
    return this.state.playerMove;
  }

  // AI move selection based on difficulty
  selectOpponentMove() {
    if (!this.state.opponent) return null;

    const moves = ['rock', 'paper', 'scissors'];
    let selectedMove;

    switch (this.state.difficulty) {
      case 'easy':
        selectedMove = this.getRandomMove(moves);
        break;

      case 'normal':
        selectedMove = this.getNormalAIMove(moves);
        break;

      case 'hard':
        selectedMove = this.getHardAIMove(moves);
        break;

      default:
        selectedMove = this.getRandomMove(moves);
    }

    this.state.opponentMove = this.state.opponent.moves[selectedMove];
    this.moveHistory.opponent.push(selectedMove);
    return this.state.opponentMove;
  }

  // Easy AI - Random selection
  getRandomMove(moves) {
    return moves[Math.floor(Math.random() * moves.length)];
  }

  // Normal AI - Basic pattern recognition
  getNormalAIMove(moves) {
    const recentPlayerMoves = this.moveHistory.player.slice(-3);

    if (recentPlayerMoves.length < 2) {
      return this.getRandomMove(moves);
    }

    // Check for patterns in recent moves
    const lastMove = recentPlayerMoves[recentPlayerMoves.length - 1];
    const secondLastMove = recentPlayerMoves[recentPlayerMoves.length - 2];

    // If player repeated the same move, counter it
    if (lastMove === secondLastMove) {
      return this.getCounterMove(lastMove);
    }

    // Otherwise, add some randomness (60% counter last move, 40% random)
    if (Math.random() < 0.6) {
      return this.getCounterMove(lastMove);
    }

    return this.getRandomMove(moves);
  }

  // Hard AI - Advanced strategy
  getHardAIMove(moves) {
    const recentPlayerMoves = this.moveHistory.player.slice(-5);

    if (recentPlayerMoves.length < 2) {
      return this.getRandomMove(moves);
    }

    // Analyze player's move frequency
    const moveFrequency = {
      rock: 0,
      paper: 0,
      scissors: 0
    };

    recentPlayerMoves.forEach(move => {
      moveFrequency[move]++;
    });

    // Analyze damage patterns - does player prefer high or low damage moves?
    const avgDamage = recentPlayerMoves.reduce((sum, move) => {
      const damage = move === 'rock' ? 5 : move === 'paper' ? 3 : 1;
      return sum + damage;
    }, 0) / recentPlayerMoves.length;

    // Consider health difference for risk management
    const healthDiff = this.state.opponentHealth - this.state.playerHealth;

    // Strategic decision making
    let strategyMove;

    // If opponent is losing badly, play aggressive (high damage)
    if (healthDiff < -3) {
      // Counter their most used move
      const mostUsedMove = Object.keys(moveFrequency).reduce((a, b) =>
        moveFrequency[a] > moveFrequency[b] ? a : b
      );
      strategyMove = this.getCounterMove(mostUsedMove);
    }
    // If opponent is winning, play safe (low risk)
    else if (healthDiff > 3) {
      // Use scissors more (low damage if we lose)
      strategyMove = Math.random() < 0.5 ? 'scissors' : this.getCounterMove(recentPlayerMoves[recentPlayerMoves.length - 1]);
    }
    // Even match - predict and counter
    else {
      // Look for patterns and predict next move
      const lastTwo = recentPlayerMoves.slice(-2);

      // Check if player alternates between two moves
      if (lastTwo.length === 2 && this.moveHistory.player.length >= 4) {
        const fourthLast = this.moveHistory.player[this.moveHistory.player.length - 4];
        if (fourthLast === lastTwo[1]) {
          // Player might repeat the pattern
          strategyMove = this.getCounterMove(lastTwo[0]);
          if (Math.random() < 0.8) { // 80% confidence
            return strategyMove;
          }
        }
      }

      // Default to countering most frequent move
      const mostUsedMove = Object.keys(moveFrequency).reduce((a, b) =>
        moveFrequency[a] > moveFrequency[b] ? a : b
      );
      strategyMove = this.getCounterMove(mostUsedMove);
    }

    // Add 20% randomness to avoid being too predictable
    if (Math.random() < 0.2) {
      return this.getRandomMove(moves);
    }

    return strategyMove;
  }

  // Get the move that counters the given move
  getCounterMove(move) {
    const counters = {
      rock: 'paper',
      paper: 'scissors',
      scissors: 'rock'
    };
    return counters[move];
  }

  // Evaluate the round and calculate damage
  evaluateRound() {
    if (!this.state.playerMove || !this.state.opponentMove) {
      return null;
    }

    const playerType = this.state.playerMove.type;
    const opponentType = this.state.opponentMove.type;
    const playerDamage = this.state.playerMove.damage;
    const opponentDamage = this.state.opponentMove.damage;

    let result = {
      winner: null,
      loser: null,
      totalDamage: playerDamage + opponentDamage,
      playerMove: this.state.playerMove,
      opponentMove: this.state.opponentMove,
      round: this.state.currentRound
    };

    // Determine winner based on RPS rules
    if (playerType === opponentType) {
      result.winner = 'tie';
      result.loser = 'tie';
      result.totalDamage = 0;
    } else if (
      (playerType === 'rock' && opponentType === 'scissors') ||
      (playerType === 'scissors' && opponentType === 'paper') ||
      (playerType === 'paper' && opponentType === 'rock')
    ) {
      result.winner = 'player';
      result.loser = 'opponent';
      this.state.opponentHealth -= result.totalDamage;
    } else {
      result.winner = 'opponent';
      result.loser = 'player';
      this.state.playerHealth -= result.totalDamage;
    }

    // Ensure health doesn't go below 0
    this.state.playerHealth = Math.max(0, this.state.playerHealth);
    this.state.opponentHealth = Math.max(0, this.state.opponentHealth);

    // Record round history
    this.state.roundHistory.push(result);

    return result;
  }

  // Check if game is over
  checkGameOver() {
    // K.O. condition
    if (this.state.playerHealth <= 0) {
      return {
        gameOver: true,
        winner: 'opponent',
        reason: 'ko',
        message: 'Defeat! You have been knocked out!'
      };
    }

    if (this.state.opponentHealth <= 0) {
      return {
        gameOver: true,
        winner: 'player',
        reason: 'ko',
        message: 'Victory! You knocked out your opponent!'
      };
    }

    // Round limit condition
    if (this.state.currentRound > this.state.maxRounds) {
      // Compare health
      if (this.state.playerHealth > this.state.opponentHealth) {
        return {
          gameOver: true,
          winner: 'player',
          reason: 'rounds',
          message: 'Victory! You won by health advantage!'
        };
      } else if (this.state.opponentHealth > this.state.playerHealth) {
        return {
          gameOver: true,
          winner: 'opponent',
          reason: 'rounds',
          message: 'Defeat! Opponent won by health advantage!'
        };
      } else {
        // Sudden death
        return {
          gameOver: false,
          suddenDeath: true,
          message: 'Sudden Death! Next round decides the winner!'
        };
      }
    }

    return { gameOver: false };
  }

  // Advance to next round
  nextRound() {
    this.state.currentRound++;
    this.state.playerMove = null;
    this.state.opponentMove = null;
  }

  // Get current game state
  getState() {
    return { ...this.state };
  }

  // Reset game
  reset() {
    this.state = {
      player: null,
      opponent: null,
      playerHealth: 10,
      opponentHealth: 10,
      currentRound: 1,
      maxRounds: 3,
      playerMove: null,
      opponentMove: null,
      roundHistory: [],
      gameMode: 'ai',
      difficulty: 'normal',
      timerDuration: 5,
      isPractice: false
    };
    this.moveHistory = {
      player: [],
      opponent: []
    };
  }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { GameEngine };
}
