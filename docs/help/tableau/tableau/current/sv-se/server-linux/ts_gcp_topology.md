---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f1c81088b9362a70893094ea0a3324d1d41a152d96f84e27de26a7174218b7c8
title: Tableau Server på Google Cloud-plattformens topologi
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/ts_gcp_topology.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/ts_gcp_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fde56e200828d39c0883565e60cd318e85c295a1df0071a50303f67c67852bbe
description: Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Server på Google Cloud-plattformens topologi

## Detta är arkiverat innehåll

Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre.

Det senaste innehållet om Tableau Server-driftsättningar finns i avsnittet [Driftsätta](https://help.tableau.com/current/server-linux/sv-se/install.htm) i hjälpen för Tableau Server.

För de kunder som kommer åt det rekommenderar vi Tableau Cloud. Mer information finns i:

- [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm)
- [Provversion av Tableau Cloud för administratörer](https://help.tableau.com/current/server-linux/sv-se/install.htm)
- [Tableau Cloud: Kom igång för administratörer](https://www.tableau.com/sv-se/learn/get-started/online-admin)

## Introduktion

När du driftsätter Tableau Server på Google Cloud-plattformen kan du välja nivå och djup för integrationen mellan Tableau Desktop och Tableau Server på dina virtuella datorer (VM) från Google Compute Engine (GCE). Du kan använda Tableau Desktop och dess förmåga att extrahera data från dina datakällor som en brygga mellan dina data och Tableau Server. Baserat på dina behov, eller om du redan har mycket data i Google Cloud-plattformen, kan du istället välja att utnyttja hela tjänsteutbudet på Google Cloud tillsammans med Tableau Server. Följande diagram visar integrering av datakällor med Tableau Desktop och Tableau Server.

![Ett diagram över processen för dataomvandling från rådata till användaråtkomst via Tableau Desktop och en molnbaserad virtuell dator.](/tableau/current/sv-se/server-linux/sv-se/Img/tableau_cloud_topology.png)

I följande diagram finns all din data på Google Cloud-plattformen. Du kan analysera både strukturerade och ostrukturerade data hanterade på ett säkert och skalbart sätt. Du kan använda data som endast finns på Google Cloud-plattformen, ohanterad data som finns utanför Google Cloud eller en kombination av båda. Den här flexibiliteten ökar din organisations förmåga att stödja en flytt till molnet från lokala data eftersom bägge typer av data stöds i lika stor utsträckning.

![Ett diagram som visar processen för datainsamling, lagring, analys och visualisering med data från Google.](/tableau/current/sv-se/server-linux/sv-se/Img/tableau_google_data_sources.png)