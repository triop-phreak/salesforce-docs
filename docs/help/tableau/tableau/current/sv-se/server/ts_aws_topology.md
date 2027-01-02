---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb45310a731623f2d27868107e81b344f819041834ff3e54c5eb526472fcac97
title: Tableau Server i en AWS-topologi
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/ts_aws_topology.md
canonical_url: https://help.tableau.com/current/server/sv-se/ts_aws_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 22adb139558bd2034b5886ff279779220734cbfab1e29fb24bc940d797a4a60e
description: Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Server i en AWS-topologi

## Detta är arkiverat innehåll

Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre.

Det senaste innehållet om Tableau Server-driftsättningar finns i avsnittet [Driftsätta](https://help.tableau.com/current/server/sv-se/install.htm) i hjälpen för Tableau Server.

För de kunder som kommer åt det rekommenderar vi Tableau Cloud. Mer information finns i:

- [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm)
- [Provversion av Tableau Cloud för administratörer](https://help.tableau.com/current/server-linux/sv-se/install.htm)
- [Tableau Cloud: Kom igång för administratörer](https://www.tableau.com/sv-se/learn/get-started/online-admin)

## Introduktion

När du driftsätter Tableau Server på AWS kan du välja nivå och djup för integrationen mellan Tableau Desktop och Tableau Server på din Amazon EC2 instans (-er). Du kan använda Tableau Desktop och dess kapacitet att extrahera data från dina datakällor och fungera som en brygga mellan dina data och Tableau Server. Baserat på dina behov, eller om du redan har mycket data i AWS-molnet, kan du istället välja att utnyttja hela utbudet av AWS-tjänster tillsammans med Tableau Server. Följande diagram visar integrering av datakällor med Tableau Desktop och Tableau Server.

![Ett diagram över processen för dataomvandling från rådata till användaråtkomst via Tableau Desktop och en molnbaserad virtuell dator.](/tableau/current/sv-se/server/sv-se/Img/tableau_cloud_topology.png)

I följande diagram finns all din data på AWS. Du kan analysera både strukturerade och ostrukturerade data hanterade på ett säkert och skalbart sätt. Du kan använda data som endast finns på AWS, ohanterad data som finns utanför AWS eller en kombination av båda. Den här flexibiliteten ökar din organisations förmåga att stödja en flytt till molnet från lokala data eftersom bägge typer av data stöds i lika stor utsträckning.

![Ett diagram som visar processen för datainsamling, lagring, analys och visualisering med data från AWS.](/tableau/current/sv-se/server/sv-se/Img/tableau_aws_data_sources.png)