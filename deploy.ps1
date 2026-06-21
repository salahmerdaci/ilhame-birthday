# 👑 Rebuild the site and publish it to GitHub Pages.
# Usage: right-click → Run with PowerShell, or `./deploy.ps1` in a terminal.
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot

npm run build

if (Test-Path "dist\.git") { Remove-Item -Recurse -Force "dist\.git" }
Set-Location dist
"" | Out-File -Encoding ascii .nojekyll
git init -q -b gh-pages
git add -A
git commit -q -m "deploy"
git push -f https://github.com/salahmerdaci/ilhame-birthday.git gh-pages
Set-Location ..
Remove-Item -Recurse -Force "dist\.git"

Write-Host ""
Write-Host "✅ Live at https://salahmerdaci.github.io/ilhame-birthday/ (allow ~1 minute)"
