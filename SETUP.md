# Claude Code Status Monitor - 安装和使用指南

## 快速开始

### 1. 安装依赖

```bash
cd claude-code-status-monitor
npm install
```

### 2. 启动应用

```bash
npm start
```

应用启动后，会在屏幕右下角显示一个圆形的状态指示器。

## 状态说明

- **灰色静止小人** = 等待中（Claude Code 空闲）
- **绿色跑步动画** = 运行中（Claude Code 正在执行任务）
- **橙色摇头动画** = 等待操作（需要用户人工干预）

## 手动测试状态变化

可以使用命令行工具手动更新状态：

```bash
# 设置为运行状态
node src/status-cli.js running

# 设置为等待用户操作
node src/status-cli.js waiting

# 设置为空闲状态
node src/status-cli.js idle
```

## 集成到 Claude Code

### 方法 1: 使用 Claude Code Hooks

在 Claude Code 的配置文件中添加 hooks：

**Windows**: `%APPDATA%\Claude\claude_desktop_config.json`
**macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`

```json
{
  "hooks": {
    "beforeToolUse": "node D:/Desktop/project/claude-code-status-monitor/src/status-cli.js running",
    "afterToolUse": "node D:/Desktop/project/claude-code-status-monitor/src/status-cli.js idle",
    "onUserInputRequired": "node D:/Desktop/project/claude-code-status-monitor/src/status-cli.js waiting"
  }
}
```

### 方法 2: 使用全局命令

安装为全局命令：

```bash
npm link
```

然后在 Claude Code 配置中使用：

```json
{
  "hooks": {
    "beforeToolUse": "claude-status running",
    "afterToolUse": "claude-status idle",
    "onUserInputRequired": "claude-status waiting"
  }
}
```

## 构建可执行文件

### Windows

```bash
npm run build:win
```

构建完成后，安装包位于 `dist/` 目录下。

### macOS

```bash
npm run build:mac
```

## 自定义配置

### 修改窗口位置

编辑 `src/main.js`，修改窗口位置计算：

```javascript
// 当前：右下角
mainWindow.setPosition(width - 220, height - 220);

// 改为右上角
mainWindow.setPosition(width - 220, 20);

// 改为左下角
mainWindow.setPosition(20, height - 220);
```

### 修改动画速度

编辑 `src/styles.css`，调整动画时长：

```css
/* 当前：0.4秒 */
.running .arm.left {
    animation: armSwing 0.4s ease-in-out infinite alternate;
}

/* 改为更快：0.2秒 */
.running .arm.left {
    animation: armSwing 0.2s ease-in-out infinite alternate;
}
```

### 修改颜色

编辑 `src/styles.css`，修改状态颜色：

```css
/* 运行状态颜色 */
.running .head,
.running .body,
.running .arm,
.running .leg {
    background: #4CAF50; /* 改为你喜欢的颜色 */
}
```

## 故障排除

### 图标不显示

运行图标生成脚本：

```bash
node scripts/create-icons.js
```

### 状态不更新

检查状态文件是否存在：

**Windows**: `%APPDATA%\claude-code-status-monitor\claude-code-status.json`
**macOS**: `~/Library/Application Support/claude-code-status-monitor/claude-code-status.json`

### 应用无法启动

确保已安装所有依赖：

```bash
npm install
```

## 项目结构

```
claude-code-status-monitor/
├── src/
│   ├── main.js          # Electron 主进程
│   ├── index.html       # 界面 HTML
│   ├── styles.css       # 样式和动画
│   ├── renderer.js      # 渲染进程逻辑
│   └── status-cli.js    # 命令行工具
├── scripts/
│   └── create-icons.js  # 图标生成脚本
├── assets/              # 图标资源
├── package.json
├── README.md
└── SETUP.md
```

## 许可证

MIT
