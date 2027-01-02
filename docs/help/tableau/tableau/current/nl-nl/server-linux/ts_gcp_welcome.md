---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1e76110f1d82468bfac397915d601fc4dd62420be2438d4c3a251560d32edf1b
title: Tableau Server installeren op het Google Cloud Platform
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/ts_gcp_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/ts_gcp_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e2831b20ddd80ae48d8dd185398271c327128403b034c72980081daccff5c8bc
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server installeren op het Google Cloud Platform

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server-linux/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

Voor de klanten die toegang hebben, raden wij Tableau Cloud aan. Zie voor meer details:

- [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm)
- [Tableau Cloud-proefversie voor beheerders](https://help.tableau.com/current/server-linux/nl-nl/install.htm)
- [Tableau Cloud: aan de slag voor beheerders](https://www.tableau.com/nl-nl/learn/get-started/online-admin)

## Inleiding

Wanneer u Tableau Server installeert op een VM (virtuele machine) van GCE (Google Compute Engine), beschikt u nog steeds over de geavanceerde mogelijkheden van Tableau Server in een lokale omgeving. U doet er goed aan Tableau Server op een GCE-VM uit te voeren als u de flexibiliteit wilt hebben om op te schalen en uit te breiden zonder dat u een duur serverpark hoeft aan te schaffen en te onderhouden. U kunt Tableau Server bijvoorbeeld configureren voor hoge beschikbaarheid en integratie met alle gangbare bedrijfsapplicaties (bijvoorbeeld Active Directory) waar veel organisaties op vertrouwen.

Zoekt u naar Tableau Server in Windows? Zie [Tableau Server installeren op het Google Cloud Platform](https://help.tableau.com/current/server/nl-nl/ts_gcp_welcome.htm "Opent een onderwerp in een nieuw browsertabblad").

Tableau Server kan profiteren van veel systeemeigen Google Cloud-services:

- [Google Persistent Disk](https://cloud.google.com/persistent-disk/): cloudgebaseerde blokopslag voor VM's (virtuele machines).
- [Google Cloud Storage](https://cloud.google.com/storage/): cloudgebaseerde, uniforme objectopslag voor data-archivering.
- [Google Cloud Dataflow](https://cloud.google.com/dataflow/): cloudgebaseerde service voor stream- en batchdataverwerking.
- [Google Cloud Dataproc](https://cloud.google.com/dataproc/): cloudgebaseerde service voor het uitvoeren van Spark- en Hadoop-clusters.

Daarnaast kunt u de data die u met Tableau Server gebruikt, opslaan met gebruik van een van de volgende Google Cloud-services. Tableau biedt systeemeigen data[connectors](https://help.tableau.com/current/pro/desktop/nl-nl/help.htm#exampleconnections_overview.htm) waarmee u verbinding kunt maken met data in de volgende Google-databronnen:

- [Google Analytics](https://help.tableau.com/current/pro/desktop/nl-NL/examples_googleanalytics.htm): webanalysetool voor het volgen en rapporteren van websiteverkeer.
- [Google BigQuery](https://help.tableau.com/current/pro/desktop/nl-nl/examples_googlebigquery.htm): beheerd bedrijfsdatawarehouse voor analyse.
- [Google Cloud SQL](https://help.tableau.com/current/pro/desktop/nl-NL/examples_googlecloudsql.htm): beheerde SQL-databaseservice.
- [Google Spreadsheets](https://help.tableau.com/current/pro/desktop/nl-NL/examples_googlesheets.htm): spreadsheet inbegrepen in Google Docs.

## Andere artikelen in deze sectie