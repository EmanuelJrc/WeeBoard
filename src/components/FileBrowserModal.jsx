import React, { useState, useRef } from "react";

const FileBrowserModal = ({
  open,
  onClose,
  onAddSound,
  onAddMultipleSounds,
}) => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("voice");
  const [hotkey, setHotkey] = useState("");
  const [previewFile, setPreviewFile] = useState(null);
  const fileInputRef = useRef(null);

  if (!open) return null;

  // Handle file selection
  const handleFileSelect = (event) => {
    const files = Array.from(event.target.files);

    // Filter for audio files
    const audioFiles = files.filter(
      (file) =>
        file.type.startsWith("audio/") ||
        [".mp3", ".wav", ".ogg", ".m4a", ".aac"].some((ext) =>
          file.name.toLowerCase().endsWith(ext)
        )
    );

    if (audioFiles.length === 0) {
      alert("Please select audio files (MP3, WAV, OGG, etc.)");
      return;
    }

    setSelectedFiles(audioFiles);

    // Set default name from first file
    if (audioFiles.length === 1) {
      const fileName = audioFiles[0].name
        .replace(/\.[^/.]+$/, "")
        .replace(/[-_]/g, " ");
      setName(fileName);
    }
  };

  // Trigger file input click
  const handleBrowseClick = () => {
    fileInputRef.current.click();
  };

  // Preview a sound
  const handlePreview = (file) => {
    const url = URL.createObjectURL(file);
    const audio = new Audio(url);
    audio.play().catch((error) => {
      console.error("Preview error:", error);
      alert(
        "Could not preview this file. It may be corrupted or in an unsupported format."
      );
    });
    setPreviewFile(file);
  };

  // Add single sound
  const handleAddSingle = () => {
    if (selectedFiles.length === 0) {
      alert("Please select a sound file first");
      return;
    }

    const file = selectedFiles[0];
    const fileUrl = `./sounds/${file.name}`;

    onAddSound({
      name: name || file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " "),
      category,
      file: fileUrl,
      hotkey,
    });

    alert(
      `Added "${name}"! Place the file "${file.name}" in your sounds folder for it to work permanently.`
    );

    // Reset
    setSelectedFiles([]);
    setName("");
    setCategory("voice");
    setHotkey("");
    onClose();
  };

  // Add multiple sounds at once
  const handleAddAll = () => {
    if (selectedFiles.length === 0) {
      alert("Please select sound files first");
      return;
    }

    const filesToAdd = selectedFiles.map((file) => ({
      id: Date.now() + Math.floor(Math.random() * 1000),
      name: file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " "),
      category: category,
      file: `./sounds/${file.name}`,
      hotkey: "",
    }));

    // For simplicity, we'll add them one by one
    filesToAdd.forEach((sound) => {
      onAddSound(sound);
    });

    alert(
      `Added ${
        filesToAdd.length
      } sounds! Place these files in your sounds folder:\n\n${selectedFiles
        .map((f) => f.name)
        .join("\n")}`
    );

    // Reset
    setSelectedFiles([]);
    onClose();
  };

  // Generate file path instructions
  const getFileInstructions = () => {
    if (selectedFiles.length === 0) return "";

    const fileList = selectedFiles.map((file) => file.name).join("\n");
    return `For these sounds to work, place the files in your "sounds" folder:\n\n${fileList}`;
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content file-browser-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2>
            Browse & Add Sounds{" "}
            <button
              className="control-btn"
              style={{ marginLeft: 120 }}
              onClick={onClose}
            >
              &times;
            </button>
          </h2>
        </div>

        <div className="modal-body">
          <div
            className="file-browser-instructions"
            style={{ backgroundColor: "rgba(255, 255, 255, 0.1)" }}
          >
            <h3>How to Add Sounds:</h3>
            <ol>
              <li>
                Click "Browse Files" to select audio files from your computer
              </li>
              <li>Files will appear in the list below</li>
              <li>Click "Add to Soundboard" to add them</li>
              <li>
                <strong>Important:</strong> Place the actual files in your
                "sounds" folder
              </li>
            </ol>
          </div>

          <div className="file-browser-actions">
            <button className="control-btn" onClick={handleBrowseClick}>
              Browse Audio Files
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileSelect}
              multiple
              accept="audio/*,.mp3,.wav,.ogg,.m4a,.aac"
              style={{ display: "none" }}
            />

            <small className="hint">
              Select MP3, WAV, OGG, M4A, or AAC files
            </small>
          </div>

          {selectedFiles.length > 0 && (
            <>
              <div className="selected-files">
                <h3>Selected Files ({selectedFiles.length})</h3>
                <div className="file-list">
                  {selectedFiles.map((file, index) => (
                    <div key={index} className="file-item">
                      <div className="file-info">
                        <span className="file-icon">🎵</span>
                        <span className="file-name">{file.name}</span>
                        <span className="file-size">
                          ({Math.round(file.size / 1024)} KB)
                        </span>
                      </div>
                      <div className="file-actions">
                        <button
                          className="btn-small preview-btn"
                          onClick={() => handlePreview(file)}
                        >
                          ▶ Preview
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="sound-configuration">
                <h3>Configure Sound</h3>

                <div className="form-group">
                  <label>Sound Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter a name for the sound"
                  />
                  {selectedFiles.length > 1 && (
                    <small className="hint">
                      Names will be generated from file names for multiple files
                    </small>
                  )}
                </div>

                <div className="form-group">
                  <label>Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    <option value="voice">Voice</option>
                    <option value="music">Music</option>
                    <option value="effect">Sound Effect</option>
                    <option value="ambient">Ambient</option>
                    <option value="meme">Meme/Funny</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {selectedFiles.length === 1 && (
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
                )}

                <div className="add-buttons">
                  {selectedFiles.length === 1 ? (
                    <button
                      className="btn btn-primary"
                      onClick={handleAddSingle}
                    >
                      ✅ Add This Sound
                    </button>
                  ) : (
                    <button className="btn btn-primary" onClick={handleAddAll}>
                      ✅ Add All {selectedFiles.length} Sounds
                    </button>
                  )}

                  <button
                    className="btn btn-secondary"
                    onClick={() => setSelectedFiles([])}
                  >
                    Clear Selection
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default FileBrowserModal;
