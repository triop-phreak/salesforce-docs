---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4251ad3c77a61274bdc6d1a35a7d787b6cff007eea3c3b6bc250bce8d36d2f31
title: Implementatieopties voor Tableau Server op het Google Cloud-platform
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/ts_gcp_deployment_options.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/ts_gcp_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 61d3a02756e6588e1b144ac0037a3e3a5e4d5dcd4f97c36e59788afdc618d915
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Implementatieopties voor Tableau Server op het Google Cloud-platform

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server-linux/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

Voor de klanten die toegang hebben, raden wij Tableau Cloud aan. Zie voor meer details:

- [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm)
- [Tableau Cloud-proefversie voor beheerders](https://help.tableau.com/current/server-linux/nl-nl/install.htm)
- [Tableau Cloud: aan de slag voor beheerders](https://www.tableau.com/nl-nl/learn/get-started/online-admin)

## Inleiding

U kunt Tableau Server implementeren op een virtuele machine (VM) van Google Compute Engine (GCE). Een Tableau Server\-implementatie op GCE ondersteunt het volgende:

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">Zelf implementeren op een VM van Google Compute Engine</th></tr><tr><td>Productieklaar</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td></tr><tr><td>Tableau upgraden zonder de VM te vervangen</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td></tr><tr><td>Installeren op Linux</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td></tr><tr><td>Installeren op Windows</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td></tr><tr><td>Opschalen</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td></tr><tr><td>Uitschalen (knooppunten toevoegen)</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td></tr><tr><td>Active Directory-ondersteuning</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td></tr><tr><td>BYOL-licentie</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td></tr></tbody></table>

De optie voor zelfimplementatie wordt hieronder nader beschreven:

- **Zelf implementeren op een VM van Google Compute Engine**: biedt de meeste flexibiliteit en opties om Tableau Server aan te passen aan uw omgeving.
    
    Zelfimplementatie van Tableau Server op een VM van Google Compute Engine wordt aanbevolen voor ontwikkel-, test- en productieomgevingen die eenvoudig beginnen, maar later mogelijk moeten worden opgeschaald.
    
    Zie [Zelf één Tableau Server implementeren op het Google Cloud-platform](https://help.tableau.com/v0.0/server-linux/nl-nl/ts_gcp_single_server.htm) voor meer informatie of zelf implementeren. Zie [Zelf Tableau Server implementeren op het Google Cloud-platform in een gedistribueerde omgeving](https://help.tableau.com/v0.0/server-linux/nl-nl/ts_gcp_multiple_server.htm) voor meer informatie over implementatie in een gedistribueerde omgeving.

Zie [Licentieverleningsoverzicht](https://help.tableau.com/v0.0/server-linux/nl-nl/license_server_overview.htm) voor meer informatie over Tableau Server\-licentieopties.