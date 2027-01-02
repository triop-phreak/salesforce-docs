---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 401de20856f3543d29b2db2dfabd4cb49452407e64db20e536108a97dba745a3
title: tsm restart
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/cli_restart_tsm.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/cli_restart_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3d0d9130dd7bfabca0859e82fbdd50545aec86b85f69630ce87e1179e06041ea
description: Reference for the tsm restart command to stop and restart Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# tsm restart

U kunt gebruikmaken van de `tsm restart`\-opdracht om Tableau Server opnieuw te starten. De opdracht stopt de server indien nodig en start deze vervolgens weer.

### Overzicht

`tsm restart [global options]`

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