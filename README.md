# Chronos Cube | 时间立方体

![Version](https://img.shields.io/badge/version-2.3.0-cyan.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Build](https://img.shields.io/badge/build-passing-brightgreen.svg)

**Chronos Cube** 是一个创新的全系统时间与精力可视化工具。它通过三维空间视角，实时记录并展示您的数字生命轨迹。

## 🌟 核心理念
不要仅仅管理你的时间轴，要管理你时空的**体积**。
- **X轴 (时长)**：任务持续的物理时间。
- **Y轴 (能量)**：您的活跃程度与交互频率。
- **Z轴 (专注)**：通过系统焦点检测判断的专注权重。

## 🚀 核心功能
- **全系统监测 (Global Tracking)**：不再局限于浏览器，实时捕捉全系统的键盘与鼠标活动。
- **3D 实时生长**：任务块随时间动态生长，体积直观反映工作强度。
- **自动存档**：每 15 分钟自动结算并持久化存储，支持历史轨迹追溯。
- **2D/3D 双视图**：融合 2D 趋势图与 3D 空间全景，全方位审视时间分配。

## 🛠️ 技术栈
- **3D 渲染**：Three.js
- **数据可视化**：Chart.js
- **后台监测**：Node.js + uiohook-napi
- **实时通信**：WebSocket

## 📖 使用指南
1. **一键启动**：双击运行 `启动 Chronos Cube.bat`。
2. **后台运行**：保持启动后的命令行窗口开启，即可实现全系统活跃度同步。
3. **交互说明**：
   - **旋转场景**：鼠标左键拖动。
   - **缩放**：鼠标滚轮。
   - **平移**：鼠标右键拖动。
4. **数据清理**：如需重置数据，请清除浏览器的 LocalStorage (Key: `CHRONOS_AUTO_LOGS`)。

---

