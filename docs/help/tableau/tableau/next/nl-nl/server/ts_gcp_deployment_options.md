---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 861ad2fe9b8254d5b0b5010dcc1f53389d3d6d07237f6b351b4fed84a9c196cb
title: Implementatieopties voor Tableau Server op het Google Cloud-platform
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/ts_gcp_deployment_options.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/ts_gcp_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 96b9cd79901cfd87e2da14cdc653c591392c9534f2f1fed7b2266dfdfc8d6af8
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Implementatieopties voor Tableau Server op het Google Cloud-platform

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

Voor de klanten die toegang hebben, raden wij Tableau Cloud aan. Zie voor meer details:

- [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm)
- [Tableau Cloud-proefversie voor beheerders](https://help.tableau.com/current/server-linux/nl-nl/install.htm)
- [Tableau Cloud: aan de slag voor beheerders](https://www.tableau.com/nl-nl/learn/get-started/online-admin)

## Inleiding

U kunt Tableau Server implementeren op een virtuele machine (VM) van Google Compute Engine (GCE). Een Tableau Server\-implementatie op GCE ondersteunt het volgende:

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">Zelf implementeren op een VM van Google Compute Engine</th></tr><tr><td>Productieklaar</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td></tr><tr><td>Tableau upgraden zonder de VM te vervangen</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td></tr><tr><td>Installeren op Linux</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td></tr><tr><td>Installeren op Windows</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td></tr><tr><td>Opschalen</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td></tr><tr><td>Uitschalen (knooppunten toevoegen)</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td></tr><tr><td>Active Directory-ondersteuning</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td></tr><tr><td>BYOL-licentie</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td></tr></tbody></table>

De optie voor zelfimplementatie wordt hieronder nader beschreven:

- **Zelf implementeren op een VM van Google Compute Engine**: biedt de meeste flexibiliteit en opties om Tableau Server aan te passen aan uw omgeving.
    
    Zelfimplementatie van Tableau Server op een VM van Google Compute Engine wordt aanbevolen voor ontwikkel-, test- en productieomgevingen die eenvoudig beginnen, maar later mogelijk moeten worden opgeschaald.
    
    Zie [Zelf één Tableau Server implementeren op het Google Cloud-platform](https://help.tableau.com/v0.0/server/nl-nl/ts_gcp_single_server.htm) voor meer informatie of zelf implementeren. Zie [Zelf Tableau Server implementeren op het Google Cloud-platform in een gedistribueerde omgeving](https://help.tableau.com/v0.0/server/nl-nl/ts_gcp_multiple_server.htm) voor meer informatie over implementatie in een gedistribueerde omgeving.

Zie [Licentieverleningsoverzicht](https://help.tableau.com/v0.0/server/nl-nl/license_server_overview.htm) voor meer informatie over Tableau Server\-licentieopties.