---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0c6c3e8c68e24b717fe5ab1e30a666aa726454d82a11e3c9c07be1981376469a
title: SSL (Secure Sockets Layer)
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/ssl.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/ssl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1ebfde787199f33b11de31c28b4c7567c96e26cb15034aea985d2200fefaf840
description: Overview of using SSL to encrypt communication with Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# SSL (Secure Sockets Layer)

Op deze pagina's gebruiken we de term 'SSL' om in brede zin te verwijzen naar de beveiligingstechnologie die een versleutelde verbinding tot stand brengt tussen webservers en clients.Dit omvat TLS (Transport Layer Security), de opvolger van SSL en de technologie die door Tableau Server wordt gebruikt.Om SSL te gebruiken, moet u een SSL-certificaat op Tableau Server installeren.

**Belangrijk:** vanaf versie 2025.2 (Tableau Desktop), 2025.3 (Tableau Server) en juni 2025 (Tableau Cloud) maakt Tableau gebruik van OpenSSL 3.4.x en beveiliging van niveau 2.Voor beveiliging van niveau 2 zijn sleutels van 2048 bits of langer vereist.Bestaande beveiligingssleutels van niveau 1 werken niet meer. U dient een nieuw sleutelpaar te genereren en implementeren.Als u sleutels van minimaal 2048 bits hebt gegenereerd zoals aanbevolen, hoeft u niets te doen.Ga voor meer informatie naar [Een sleutel genereren](https://help.tableau.com/current/server-linux/nl-nl/ssl_cert_create.htm#generate-key).

U kunt Tableau Server op de volgende manieren configureren voor het gebruik van SSL:

- Gebruik SSL voor extern HTTP-verkeer van clients (Tableau Desktop, webbrowsers, API's en tabcmd.exe) naar Tableau Server.
- Gebruik wederzijdse SSL (in twee richtingen) tussen clients (Tableau Desktop, webbrowsers, API's en tabcmd.exe) en Tableau Server.Als u wederzijdse SSL gebruikt, heeft elke client ook een certificaat nodig.
- Gebruik SSL voor HTTP-verkeer tussen interne servercomponenten en de opslagplaats.U kunt dit configureren als vereist voor alle verbindingen, optioneel voor gebruikersverbindingen of uitgeschakeld voor alle verbindingen (niet aanbevolen).
- Gebruik SSL voor communicatie tussen interne servercomponenten en services.Deze mogelijkheid is toegevoegd in versie 2026.3.0.

**Opmerking:** Tableau Server gebruikt SSL voor gebruikersverificatie.SSL wordt niet gebruikt om machtigingen en autorisaties voor inhoud (databronnen en werkmappen) te verwerken die op Tableau Server worden gehost.

## Andere artikelen in deze sectie