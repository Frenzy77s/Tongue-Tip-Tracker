@echo off
setlocal
set "ROOT=%USERPROFILE%\AppData\LocalLow\Flyway Games\WaltzAndJam\Save\RELEASE"
if not exist "%ROOT%" (
  echo Save folder was not found:
  echo %ROOT%
  echo Start the game once, save the game, then try again.
  pause
  exit /b 1
)
set "FOUND="
set /a COUNT=0 >nul
for /d %%D in ("%ROOT%\*") do (
  if /i not "%%~nxD"=="Common" if exist "%%~fD\1\PLAYER_SAVE_DATA.dat" (
    set "FOUND=%%~fD\1"
    set /a COUNT+=1
  )
)
if "%COUNT%"=="1" (
  start "" explorer.exe "%FOUND%"
) else (
  start "" explorer.exe "%ROOT%"
)
endlocal
