---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 49edceff3c1d7cb2d9b104a11ab7276d74ada5d883e92856c94e573cbf8b3466
title: tsm restart
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/cli_restart_tsm.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/cli_restart_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 35cfb95e2a9f0a38ef678772a94adf45e2a6f7a4000f2c0281066ce09802b39a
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

`--password 'my password'`

\-s, --server https://<hostname>:8850

Optioneel.

Gebruik het opgegeven adres voor Tableau Services Manager. De URL moet beginnen met `https`. Voeg poort 8850 toe en gebruik de servernaam en niet het IP-adres. Bijvoorbeeld `https://<tsm_hostname>:8850`. Als er geen server is opgegeven, wordt uitgegaan van `https://<localhost | dnsname>:8850`.

\--trust-admin-controller-cert

Optioneel.

Gebruik deze vlag om het zelfondertekende certificaat op de TSM-controller te vertrouwen. Zie [TSM-clients verbinden](https://help.tableau.com/v0.0/server-linux/nl-nl/tsm_overview.htm#Connecti) voor meer informatie over certificaatvertrouwen en CLI-verbindingen.

\-u, --username <user>

Vereist als er geen sessie wordt uitgevoerd, samen met `-p` of `--password`.

Geef een gebruikersaccount op. Als u deze optie niet opneemt, wordt de opdracht uitgevoerd met de referenties waarmee u zich hebt aangemeld.