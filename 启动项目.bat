@echo off
chcp 65001 >nul
echo ===================================
echo    MBTI Insight 项目启动脚本
echo ===================================
echo.

REM 设置 npm 只使用当前目录
cd /d "%~dp0"
set NODE_PATH=%~dp0node_modules

echo [1/2] 正在安装依赖（如已安装会跳过）...
call npm install --prefer-offline

echo.
echo [2/2] 启动开发服务器...
echo 访问地址: http://localhost:3000
echo.
start http://localhost:3000

REM 使用 npx 直接运行，避免 npm script 问题
call npx next dev

pause
