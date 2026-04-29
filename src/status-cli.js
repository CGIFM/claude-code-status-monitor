#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const os = require('os');

// 获取状态文件路径
const getStatusFilePath = () => {
  const platform = os.platform();
  let userDataPath;

  if (platform === 'win32') {
    userDataPath = path.join(process.env.APPDATA, 'claude-code-status-monitor');
  } else if (platform === 'darwin') {
    userDataPath = path.join(os.homedir(), 'Library', 'Application Support', 'claude-code-status-monitor');
  } else {
    userDataPath = path.join(os.homedir(), '.config', 'claude-code-status-monitor');
  }

  if (!fs.existsSync(userDataPath)) {
    fs.mkdirSync(userDataPath, { recursive: true });
  }

  return path.join(userDataPath, 'claude-code-status.json');
};

// 生成唯一窗口ID
const getWindowId = () => {
  // 使用进程ID作为窗口标识
  return process.ppid || process.pid;
};

// 读取当前状态
const readStatus = () => {
  const statusFile = getStatusFilePath();
  if (fs.existsSync(statusFile)) {
    try {
      const data = JSON.parse(fs.readFileSync(statusFile, 'utf8'));
      // 确保返回的数据结构正确
      if (!data.windows) {
        data.windows = {};
      }
      return data;
    } catch (error) {
      return { windows: {} };
    }
  }
  return { windows: {} };
};

// 更新状态
const updateStatus = (status) => {
  const statusFile = getStatusFilePath();
  const windowId = getWindowId();
  const currentData = readStatus();

  // 更新当前窗口的状态
  currentData.windows[windowId] = {
    status: status,
    timestamp: new Date().toISOString()
  };

  // 清理超过2秒未更新的窗口（认为已关闭或状态过期）
  const now = Date.now();
  Object.keys(currentData.windows).forEach(id => {
    const windowData = currentData.windows[id];
    if (windowData && windowData.timestamp) {
      const windowTime = new Date(windowData.timestamp).getTime();
      if (now - windowTime > 2000) {
        delete currentData.windows[id];
      }
    }
  });

  // 计算全局状态：只要有一个窗口在等待，就显示等待
  let globalStatus = 'idle';
  const windowStatuses = Object.values(currentData.windows).map(w => w.status);

  if (windowStatuses.includes('waiting')) {
    globalStatus = 'waiting';
  } else if (windowStatuses.includes('running')) {
    globalStatus = 'running';
  }

  currentData.globalStatus = globalStatus;
  currentData.lastUpdate = new Date().toISOString();

  fs.writeFileSync(statusFile, JSON.stringify(currentData, null, 2));
  console.log(`Window ${windowId} status: ${status}, Global status: ${globalStatus}`);
};

// 命令行参数处理
const args = process.argv.slice(2);

if (args.length === 0) {
  console.log('Usage: node status-cli.js <status>');
  console.log('Status options: idle, running, waiting');
  process.exit(1);
}

const status = args[0].toLowerCase();

if (!['idle', 'running', 'waiting'].includes(status)) {
  console.error('Invalid status. Use: idle, running, or waiting');
  process.exit(1);
}

updateStatus(status);
