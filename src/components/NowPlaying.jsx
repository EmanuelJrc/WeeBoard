import React, { useEffect, useState } from "react";

export default function NowPlaying({ nowPlaying, volume, setVolume, onStop }) {
  const [progress, setProgress] = useState(0);
  const [localVolume, setLocalVolume] = useState(volume * 100);

  // Sync local volume with prop volume
  useEffect(() => {
    setLocalVolume(volume * 100);
  }, [volume]);

  useEffect(() => {
    if (!nowPlaying || !nowPlaying.howl) {
      setProgress(0);
      return;
    }

    const id = setInterval(() => {
      const h = nowPlaying.howl;
      if (!h || !h.playing()) {
        setProgress(0);
        return;
      }

      const seek = h.seek();
      const duration = h.duration();

      if (duration > 0 && !isNaN(seek) && !isNaN(duration)) {
        setProgress((seek / duration) * 100);
      }
    }, 200);

    return () => clearInterval(id);
  }, [nowPlaying]);

  const onVolumeChange = (e) => {
    const v = parseInt(e.target.value) / 100;
    setLocalVolume(e.target.value);
    setVolume(v);
    console.log("Volume changed to:", v); // Debug log
  };

  const handleSliderClick = (e) => {
    e.stopPropagation(); // Prevent event bubbling
    console.log("Slider clicked"); // Debug log
  };

  return (
    <div
      className="now-playing"
      style={{
        position: "relative",
        zIndex: 1000,
        pointerEvents: "auto",
      }}
    >
      <div className="now-playing-info">
        {nowPlaying ? (
          <>
            <button
              onClick={onStop}
              className="stop-button"
              style={{
                background: "none",
                border: "none",
                color: "#fff",
                fontSize: "1.5rem",
                cursor: "pointer",
                padding: "0 10px",
              }}
            >
              <i className="fas fa-stop-circle"></i>
            </button>

            <div className="track-info">
              <div className="track-name">{nowPlaying.name}</div>

              <div className="track-progress">
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            <i className="fas fa-play-circle fa-2x" id="playIcon"></i>
            <div className="track-info">
              <div className="track-name">Nothing playing</div>
            </div>
          </>
        )}
      </div>

      <div
        className="volume-control"
        style={{ pointerEvents: "auto" }}
        onClick={handleSliderClick}
      >
        <i className="fas fa-volume-up"></i>
        <input
          type="range"
          min="0"
          max="100"
          value={localVolume}
          onChange={onVolumeChange}
          className="volume-slider"
          style={{ pointerEvents: "auto" }}
        />
        <span className="volume-text">{Math.round(localVolume)}%</span>
      </div>
    </div>
  );
}
