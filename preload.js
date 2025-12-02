const { contextBridge, ipcRenderer } = require("electron");
const path = require("path");

contextBridge.exposeInMainWorld("api", {
  // Sound management
  getSounds: () => ipcRenderer.invoke("get-sounds"),
  saveSound: (sound) => ipcRenderer.invoke("save-sound", sound),
  saveSounds: (sounds) => ipcRenderer.invoke("save-sounds", sounds),
  deleteSound: (soundId) => ipcRenderer.invoke("delete-sound", soundId),

  // File path utilities
  resolvePath: (relativePath) => {
    return path.join(__dirname, relativePath);
  },

  // Window controls
  minimize: () => ipcRenderer.send("window-minimize"),
  maximize: () => ipcRenderer.send("window-maximize"),
  close: () => ipcRenderer.send("window-close"),
});
