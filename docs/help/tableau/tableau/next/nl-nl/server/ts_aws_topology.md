---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 003a0514b6b837f625102d352b4d98546a0414ba39d8ab016404c0ec9f68f79b
title: Tableau Server op AWS-topologie
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/ts_aws_topology.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/ts_aws_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e7c471022b438d8f1a96770b0b5ea9ac10fa0d0f1243b558f85edf021eaa6e9e
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server op AWS-topologie

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

Voor de klanten die toegang hebben, raden wij Tableau Cloud aan. Zie voor meer details:

- [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm)
- [Tableau Cloud-proefversie voor beheerders](https://help.tableau.com/current/server-linux/nl-nl/install.htm)
- [Tableau Cloud: aan de slag voor beheerders](https://www.tableau.com/nl-nl/learn/get-started/online-admin)

## Inleiding

Bij de implementatie van Tableau Server op AWS kunt u het niveau en de diepte van de integratie tussen Tableau Desktop en Tableau Server op uw Amazon EC2-instantie(s) kiezen. U kunt Tableau Desktop en de mogelijkheid om data uit uw databronnen te halen, gebruiken als brug tussen uw data en Tableau Server. Afhankelijk van uw behoeften of als u al veel data in de AWS-cloud hebt, kunt u er ook voor kiezen om het volledige scala aan AWS-services te benutten in combinatie met Tableau Server. Het volgende diagram toont de integratie van databronnen met Tableau Desktop en Tableau Server.

![Een diagram van het proces van datatransformatie van ruwe data naar gebruikerstoegang via Tableau Desktop en een cloudgebaseerde virtuele machine.](/tableau/next/nl-nl/server/nl-nl/Img/tableau_cloud_topology.png)

In het volgende diagram worden al uw data gehost op AWS. U kunt zowel gestructureerde als ongestructureerde data analyseren en deze op een veilige, schaalbare manier beheren. U kunt gebruikmaken van data die zich alleen op AWS bevinden, onbeheerde data die zich buiten AWS bevinden of een combinatie van beide. Deze flexibiliteit vergroot de mogelijkheden van uw organisatie om migraties van data op locatie naar de cloud te ondersteunen, aangezien beide typen data worden ondersteund.

![Een diagram dat het proces van dataverzameling, -opslag, -analyse en -visualisatie met data van AWS illustreert.](/tableau/next/nl-nl/server/nl-nl/Img/tableau_aws_data_sources.png)