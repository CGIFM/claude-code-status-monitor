const { app, BrowserWindow, Tray, nativeImage } = require('electron');
const path = require('path');
const fs = require('fs');
const chokidar = require('chokidar');

let mainWindow;
let tray;
let currentStatus = 'idle';

// Claude Code 状态文件路径
const STATUS_FILE = path.join(app.getPath('userData'), 'claude-code-status.json');

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 80,
    height: 80,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    resizable: false,
    skipTaskbar: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  mainWindow.loadFile('src/index.html');

  // 设置窗口位置（右下角）
  const { screen } = require('electron');
  const primaryDisplay = screen.getPrimaryDisplay();
  const { width, height } = primaryDisplay.workAreaSize;
  mainWindow.setPosition(width - 100, height - 100);
}

function createTray() {
  const iconPath = path.join(__dirname, '../assets/tray-icon.png');
  const icon = nativeImage.createFromPath(iconPath);
  tray = new Tray(icon.resize({ width: 16, height: 16 }));

  const { Menu } = require('electron');
  const contextMenu = Menu.buildFromTemplate([
    { label: '显示状态窗口', click: () => mainWindow.show() },
    { label: '退出', click: () => app.quit() }
  ]);

  tray.setToolTip('Claude Code Status Monitor');
  tray.setContextMenu(contextMenu);
}

function updateStatus(status) {
  currentStatus = status;
  if (mainWindow) {
    mainWindow.webContents.send('status-update', status);
  }
}

function watchStatusFile() {
  // 确保状态文件存在
  if (!fs.existsSync(STATUS_FILE)) {
    fs.writeFileSync(STATUS_FILE, JSON.stringify({ status: 'idle' }));
  }

  const watcher = chokidar.watch(STATUS_FILE, {
    persistent: true,
    ignoreInitial: false
  });

  watcher.on('change', (path) => {
    try {
      const data = JSON.parse(fs.readFileSync(path, 'utf8'));
      // 优先使用 globalStatus，如果没有则使用 status
      updateStatus(data.globalStatus || data.status || 'idle');
    } catch (error) {
      console.error('Error reading status file:', error);
    }
  });

  watcher.on('add', (path) => {
    try {
      const data = JSON.parse(fs.readFileSync(path, 'utf8'));
      // 优先使用 globalStatus，如果没有则使用 status
      updateStatus(data.globalStatus || data.status || 'idle');
    } catch (error) {
      console.error('Error reading status file:', error);
    }
  });
}

app.whenReady().then(() => {
  createWindow();
  createTray();
  watchStatusFile();

  // 显示窗口并置顶
  mainWindow.show();
  mainWindow.setAlwaysOnTop(true, 'floating');
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
