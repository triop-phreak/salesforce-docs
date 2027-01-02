---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ad8dbda24d5eb3f8fd35c2a8faeb1ee92328cbef5af15abf1dd35af79c3d9ca3
title: Best practices voor het installeren van Tableau Server op Alibaba Cloud
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/ts_alibaba_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/ts_alibaba_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 12f83cb69ca1f7494964da202b5f2a5fb5402e4eec3a693a50113d0605bdb0e2
description: This feature is retired.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Best practices voor het installeren van Tableau Server op Alibaba Cloud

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
- Lees de [Alibaba Cloud-vereisten](https://help.tableau.com/current/server-linux/nl-nl/ts_alibaba_prerequisites.htm) voor Tableau Server.
- Lees de [Controlelijst voor het versterken van de beveiliging](https://help.tableau.com/current/server-linux/nl-nl/security_harden.htm) van Tableau Server.
- Als u nieuw bent in de cloud, gebruik dan de [gratis proefversie van Alibaba Cloud](https://www.alibabacloud.com/campaign/free-trial) om vertrouwd te raken met het werken in de cloud voordat u Tableau Server op de Alibaba Cloud implementeert.
- Lees over de [netwerktopologie](https://www.alibabacloud.com/help/doc-detail/34217.htm) op de Alibaba Cloud zodat u begrijpt hoe u deze kunt ontwerpen.

## Kosten laag houden

Alibaba Cloud biedt cloudgebaseerde services die u betaalt op basis van het gebruik. De kosten worden bepaald door de services die u uitvoert en de tijd dat u deze gebruikt. Verschillende combinaties van instantietypen en -grootten brengen verschillende kosten met zich mee. Zie [Alibaba Cloud-prijzen](https://www.alibabacloud.com/pricing) voor meer informatie over de prijzen van services. U kunt uw totale maandelijkse kosten schatten met behulp van de [Alibaba Cloud-prijscalculator](https://www.alibabacloud.com/pricing-calculator#/).

Om de gebruikskosten continu te kunnen bewaken en beheren, kunt u een factureringsmelding instellen op Alibaba Cloud. Er wordt dan een e-mail verzonden wanneer uw maandelijkse Alibaba Cloud-kosten uw vooraf gedefinieerde uitgavenlimiet bereiken:

1. Klik in de Alibaba Cloud-console op Billing Management (Factureringsbeheer).
2. Klik op de pagina Account Overview (Accountoverzicht) naast Monthly Spending Alert (Maandelijkse uitgavenmelding) op Setting (Instellen).
3. Schakel in het dialoogvenster Monthly Spending Alert (Maandelijkse uitgavenmelding) de maandelijkse uitgavenmeldingen in, voer de uitgavenlimiet in en stel in welke e-mailontvanger op de hoogte moet worden gesteld wanneer de uitgaven de door u ingestelde limiet bereiken.
4. Klik op Opslaan.

Zie [Uitgaven per instantie bekijken](https://www.alibabacloud.com/help/doc-detail/106929.htm) (in het Engels) op de Alibaba-website voor meer informatie over hoe u uw uitgaven kunt bijhouden.