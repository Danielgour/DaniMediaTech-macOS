const { app, BrowserWindow, Menu, session } = require('electron');

const BASE = 'https://media.danitech.fr';
let win;

function createWindow() {
  win = new BrowserWindow({
    title: 'DaniMediaTech',
    width: 1440,
    height: 900,
    minWidth: 850,
    minHeight: 550,
    backgroundColor: '#080b12',
    titleBarStyle: 'hiddenInset',
    autoHideMenuBar: true,
    show: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      webSecurity: true,
      partition: 'persist:danitech-media'
    }
  });

  win.webContents.setUserAgent(
    win.webContents.getUserAgent() +
    ' DaniMediaTech-macOS/3.9'
  );

  win.webContents.setWindowOpenHandler(() => ({
    action: 'deny'
  }));

  win.webContents.on('will-navigate', (event, url) => {
    try {
      if (new URL(url).origin !== BASE) {
        event.preventDefault();
      }
    } catch {
      event.preventDefault();
    }
  });

  win.once('ready-to-show', () => win.show());

  win.loadURL(BASE + '/?dtapp=macos');

  win.on('closed', () => {
    win = null;
  });
}

app.whenReady().then(() => {
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    { role: 'appMenu' },
    { role: 'editMenu' },
    {
      label: 'Affichage',
      submenu: [
        { role: 'reload', label: 'Actualiser' },
        { role: 'togglefullscreen', label: 'Plein écran' }
      ]
    },
    { role: 'windowMenu' }
  ]));

  createWindow();

  app.on('activate', () => {
    if (!BrowserWindow.getAllWindows().length) {
      createWindow();
    }
  });
});
