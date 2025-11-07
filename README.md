# Card Fighter - RPS Battle Game

A Progressive Web App (PWA) rock-paper-scissors card fighting game optimized for mobile devices with unique characters and strategic combat mechanics.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![PWA](https://img.shields.io/badge/PWA-enabled-success)
![Mobile](https://img.shields.io/badge/mobile-optimized-orange)

## 🎮 Game Features

### Core Gameplay
- **4 Unique Characters** with themed moves and visual styles
- **Strategic Damage System** - Loser takes combined damage from both cards
- **Multiple AI Difficulties** - Easy, Normal, and Hard AI opponents
- **Timed Rounds** - Quick decision-making with countdown timers
- **Round-Based Combat** - Best of 3 rounds or K.O. to win

### Characters

1. **Zephyra - The Tempest Dancer** 🌪️
   - *"Strike like the wind, vanish like the breeze"*
   - Swift and graceful wind-based attacks
   - Colors: Cyan/Silver/White

2. **Kragmaw - The Mountain's Fury** ⚒️
   - *"Unyielding as stone, relentless as the earth"*
   - Heavy and powerful earth-based attacks
   - Colors: Brown/Orange/Gray

3. **Vexilor - The Void Whisperer** 🌑
   - *"Darkness bends, shadows obey"*
   - Mysterious and unpredictable shadow attacks
   - Colors: Purple/Black/Dark Blue

4. **Pyrraxis - The Flameheart** ☄️
   - *"Burn bright, strike fast"*
   - Aggressive and explosive fire attacks
   - Colors: Red/Orange/Yellow

### The Twist: Damage Calculation

Unlike traditional rock-paper-scissors, the **loser takes damage equal to BOTH cards combined**:

- **Rock moves**: 5 damage (Heavy)
- **Paper moves**: 3 damage (Balanced)
- **Scissors moves**: 1 damage (Light)

**Example:** You play Rock (5 DMG), opponent plays Scissors (1 DMG). Rock beats Scissors, so opponent takes 6 damage (5+1).

This creates interesting strategy - high damage moves are riskier if you lose!

### Mobile Features
- ✅ Touch-optimized controls
- ✅ Haptic feedback (vibration)
- ✅ Portrait and landscape support
- ✅ Safe area support for notched devices
- ✅ Prevent accidental zooming
- ✅ Offline play capability
- ✅ Installable as app

### PWA Features
- 📱 Installable on home screen
- 🔌 Offline functionality
- 🎨 Native app-like experience
- ⚡ Fast loading and caching
- 🔄 Auto-updates

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A web server (for local development)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/GavinAnthony76/Tapfyter.git
   cd Tapfyter
   ```

2. **Generate Icons (Optional but recommended):**

   Open `tools/icon-generator.html` in your browser and download all generated icons. Save them in the `/icons/` directory with the following names:
   - icon-72.png
   - icon-96.png
   - icon-128.png
   - icon-144.png
   - icon-152.png
   - icon-192.png
   - icon-384.png
   - icon-512.png

   Alternatively, you can use any image editing software to create icons from the provided SVG file at `icons/icon.svg`.

3. **Start a local server:**

   Using Python:
   ```bash
   python -m http.server 8000
   ```

   Using Node.js:
   ```bash
   npx http-server -p 8000
   ```

   Using PHP:
   ```bash
   php -S localhost:8000
   ```

4. **Open in browser:**
   ```
   http://localhost:8000
   ```

## 📱 Installing as PWA

### On Mobile (iOS)
1. Open the game in Safari
2. Tap the Share button
3. Select "Add to Home Screen"
4. Confirm installation

### On Mobile (Android)
1. Open the game in Chrome
2. Tap the menu (three dots)
3. Select "Install app" or "Add to Home Screen"
4. Confirm installation

### On Desktop (Chrome/Edge)
1. Look for the install icon in the address bar
2. Click "Install"
3. The app will open in its own window

## 🎯 How to Play

### Basic Rules
1. Select your character
2. Each round, choose one of three moves:
   - **Rock** (5 damage) - Heavy attack
   - **Paper** (3 damage) - Balanced attack
   - **Scissors** (1 damage) - Quick attack

3. Standard RPS rules apply:
   - Rock beats Scissors
   - Scissors beats Paper
   - Paper beats Rock

4. The loser takes damage = their card + opponent's card

### Win Conditions
- **K.O.**: Reduce opponent's health to 0
- **Time Out**: After 3 rounds, player with most health wins
- **Sudden Death**: If tied after 3 rounds, one final round decides

### Strategy Tips
- High damage moves (Rock) are powerful but risky
- Low damage moves (Scissors) are safer but slower to win
- Mix up your patterns - the AI learns your habits!
- Watch the health difference - sometimes playing safe is better

## 🎨 Customization

### Adding Custom Characters

Edit `js/characters.js` to add new characters:

```javascript
newCharacter: {
  id: 'newcharacter',
  name: 'Character Name',
  title: 'The Title',
  quote: 'A memorable quote',
  gender: 'male',
  colors: {
    primary: '#ff0000',
    secondary: '#00ff00',
    accent: '#0000ff'
  },
  moves: {
    rock: {
      name: 'Move Name',
      type: 'rock',
      damage: 5,
      description: 'Move description',
      icon: '💥'
    },
    // ... paper and scissors moves
  },
  style: 'Fighting style description'
}
```

### Customizing Colors

Edit CSS variables in `css/styles.css`:

```css
:root {
  --bg-primary: #1a1a2e;
  --accent-primary: #e94560;
  --accent-secondary: #00d4ff;
  /* ... more variables */
}
```

## 🔧 Development

### Project Structure
```
Tapfyter/
├── index.html              # Main HTML file
├── manifest.json           # PWA manifest
├── service-worker.js       # Service worker for offline support
├── css/
│   └── styles.css          # All styles
├── js/
│   ├── app.js              # Main application controller
│   ├── game.js             # Game engine and logic
│   ├── characters.js       # Character data
│   └── audio.js            # Audio management
├── icons/                  # App icons (need to generate)
│   └── icon.svg            # SVG source
├── tools/
│   └── icon-generator.html # Tool to generate icons
└── README.md               # This file
```

### Key Files

- **`index.html`**: Complete UI structure with all screens
- **`js/app.js`**: Application controller, UI interactions, screen management
- **`js/game.js`**: Game engine, RPS logic, AI system, state management
- **`js/characters.js`**: Character data and move definitions
- **`js/audio.js`**: Procedural audio generation and haptic feedback
- **`css/styles.css`**: Complete styling with animations and responsive design

### Audio System

The game uses Web Audio API for procedural sound generation. No audio files needed! Sounds are generated in real-time for:
- Button taps
- Move selections
- Countdown ticks
- Collision impacts
- Victory/defeat themes
- K.O. effects

### AI Difficulty Levels

**Easy AI**: Random move selection

**Normal AI**:
- Remembers last 3 player moves
- 60% chance to counter your last move
- Some pattern recognition

**Hard AI**:
- Remembers last 5 moves
- Analyzes move frequency
- Considers health differences for risk management
- Predicts patterns and alternating moves
- 80% pattern confidence with 20% randomness

## 🚀 Deployment

### GitHub Pages

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Enable GitHub Pages:**
   - Go to repository Settings
   - Navigate to Pages
   - Select branch: `main`
   - Select folder: `/ (root)`
   - Save

3. **Access your game:**
   ```
   https://gavinanthony76.github.io/Tapfyter/
   ```

### Other Hosting Options

The game is a static site and works on any host:
- Netlify (drag & drop deploy)
- Vercel
- Firebase Hosting
- Cloudflare Pages
- Any static file hosting

## 🐛 Troubleshooting

### Icons Not Showing
- Generate icons using `tools/icon-generator.html`
- Ensure icons are in the `/icons/` directory
- Clear browser cache and reload

### Service Worker Issues
- Open DevTools > Application > Service Workers
- Click "Unregister" and reload
- Check for console errors

### Audio Not Working
- Ensure browser supports Web Audio API
- Check that sound is enabled in settings
- Audio requires user interaction to initialize

### Install Prompt Not Showing
- Ensure using HTTPS (required for PWA)
- Check manifest.json is valid
- Try different browser
- Some browsers don't show prompt on localhost

## 📱 Browser Support

- ✅ Chrome/Edge (Desktop & Mobile)
- ✅ Safari (iOS 12+)
- ✅ Firefox (Desktop & Mobile)
- ✅ Samsung Internet
- ⚠️ Older browsers may lack PWA features

## 🎯 Future Enhancements

Possible features to add:
- [ ] Online multiplayer via WebRTC
- [ ] Leaderboards and statistics
- [ ] More characters and moves
- [ ] Character unlocking system
- [ ] Special power-ups
- [ ] Tournament mode
- [ ] Replays and highlights
- [ ] Character customization
- [ ] Background music tracks
- [ ] More visual effects and animations

## 📄 License

This project is open source and available for personal and educational use.

## 🙏 Acknowledgments

- Inspired by classic rock-paper-scissors with a strategic twist
- Built with vanilla JavaScript for maximum compatibility
- Designed mobile-first for the best experience

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## 📞 Support

If you encounter issues or have questions:
1. Check the Troubleshooting section
2. Open an issue on GitHub
3. Review browser console for errors

---

**Enjoy the game! May the best fighter win! 🎮🔥**
