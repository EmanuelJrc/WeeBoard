import React from "react";

export default function SoundGrid({
  sounds,
  favorites,
  onToggleFavorite,
  onPlay,
  nowPlaying,
}) {
  if (!sounds.length) {
    return (
      <div className="sound-grid" id="soundGrid">
        <div className="empty-state animate__animated animate__fadeIn">
          <i className="fas fa-music fa-4x"></i>
          <h3>No sounds yet!</h3>
          <p>Add your favorite anime sounds to get started</p>
        </div>
      </div>
    );
  }

  return (
    <div className="sound-grid" id="soundGrid">
      {sounds.map((s) => {
        const isPlaying = nowPlaying && nowPlaying.id === s.id;

        return (
          <div
            key={s.id}
            className={`sound-card ${isPlaying ? "playing" : ""}`}
          >
            <div className="sound-header">
              <div className="sound-icon">
                <i className="fas fa-music"></i>
              </div>
              <div className="sound-actions">
                <button
                  className={`action-btn play ${isPlaying ? "playing" : ""}`}
                  onClick={() => onPlay(s)}
                >
                  <i className={isPlaying ? "fas fa-pause" : "fas fa-play"}></i>
                </button>
                <button
                  className="action-btn fav"
                  onClick={() => onToggleFavorite(s.id)}
                >
                  <i
                    className={
                      favorites.includes(s.id) ? "fas fa-star" : "far fa-star"
                    }
                  ></i>
                </button>
              </div>
            </div>
            <div className="sound-name">{s.name}</div>
            <div className="sound-category">{s.category}</div>
            <div className="sound-hotkey">{s.hotkey}</div>
            {isPlaying && (
              <div className="playing-indicator">
                <div className="pulse"></div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
