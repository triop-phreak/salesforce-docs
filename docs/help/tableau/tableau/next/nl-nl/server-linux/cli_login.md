---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 91082eedbd5687c1d2b736d2136e3c2334134f660fbfa9115b5096947ee02d30
title: tsm login
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/cli_login.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/cli_login.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 004c4bc8168e93486cf2af30bc37fdaa88bbb437e8aba78819b21d63d9064349
description: Reference for the tsm login command to log in to Tableau Services Manager from a remote node.
---
[Doorgaan naar hoofdinhoud](#main-content)

# tsm login

Gebruik de `tsm login`\-opdracht om in te loggen bij Tableau Services Manager vanaf een extern knooppunt.

Als het account waarmee u bent ingelogd lid is van de door TSM geautoriseerde groep, hoeft u geen referenties op te geven om opdrachten uit te voeren wanneer u tsm CLI lokaal uitvoert. Zie [Verifiëren met de tsm-CLI](https://help.tableau.com/v0.0/server-linux/nl-nl/tsm.htm#Authenti) voor meer informatie.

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