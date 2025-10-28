# 🫧 Bubble Wrap Challenge

A highly addictive and satisfying bubble popping game built with React Native and Expo. Featuring 10 unique challenge levels, power-ups, achievements, and endless popping fun!

## 📱 Features

### 🎮 Core Gameplay
- **10 Unique Challenge Levels** - Each with different mechanics and objectives
- **Multiple Game Modes** - Speed, Accuracy, Memory, Combo, Survival, and more
- **Satisfying Pop Mechanics** - Realistic bubble physics and animations
- **Combo System** - Build combos for bonus points and visual effects
- **Progressive Difficulty** - Levels get harder as you advance

### ⚡ Power-ups System
- **Freeze Time** - Stop the timer temporarily
- **Double Points** - Double your score for 10 seconds
- **Shield** - Protection from danger bubbles
- **Magnet** - Attract nearby bubbles
- **Reveal** - Show the correct sequence in memory levels
- **Slow Motion** - Slow down bubble animations
- **Extra Life** - Add an extra life
- **Radar** - Highlight special bubbles

### 🏆 Achievement System
- **8 Unique Achievements** to unlock
- **Progress Tracking** - See your completion status
- **Visual Notifications** - Get notified when you unlock achievements
- **Persistent Storage** - Your progress is saved automatically

### 🎨 Visual & Audio Features
- **Particle Effects** - Dynamic explosions when popping bubbles
- **Screen Shake** - Haptic feedback for wrong pops
- **Smooth Animations** - 60fps performance
- **Sound Effects** - Different sounds for various actions
- **Haptic Feedback** - Tactile feedback on supported devices
- **Beautiful UI** - Modern, gradient-based design

### 💾 Progress System
- **Star Rating** - Earn 1-3 stars per level
- **Coin Economy** - Earn coins to purchase power-ups
- **Level Unlocks** - Progress through levels sequentially
- **Statistics Tracking** - Total score, stars, and completion percentage
- **Auto-Save** - Your progress is automatically saved

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or newer)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app on your device (iOS/Android)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/bubble-wrap-challenge.git
   cd bubble-wrap-challenge
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on your device**
   - Open the Expo Go app
   - Scan the QR code shown in the terminal
   - Or run on simulator: `npm run ios` or `npm run android`

## 🎮 How to Play

### Basic Controls
- **Tap bubbles** to pop them
- **Avoid red danger bubbles** (unless you have a shield)
- **Collect golden bubbles** for bonus points
- **Use power-ups** strategically to complete challenges

### Level Types
1. **Speed Test** - Pop 30 bubbles in 30 seconds
2. **Accuracy Challenge** - Only pop golden bubbles, avoid red ones
3. **Memory Master** - Watch and repeat bubble sequences
4. **Bonus Hunt** - Find and pop all bonus bubbles
5. **Combo King** - Build the biggest combo possible
6. **Precision Mode** - Pop bubbles in the correct order
7. **Time Attack** - Pop as many as you can in 20 seconds
8. **Survival Mode** - Survive for 60 seconds with limited lives
9. **Zen Master** - Pop all bubbles calmly and accurately
10. **Ultimate Challenge** - All challenges combined!

### Power-ups
- Collect power-up bubbles during gameplay
- Activate them using the buttons at the bottom of the screen
- Each power-up has a limited duration or single use
- Purchase additional power-ups in the shop using coins

## 🛠️ Technical Details

### Tech Stack
- **React Native** - Cross-platform mobile development
- **Expo** - Development platform and tooling
- **TypeScript** - Type safety (optional)
- **Expo AV** - Audio playback
- **Expo Haptics** - Haptic feedback
- **AsyncStorage** - Local data persistence
- **Expo Linear Gradient** - Gradient backgrounds

### Project Structure
```
BubbleWrapChallenge/
├── App.js                 # Main application file
├── assets/                # Images, icons, fonts
├── components/            # Reusable UI components
├── constants/             # Game constants and level data
├── utils/                 # Utility functions
├── screens/               # Screen components
└── package.json
```

### Key Components
- **Game Engine** - Handles game logic, state management, and animations
- **Level System** - Manages level progression and unlocking
- **Power-up System** - Handles power-up activation and effects
- **Achievement System** - Tracks and unlocks achievements
- **Audio System** - Manages sound effects and haptics
- **Save System** - Handles data persistence

## 📱 Platform Support

- **iOS** - iPhone and iPad (iOS 11+)
- **Android** - Android 5.0+ (API level 21+)
- **Expo Go** - Quick testing and development
- **Standalone Builds** - Production app store releases

## 🔧 Development

### Available Scripts

```bash
# Start development server
npm start

# Run on iOS simulator
npm run ios

# Run on Android emulator
npm run android

# Build for production
expo build:android
expo build:ios

# Clear cache
expo start -c
```

### Environment Variables
Create a `.env` file for environment-specific configurations:
```env
EXPO_PUBLIC_API_URL=your_api_url
EXPO_PUBLIC_ENVIRONMENT=development
```

### Customization

#### Adding New Levels
Edit the `levels` array in `App.js`:
```javascript
{
  id: 11,
  name: "New Level",
  description: "Description of the new level",
  type: "custom",
  target: 50,
  timeLimit: 60,
  lives: 3,
  bubbleCount: 48,
  stars: [30, 40, 50],
  powerUps: ['freeze', 'double'],
  difficulty: 3
}
```

#### Adding New Power-ups
Extend the `powerUpTypes` object:
```javascript
const powerUpTypes = {
  customPowerUp: {
    name: "Custom Power",
    icon: "🎯",
    duration: 5000,
    color: "#ff6b6b"
  }
};
```

#### Adding New Achievements
Add to the `achievements` array:
```javascript
{
  id: 'custom_achievement',
  name: "Custom Achievement",
  description: "Description of the achievement",
  icon: "🏆"
}
```

## 🐛 Troubleshooting

### Common Issues

1. **Metro bundler issues**
   ```bash
   expo start -c
   ```

2. **Audio not working**
   - Check device is not on silent mode
   - Verify audio permissions are granted

3. **Haptics not working**
   - Only works on physical devices
   - Check device haptic settings

4. **Images not loading**
   - Ensure internet connection for placeholder images
   - Replace with local assets for production

5. **AsyncStorage issues**
   - iOS: Enable Keychain Sharing in Xcode
   - Android: Should work out of the box

### Performance Tips
- Limit particle effects on lower-end devices
- Use `useCallback` and `useMemo` for optimization
- Test on actual devices, not just simulators
- Monitor memory usage with React DevTools

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

If you encounter any issues or have questions:

- Create an issue on GitHub
- Check the [Expo documentation](https://docs.expo.dev/)
- Review the [React Native documentation](https://reactnative.dev/)

## 🙏 Acknowledgments

- Expo team for the amazing development platform
- React Native community for the awesome framework
- All