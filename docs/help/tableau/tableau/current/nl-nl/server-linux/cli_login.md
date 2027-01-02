---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6b901d6992ff9430c20ac05d4339f81d0229d62276956db8de552f32c8fd58c1
title: tsm login
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/cli_login.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/cli_login.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3c07ed5b3b031cd69829a2821afbbf077d699248ae7072bca6ef0206f660ed53
description: Reference for the tsm login command to log in to Tableau Services Manager from a remote node.
---
[Doorgaan naar hoofdinhoud](#main-content)

# tsm login

Gebruik de `tsm login`\-opdracht om in te loggen bij Tableau Services Manager vanaf een extern knooppunt.

Als het account waarmee u bent ingelogd lid is van de door TSM geautoriseerde groep, hoeft u geen referenties op te geven om opdrachten uit te voeren wanneer u tsm CLI lokaal uitvoert. Zie [Verifiëren met de tsm-CLI](https://help.tableau.com/current/server-linux/nl-nl/tsm.htm#Authenti) voor meer informatie.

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

Gebruik deze vlag om het zelfondertekende certificaat op de TSM-controller te vertrouwen. Zie [TSM-clients verbinden](https://help.tableau.com/current/server-linux/nl-nl/tsm_overview.htm#Connecti) voor meer informatie over certificaatvertrouwen en CLI-verbindingen.

\-u, --username <user>

Vereist als er geen sessie wordt uitgevoerd, samen met `-p` of `--password`.

Geef een gebruikersaccount op. Als u deze optie niet opneemt, wordt de opdracht uitgevoerd met de referenties waarmee u zich hebt aangemeld.