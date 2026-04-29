# Claude Code Status Monitor

<div align="center">

![Status Monitor Demo](assets/icon.png)

**实时监控 Claude Code 运行状态的桌面小工具**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-blue.svg)](https://github.com/yourusername/claude-code-status-monitor)

</div>

---

## ✨ 功能特性

🎯 **实时状态监控** - 自动检测 Claude Code 的运行状态，无需手动干预

🎨 **可视化状态指示** - 通过可爱的动画小人直观展示当前状态：
- 🟢 **运行中** - 绿色跑步动画，Claude 正在努力工作
- 🟠 **等待操作** - 橙色摇头动画，需要您的输入或权限确认
- ⚪ **空闲** - 灰色静止状态，Claude 正在休息

🖥️ **多窗口支持** - 同时监控多个 Claude Code 窗口，任一窗口需要操作时立即提醒

⚡ **轻量高效** - 基于 Electron 构建，资源占用极低，不影响系统性能

🔒 **隐私安全** - 完全本地运行，不收集任何数据，保护您的隐私

---

## 📦 安装使用

### 方式一：直接使用（推荐）

1. 下载最新的便携版 exe 文件
2. 双击运行即可，无需安装
3. 程序会自动在屏幕右下角显示状态小人

### 方式二：从源码构建

```bash
# 克隆仓库
git clone https://github.com/yourusername/claude-code-status-monitor.git
cd claude-code-status-monitor

# 安装依赖
npm install

# 运行开发版本
npm start

# 构建便携版 exe
npm run build:win
```

---

## ⚙️ 配置说明

### 自动配置（推荐）

程序会自动配置 Claude Code 的 hooks，无需手动干预。

### 手动配置

如需自定义配置，请编辑 Claude Code 的配置文件：

**Windows**: `%USERPROFILE%\.claude\settings.json`
**macOS/Linux**: `~/.claude/settings.json`

配置示例：

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "",
        "hooks": [
          {
            "type": "command",
            "command": "node <项目路径>/src/status-cli.js running"
          }
        ]
      }
    ],
    "PostToolUse": [
      {
        "matcher": "",
        "hooks": [
          {
            "type": "command",
            "command": "node <项目路径>/src/status-cli.js idle"
          }
        ]
      }
    ],
    "Notification": [
      {
        "matcher": "",
        "hooks": [
          {
            "type": "command",
            "command": "node <项目路径>/src/status-cli.js waiting"
          }
        ]
      }
    ],
    "PermissionRequest": [
      {
        "matcher": "",
        "hooks": [
          {
            "type": "command",
            "command": "node <项目路径>/src/status-cli.js waiting"
          }
        ]
      }
    ]
  }
}
```

---

## 🎮 使用指南

### 状态说明

| 状态 | 颜色 | 动画 | 含义 |
|------|------|------|------|
| 空闲 | 灰色 | 静止 | Claude Code 未运行或已完成所有任务 |
| 运行中 | 绿色 | 跑步 | Claude 正在执行工具调用或处理任务 |
| 等待操作 | 橙色 | 摇头 | 需要用户输入或权限确认 |

### 系统托盘

- 右键点击托盘图标可显示菜单
- 双击状态窗口可打开设置（开发中）
- 程序会自动随系统启动（可配置）

---

## 🛠️ 技术栈

- **Electron** - 跨平台桌面应用框架
- **Node.js** - 后端运行时
- **chokidar** - 文件监听库
- **electron-store** - 配置存储

---

## 📝 开发计划

- [ ] 添加自定义主题支持
- [ ] 支持更多状态类型
- [ ] 添加声音提醒
- [ ] 支持自定义动画
- [ ] 添加统计功能
- [ ] 支持多语言

---

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

---

## 📄 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件

---

## 🙏 致谢

- 感谢 [Anthropic](https://www.anthropic.com/) 提供的 Claude Code 工具
- 感谢所有贡献者的支持

---

<div align="center">

**如果这个项目对您有帮助，请给一个 ⭐️ Star！**

Made with ❤️ by Claude Code

</div>
