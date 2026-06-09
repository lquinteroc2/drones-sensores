@echo off
set "ROOT=%~dp0"
set "NODE_DIR=%ROOT%tools\node-v22.16.0-win-x64"
set "PATH=%NODE_DIR%;%PATH%"
cd /d "%ROOT%"
"%NODE_DIR%\npm.cmd" run dev -- --hostname 127.0.0.1 --port 3000
