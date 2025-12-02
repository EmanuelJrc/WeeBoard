import React from "react";

export default function SoundButton({
  sound,
  favorites,
  onToggleFavorite,
  onPlay,
}) {
  return (
    <div className="flex flex-col items-center">
      <button
        className="bg-pink-400 hover:bg-pink-500 text-white rounded-lg p-4 shadow-lg"
        onClick={() => onPlay(sound)} // Use centralized play function
      >
        {sound.name}
      </button>
      <button
        className="mt-2 text-yellow-400"
        onClick={() => onToggleFavorite(sound.id)}
      >
        {favorites.some((f) => f.id === sound.id) ? "★" : "☆"}
      </button>
    </div>
  );
}
