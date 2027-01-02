---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3b4dfab65b0bc0ff13f1e5a383225993f5e48c461912463016ed1180e9040e83
title: tsm login
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/cli_login.md
canonical_url: https://help.tableau.com/current/server/nl-nl/cli_login.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c4f21b849c4bd11c898558039fbfec9ff10e8e06f9b934a04bc0ac4e43c06000
description: Reference for the tsm login command to log in to Tableau Services Manager from a remote node.
---
[Doorgaan naar hoofdinhoud](#main-content)

# tsm login

Gebruik de `tsm login`\-opdracht om in te loggen bij Tableau Services Manager vanaf een extern knooppunt.

Als het account waarmee u bent ingelogd lid is van de door TSM geautoriseerde groep, hoeft u geen referenties op te geven om opdrachten uit te voeren wanneer u tsm CLI lokaal uitvoert. Zie [Verifiëren met de tsm-CLI](https://help.tableau.com/current/server/nl-nl/tsm.htm#Authenti) voor meer informatie.

### Overzicht

`tsm login [global options]`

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

Gebruik deze vlag om het zelfondertekende certificaat op de TSM-controller te vertrouwen. Zie [TSM-clients verbinden](https://help.tableau.com/current/server/nl-nl/tsm_overview.htm#Connecti) voor meer informatie over certificaatvertrouwen en CLI-verbindingen.

\-u, --username <user>

Vereist als er geen sessie wordt uitgevoerd, samen met `-p` of `--password`.

Geef een gebruikersaccount op. Als u deze optie niet opneemt, wordt de opdracht uitgevoerd met de referenties waarmee u zich hebt aangemeld.