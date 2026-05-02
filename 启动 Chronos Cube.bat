@echo off
title Chronos Cube Launcher
echo 🚀 正在启动 Chronos Cube 系统级监测...

:: 后台启动 Node 桥接脚本
start /b node bridge.js

echo 🌐 正在打开时间立方体网页...
:: 打开网页 (使用系统默认浏览器)
start index.html

echo ✅ 启动成功！
echo ⚠️  请勿关闭此窗口，否则全系统监测将失效。
echo ------------------------------------------
pause
