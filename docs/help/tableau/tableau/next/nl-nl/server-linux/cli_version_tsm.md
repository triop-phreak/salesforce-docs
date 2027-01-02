---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5451a16da56bbe787da8727a1bbb9264a698d4e88774c30f73ee165c9347f2a3
title: tsm version
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/cli_version_tsm.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/cli_version_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aa7ee9b96fc0641fbc824cc99434a474cad266995281ac9505f76aa986152854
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

Gebruik deze vlag om het zelfondertekende certificaat op de TSM-controller te vertrouwen. Zie [TSM-clients verbinden](https://help.tableau.com/v0.0/server-linux/nl-nl/tsm_overview.htm#Connecti) voor meer informatie over certificaatvertrouwen en CLI-verbindingen.

\-u, --username <user>

Vereist als er geen sessie wordt uitgevoerd, samen met `-p` of `--password`.

Geef een gebruikersaccount op. Als u deze optie niet opneemt, wordt de opdracht uitgevoerd met de referenties waarmee u zich hebt aangemeld.