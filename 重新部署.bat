@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo ===================================
echo    清理并重新部署到 GitHub
echo ===================================
echo.

:: 删除父目录的 .git（如果存在）
if exist "..\.git" (
    echo [1/5] 删除父目录的 git 仓库...
    rmdir /s /q "..\.git"
)

:: 删除当前目录的 .git（如果存在）
if exist ".git" (
    echo [2/5] 删除旧的 git 仓库...
    rmdir /s /q ".git"
)

:: 初始化新的 git 仓库
echo [3/5] 初始化新的 git 仓库...
git init

:: 创建 .gitignore
echo [4/5] 创建 .gitignore...
echo node_modules > .gitignore
echo .next >> .gitignore
echo .env.local >> .gitignore

:: 添加并提交
echo [5/5] 添加文件并提交...
git add .
git commit -m "Initial commit: MBTI Insight"

echo.
echo ===================================
echo    本地仓库准备完成！
echo ===================================
echo.
echo 接下来请执行：
echo 1. 删除 GitHub 上的旧仓库：https://github.com/guojiafu1107/mbti-insight/settings
echo 2. 重新创建仓库：https://github.com/new
echo 3. 然后运行：git remote add origin https://github.com/guojiafu1107/mbti-insight.git
echo 4. 最后运行：git push -u origin main
echo.
pause
