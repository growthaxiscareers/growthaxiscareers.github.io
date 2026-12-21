@echo off
setlocal EnableDelayedExpansion

:: ============================================================
::  deploy.bat - publish growthaxiscareers.github.io (17 Dec 2026)
::  GitHub Actions (.github/workflows/deploy.yml) builds and publishes
::  on every push to main, so this script never uploads dist itself.
::  It never force-pushes and never resets main to this computer's copy.
:: ============================================================

cd /d "%~dp0"
echo.
echo  Growth Axis Careers: publish
echo  ------------------------
echo.

for /f %%b in ('git rev-parse --abbrev-ref HEAD') do set BRANCH=%%b
if /i not "!BRANCH!"=="main" (
    echo  You are on branch "!BRANCH!", not main. Nothing was published.
    pause & exit /b 1
)

:: ---- 1. Get the latest version from GitHub first ----
echo  Getting the latest version from GitHub...
git pull --rebase --autostash origin main
if errorlevel 1 goto :pullfailed
echo  [OK] Up to date with GitHub.
echo.

:: ---- 2. Build and check; stop if it fails ----
echo  Building and checking the site...
call npm run build
if errorlevel 1 (
    echo.
    echo  The build failed, so nothing was published.
    pause & exit /b 1
)
echo  [OK] Build passed.
echo.

:: ---- 3. Commit and push; GitHub Actions does the publishing ----
git add -A
git diff --cached --quiet
if not errorlevel 1 (
    echo  Nothing new to publish.
    pause & exit /b 0
)
echo  These files will be published:
git diff --cached --name-status
echo.
for /f "tokens=*" %%d in ('powershell -NoProfile -Command "Get-Date -Format \"yyyy-MM-dd HH:mm:ss\""') do set TIMESTAMP=%%d
git commit -q -m "Site update: !TIMESTAMP!"
if errorlevel 1 (
    echo  The commit failed. Nothing was published.
    pause & exit /b 1
)

git push origin main
if errorlevel 1 (
    echo.
    echo  GitHub has newer changes. Getting them and trying once more...
    git pull --rebase origin main
    if errorlevel 1 goto :pullfailed
    git push origin main
    if errorlevel 1 (
        echo.
        echo  Still could not publish. Your work is saved on this computer, not lost.
        echo  Check your internet connection, or ask Claude Code.
        pause & exit /b 1
    )
)
echo.
echo  [OK] Pushed. GitHub Actions will put it live in about two minutes.
echo       https://growthaxiscareers.github.io
pause
exit /b 0

:pullfailed
echo.
echo  Getting the latest version from GitHub did not finish cleanly,
echo  so nothing was published. Here is what git says:
echo.
git status
echo.
echo  If it mentions a conflict, ask Claude Code to sort it out, then run this again.
pause
exit /b 1
