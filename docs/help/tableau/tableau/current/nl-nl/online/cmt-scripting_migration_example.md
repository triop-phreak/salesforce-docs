---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7348cc440b51ed24d3c53d9faaf3a93eb95a7dbb766fe232fca04cf4418a7b8e
title: "Voorbeeld: Scripts voor migratieplannen"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/cmt-scripting_migration_example.md
canonical_url: https://help.tableau.com/current/online/nl-nl/cmt-scripting_migration_example.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 79d9a4c67072001d05a96216a984afd5088adb266c0c671be26537ae5c45ba58
description: Sample script for scripting a multi-plan migration with the Content Migration Tool console runner.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Voorbeeld: Scripts voor migratieplannen

**Opmerking:** Dit onderwerp bevat een voorbeeldscript dat u kunt gebruiken als basis voor het scripten van een migratie met meerdere plannen die aan uw behoeften en omgeving voldoet. Dit script is uitsluitend bedoeld om als voorbeeld te worden gebruikt en niet om te worden uitgevoerd zoals het is. Zie [De Content Migration Tool van Tableau-consolerunner gebruiken](https://help.tableau.com/current/online/nl-nl/cmt-deployment_console_runner.htm) voor gedetailleerde instructies over het gebruik van de consolerunner.

Het Content Migration Tool van Tableau command-lijn hulpprogramma voor het uitvoeren van migraties kan worden gebruikt om de uitvoering van een migratieplan te automatiseren vanuit een externe planner (zoals Windows Task Scheduler) of vanuit een aangepast script. De consolerunner voert slechts één migratieplan (opgeslagen in een .edt-bestand) tegelijk uit. Als u een groep migratieplannen hebt die u als groep wilt uitvoeren, kunt u een aangepast script gebruiken in combinatie met de Content Migration Tool\-consolerunner.

Het onderstaande voorbeeld is geschreven in PowerShell en gebruikt de consolerunner om een lijst met migratieplannen als een groep uit te voeren.

De volgende voorbeeldcode toont:

- Meerdere migratieplannen als groep uitvoeren met behulp van de consolerunner.
- Optioneel kan de implementatie van de groep met plannen onmiddellijk worden stopgezet wanneer een afzonderlijke migratie in de groep mislukt.
- Gebruik de afsluitcode van de consolerunner om te bepalen of de migratie is mislukt of dat er waarschuwingen zijn geregistreerd.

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

## Wie kan dit doen?

Om migratieplannen te scripten, moet u over het volgende beschikken:

- Beheerdersmachtigingen op de Content Migration Tool\-machine.
- Een gebruikersaccount voor de Tableau-site met een Explorer-rol of hoger.
- Machtigingen voor werkmap bekijken en downloaden/een kopie opslaan op de bronsite.
- Publicatierechten voor de bestemmingssite.