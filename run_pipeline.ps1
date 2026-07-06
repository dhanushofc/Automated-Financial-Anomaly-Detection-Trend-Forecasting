# ponytail: simple PowerShell script to automate the entire end-to-end execution

Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "STARTING TRANSACTIONS ETL & FORECAST PIPELINE" -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Cyan

# Activate virtual environment and run the pipeline script
& ".\.venv\Scripts\python.exe" pipeline.py

if ($LASTEXITCODE -eq 0) {
    Write-Host "-----------------------------------------" -ForegroundColor Green
    Write-Host "SUCCESS: Pipeline executed successfully!" -ForegroundColor Green
    Write-Host "Cleaned outputs, forecasting bounds, validation logs, and dashboard files updated." -ForegroundColor Green
    Write-Host "Double-click index.html to view the updated dashboard." -ForegroundColor Green
    Write-Host "-----------------------------------------" -ForegroundColor Green
} else {
    Write-Host "-----------------------------------------" -ForegroundColor Red
    Write-Host "ERROR: Pipeline execution failed. Check console outputs above." -ForegroundColor Red
    Write-Host "-----------------------------------------" -ForegroundColor Red
}
