---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a315f30af881b2ba34eaa2ad7e03ebbd0ccb697eb4f0b8958fe2dede1c3f09c9
title: "Beispiel: Skripterstellung für Migrationspläne"
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/cmt-scripting_migration_example.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/cmt-scripting_migration_example.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 76d01fed0bfe6f33e0119fed6210dc8c65f2458b176dbfb43d995903c24c0d57
description: Sample script for scripting a multi-plan migration with the Content Migration Tool console runner.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Beispiel: Skripterstellung für Migrationspläne

**Hinweis:** Dieses Thema enthält ein Beispielskript, das Sie als Grundlage für die Skripterstellung für eine Migration mit mehreren Planungen entsprechend Ihren Anforderungen und Ihrer Umgebung verwenden können. Dieses Skript ist nur als Beispiel gedacht und ist nicht so wie es ist auszuführen. Für detaillierte Anweisungen zur Verwendung von Console Runner, siehe [Verwenden des Content Migration Tool von Tableau Konsolenläufers](https://help.tableau.com/v0.0/server-linux/de-de/cmt-deployment_console_runner.htm).

Das Content Migration Tool von Tableau\-Befehlszeilendienstprogramm zum Ausführen von Migrationen kann verwendet werden, um die Ausführung eines Migrationsplans von einem externen Planer (z. B. Windows-Taskplaner) oder von einem benutzerdefinierten Skript zu automatisieren. Der Console Runner führt jeweils nur einen Migrationsplan (in einer .edt-Datei gespeichert) aus. Wenn Sie über eine Gruppe von Migrationsplänen verfügen, die Sie als Gruppe ausführen möchten, können Sie ein benutzerdefiniertes Skript in Kombination mit dem Content Migration ToolConsole Runner verwenden.

Das folgende Beispiel ist in PowerShell geschrieben und verwendet den Console Runner, um eine Liste von Migrationsplänen als Gruppe auszuführen.

Der folgende Beispielcode veranschaulicht:

- Ausführen mehrerer Migrationspläne als Gruppe mithilfe des Console Runner.
- Optional wird die Bereitstellung der Gruppe von Plänen sofort angehalten, wenn eine einzelne Migration in der Gruppe fehlschlägt.
- Verwenden des Exitcodes des Console Runner, um zu ermitteln, ob die Migration fehlgeschlagen ist oder Warnungen protokolliert wurden.

\# List of migration plans to execute as a group.
$planFiles = @(
	'customer 1.tcmx',
	'customer 2.tcmx'
)

# True of false whether to continue with the next plan if a migration fails.
$continueOnFailure = $false
			
# Path to the CMT console runner executable
$runnerExe = 'C:\\Program Files (x86)\\Tableau\\Tableau Content Migration Tool\\tabcmt-runner.exe'

# Store the exit code from the previously run migration plan.
$lastResult = -1
			
# Loop through and run each migration plan one at a time.
$planFiles | % {
	$file = $\_
			
	if ($lastResult -ge 2 -and -not($continueOnFailure)) {
		Write-Warning "Skipping plan because previous migration failed. \`nSkipped plan: $file"
		return
	}
			
	Write-Verbose "Running migration plan: $file"
	& $runnerExe $file
       $lastResult = $LASTEXITCODE
 
 	if ($lastResult -ge 2) {
		Write-Error "Migration failed. See output or log file for error details.\`nPlan: $file" -ErrorAction 'Continue'
	}
	elseif ($lastResult -eq 1) {
		Write-Warning "Migration completed with warnings. See output or log file for warning details.\`nPlan: $file"
	}
}

## Wer kann dies tun?

Sie müssen alle folgenden Voraussetzungen erfüllen, um skriptbasierte Migrationspläne zu erstellen:

- Administratorberechtigungen auf dem Content Migration Tool\-Computer.
- Tableau Site-Benutzerkonto mit einer Explorer-Rolle oder höher.
- Berechtigungen "Arbeitsmappe anzeigen" und "Arbeitsmappe herunterladen"/"Kopie speichern" auf der Quellsite.
- Veröffentlichungsrechte für die Zielsite.