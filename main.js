const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const fs = require("fs");
const { dialog } = require("electron");

function createWindow() {
  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    frame: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      enableRemoteModule: false,
      preload: path.join(__dirname, "preload.js"),
    },
  });

  win.loadFile("index.html");
}

// Expose file dialog API
ipcMain.handle("show-open-dialog", async (event, options) => {
  const result = await dialog.showOpenDialog(options);
  return result;
});

// In main.js, add these IPC handlers
ipcMain.handle("get-sounds", () => {
  const db = loadDB();
  return db.sounds || [];
});

ipcMain.handle("save-sound", (event, sound) => {
  const db = loadDB();
  db.sounds = db.sounds || [];
  db.sounds.push(sound);
  saveDB(db);
  return true;
});

ipcMain.handle("save-sounds", (event, sounds) => {
  const db = loadDB();
  db.sounds = sounds;
  saveDB(db);
  return true;
});

ipcMain.handle("delete-sound", (event, soundId) => {
  const db = loadDB();
  db.sounds = (db.sounds || []).filter((s) => s.id !== soundId);
  saveDB(db);
  return true;
});

// DB path
const dbPath = path.join(app.getPath("userData"), "soundboard.json");

// Load DB
function loadDB() {
  if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, JSON.stringify({ sounds: [] }, null, 2));
  }
  return JSON.parse(fs.readFileSync(dbPath));
}

// Save DB
function saveDB(data) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

// IPC handlers
ipcMain.handle("db-load", () => {
  return loadDB();
});

ipcMain.handle("db-save", (event, data) => {
  saveDB(data);
  return true;
});

ipcMain.on("window-minimize", (event) => {
  BrowserWindow.getFocusedWindow().minimize();
});

ipcMain.on("window-maximize", (event) => {
  const win = BrowserWindow.getFocusedWindow();
  if (win.isMaximized()) win.unmaximize();
  else win.maximize();
});

ipcMain.on("window-close", (event) => {
  BrowserWindow.getFocusedWindow().close();
});

app.whenReady().then(createWindow);
