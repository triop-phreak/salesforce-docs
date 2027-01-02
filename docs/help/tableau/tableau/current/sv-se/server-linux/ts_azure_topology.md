---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 00a0219bc32e9eb049d4924b1656b6b6c8dd8068d4e4accb430058b56095489a
title: Tableau Server i en Microsoft Azure-topologi
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/ts_azure_topology.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/ts_azure_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5d28712c553e0af32cb8439bfd095b02833f20d352b023f8cdae34b9ead5bdb4
description: Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Server i en Microsoft Azure-topologi

## Detta är arkiverat innehåll

Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre.

Det senaste innehållet om Tableau Server-driftsättningar finns i avsnittet [Driftsätta](https://help.tableau.com/current/server-linux/sv-se/install.htm) i hjälpen för Tableau Server.

För de kunder som kommer åt det rekommenderar vi Tableau Cloud. Mer information finns i:

- [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm)
- [Provversion av Tableau Cloud för administratörer](https://help.tableau.com/current/server-linux/sv-se/install.htm)
- [Tableau Cloud: Kom igång för administratörer](https://www.tableau.com/sv-se/learn/get-started/online-admin)

## Introduktion

När du driftsätter Tableau Server på Microsoft Azure kan du välja nivå och djup för integrationen mellan Tableau Desktop och Tableau Server på dina virtuella datorer (VM) på Microsoft Azure. Du kan använda Tableau Desktop och dess kapacitet att extrahera data från dina datakällor och fungera som en brygga mellan dina data och Tableau Server. Baserat på dina behov, eller om du redan har mycket data i Microsoft Azure, kan du istället välja att utnyttja hela utbudet på Microsoft Azure-tjänster tillsammans med Tableau Server. Följande diagram visar integrering av datakällor med Tableau Desktop och Tableau Server.

![Ett diagram över processen för dataomvandling från rådata till användaråtkomst via Tableau Desktop och en molnbaserad virtuell dator.](/tableau/current/sv-se/server-linux/sv-se/Img/tableau_cloud_topology.png)

I följande diagram finns all din data på Microsoft Azure. Du kan analysera både strukturerade och ostrukturerade data hanterade på ett säkert och skalbart sätt. Du kan använda data som endast finns på Microsoft Azure, ohanterad data som finns utanför Microsoft Azure eller en kombination av båda. Den här flexibiliteten ökar din organisations förmåga att stödja en flytt till molnet från lokala data eftersom bägge typer av data stöds i lika stor utsträckning.

![Ett diagram som visar processen för datainsamling, lagring, analys och visualisering med data från Azure.](/tableau/current/sv-se/server-linux/sv-se/Img/tableau_azure_data_sources.png)