---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 59f22c4384bdb502e768b9fe6b3ad2340d9482e1d4990225a3824a8647487566
title: Best practices voor het installeren van Tableau Server op het Google Cloud-platform
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/ts_gcp_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/ts_gcp_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b907d8f8677170a472f72f91b78bebe34750507d5c2d6ee15364899cf3d415c9
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Best practices voor het installeren van Tableau Server op het Google Cloud-platform

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server-linux/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

Voor de klanten die toegang hebben, raden wij Tableau Cloud aan. Zie voor meer details:

- [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm)
- [Tableau Cloud-proefversie voor beheerders](https://help.tableau.com/current/server-linux/nl-nl/install.htm)
- [Tableau Cloud: aan de slag voor beheerders](https://www.tableau.com/nl-nl/learn/get-started/online-admin)

## Inleiding

Met de volgende best practices kunt u Tableau Server met meer gemak in de cloud installeren.

- Lees de sectie [Uw implementatie plannen](https://help.tableau.com/current/server-linux/nl-nl/plan.htm) van Tableau Server.
- Lees de [Google Cloud Platform-vereisten](https://help.tableau.com/current/server-linux/nl-nl/ts_gcp_prerequisites.htm) (in het Engels) voor Tableau Server.
- Lees de [Controlelijst voor het versterken van de beveiliging](https://help.tableau.com/current/server-linux/nl-nl/security_harden.htm) van Tableau Server.
- Als u nieuw bent in de cloud, gebruik dan de [gratis versie van Google Cloud Platform](https://cloud.google.com/free/) (in het Engels) om vertrouwd te raken met werken in de cloud voordat u Tableau Server implementeert op het Google Cloud Platform.
- Lees hier de [best practices voor ondernemingen](https://cloud.google.com/docs/enterprise/best-practices-for-enterprise-organizations) (in het Engels) van Google Cloud Platform.
- Lees hier meer over de [netwerktopologie](https://cloud.google.com/vpc/docs/vpc) op het Google Cloud Platform en hoe u deze kunt ontwerpen.

## Kosten laag houden

Het Google Cloud Platform biedt cloudgebaseerde services op een pay-as-you-go-basis. De kosten worden bepaald door de services die u uitvoert en de tijd dat u deze gebruikt. Verschillende combinaties van instantietypen en -grootten brengen verschillende kosten met zich mee. Zie [Prijzen voor Google Cloud Platform](https://cloud.google.com/pricing/) (in het Engels) voor meer informatie over de prijzen van diensten. U kunt uw totale maandelijkse kosten schatten met behulp van de [Prijscalculator voor Google Cloud Platform](https://cloud.google.com/products/calculator/) (in het Engels). U kunt ook on-premises vergelijken met de cloud met behulp van de [TCO-calculator van Google Cloud Platform](https://cloud.google.com/pricing?authuser=0&hl=fi#calculators) (in het Engels).

Om de gebruikskosten continu te kunnen bewaken en beheren, kunt u factureringswaarschuwingen voor Google Cloud Platform instellen. Zo wordt u gewaarschuwd wanneer uw maandelijkse Google Cloud Platform-kosten de vooraf ingestelde bestedingsdrempel bereiken. Zie [Een budget en waarschuwingen instellen](https://support.google.com/cloud/answer/6293540?visit_id=0-636416330629139015-862362861&rd=1) (in het Engels) op de Google-website voor meer informatie.