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
const LOG_INTERVAL = 15 * 60 * 1000; // 15 分钟打印一次日志

let totalActivityForLog = 0;
let logStartTime = Date.now();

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

    totalActivityForLog += activityCount;
    activityCount = 0; // 重置计数

    // 每 15 分钟打印一次总活跃度
    if (Date.now() - logStartTime >= LOG_INTERVAL) {
        console.log(`------------------------------------------`);
        console.log(`[Bridge] 周期汇总 (15min): ${totalActivityForLog.toFixed(1)}`);
        console.log(`[Bridge] 记录时间: ${new Date().toLocaleTimeString()}`);
        console.log(`------------------------------------------`);
        totalActivityForLog = 0;
        logStartTime = Date.now();
    }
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
