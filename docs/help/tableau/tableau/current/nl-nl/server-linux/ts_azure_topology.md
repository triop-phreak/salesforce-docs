---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bdf0ad082218fdab0b7de10f329253c5e84700b1d149a3c7416c567a80628d09
title: Topologie Tableau Server op Microsoft Azure
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/ts_azure_topology.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/ts_azure_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1fe5d03c2c4e6712d8cdb2d916b685ad6c6d010b93731c0cf4c0082a22716e06
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Topologie Tableau Server op Microsoft Azure

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server-linux/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

Voor de klanten die toegang hebben, raden wij Tableau Cloud aan. Zie voor meer details:

- [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm)
- [Tableau Cloud-proefversie voor beheerders](https://help.tableau.com/current/server-linux/nl-nl/install.htm)
- [Tableau Cloud: aan de slag voor beheerders](https://www.tableau.com/nl-nl/learn/get-started/online-admin)

## Inleiding

Bij de implementatie van Tableau Server op Microsoft Azure kunt u het niveau en de diepte van de integratie tussen Tableau Desktop en Tableau Server op uw virtuele machines (VM) van Microsoft Azure kiezen. U kunt Tableau Desktop en de mogelijkheid om data uit uw databronnen te halen, gebruiken als brug tussen uw data en Tableau Server. Afhankelijk van uw behoeften of als u al veel data in Microsoft Azure hebt, kunt u er ook voor kiezen om het volledige scala aan Microsoft Azure-services te benutten in combinatie met Tableau Server. Het volgende diagram toont de integratie van databronnen met Tableau Desktop en Tableau Server.

![Een diagram van het proces van datatransformatie van ruwe data naar gebruikerstoegang via Tableau Desktop en een cloudgebaseerde virtuele machine.](/tableau/current/nl-nl/server-linux/nl-nl/Img/tableau_cloud_topology.png)

In het volgende diagram worden al uw data gehost in Microsoft Azure. U kunt zowel gestructureerde als ongestructureerde data analyseren en deze op een veilige, schaalbare manier beheren. U kunt gebruikmaken van data die zich alleen in Microsoft Azure bevinden, onbeheerde data die zich buiten Microsoft Azure bevinden of een combinatie van beide. Deze flexibiliteit vergroot de mogelijkheden van uw organisatie om migraties van data op locatie naar de cloud te ondersteunen, aangezien beide typen data worden ondersteund.

![Een diagram dat het proces van dataverzameling, -opslag, -analyse en -visualisatie met data uit Azure illustreert.](/tableau/current/nl-nl/server-linux/nl-nl/Img/tableau_azure_data_sources.png)