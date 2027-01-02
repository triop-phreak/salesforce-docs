---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7e94bb3c79e4bba01f2f7e2b49a975e308b59c7f77266066b75830ca43cda6c1
title: Skala Tableau Server i AWS
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/ts_aws_scaling.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/ts_aws_scaling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: af73caf0c13f744cf42de59979220a3a4b5e64019c7a14754879c922d11e753b
description: Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre
---
[Hoppa till huvudinnehåll](#main-content)

# Skala Tableau Server i AWS

## Detta är arkiverat innehåll

Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre.

Det senaste innehållet om Tableau Server-driftsättningar finns i avsnittet [Driftsätta](https://help.tableau.com/current/server-linux/sv-se/install.htm) i hjälpen för Tableau Server.

För de kunder som kommer åt det rekommenderar vi Tableau Cloud. Mer information finns i:

- [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm)
- [Provversion av Tableau Cloud för administratörer](https://help.tableau.com/current/server-linux/sv-se/install.htm)
- [Tableau Cloud: Kom igång för administratörer](https://www.tableau.com/sv-se/learn/get-started/online-admin)

## Introduktion

Tableau Server är designat för att skala upp med fler CPU-kärnor och mer minne samt skala ut när du lägger till servrar. Den här arkitekturen låter dig maximera användningen av bearbetningsresurser samtidigt som den erbjuder möjligheten att skala på hög nivå.

För att bygga in redundans måste du lägga till ytterligare servrar som hanterar kopior av lagringsplatsen, fillagringen och andra processer. I det här scenariot bör du isolera den initiala servern till en egen nod. Den bör även helst köra så få av serverprocesserna som möjligt.

**Obs!** Även om du kan dela upp en åttakärnig licens på två fyrakärniga processorer rekommenderar vi att du bara skalar i steg om åttakärniga.

## Belastningsutjämning

På AWS distribuerar Elastic Load Balancing (ELB) automatiskt inkommande programtrafik över flera Amazon EC2-instanser i molnet. Den låter dig uppnå högre nivåer av feltolerans i applikationer och erbjuder sömlöst den nödvändiga mängden belastningsutjämning som behövs för att distribuera applikationstrafik.

Du kan använda ELB för att distribuera förfrågningar över flera olika gateways i ett Tableau Server-kluster. På bilden nedan har alla tre noder olika gateways som används för att dirigera förfrågningar till tillgängliga serverprocesser. Till skillnad från processen på lagringsplatsen finns det inga gatewayprocesser som är passiva eller i standby – alla gateways är aktiva. När du lägger till en belastningsutjämnare till ett Tableau Server-kluster tillhör webbadressen, som Tableau Server-användare öppnar, till belastningsutjämnaren och inte till den initiala Tableau Server.

![Ett flödesschema som visar belastningsutjämningsarkitekturen över tre Tableau Server.](/tableau/current/sv-se/server-linux/sv-se/Img/ts_aws_elb.png)

## Hög tillgänglighet

När du har skapat redundans för fillagringen, lagringsplatsen och din gateway genom att lägga till ytterligare noder, kan du även skapa redundans för den initiala Tableau Server. Du kan göra detta genom att skapa en säkerhetskopia av den ursprungliga Tableau Server. Även om säkerhetskopian måste vara licensierad under installationen räknas den inte som en av de tre miljöer som är tillåtna enligt slutanvändaravtalet (EULA) för Tableau.

För att konfigurera för hög tillgänglighet måste du köra ett kluster med reservomkoppling. Om du konfigurerar för hög tillgänglighet kan den initiala Tableau Server köra få eller inga Tableau Server-processer. Se [Hög tillgänglighet](https://help.tableau.com/current/server/sv-se/distrib_ha.htm) i Tableau Server-hjälpen för mer information.