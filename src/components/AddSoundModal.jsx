import React, { useState } from "react";

const AddSoundModal = ({ open, onClose, onAdd, soundFiles }) => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("voice");
  const [filePath, setFilePath] = useState("");
  const [hotkey, setHotkey] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      alert("Please enter a name");
      return;
    }

    if (!filePath.trim()) {
      alert("Please enter a file path");
      return;
    }

    onAdd({
      name: name.trim(),
      category,
      file: filePath.trim(),
      hotkey: hotkey.trim().toUpperCase(),
    });

    setName("");
    setCategory("voice");
    setFilePath("");
    setHotkey("");
    onClose();
  };

  if (!open) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Add Sound Manually</h2>
          <button className="close-btn" onClick={onClose}>
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-body">
          <div className="instructions">
            <p>
              <strong>Tip:</strong> Use the "Browse & Add Sounds" button for
              easier file selection.
            </p>
          </div>

          <div className="form-group">
            <label>Sound Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter sound name"
              required
            />
          </div>

          <div className="form-group">
            <label>Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option value="voice">Voice</option>
              <option value="music">Music</option>
              <option value="effect">Sound Effect</option>
              <option value="ambient">Ambient</option>
              <option value="meme">Meme/Funny</option>
            </select>
          </div>

          <div className="form-group">
            <label>File Path</label>
            <input
              type="text"
              value={filePath}
              onChange={(e) => setFilePath(e.target.value)}
              placeholder="./sounds/filename.mp3"
              required
            />
            <small className="hint">Path relative to your sounds folder</small>
          </div>

          <div className="form-group">
            <label>Hotkey (Optional)</label>
            <input
              type="text"
              value={hotkey}
              onChange={(e) => setHotkey(e.target.value.toUpperCase())}
              placeholder="e.g., A, CTRL+S"
              maxLength="10"
            />
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Add Sound
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddSoundModal;
