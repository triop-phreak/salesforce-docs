---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 74948701d69948acb8496597616c20a6e7ab068aa4ac5305c5c43a395b2718ca
title: Självdriftsätt Tableau Server i Alibaba-molnet i en distribuerad miljö
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/ts_alibaba_multiple_server.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/ts_alibaba_multiple_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b1eb0dd3dad0e67fdf1e110ef39ea41f882f88d4270b33dcd1fdb52161c753e2
description: Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre
---
[Hoppa till huvudinnehåll](#main-content)

# Självdriftsätt Tableau Server i Alibaba-molnet i en distribuerad miljö

## Detta är arkiverat innehåll

Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre.

Det senaste innehållet om Tableau Server-driftsättningar finns i avsnittet [Driftsätta](https://help.tableau.com/current/server-linux/sv-se/install.htm) i hjälpen för Tableau Server.

För de kunder som kommer åt det rekommenderar vi Tableau Cloud. Mer information finns i:

- [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm)
- [Provversion av Tableau Cloud för administratörer](https://help.tableau.com/current/server-linux/sv-se/install.htm)
- [Tableau Cloud: Kom igång för administratörer](https://www.tableau.com/sv-se/learn/get-started/online-admin)

## Introduktion

Du kan köra Tableau Server på två virtuella datorer (VM) i en distribuerad miljö, även kallat ett kluster. Om du däremot vill köra Tableau Server i en högt tillgänglig (HT) distribuerad miljö måste du starta tre eller flera ECS-instanser (Alibaba Cloud Elastic Compute Service-instanser) av samma typ och kapacitet och konfigurera dem som ytterligare noder. Detta scenario förutsätter att du har tre ECS-instanser med Tableau Server installerade på varje instans. En instans är konfigurerad som initial nod och de andra två instanserna är konfigurerade som ytterligare noder.

Använd följande steg för att installera och driftsätta Tableau Server på ett kluster med tre ECS-instanser i en högt tillgänglig och skalbar konfiguration.

## Steg 1: Skapa ett Alibaba Virtual Private Cloud (VPC)

Du måste ha ett befintligt Alibaba Virtual Private Cloud (VPC) med ett privat och ett offentligt undernät över tre olika zoner. Information om hur man planerar och skapar ett anpassat VPC-nätverk med anpassade undernät finns i [Planera och designa en VPC](https://www.alibabacloud.com/help/doc-detail/54095.htm) på Alibabas webbplats.

![Flerzonsarkitektur med offentliga och privata undernät i varje zon.](/tableau/current/sv-se/server-linux/sv-se/Img/ts_alibaba_three_zone.png)

## Steg 2: Driftsätt tre ECS-instanser

Driftsätt tre ECS-instanser av samma typ och kapacitet i det privata undernätet och fördela noderna mellan de tillgängliga zonerna. Välj instanser som uppfyller [systemkraven](https://help.tableau.com/current/server-linux/sv-se/ts_alibaba_virtual_machine_selection.htm) för Tableau Server. Installera Tableau Server på var och en av ECS-instanserna och använd en nod som initial server och de två andra noderna som ytterligare servrar.

Mer information om att installera Tableau Server i en distribuerad Linux-miljö finns i [Distribuerade och högtillgängliga Tableau Server-installationer](https://help.tableau.com/current/server-linux/sv-se/distrib_ha.htm) och [Installera och konfigurera ytterligare noder](https://help.tableau.com/current/server-linux/sv-se/install_additional_nodes.htm).

![Ett nätverksdiagram som visar driftsättningsarkitekturen för en Tableau Server i Alibaba Cloud.](/tableau/current/sv-se/server-linux/sv-se/Img/ts_alibaba_three_zone_primary_worker.png)

## Steg 3: Skapa en Alibaba Server-lastbalanserare för ett Tableau Server-kluster

Läs [Implementera hög tillgänglighet genom att använda en serverlastbalanserare](https://www.alibabacloud.com/help/doc-detail/59331.html) på Alibabas webbplats och följ stegen för att starta en lastbalanserare i ditt Alibaba Virtual Private Cloud (VPC).

1. Skapa och starta en lastbalanserare vänd mot det allmänna Internet. Följ stegen i [Implementera hög tillgänglighet genom att använda en serverlastbalanserare](https://www.alibabacloud.com/help/doc-detail/59331.htm) på Alibabas webbplats.
2. Se till att din ECS-säkerhetsgrupp har konfigurerats för att endast tillåta åtkomst på port 80 eller 443, med källan begränsad till värdar eller värdintervall som har åtkomst till Tableau Server. Mer information om ECS-säkerhetsgrupper finns i [Fall för att konfigurera ECS-säkerhetsgrupper](https://www.alibabacloud.com/help/doc-detail/65408.html) på Alibabas webbplats.
3. Ange ping-sökväg som /.
4. Välj Tableau Server\-instanserna och följ instruktionerna i [Uppnå belastningsutjämning mellan regioner genom Global Traffic Manager](https://www.alibabacloud.com/help/doc-detail/85980.html) på Alibabas webbplats så att belastningsutjämnaren kan balansera trafiken över instanserna i flera zoner.
5. Uppdatera Tableau Server för att använda belastningsutjämnaren. Mer information finns i [Lägga till en belastningsutjämnare](https://help.tableau.com/current/server-linux/sv-se/distrib_lb.htm) i Tableau Server-hjälpen.