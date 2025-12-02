import React from "react";
const { ipcRenderer } = window.require("electron");

export default function TitleBar() {
  return (
    <div
      className="title-bar"
      style={{
        WebkitAppRegion: "drag", // Makes the title bar draggable
        userSelect: "none",
      }}
    >
      <div className="title">
        <i className="fas fa-headphones-alt"></i> WeeBoard
        <span className="subtitle">Anime Soundboard</span>
      </div>

      <div className="window-controls" style={{ WebkitAppRegion: "no-drag" }}>
        <button
          onClick={() => ipcRenderer.send("window-minimize")}
          className="window-btn"
        >
          <i className="fas fa-window-minimize" />
        </button>

        <button
          onClick={() => ipcRenderer.send("window-maximize")}
          className="window-btn"
        >
          <i className="fas fa-window-maximize" />
        </button>

        <button
          onClick={() => ipcRenderer.send("window-close")}
          className="window-btn close"
        >
          <i className="fas fa-times" />
        </button>
      </div>
    </div>
  );
}
