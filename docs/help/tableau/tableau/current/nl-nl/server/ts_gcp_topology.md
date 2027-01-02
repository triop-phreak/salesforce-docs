---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a5258b6ffcf5f64cfdfeef54c90f4d50a3ac3358521222ac259474f6ca30f294
title: Topologie van Tableau Server op het Google Cloud-platform
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/ts_gcp_topology.md
canonical_url: https://help.tableau.com/current/server/nl-nl/ts_gcp_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 294eead009d6e5e9030c6d4c747e47dfe8ea4eefc86fdfea8f87fdc113328eb5
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Topologie van Tableau Server op het Google Cloud-platform

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

Voor de klanten die toegang hebben, raden wij Tableau Cloud aan. Zie voor meer details:

- [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm)
- [Tableau Cloud-proefversie voor beheerders](https://help.tableau.com/current/server-linux/nl-nl/install.htm)
- [Tableau Cloud: aan de slag voor beheerders](https://www.tableau.com/nl-nl/learn/get-started/online-admin)

## Inleiding

Wanneer u Tableau Server op het Google Cloud Platform implementeert, kunt u het niveau en de diepte van de integratie tussen Tableau Desktop en Tableau Server op uw virtuele machines (VM's) van Google Compute Engine (GCE) instellen. U kunt Tableau Desktop en de mogelijkheid om data uit uw databronnen te halen, gebruiken als een brug tussen uw data en Tableau Server. Afhankelijk van uw behoeften of als u al veel data in Google Cloud Platform hebt, kunt u er ook voor kiezen om het volledige scala aan Google Cloud Platform-services te benutten in combinatie met Tableau Server. Het volgende diagram toont de integratie van databronnen met Tableau Desktop en Tableau Server.

![Een diagram van het proces van datatransformatie van ruwe data naar gebruikerstoegang via Tableau Desktop en een cloudgebaseerde virtuele machine.](/tableau/current/nl-nl/server/nl-nl/Img/tableau_cloud_topology.png)

In het volgende diagram worden al uw data gehost op het Google Cloud Platform. U kunt zowel gestructureerde als ongestructureerde data analyseren en deze op een veilige, schaalbare manier beheren. U kunt alleen gebruikmaken van data die zich op het Google Cloud Platform bevinden, van onbeheerde data die zich buiten het Google Cloud Platform bevinden of van een combinatie van beide. Deze flexibiliteit vergroot de mogelijkheden van uw organisatie om migraties van data op locatie naar de cloud te ondersteunen, aangezien beide typen data worden ondersteund.

![Een diagram dat het proces van dataverzameling, -opslag, -analyse en -visualisatie met data van Google illustreert](/tableau/current/nl-nl/server/nl-nl/Img/tableau_google_data_sources.png)