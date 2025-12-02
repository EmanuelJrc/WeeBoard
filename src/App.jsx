import React, { useEffect, useState, useRef } from "react";
import TitleBar from "./components/TitleBar";
import Sidebar from "./components/Sidebar";
import ControlsBar from "./components/ControlsBar";
import SoundGrid from "./components/SoundGrid";
import NowPlaying from "./components/NowPlaying";
import AddSoundModal from "./components/AddSoundModal";
import SettingsModal from "./components/SettingsModal";
import FileBrowserModal from "./components/FileBrowserModal";
import { Howl } from "howler";

export default function App() {
  // state
  const [sounds, setSounds] = useState([]);
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("favorites") || "[]");
    } catch {
      return [];
    }
  });
  const [nowPlaying, setNowPlaying] = useState(null);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [fileBrowserOpen, setFileBrowserOpen] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [soundFiles, setSoundFiles] = useState([]);

  // Use refs to track audio state
  const currentAudioRef = useRef(null);
  const isPlayingRef = useRef(false);

  // Load sounds from localStorage on startup
  useEffect(() => {
    console.log("App starting - loading sounds...");

    try {
      // Load sounds
      const savedSounds = localStorage.getItem("soundboard_sounds");
      if (savedSounds) {
        const parsedSounds = JSON.parse(savedSounds);
        console.log("Loaded saved sounds:", parsedSounds.length);

        // Filter out sounds with blob URLs (they won't work after reload)
        const validSounds = parsedSounds.filter(
          (sound) =>
            !sound.file.startsWith("blob:") &&
            !sound.file.startsWith("file:///C:")
        );

        if (validSounds.length < parsedSounds.length) {
          console.log(
            `Filtered out ${
              parsedSounds.length - validSounds.length
            } invalid sounds`
          );
        }

        setSounds(validSounds);
      } else {
        // If no saved sounds, load default examples
        console.log("No saved sounds, loading default examples");
        setSounds([
          {
            id: 1,
            name: "Za Warudo!",
            category: "voice",
            file: "./sounds/sound1.mp3",
            hotkey: "",
          },
          {
            id: 2,
            name: "Deja Vu",
            category: "voice",
            file: "./sounds/sound2.mp3",
            hotkey: "",
          },
          {
            id: 3,
            name: "Gold Experience",
            category: "voice",
            file: "./sounds/gold-experience.mp3",
            hotkey: "",
          },
        ]);
      }
    } catch (error) {
      console.error("Error loading sounds:", error);
      setSounds([
        {
          id: 1,
          name: "Example Sound",
          category: "voice",
          file: "./sounds/sound1.mp3",
          hotkey: "",
        },
      ]);
    }
  }, []);

  // Save sounds to localStorage whenever they change
  useEffect(() => {
    if (sounds.length > 0) {
      console.log("Auto-saving sounds:", sounds.length);

      // Filter out sounds with blob URLs before saving
      const soundsToSave = sounds.filter(
        (sound) =>
          !sound.file.startsWith("blob:") && !sound.file.includes("blob:")
      );

      localStorage.setItem("soundboard_sounds", JSON.stringify(soundsToSave));
    }
  }, [sounds]);

  // Save favorites
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  // Function to scan sounds folder
  const scanSoundsFolder = async () => {
    try {
      // In a real app, you'd have a backend API to scan the folder
      // For now, we'll simulate by showing a file picker that lets you select multiple files
      setFileBrowserOpen(true);
    } catch (error) {
      console.error("Error scanning sounds:", error);
      alert("Error accessing sounds folder");
    }
  };

  // Function to play or stop a sound
  const playSound = (sound) => {
    console.log("Playing sound:", sound.name, "from:", sound.file);

    // If clicking the same sound that's currently playing, stop it
    if (nowPlaying && nowPlaying.id === sound.id && isPlayingRef.current) {
      stopSound();
      return;
    }

    // If a different sound is playing, stop it first
    if (currentAudioRef.current && isPlayingRef.current) {
      currentAudioRef.current.stop();
      currentAudioRef.current = null;
      isPlayingRef.current = false;
    }

    const handleLoadError = (id, error) => {
      console.warn("Load warning for", sound.name, ":", error.message || error);
    };

    const howl = new Howl({
      src: [sound.file],
      html5: true,
      volume: volume,
      onplay: () => {
        console.log("✓ Started playing:", sound.name);
        isPlayingRef.current = true;
        setNowPlaying({
          ...sound,
          howl: howl,
        });
      },
      onend: () => {
        console.log("Finished playing:", sound.name);
        isPlayingRef.current = false;
        setNowPlaying(null);
        currentAudioRef.current = null;
      },
      onstop: () => {
        console.log("Stopped:", sound.name);
        isPlayingRef.current = false;
        setNowPlaying(null);
        currentAudioRef.current = null;
      },
      onload: () => {
        console.log("✓ Sound loaded:", sound.name);
      },
      onloaderror: handleLoadError,
      onplayerror: (id, error) => {
        console.error("Play error:", error);
        if (!isPlayingRef.current) {
          alert(
            `Could not play: ${sound.name}\nFile: ${sound.file}\n\nMake sure the file exists in the sounds folder and is in a supported format (MP3, WAV, etc.).`
          );
        }
        isPlayingRef.current = false;
      },
    });

    try {
      howl.play();
      currentAudioRef.current = howl;
    } catch (error) {
      console.error("Playback exception:", error);
      alert(`Error playing ${sound.name}: ${error.message}`);
    }
  };

  // Function to stop current sound
  const stopSound = () => {
    if (currentAudioRef.current) {
      currentAudioRef.current.stop();
    }
    isPlayingRef.current = false;
    currentAudioRef.current = null;
    setNowPlaying(null);
  };

  // Update volume
  const handleVolumeChange = (newVolume) => {
    setVolume(newVolume);
    if (currentAudioRef.current) {
      currentAudioRef.current.volume(newVolume);
    }
  };

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (currentAudioRef.current) {
        currentAudioRef.current.stop();
      }
    };
  }, []);

  const toggleFavorite = (soundId) => {
    setFavorites((prev) =>
      prev.includes(soundId)
        ? prev.filter((id) => id !== soundId)
        : [...prev, soundId]
    );
  };

  const addSound = (sound) => {
    console.log("Adding sound:", sound);

    // Check if it's a blob URL
    if (sound.file.startsWith("blob:")) {
      alert(
        "⚠️ Note: Sounds added via file picker will not work after app restart.\n\nFor permanent sounds, place them in the 'sounds' folder and use the path (e.g., './sounds/yourfile.mp3')"
      );
    }

    const newSound = {
      ...sound,
      id: Date.now() + Math.floor(Math.random() * 1000),
    };

    setSounds((prev) => [...prev, newSound]);
    console.log("Sound added. Total sounds:", sounds.length + 1);
  };

  // Add multiple sounds at once
  const addMultipleSounds = (files) => {
    const newSounds = files.map((file) => ({
      id: Date.now() + Math.floor(Math.random() * 1000),
      name: file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " "),
      category: "voice", // Default category
      file: `./sounds/${file.name}`,
      hotkey: "",
    }));

    setSounds((prev) => [...prev, ...newSounds]);
    alert(`Added ${newSounds.length} sounds!`);
  };

  const filteredSounds = sounds.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-root">
      <TitleBar />
      <div className="container">
        <Sidebar
          favoritesCount={favorites.length}
          totalSounds={sounds.length}
        />
        <div className="main-content">
          <ControlsBar
            onSearch={setSearch}
            openAdd={() => setModalOpen(true)}
            openSettings={() => setSettingsOpen(true)}
            onBrowseSounds={() => setFileBrowserOpen(true)}
          />

          <SoundGrid
            sounds={filteredSounds}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            onPlay={playSound}
            nowPlaying={nowPlaying}
          />

          <NowPlaying
            nowPlaying={nowPlaying}
            volume={volume}
            setVolume={handleVolumeChange}
            onStop={stopSound}
          />
        </div>
      </div>

      <AddSoundModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={addSound}
        soundFiles={soundFiles}
      />

      <FileBrowserModal
        open={fileBrowserOpen}
        onClose={() => setFileBrowserOpen(false)}
        onAddSound={addSound}
        onAddMultipleSounds={addMultipleSounds}
      />

      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onScanSounds={scanSoundsFolder}
      />
    </div>
  );
}
