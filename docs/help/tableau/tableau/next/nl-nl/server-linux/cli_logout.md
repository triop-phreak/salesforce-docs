---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f3191d30f2a39b11d82d41537e7c9b2145442ece880f1178d5a36b2fa62d960a
title: tsm logout
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/cli_logout.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/cli_logout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1180f69853d49310039204da196ac6963243b3fb0ac697998cb47f67c63f77a5
description: Reference for the tsm logout command to log out of Tableau Services Manager.
---
[Doorgaan naar hoofdinhoud](#main-content)

# tsm logout

U kunt gebruikmaken van de `tsm logout`\-opdracht om uit te loggen bij Tableau Services Manager (TSM).

### Overzicht

`tsm logout [global options]`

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