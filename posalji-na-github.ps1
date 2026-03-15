# Salje kod na GitHub: https://github.com/biljakasuzana-a11y/finance_tracker
# U Cursor terminalu (u ovoj mapi): .\posalji-na-github.ps1

$repoUrl = "https://github.com/biljakasuzana-a11y/finance_tracker.git"
Set-Location $PSScriptRoot

# 1. Je li Git dostupan?
try {
    $v = git --version 2>&1
} catch {
    Write-Host "Git nije instaliran. Preuzmi: https://git-scm.com/download/win" -ForegroundColor Red
    Write-Host "Poslije instalacije zatvori i ponovo otvori Cursor." -ForegroundColor Yellow
    exit 1
}

# 2. Inicijaliziraj repo ako treba
if (-not (Test-Path ".git")) {
    git init
    Write-Host "Git repozitorij napravljen." -ForegroundColor Green
}

# 3. Dodaj sve i commit
git add .
$staged = git diff --staged --name-only 2>$null | Where-Object { $_ }
if ($staged) {
    git commit -m "Prva verzija - aplikacija Licne finansije"
    Write-Host "Promjene snimljene." -ForegroundColor Green
} else {
    $hasCommit = git rev-parse HEAD 2>$null
    if (-not $hasCommit) {
        git commit -m "Prva verzija - aplikacija Licne finansije" --allow-empty
        Write-Host "Inicijalni commit napravljen." -ForegroundColor Green
    }
}

# 4. Povezi GitHub
$hasOrigin = git remote 2>$null | Select-String -Pattern "origin" -Quiet
if (-not $hasOrigin) {
    git remote add origin $repoUrl
} else {
    git remote set-url origin $repoUrl
}
git branch -M main 2>$null

# 5. Push
Write-Host "Saljem na GitHub (moze traziti prijavu)..." -ForegroundColor Yellow
try {
    git push -u origin main
    Write-Host ""
    Write-Host "Uspjesno! Kod je ovdje: https://github.com/biljakasuzana-a11y/finance_tracker" -ForegroundColor Green
} catch {
    Write-Host ""
    Write-Host "Push nije uspio. Napravi prazan repozitorij na GitHubu:" -ForegroundColor Red
    Write-Host "  1. Otvori https://github.com/new" -ForegroundColor Yellow
    Write-Host "  2. Repository name: finance_tracker" -ForegroundColor Yellow
    Write-Host "  3. Klikni Create repository (nemoj dodavati README)." -ForegroundColor Yellow
    Write-Host "  4. Ponovo pokreni: .\posalji-na-github.ps1" -ForegroundColor Yellow
    exit 1
}
