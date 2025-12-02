import React from "react";

const SettingsModal = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Settings</h2>
          <button className="close-btn" onClick={onClose}>
            &times;
          </button>
        </div>

        <div className="modal-body">
          <div className="settings-section">
            <h3>How to Add Custom Sounds</h3>

            <div className="setting-item">
              <ol>
                <li>
                  Place your audio files (MP3, WAV, etc.) in the{" "}
                  <code>sounds</code> folder
                </li>
                <li>Click "Add Sound" button</li>
                <li>Enter a name for your sound</li>
                <li>
                  Use the file path: <code>./sounds/yourfilename.mp3</code>
                </li>
                <li>Select a category</li>
                <li>Click "Add Sound"</li>
              </ol>

              <div className="tips">
                <h4>Tips:</h4>
                <ul>
                  <li>
                    Use relative paths like <code>./sounds/mysound.mp3</code>
                  </li>
                  <li>File names are case-sensitive</li>
                  <li>Supported formats: MP3, WAV, OGG, M4A</li>
                  <li>Sounds are saved to your browser's storage</li>
                </ul>
              </div>
            </div>

            <div className="setting-item">
              <h4>Data Management</h4>
              <button
                onClick={() => {
                  if (
                    window.confirm(
                      "Clear all saved sounds and favorites? This cannot be undone."
                    )
                  ) {
                    localStorage.removeItem("soundboard_sounds");
                    localStorage.removeItem("favorites");
                    window.location.reload();
                  }
                }}
                className="danger-btn"
              >
                Reset All Data
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
