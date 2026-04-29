const { ipcRenderer } = require('electron');

const character = document.getElementById('character');
const statusText = document.getElementById('status-text');

const statusMessages = {
    'idle': '等待中',
    'running': '运行中',
    'waiting': '等待操作'
};

ipcRenderer.on('status-update', (event, status) => {
    updateCharacter(status);
});

function updateCharacter(status) {
    character.className = status;
    statusText.textContent = statusMessages[status] || '未知状态';
}

// 初始状态
updateCharacter('idle');

// 点击窗口可以拖动
document.getElementById('status-container').addEventListener('dblclick', () => {
    // 双击可以打开设置或其他操作
    console.log('Double clicked');
});
