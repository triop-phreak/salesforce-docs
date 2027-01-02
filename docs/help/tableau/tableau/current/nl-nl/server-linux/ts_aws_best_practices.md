---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e71f34890ff8c768cffa635d4cd51e549f45a6980a269d4783b253a8aaea4d9a
title: Best practices voor het installeren van Tableau Server op Amazon Web Services
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/ts_aws_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/ts_aws_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 31bb2801193671a1fdc362d3c29893a1dc08146b0e98c59b95c36556923b4ce1
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Best practices voor het installeren van Tableau Server op Amazon Web Services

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
- Lees [Wat u moet weten voordat u begint](https://help.tableau.com/current/server-linux/nl-nl/ts_aws_prerequisites.htm).
- Lees de [Controlelijst voor het versterken van de beveiliging](https://help.tableau.com/current/server-linux/nl-nl/security_harden.htm) van Tableau Server.
- Als u nieuw bent in de cloud, gebruik dan de [gratis versie van AWS](https://aws.amazon.com/free/) (in het Engels) om vertrouwd te raken met werken in de cloud voordat u Tableau Server op AWS implementeert.
- Lees [Netwerktopologie op AWS](http://docs.aws.amazon.com/gettingstarted/latest/awsgsg-intro/gsg-aws-compute-network.html) voor meer informatie hierover en hoe u dat kunt vormgeven.
- Gebruik een [elastische netwerkinterface van Amazon](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_ElasticNetworkInterfaces.html) (in het Engels) om een statisch MAC-adres voor uw Amazon EC2-instantie op te geven.

## Kosten laag houden

AWS biedt cloudgebaseerde diensten aan op een pay-as-you-go-basis. De kosten worden bepaald door de services die u uitvoert en de tijd dat u deze gebruikt. Verschillende combinaties van instantietypen en -grootten brengen verschillende kosten met zich mee. Zie [AWS-prijzen](https://aws.amazon.com/pricing/) (in het Engels) op de AWS-website voor meer informatie over de prijzen van services. U kunt uw totale maandelijkse kosten schatten met behulp van de [AWS eenvoudige maandelijkse berekening](http://calculator.s3.amazonaws.com/index.html) (in het Engels) op de AWS-website. U kunt ook on-premises vergelijken met de cloud met behulp van de [AWS berekening van totale eigendomskosten](https://aws.amazon.com/tco-calculator/) (in het Engels) op de AWS-website.

Om de gebruikskosten continu te kunnen bewaken en beheren, kunt u Amazon CloudWatch gebruiken. Deze tool waarschuwt u wanneer uw maandelijkse AWS-kosten de vooraf ingestelde bestedingsdrempel bereiken. Zie [Houd uw geschatte kosten in de gaten met Cloudwatch](http://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/gs_monitor_estimated_charges_with_cloudwatch.html) (in het Engels) in de _Amazon CloudWatch-gebruikershandleiding_ op de AWS-website.