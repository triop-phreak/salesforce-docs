---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7d1b97ccc97267e81eb65ca6b5ff006c9c7f89ece651711aa771ac1a7e37d46e
title: Topologie van Tableau Server op het Google Cloud-platform
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/ts_gcp_topology.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/ts_gcp_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 168ff6a7c8489caa2eae410209771283658c60352b1fcdae6913e8adbef7c682
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Topologie van Tableau Server op het Google Cloud-platform

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server-linux/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

Voor de klanten die toegang hebben, raden wij Tableau Cloud aan. Zie voor meer details:

- [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm)
- [Tableau Cloud-proefversie voor beheerders](https://help.tableau.com/current/server-linux/nl-nl/install.htm)
- [Tableau Cloud: aan de slag voor beheerders](https://www.tableau.com/nl-nl/learn/get-started/online-admin)

## Inleiding

Wanneer u Tableau Server op het Google Cloud Platform implementeert, kunt u het niveau en de diepte van de integratie tussen Tableau Desktop en Tableau Server op uw virtuele machines (VM's) van Google Compute Engine (GCE) instellen. U kunt Tableau Desktop en de mogelijkheid om data uit uw databronnen te halen, gebruiken als een brug tussen uw data en Tableau Server. Afhankelijk van uw behoeften of als u al veel data in Google Cloud Platform hebt, kunt u er ook voor kiezen om het volledige scala aan Google Cloud Platform-services te benutten in combinatie met Tableau Server. Het volgende diagram toont de integratie van databronnen met Tableau Desktop en Tableau Server.

![Een diagram van het proces van datatransformatie van ruwe data naar gebruikerstoegang via Tableau Desktop en een cloudgebaseerde virtuele machine.](/tableau/next/nl-nl/server-linux/nl-nl/Img/tableau_cloud_topology.png)

In het volgende diagram worden al uw data gehost op het Google Cloud Platform. U kunt zowel gestructureerde als ongestructureerde data analyseren en deze op een veilige, schaalbare manier beheren. U kunt alleen gebruikmaken van data die zich op het Google Cloud Platform bevinden, van onbeheerde data die zich buiten het Google Cloud Platform bevinden of van een combinatie van beide. Deze flexibiliteit vergroot de mogelijkheden van uw organisatie om migraties van data op locatie naar de cloud te ondersteunen, aangezien beide typen data worden ondersteund.

![Een diagram dat het proces van dataverzameling, -opslag, -analyse en -visualisatie met data van Google illustreert](/tableau/next/nl-nl/server-linux/nl-nl/Img/tableau_google_data_sources.png)