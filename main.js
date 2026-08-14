const { app, BrowserWindow } = require('electron');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: true,
      webviewTag: true // Enables the webview tag to bypass frame restrictions
    }
  });

  win.loadFile('index.html');
}

app.whenReady().then(createWindow);
