[CmdletBinding(SupportsShouldProcess)]
param(
    [string]$CodexDirectory = $(if ($env:CODEX_HOME) { $env:CODEX_HOME } else { Join-Path $env:USERPROFILE '.codex' }),
    [string]$SkillsDirectory = $(Join-Path $env:USERPROFILE '.agents/skills')
)

$ErrorActionPreference = 'Stop'
$profileRoot = Split-Path -Parent $PSScriptRoot
$codexTarget = [IO.Path]::GetFullPath($CodexDirectory)
$skillsTarget = [IO.Path]::GetFullPath($SkillsDirectory)
$guideSource = Join-Path $profileRoot 'AGENTS.md'
$skillSource = Join-Path $profileRoot '.agents/skills'
$agentSource = Join-Path $profileRoot '.codex/agents'
foreach ($requiredPath in @($guideSource, $skillSource, $agentSource)) {
    if (-not (Test-Path -LiteralPath $requiredPath)) { throw "Missing profile source: $requiredPath" }
}

$markerStart = '<!-- arbasik-ai-profile:start -->'
$markerEnd = '<!-- arbasik-ai-profile:end -->'
$guideTarget = Join-Path $codexTarget 'AGENTS.md'
$oldGuide = if (Test-Path -LiteralPath $guideTarget) { [IO.File]::ReadAllText($guideTarget) } else { '' }
$markerPattern = '(?s)' + [regex]::Escape($markerStart) + '.*?' + [regex]::Escape($markerEnd)
if (($oldGuide.Contains($markerStart) -or $oldGuide.Contains($markerEnd)) -and
    ([regex]::Matches($oldGuide, $markerPattern).Count -ne 1 -or
     [regex]::Matches($oldGuide, [regex]::Escape($markerStart)).Count -ne 1 -or
     [regex]::Matches($oldGuide, [regex]::Escape($markerEnd)).Count -ne 1)) {
    throw 'The existing profile markers are incomplete or duplicated. No files were written.'
}

$portableRoot = $profileRoot.Replace('\', '/')
$personalGuide = [IO.File]::ReadAllText($guideSource).TrimEnd()
$personalGuide = [regex]::Replace($personalGuide, '\]\((\.ai/[^)]+)\)',
    [System.Text.RegularExpressions.MatchEvaluator]{ param($match) "](<$portableRoot/$($match.Groups[1].Value)>)" })
$managedBlock = "$markerStart`n$personalGuide`n$markerEnd"
$newGuide = if ($oldGuide.Contains($markerStart)) {
    [regex]::Replace($oldGuide, $markerPattern, [System.Text.RegularExpressions.MatchEvaluator]{ param($match) $managedBlock })
} elseif ([string]::IsNullOrWhiteSpace($oldGuide)) {
    "$managedBlock`n"
} else {
    $oldGuide.TrimEnd() + "`n`n$managedBlock`n"
}

$writes = [Collections.Generic.List[object]]::new()
$utf8 = [Text.UTF8Encoding]::new($false)
$writes.Add(@{ Path = $guideTarget; Bytes = $utf8.GetBytes($newGuide) })
foreach ($sourcePair in @(
    @{ Source = $skillSource; Target = $skillsTarget },
    @{ Source = $agentSource; Target = (Join-Path $codexTarget 'agents') }
)) {
    foreach ($sourceFile in Get-ChildItem -LiteralPath $sourcePair.Source -Recurse -File) {
        $relativeFile = [IO.Path]::GetRelativePath($sourcePair.Source, $sourceFile.FullName)
        $writes.Add(@{
            Path = Join-Path $sourcePair.Target $relativeFile
            Bytes = [IO.File]::ReadAllBytes($sourceFile.FullName)
        })
    }
}

$backupRoot = Join-Path $codexTarget ('profile-backups/' + (Get-Date -Format 'yyyyMMdd-HHmmss') + '-' + [guid]::NewGuid().ToString('N'))
$changedCount = 0
$backupCount = 0
foreach ($write in $writes) {
    $exists = Test-Path -LiteralPath $write.Path
    if ($exists -and [Convert]::ToBase64String([IO.File]::ReadAllBytes($write.Path)) -eq
        [Convert]::ToBase64String($write.Bytes)) { continue }
    if ($PSCmdlet.ShouldProcess($write.Path, 'Install arbasik profile file')) {
        if ($exists) {
            [IO.Directory]::CreateDirectory($backupRoot) | Out-Null
            $backupName = '{0:D3}-{1}' -f $backupCount, [IO.Path]::GetFileName($write.Path)
            [IO.File]::WriteAllBytes((Join-Path $backupRoot $backupName), [IO.File]::ReadAllBytes($write.Path))
            [IO.File]::AppendAllText((Join-Path $backupRoot 'index.txt'), "$backupName`t$($write.Path)`n", $utf8)
            $backupCount++
        }
        [IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($write.Path)) | Out-Null
        [IO.File]::WriteAllBytes($write.Path, $write.Bytes)
        $changedCount++
    }
}

Write-Output "Installed or updated files: $changedCount"
if ($backupCount) { Write-Output "Backups: $backupRoot" }
if (Test-Path -LiteralPath (Join-Path $codexTarget 'AGENTS.override.md')) {
    Write-Warning 'AGENTS.override.md exists and can take precedence over the installed AGENTS.md. Review it before starting a new session.'
}
Write-Output 'Global config.toml, credentials and account connections were not changed. Start a new Codex chat to load the profile.'
