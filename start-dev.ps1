Write-Host "Starting ClientFlow development environment..." -ForegroundColor Green
Write-Host ""
Write-Host "Starting Backend (port 3001)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; npm run dev" -WorkingDirectory $PSScriptRoot
Write-Host "Starting MCP Server (port 3002)..." -ForegroundColor Yellow  
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd mcp-server; npm run dev" -WorkingDirectory $PSScriptRoot
Write-Host "Starting Frontend (port 5173)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd frontend; npm run dev" -WorkingDirectory $PSScriptRoot
Write-Host ""
Write-Host "Services starting..." -ForegroundColor Green
Write-Host "Frontend: http://localhost:5173" -ForegroundColor Cyan
Write-Host "Backend API: http://localhost:3001" -ForegroundColor Cyan
Write-Host "MCP Server: http://localhost:3002/mcp" -ForegroundColor Cyan
