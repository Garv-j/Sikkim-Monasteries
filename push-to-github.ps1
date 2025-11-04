# PowerShell script to push project to GitHub
# Make sure Git is installed before running this script

Write-Host "Initializing Git repository..." -ForegroundColor Green
git init

Write-Host "Adding all files..." -ForegroundColor Green
git add .

Write-Host "Creating initial commit..." -ForegroundColor Green
git commit -m "Initial commit: Sikkim Monasteries website with beautiful images"

Write-Host "Adding remote repository..." -ForegroundColor Green
git remote add origin https://github.com/Garv-j/Sikkim-Monasteries.git

Write-Host "Setting branch to main..." -ForegroundColor Green
git branch -M main

Write-Host "Pushing to GitHub..." -ForegroundColor Green
Write-Host "You may be prompted for GitHub credentials." -ForegroundColor Yellow
git push -u origin main

Write-Host "Done! Your project has been pushed to GitHub." -ForegroundColor Green

