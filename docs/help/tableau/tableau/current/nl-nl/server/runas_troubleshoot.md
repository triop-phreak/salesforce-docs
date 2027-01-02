---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d60bc12fc692c8746d3ed5e41f6fab471604b799132223a7ca65cc82ef30ce25
title: Problemen met Uitvoeren als gebruiker oplossen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/runas_troubleshoot.md
canonical_url: https://help.tableau.com/current/server/nl-nl/runas_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f675eabbad40190ebc55fb8ef717493f7e632217bf380888317fcf23634b2d41
description: Troubleshoot Run As service account permission issues in Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Problemen met Uitvoeren als gebruiker oplossen

Zoals besproken in het onderwerp [Uitvoeren als service-account](https://help.tableau.com/current/server/nl-nl/runas.htm), vereist Tableau Server beheerderstoegang tot de computer waarop het is geïnstalleerd. Wanneer u het ‘Uitvoeren als service’-account bijwerkt, configureert een achtergrondproces machtigingen op de Tableau-computer voor dat account. In sommige complexe implementatiescenario's moet u echter mogelijk de machtigingen voor het ‘Uitvoeren als service’-account op de lokale Tableau Server-computer verifiëren of handmatig configureren. Gebruik deze sectie om te controleren hoe machtigingen zijn geconfigureerd op de computers waarop Tableau Server wordt uitgevoerd in uw implementatie. In dit gedeelte worden ook procedures beschreven over hoe u machtigingen instelt en beveiligingsbeleid configureert voor het ‘Uitvoeren als service’-account.

## Andere artikelen in deze sectie