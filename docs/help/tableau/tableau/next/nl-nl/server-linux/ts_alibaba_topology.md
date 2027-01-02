---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7cb01794b4b2dd14844c5b46b5fa4cb8b3d335c102b573374e9e798f15ac4459
title: Tableau Server op de Alibaba Cloud-topologie
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/ts_alibaba_topology.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/ts_alibaba_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 15c426b05e358891d795c8d54988e6fadcc8497fb87d35e307ab3f97b035f516
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server op de Alibaba Cloud-topologie

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server-linux/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

Voor de klanten die toegang hebben, raden wij Tableau Cloud aan. Zie voor meer details:

- [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm)
- [Tableau Cloud-proefversie voor beheerders](https://help.tableau.com/current/server-linux/nl-nl/install.htm)
- [Tableau Cloud: aan de slag voor beheerders](https://www.tableau.com/nl-nl/learn/get-started/online-admin)

## Inleiding

Wanneer u Tableau Server op Alibaba Cloud implementeert, kunt u het niveau en de diepte van de integratie tussen Tableau Desktop en Tableau Server op uw Alibaba Cloud Elastic Compute Service (ECS)-instantie kiezen. U kunt Tableau Desktop en de mogelijkheid om data uit uw databronnen te halen, gebruiken als een brug tussen uw data en Tableau Server. Afhankelijk van uw behoeften, of als u al veel data in de Alibaba Cloud hebt, kunt u er ook voor kiezen om het volledige scala aan Alibaba Cloud-services te benutten in combinatie met Tableau Server. Het volgende diagram toont de integratie van databronnen met Tableau Desktop en Tableau Server.

![Een diagram van het proces van datatransformatie van ruwe data naar gebruikerstoegang via Tableau Desktop en een cloudgebaseerde virtuele machine.](/tableau/next/nl-nl/server-linux/nl-nl/Img/tableau_cloud_topology.png)

In het onderstaande diagram worden al uw data gehost op de Alibaba Cloud. U kunt zowel gestructureerde als ongestructureerde data analyseren en deze op een veilige, schaalbare manier beheren. U kunt gebruikmaken van data die zich alleen in de Alibaba Cloud bevinden, onbeheerde data die zich buiten de Alibaba Cloud bevinden of een combinatie van beide. Deze flexibiliteit vergroot de mogelijkheden van uw organisatie om migraties van data op locatie naar de cloud te ondersteunen, aangezien beide typen data worden ondersteund.

![Een diagram dat het proces van dataverzameling, -opslag, -analyse en -visualisatie met data van Alibaba Cloud illustreert.](/tableau/next/nl-nl/server-linux/nl-nl/Img/tableau_alibaba_data_sources.png)