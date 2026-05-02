const { uIOhook } = require('uiohook-napi');
const { WebSocketServer } = require('ws');

// 启动 WebSocket 服务器
const wss = new WebSocketServer({ port: 8080 });

let activityCount = 0;

// 全局监听事件
uIOhook.on('keydown', () => {
    activityCount += 1.0; // 键盘按键权重
});

uIOhook.on('mousedown', () => {
    activityCount += 1.5; // 鼠标点击权重
});

uIOhook.on('wheel', () => {
    activityCount += 0.5; // 滚轮权重
});

// 鼠标移动也算活跃，但权重极低，避免刷屏
let lastMove = Date.now();
uIOhook.on('mousemove', () => {
    const now = Date.now();
    if (now - lastMove > 100) { // 限流
        activityCount += 0.1;
        lastMove = now;
    }
});

// 启动监听
uIOhook.start();

// 定时推送数据
const TICK_INTERVAL = 2000; // 每 2 秒推送一次
setInterval(() => {
    const payload = JSON.stringify({ 
        activity: activityCount,
        timestamp: Date.now()
    });

    wss.clients.forEach(client => {
        if (client.readyState === 1) {
            client.send(payload);
        }
    });

    if (activityCount > 0) {
        console.log(`[Bridge] 当前系统活跃度: ${activityCount.toFixed(1)}`);
    }
    
    activityCount = 0; // 重置计数
}, TICK_INTERVAL);

console.log('==========================================');
console.log('🚀 Chronos Cube Activity Bridge 已启动');
console.log('📡 WebSocket 运行在: ws://localhost:8080');
console.log('🛡️  系统级监听已激活 (请保持此窗口开启)');
console.log('==========================================');

// 优雅退出
process.on('SIGINT', () => {
    uIOhook.stop();
    process.exit();
});
