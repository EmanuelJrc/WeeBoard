import React from "react";

const ControlsBar = ({ onSearch, openAdd, openSettings, onBrowseSounds }) => {
  return (
    <div className="controls-bar">
      <div className="search-box">
        <i className="fas fa-search"></i>
        <input
          type="text"
          id="searchInput"
          placeholder="Search sounds..."
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>

      <div className="control-buttons">
        <button
          className="control-btn"
          id="addSoundBtn"
          onClick={onBrowseSounds}
        >
          <i className="fas fa-plus"></i> Add Sound
        </button>
        <button className="control-btn" id="settingsBtn" onClick={openSettings}>
          ⚙️
        </button>
      </div>
    </div>
  );
};

export default ControlsBar;
