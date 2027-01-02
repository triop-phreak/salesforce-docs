---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4df58509c553b54f638b7bca929d4e34e1ef14a7b41183c763c3cf4ad8907fdb
title: Tableau Server i en AWS-topologi
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/ts_aws_topology.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/ts_aws_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eecf63df90240baa3069d9dd35b273c9edb5d88892bab487e920dbdcca044ea2
description: Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Server i en AWS-topologi

## Detta är arkiverat innehåll

Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre.

Det senaste innehållet om Tableau Server-driftsättningar finns i avsnittet [Driftsätta](https://help.tableau.com/current/server-linux/sv-se/install.htm) i hjälpen för Tableau Server.

För de kunder som kommer åt det rekommenderar vi Tableau Cloud. Mer information finns i:

- [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm)
- [Provversion av Tableau Cloud för administratörer](https://help.tableau.com/current/server-linux/sv-se/install.htm)
- [Tableau Cloud: Kom igång för administratörer](https://www.tableau.com/sv-se/learn/get-started/online-admin)

## Introduktion

När du driftsätter Tableau Server på AWS kan du välja nivå och djup för integrationen mellan Tableau Desktop och Tableau Server på din Amazon EC2 instans (-er). Du kan använda Tableau Desktop och dess kapacitet att extrahera data från dina datakällor och fungera som en brygga mellan dina data och Tableau Server. Baserat på dina behov, eller om du redan har mycket data i AWS-molnet, kan du istället välja att utnyttja hela utbudet av AWS-tjänster tillsammans med Tableau Server. Följande diagram visar integrering av datakällor med Tableau Desktop och Tableau Server.

![Ett diagram över processen för dataomvandling från rådata till användaråtkomst via Tableau Desktop och en molnbaserad virtuell dator.](/tableau/next/sv-se/server-linux/sv-se/Img/tableau_cloud_topology.png)

I följande diagram finns all din data på AWS. Du kan analysera både strukturerade och ostrukturerade data hanterade på ett säkert och skalbart sätt. Du kan använda data som endast finns på AWS, ohanterad data som finns utanför AWS eller en kombination av båda. Den här flexibiliteten ökar din organisations förmåga att stödja en flytt till molnet från lokala data eftersom bägge typer av data stöds i lika stor utsträckning.

![Ett diagram som visar processen för datainsamling, lagring, analys och visualisering med data från AWS.](/tableau/next/sv-se/server-linux/sv-se/Img/tableau_aws_data_sources.png)