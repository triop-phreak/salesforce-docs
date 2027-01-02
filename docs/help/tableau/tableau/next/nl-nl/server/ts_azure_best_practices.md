---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 33aca02abca018c153bee0e0c8818f850911f0e846a1bf13bd2fc0b9c23e8692
title: Best practices voor het installeren van Tableau Server op Microsoft Azure
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/ts_azure_best_practices.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/ts_azure_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e81b4ab4f208fe273acc9af8387a59e82e28350ee8066873422c2545a18e6105
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Best practices voor het installeren van Tableau Server op Microsoft Azure

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

Voor de klanten die toegang hebben, raden wij Tableau Cloud aan. Zie voor meer details:

- [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm)
- [Tableau Cloud-proefversie voor beheerders](https://help.tableau.com/current/server-linux/nl-nl/install.htm)
- [Tableau Cloud: aan de slag voor beheerders](https://www.tableau.com/nl-nl/learn/get-started/online-admin)

## Inleiding

Met de volgende best practices kunt u Tableau Server met meer gemak in de cloud installeren.

- Lees de sectie [Uw implementatie plannen](https://help.tableau.com/v0.0/server/nl-nl/plan.htm) van Tableau Server.
- Lees [Wat u moet weten voordat u begint](https://help.tableau.com/v0.0/server/nl-nl/ts_azure_prerequisites.htm).
- Lees de [Controlelijst voor het versterken van de beveiliging](https://help.tableau.com/v0.0/server/nl-nl/security_harden.htm) van Tableau Server.
- Als u nieuw bent in de cloud, gebruik dan de [gratis versie van Azure](https://azure.microsoft.com/nl-nl/free) om vertrouwd te raken met werken in de cloud voordat u Tableau Server op Microsoft Azure implementeert.
- Lees erover en zorg dat u begrijpt wat een [netwerktopologie](https://docs.microsoft.com/nl-nl/azure/architecture/reference-architectures/hybrid-networking/) op Microsoft Azure is en hoe u deze kunt ontwerpen.

## Kosten laag houden

Microsoft Azure biedt cloudgebaseerde services aan op basis van betalen per gebruik. De kosten worden bepaald door de services die u uitvoert en de tijd dat u deze gebruikt. Verschillende combinaties van instantietypen en -grootten brengen verschillende kosten met zich mee. Zie [Azure-prijzen](https://azure.microsoft.com/nl-nl/pricing/calculator/) voor meer informatie over de prijzen van diensten. U kunt uw totale maandelijkse kosten schatten met behulp van de [Microsoft Azure-prijscalculator](https://azure.microsoft.com/nl-nl/pricing/calculator/). U kunt ook on-premises vergelijken met de cloud met behulp van de [Microsoft Azure Total Cost of Ownership (TCO)-calculator](http://tco.microsoft.com/).

Om de gebruikskosten continu te kunnen bewaken en beheren, kunt u factureringswaarschuwingen voor Microsoft Azure instellen. Zo wordt u gewaarschuwd wanneer uw maandelijkse Microsoft Azure-kosten de vooraf ingestelde bestedingsdrempel bereiken. Zie [Facturerings- of kredietwaarschuwingen instellen voor uw Microsoft Azure-abonnementen](https://docs.microsoft.com/nl-nl/azure/billing/billing-set-up-alerts) op de website van Microsoft Azure voor meer informatie.