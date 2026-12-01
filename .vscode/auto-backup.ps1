
Set-Location (Split-Path $PSScriptRoot -Parent)

git add -A

git diff --cached --quiet

if ($LASTEXITCODE -eq 1) {
    $timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"

    git commit -m "Automatic backup: $timestamp"

    if ($LASTEXITCODE -eq 0) {
        git push
    }
}
