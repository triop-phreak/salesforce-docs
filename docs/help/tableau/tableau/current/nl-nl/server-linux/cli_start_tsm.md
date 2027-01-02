---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 144a7c02b4572229e266f83e8442ad0ec99bf0ad81e3615030dd5242f7b17cc8
title: tsm start
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/cli_start_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/cli_start_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 671b84f75cdc91f6b48f71269bdbd5d139f9c44e7fa3cf79968bc0ad2093ef23
description: Reference for the tsm start command to start Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# tsm start

U kunt gebruikmaken van de opdracht `tsm start` om Tableau Server te starten. Als de server al actief is, doet deze opdracht niets.

### Overzicht

`tsm start [option][global options]`

### Optie

\--request-timeout <timeout in seconds>

Optioneel.

Wacht de opgegeven tijd totdat de opdracht is voltooid. De standaardwaarde is 1800 (30 minuten).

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