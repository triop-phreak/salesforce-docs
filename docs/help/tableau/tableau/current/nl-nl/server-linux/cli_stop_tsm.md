---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 539113b0a31bbc2b4d4c6b98d53eb5d3a0dd8786122a419a476ba09c6a8958b9
title: tsm stop
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/cli_stop_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/cli_stop_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d839b2395c48296c7312f6e543d307720ef4e588d1018060db8fb4001df653f7
description: Reference for the tsm stop command to stop Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# tsm stop

U kunt gebruikmaken van de opdracht `tsm stop` om Tableau Server te stoppen. Als Tableau Server al is gestopt, doet deze opdracht niets.

### Overzicht

`tsm stop [option] [global options]`

### Opties

\--ignore-node-status <nodeID>

Optioneel.

Negeer de status voor het opgegeven knooppunt of de opgegeven knooppunten bij het bepalen of de server is gestopt. Handig als u een slecht knooppunt verwijdert. Scheid meerdere knooppunten met een komma.

Als knooppunten 2, 3 en 5 bijvoorbeeld niet goed reageren: `tsm stop --ignore-node-status node2,node3,node5`

**Opmerking:** optie toegevoegd in versie 2020.1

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