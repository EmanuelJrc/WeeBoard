# WeeBoard - Soundboard App 🎵

A modern, feature-rich soundboard application for playing sound effects, music clips, and audio memes. Perfect for streaming, gaming, or just having fun with sounds!

![Soundboard Screenshot](https://img.shields.io/badge/status-active-brightgreen) ![License](https://img.shields.io/badge/license-MIT-green)

<img width="1394" height="892" alt="image" src="https://github.com/user-attachments/assets/ad294ad2-00b1-4bce-b4f1-9575230fcfb8" />


## ✨ Features

- 🎯 **Easy Sound Management** - Browse and add sounds from your local folder
- 🔍 **Smart Search** - Quickly find sounds by name
- ⭐ **Favorites System** - Mark and filter favorite sounds
- 🎚️ **Volume Control** - Global volume adjustment
- 🎧 **Now Playing** - See what's currently playing with progress
- ⌨️ **Hotkey Support** - Assign keyboard shortcuts to sounds
- 📁 **File Browser** - Visual file selection for easy sound addition
- 📱 **Responsive Design** - Works on desktop and mobile
- 💾 **Local Storage** - Saves your sounds and settings automatically

## 🛠️ Tech Stack

- **Frontend:** React 18, JavaScript (ES6+)
- **Audio Engine:** Howler.js
- **Styling:** CSS3 with Flexbox/Grid
- **State Management:** React Hooks (useState, useEffect)
- **Storage:** Browser LocalStorage
- **Build Tool:** Vite (recommended)

## 📦 Installation

### Prerequisites

- Node.js 16+ and npm/yarn

### Steps

1. **Clone the repository**

```bash
git clone https://github.com/EmanuelJrc/weeboard.git
cd weeboard
```

2. **Install dependencies**

```bash
npm install
# or
yarn install
```

3. **Start the development server**

```bash
npm run dev
# or
yarn dev
```

4. **Open your browser**

```
http://localhost:3000
```

## 🎮 Usage Guide

### Adding Sounds

**Using File Browser (Recommended)**

- Click "Browse & Add Sounds"
- Select audio files from your computer
- Configure name and category
- Place files in `/sounds/` folder
- Click "Add Sound"

### Playing Sounds

- Click any sound tile to play
- Click again to stop
- Use assigned hotkeys (if set)
- Adjust volume with the slider

### Managing Sounds

- ⭐ Click star icon to add to favorites
- 🔍 Use search bar to find sounds
- 🗑️ Remove sounds by editing the sounds array

## 📁 Project Structure

```
weeboard/
│── sounds/          # Audio files directory
│── index.html
├── src/
│   ├── components/
│   │   ├── TitleBar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── ControlsBar.jsx
│   │   ├── SoundGrid.jsx
│   │   ├── NowPlaying.jsx
│   │   ├── AddSoundModal.jsx
│   │   ├── FileBrowserModal.jsx
│   │   └── SettingsModal.jsx
│   ├── App.jsx          # Main application
│   └── index.js         # Entry point
├── package.json
└── README.md
```

## 🔧 Configuration

### Default Sounds

The app comes with example sounds. Replace these in `App.jsx`:

```javascript
const exampleSounds = [
  {
    id: 1,
    name: "Za Warudo!",
    category: "voice",
    file: "./sounds/sound1.mp3",
    hotkey: "",
  },
  // Add more sounds here
];
```

### Supported Audio Formats

- MP3 (recommended)
- WAV
- OGG
- M4A
- AAC

### Hotkey Format

- Single keys: `A`, `1`, `Space`
- Combinations: `Ctrl+A`, `Shift+1`, `Alt+Space`

## 🤝 Contributing

### Ways to Contribute

1. **Report Bugs** - Open an issue with reproduction steps
2. **Suggest Features** - Share your ideas for improvements
3. **Submit Pull Requests** - Fix bugs or add features
4. **Improve Documentation** - Help make the docs better
5. **Share Sounds** - Contribute to a community sound pack

### Development Workflow

1. **Fork the repository**
2. **Create a feature branch**

```bash
git checkout -b feature/amazing-feature
```

3. **Make your changes**
4. **Test thoroughly**
5. **Commit your changes**

```bash
git commit -m 'Add amazing feature'
```

6. **Push to your branch**

```bash
git push origin feature/amazing-feature
```

7. **Open a Pull Request**

### Setting Up for Development

```bash
# Install all dependencies
npm install

# Run development server
npm run start

# Build for production
npm run make
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🌟 Contributors

Thanks to these amazing people who have contributed to this project:

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- Add contributor names here as they contribute -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

### How to Add Yourself as a Contributor

1. Make a meaningful contribution
2. Add your name to the contributors list in this README
3. Submit a PR with your addition

---

## 🎯 Roadmap

### Planned Features

- [ ] Cloud sync for sounds
- [ ] Sound categories/folders
- [ ] Sound editing (trim, fade)
- [ ] Soundboard sharing
- [ ] Sound scheduling
- [ ] Plugin system

---

_If you like this project, please give it a ⭐ on GitHub!_
