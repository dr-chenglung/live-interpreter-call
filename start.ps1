# Start the Live Translate frontend, translator agent and a public tunnel.
# Each one runs in its own window so you can read its log.
# Run .\stop.ps1 to stop them all and close the windows.
#
# The tunnel (Cloudflare quick tunnel, no account needed) gives a public
# https://xxxx.trycloudflare.com address, so people on other machines can
# join. HTTPS is required: browsers only allow the microphone and camera on
# https:// pages or on localhost. The address changes on every start.
#
#   start.bat          frontend + agent + public tunnel
#   start.bat -Local   frontend + agent only (http://localhost:3000)

param([switch]$Local)

$root    = $PSScriptRoot
$pidFile = "$root\.run-pids.txt"
$tunnelLog = "$root\.tunnel.log"
$shell   = if (Get-Command pwsh -ErrorAction SilentlyContinue) { 'pwsh' } else { 'powershell' }

# Do not start twice: if the windows from the last start are still open, stop here.
if (Test-Path $pidFile) {
    $alive = Get-Content $pidFile | Where-Object { $_ -and (Get-Process -Id $_ -ErrorAction SilentlyContinue) }
    if ($alive) {
        Write-Host 'Already running. Run .\stop.ps1 first.'
        exit 1
    }
}

# Port 3000 is also used by Gemini-live-livekit. If it is taken, Next.js would
# move to 3001 and the browser would open the other project, so stop here.
if (Get-NetTCPConnection -LocalPort 3000 -State Listen -ErrorAction SilentlyContinue) {
    Write-Host 'Port 3000 is already in use (maybe Gemini-live-livekit is running). Stop it first.'
    exit 1
}

$useTunnel = -not $Local
if ($useTunnel -and -not (Get-Command cloudflared -ErrorAction SilentlyContinue)) {
    Write-Host 'cloudflared is not installed, so there is no public address this time.'
    Write-Host 'Install it with: winget install Cloudflare.cloudflared'
    $useTunnel = $false
}

# 1. Translator agent (Python, uses translator/.venv through uv)
$agent = Start-Process $shell -PassThru -WorkingDirectory "$root\translator" -ArgumentList @(
    '-NoExit', '-Command',
    "`$Host.UI.RawUI.WindowTitle = 'Translate Agent'; uv run python src/agent.py dev"
)

# 2. Frontend (Next.js)
$front = Start-Process $shell -PassThru -WorkingDirectory $root -ArgumentList @(
    '-NoExit', '-Command',
    "`$Host.UI.RawUI.WindowTitle = 'Translate Frontend'; pnpm run dev:web"
)

# 3. Public tunnel to localhost:3000. Its log also goes to .tunnel.log so this
#    script can read the public address from it.
$pids = @($agent.Id, $front.Id)
if ($useTunnel) {
    Remove-Item $tunnelLog -ErrorAction SilentlyContinue
    $tunnel = Start-Process $shell -PassThru -WorkingDirectory $root -ArgumentList @(
        '-NoExit', '-Command',
        "`$Host.UI.RawUI.WindowTitle = 'Translate Tunnel'; cloudflared tunnel --no-autoupdate --url http://localhost:3000 --logfile '$tunnelLog'"
    )
    $pids += $tunnel.Id
}

# Remember the windows so stop.ps1 can close them.
$pids | Set-Content $pidFile

# 4. Wait for the web server
Write-Host 'Waiting for http://localhost:3000 ...'
$ready = $false
for ($i = 0; $i -lt 60; $i++) {
    try {
        Invoke-WebRequest 'http://localhost:3000' -UseBasicParsing -TimeoutSec 2 | Out-Null
        $ready = $true
        break
    } catch {
        Start-Sleep -Seconds 2
    }
}
if (-not $ready) {
    Write-Host 'Frontend is not ready yet. Check the Translate Frontend window, then open http://localhost:3000 yourself.'
    exit 1
}

if (-not $useTunnel) {
    Start-Process 'http://localhost:3000'
    Write-Host 'Opened http://localhost:3000'
    exit 0
}

# 5. Read the public address from the tunnel log, then wait until it answers.
Write-Host 'Waiting for the public address ...'
$publicUrl = $null
for ($i = 0; $i -lt 30 -and -not $publicUrl; $i++) {
    if (Test-Path $tunnelLog) {
        $m = Select-String -Path $tunnelLog -Pattern 'https://[a-z0-9-]+\.trycloudflare\.com' |
            Select-Object -First 1
        if ($m) { $publicUrl = $m.Matches[0].Value }
    }
    if (-not $publicUrl) { Start-Sleep -Seconds 1 }
}
if (-not $publicUrl) {
    Write-Host 'Could not get a public address. Check the Translate Tunnel window.'
    Start-Process 'http://localhost:3000'
    Write-Host 'Opened http://localhost:3000 (this machine only)'
    exit 1
}

# A new address can take a few seconds before it works.
for ($i = 0; $i -lt 20; $i++) {
    try {
        Invoke-WebRequest $publicUrl -UseBasicParsing -TimeoutSec 5 | Out-Null
        break
    } catch {
        Start-Sleep -Seconds 2
    }
}

# Open the PUBLIC address (not localhost), so the invite link in the app is
# the public one too.
Set-Clipboard -Value $publicUrl
Start-Process $publicUrl
Write-Host ''
Write-Host '============================================================'
Write-Host " Public address: $publicUrl"
Write-Host ' (copied to the clipboard; anyone with it can join)'
Write-Host '============================================================'
Write-Host ''
Write-Host 'Run stop.bat to close the meeting and the public address.'
