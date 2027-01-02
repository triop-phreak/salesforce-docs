---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 99ef1c84c0fd83555ac00f03ce29f972bceb73afa2af224f1d0c7316a7832a67
title: tsm version
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/cli_version_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/cli_version_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d207162f9137746c4b06ec84435b3f7a3dccfa82a5785e5d0d31a50517766dff
description: Reference for the tsm version command to get the versions of TSM and Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# tsm version

U kunt gebruik maken van de opdracht `tsm version` om de versies van TSM en Tableau Server op te halen.

### Overzicht

`tsm version [global options]`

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