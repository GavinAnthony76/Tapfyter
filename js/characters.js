// Character data with moves and themes
const CHARACTERS = {
  zephyra: {
    id: 'zephyra',
    name: 'Zephyra',
    title: 'The Tempest Dancer',
    quote: 'Strike like the wind, vanish like the breeze',
    gender: 'female',
    colors: {
      primary: '#00d4ff',    // Cyan
      secondary: '#c0c0c0',  // Silver
      accent: '#ffffff'      // White
    },
    moves: {
      rock: {
        name: 'Gale Fang',
        type: 'rock',
        damage: 5,
        description: 'Crushing wind pressure',
        icon: '🌪️'
      },
      paper: {
        name: 'Whisper Slice',
        type: 'paper',
        damage: 3,
        description: 'Cutting air blade',
        icon: '💨'
      },
      scissors: {
        name: 'Breeze Needle',
        type: 'scissors',
        damage: 1,
        description: 'Piercing gust',
        icon: '🌬️'
      }
    },
    style: 'Swift and graceful'
  },

  kragmaw: {
    id: 'kragmaw',
    name: 'Kragmaw',
    title: 'The Mountain\'s Fury',
    quote: 'Unyielding as stone, relentless as the earth',
    gender: 'male',
    colors: {
      primary: '#8b4513',    // Brown
      secondary: '#ff8c00',  // Orange
      accent: '#808080'      // Gray
    },
    moves: {
      rock: {
        name: 'Earthshatter Maul',
        type: 'rock',
        damage: 5,
        description: 'Devastating ground pound',
        icon: '⚒️'
      },
      paper: {
        name: 'Avalanche Palm',
        type: 'paper',
        damage: 3,
        description: 'Overwhelming earth wave',
        icon: '🪨'
      },
      scissors: {
        name: 'Pebble Shard',
        type: 'scissors',
        damage: 1,
        description: 'Sharp stone fragment',
        icon: '💎'
      }
    },
    style: 'Heavy and powerful'
  },

  vexilor: {
    id: 'vexilor',
    name: 'Vexilor',
    title: 'The Void Whisperer',
    quote: 'Darkness bends, shadows obey',
    gender: 'male',
    colors: {
      primary: '#9932cc',    // Purple
      secondary: '#000000',  // Black
      accent: '#191970'      // Dark Blue
    },
    moves: {
      rock: {
        name: 'Void Crush',
        type: 'rock',
        damage: 5,
        description: 'Collapsing darkness',
        icon: '🌑'
      },
      paper: {
        name: 'Phantom Wrap',
        type: 'paper',
        damage: 3,
        description: 'Enveloping shadow',
        icon: '👻'
      },
      scissors: {
        name: 'Umbral Pierce',
        type: 'scissors',
        damage: 1,
        description: 'Focused shadow spike',
        icon: '🗡️'
      }
    },
    style: 'Mysterious and unpredictable'
  },

  pyrraxis: {
    id: 'pyrraxis',
    name: 'Pyrraxis',
    title: 'The Flameheart',
    quote: 'Burn bright, strike fast',
    gender: 'male',
    colors: {
      primary: '#ff0000',    // Red
      secondary: '#ff8c00',  // Orange
      accent: '#ffd700'      // Yellow
    },
    moves: {
      rock: {
        name: 'Meteor Fist',
        type: 'rock',
        damage: 5,
        description: 'Explosive fire punch',
        icon: '☄️'
      },
      paper: {
        name: 'Inferno Cloak',
        type: 'paper',
        damage: 3,
        description: 'Swirling flame barrier',
        icon: '🔥'
      },
      scissors: {
        name: 'Cinder Dart',
        type: 'scissors',
        damage: 1,
        description: 'Rapid fire projectile',
        icon: '✨'
      }
    },
    style: 'Aggressive and explosive'
  }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CHARACTERS };
}
