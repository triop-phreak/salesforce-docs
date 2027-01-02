---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 085d720121e1651327feeac9249060518a15c28de645dae010aa07201c5fbd03
title: tsm initialize
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/cli_initialize_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/cli_initialize_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5f11a59f4f09d7c7b6df79631651ff082de4ba7f6c9e72d8165e0f23c95ace15
description: Reference for the tsm initialize command to initialize Tableau Server after applying changes.
---
[Doorgaan naar hoofdinhoud](#main-content)

# tsm initialize

U kunt gebruikmaken van de `tsm initialize`\-opdracht om Tableau Server te initialiseren.

**Opmerking:** U moet in behandeling zijnde wijzigingen toepassen of afwijzen voordat u `tsm initialize` uitvoert anders zal het initialiseren mislukken. Pas in behandeling zijnde wijzigingen toe met behulp van de opdracht `[tsm pending-changes apply](https://help.tableau.com/current/server-linux/nl-nl/cli_pending-changes.htm#pending-changes-apply)`. Wijs eventuele in behandeling zijnde wijzigingen die u niet wilt toepassen af met `[tsm pending-changes discard](https://help.tableau.com/current/server-linux/nl-nl/cli_pending-changes.htm#pending-changes-discard)`.

### Overzicht

`tsm initialize [options] [global options]`

### Opties

\-r,--start-server

Optioneel. Laat de server draaien nadat de initialisatie is voltooid.

## Algemene opties

\-h, --help

Optioneel.

Toon de opdracht help.

\-p, --password <password>

Vereist, samen met `-u` of `--username` als er geen sessie wordt uitgevoerd.

Geef het wachtwoord op voor de gebruiker die wordt opgegeven in `-u` of `--username`.

Als het wachtwoord spaties of speciale tekens bevat, plaatst u deze tussen aanhalingstekens:

`--password 'my password'`

\-s, --server https://<hostname>:8850

Optioneel.

Gebruik het opgegeven adres voor Tableau Services Manager. De URL moet beginnen met `https`. Voeg poort 8850 toe en gebruik de servernaam en niet het IP-adres. Bijvoorbeeld `https://<tsm_hostname>:8850`. Als er geen server is opgegeven, wordt uitgegaan van `https://<localhost | dnsname>:8850`.

\--trust-admin-controller-cert

Optioneel.

Gebruik deze vlag om het zelfondertekende certificaat op de TSM-controller te vertrouwen. Zie [TSM-clients verbinden](https://help.tableau.com/current/server-linux/nl-nl/tsm_overview.htm#Connecti) voor meer informatie over certificaatvertrouwen en CLI-verbindingen.

\-u, --username <user>

Vereist als er geen sessie wordt uitgevoerd, samen met `-p` of `--password`.

Geef een gebruikersaccount op. Als u deze optie niet opneemt, wordt de opdracht uitgevoerd met de referenties waarmee u zich hebt aangemeld.