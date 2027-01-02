---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd3e0d2f272df0e6e2e826259147e0c34ca91b231e24ba0d61bc5a8876806155
title: tsm logout
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/cli_logout.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/cli_logout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e47007e5b26d9393117f3dde990f5832da05bb85508f5118591fb24d2ff3f737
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