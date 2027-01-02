---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a4a980723b90173ca06d78f9e70a8a49931ea807de7a2ff62485715cac49823f
title: tsm initialize
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/cli_initialize_tsm.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/cli_initialize_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3085bbcbc60400709fe21656aabe9e5d38d6551f914d8a79e633e26e5096256a
description: Reference for the tsm initialize command to initialize Tableau Server after applying changes.
---
[Doorgaan naar hoofdinhoud](#main-content)

# tsm initialize

U kunt gebruikmaken van de `tsm initialize`\-opdracht om Tableau Server te initialiseren.

**Opmerking:** U moet in behandeling zijnde wijzigingen toepassen of afwijzen voordat u `tsm initialize` uitvoert anders zal het initialiseren mislukken. Pas in behandeling zijnde wijzigingen toe met behulp van de opdracht `[tsm pending-changes apply](https://help.tableau.com/v0.0/server/nl-nl/cli_pending-changes.htm#pending-changes-apply)`. Wijs eventuele in behandeling zijnde wijzigingen die u niet wilt toepassen af met `[tsm pending-changes discard](https://help.tableau.com/v0.0/server/nl-nl/cli_pending-changes.htm#pending-changes-discard)`.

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

`--password "my password"`

\-s, --server https://<hostname>:8850

Optioneel.

Gebruik het opgegeven adres voor Tableau Services Manager. De URL moet beginnen met `https`. Voeg poort 8850 toe en gebruik de servernaam en niet het IP-adres. Bijvoorbeeld `https://<tsm_hostname>:8850`. Als er geen server is opgegeven, wordt uitgegaan van `https://<localhost | dnsname>:8850`.

\--trust-admin-controller-cert

Optioneel.

Gebruik deze vlag om het zelfondertekende certificaat op de TSM-controller te vertrouwen. Zie [TSM-clients verbinden](https://help.tableau.com/v0.0/server/nl-nl/tsm_overview.htm#Connecti) voor meer informatie over certificaatvertrouwen en CLI-verbindingen.

\-u, --username <user>

Vereist als er geen sessie wordt uitgevoerd, samen met `-p` of `--password`.

Geef een gebruikersaccount op. Als u deze optie niet opneemt, wordt de opdracht uitgevoerd met de referenties waarmee u zich hebt aangemeld.