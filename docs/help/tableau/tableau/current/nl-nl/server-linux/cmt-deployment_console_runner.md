---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bfeac18fc0f6e89d14031c35554aa2faf1dec9c905e7af103b75d6a39bed23cb
title: De Content Migration Tool van Tableau-consolerunner gebruiken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/cmt-deployment_console_runner.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/cmt-deployment_console_runner.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5cadb8013980c7ff0251cf55a5271ee236a7e1c463784f2d0f04924a2024c972
description: Reference for the Content Migration Tool tabcmt-runner.exe console runner for running migrations.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# De Content Migration Tool van Tableau-consolerunner gebruiken

Content Migration Tool van Tableau bevat een command-lijnhulpprogramma voor het uitvoeren van migraties, `tabcmt-runner.exe`, dat zich bevindt in de installatiemap. De standaardinstallatiemap is `%PROGRAMFILES%\Tableau\Tableau Content Migration Tool`.

**Opmerking:** Het hulpprogramma `tabcmt-runner.exe` is niet hetzelfde als het command-lijnhulpprogramma `tabcmt.cmd` dat wordt gebruikt om de Content Migration Tool grafische toepassing te configureren. Zie [De Content Migration Tool van Tableau opdrachtregelinterface gebruiken](https://help.tableau.com/current/server-linux/nl-nl/cmt-command_line.htm) voor meer informatie over `tabcmt.cmd`.

Gebruik:

- tabcmt-runner \[options\] <plan\_file.tcmx>
- tabcmt-runner license --remove
- tabcmt-runner license <new license key>
- tabcmt-runner license <license file path> \[--passphrase=<license file passphrase>\]
- tabcmt-runner encryption --reset
- tabcmt-runner encryption <new\_key>
- tabcmt-runner improvement \[on|off\]
- tabcmt-runner --help
- tabcmt-runner --version
- tabcmt-runner script-warning \[on|off\]

Opties:

- \--version
- \--help
- \--quiet
- \--info
- \--logfile=VALUE
- \--src-user=VALUE
- \--src-password=VALUE
- \--dest-user=VALUE
- \--dest-password=VALUE
- \--https=VALUE
- \--allow-scripts

## Plan uitvoeren

Voert onmiddellijk een migratieplan uit.

tabcmt-runner \[options\] <plan file>

### Beschikbare opties:

- `--logfile=<file name>` stelt de bestandsnaam in waarnaar de uitvoer moet worden gelogd
- `--https=<secure|legacy>` stelt de HTTPS-modus in
- `--quiet` schakelt loggen naar stdout uit
- `--src-user=<username>` stelt de gebruikersnaam van de bronverbinding in
- `--src-password=<password>` stelt het wachtwoord van de bronverbinding in
- `--dest-user=<username>` stelt de gebruikersnaam van de bestemmingsverbinding in
- `--dest-password=<password>` stelt het wachtwoord van de bestemmingsverbinding in

### Afsluitcodes:

- 0 geeft aan dat de migratie succesvol was.
- 1 geeft aan dat de migratie succesvol was, maar dat er waarschuwingsberichten zijn gelogd.
- 2 geeft aan dat de migratie is mislukt. Specifieke fouten worden opgenomen in de loguitvoer.

## Plansamenvatting tonen

Toont een samenvatting van het migratieplan en sluit vervolgens af.

tabcmt-runner --info <plan file>

### help

Toont gebruiksinformatie voor het command-lijnhulpprogramma.

tabcmt-runner --help

### version

Toont informatie over de huidige toepassingsversie.

tabcmt-runner --version

### Versleuteling

Stel de versleutelingssleutel opnieuw in of geef een nieuwe op. U moet de versleutelingssleutel opgeven voordat u het hulpprogramma `tabcmt-runner` gebruikt, zelfs als u dit al hebt gedaan via de gebruikersinterface van de Content Migration Tool.

tabcmt-runner encryption <new\_key> | --reset

### Verbetering

Standaardwaarde: `on`

Schakelt het verzamelen van anonieme gebruiksinformatie door de toepassing in of uit. Deze informatie is volledig anoniem en wordt periodiek naar Tableau verzonden om ons te helpen Content Migration Tool te verbeteren.

#### Voorbeelden

Toon of het verbeteringsprogramma is ingeschakeld of uitgeschakeld:

tabcmt-runner improvement

Schakel het verbeteringsprogramma in of uit:

tabcmt-runner improvement <on|off>

### license

Verouderd in juli 2022.

Deze opdracht is alleen van toepassing op oudere licenties. Beheert een verouderde toepassingslicentie voor de huidige gebruiker. Als u een verouderde sleutel gebruikt, moet u voor het gebruik van het hulpprogramma `tabcmt-runner` de licentie activeren met deze opdracht, zelfs als u deze al hebt geactiveerd via de gebruikersinterface van de Content Migration Tool.

#### Voorbeelden

Toon de huidige licentie-informatie:

tabcmt-runner license

Instellen/activeer een seriële sleutel of offline licentiesleutel:

tabcmt-runner license <key>

Verwijder/activeer de huidige licentie:

tabcmt-runner license --remove

Instellen/activeer met behulp van een licentiebestand:

tabcmt-runner license <file path> \[--passphrase=<password>\]

### Scriptwaarschuwing

Standaardwaarde: `on`

Toont een waarschuwingsbericht bij het uitvoeren van een migratieplan dat migratiescripts bevat.

**Opmerking:** Met deze opdracht wordt uw selectie op de pagina Instellingen bijgewerkt. Zie [Content Migration Tool van Tableau-instellingen](https://help.tableau.com/current/server-linux/nl-nl/cmt-settings.htm) voor meer informatie.

#### Voorbeelden

Toon of scriptwaarschuwing is in- of uitgeschakeld.

tabcmd-runner script-warning

Schakel scriptwaarschuwing in of uit

tabcmd-runner script-warning <on|off>

Indien ingeschakeld, moet u de optie `--allow-scripts` opnemen om migratieplannen uit te voeren.

tabcmd-runner --allow-scripts <plan file>

## Wie kan dit doen?

Om de consolerunner te gebruiken, moet u over het volgende beschikken:

- Beheerdersmachtigingen op de Content Migration Tool\-machine.
- Een gebruikersaccount voor de Tableau-site met een Explorer-rol of hoger.
- Machtigingen voor werkmap bekijken en downloaden/een kopie opslaan op de bronsite.
- Publicatierechten voor de bestemmingssite.

## Andere artikelen in deze sectie