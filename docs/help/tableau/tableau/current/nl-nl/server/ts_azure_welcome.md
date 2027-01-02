---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e3715fdae9b8b6016cb790cb020deaf5da02fd7e8d38ea868d303a74ed61a955
title: Tableau Server installeren op Microsoft Azure
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/ts_azure_welcome.md
canonical_url: https://help.tableau.com/current/server/nl-nl/ts_azure_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 791ce31fbd1d0174919046654ab17572b1e0454548af8e5fd8841fee8b2b18c0
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server installeren op Microsoft Azure

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

Voor de klanten die toegang hebben, raden wij Tableau Cloud aan. Zie voor meer details:

- [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm)
- [Tableau Cloud-proefversie voor beheerders](https://help.tableau.com/current/server-linux/nl-nl/install.htm)
- [Tableau Cloud: aan de slag voor beheerders](https://www.tableau.com/nl-nl/learn/get-started/online-admin)

## Inleiding

Wanneer u Tableau Server installeert op een virtuele machine (VM) van Microsoft Azure beschikt u nog steeds over de geavanceerde mogelijkheden van Tableau Server in een lokale omgeving. Tableau Server uitvoeren op een VM van Microsoft Azure is een uitstekende keuze als u de flexibiliteit wilt hebben om op te schalen en uit te breiden zonder dat u een duur serverpark hoeft aan te schaffen en te onderhouden. U kunt Tableau Server bijvoorbeeld configureren voor hoge beschikbaarheid en integratie met alle gangbare bedrijfsapplicaties (bijvoorbeeld Active Directory) waar veel organisaties op vertrouwen.

Zoekt u naar Tableau Server in Linux? Zie [Tableau Server installeren op Microsoft Azure](https://help.tableau.com/current/server-linux/nl-nl/ts_azure_welcome.htm "Opent een onderwerp in een nieuw browsertabblad").

Tableau Server kan profiteren van veel systeemeigen Azure-functies:

- [Azure SQL-database](https://docs.microsoft.com/nl-nl/azure/sql-database/): relationele database-as-a-service die gebruikmaakt van de Microsoft SQL Server Engine.
- [Azure Synapse Analytics](https://docs.microsoft.com/nl-nl/azure/sql-data-warehouse/): (voorheen Azure SQL Data Warehouse) cloudgebaseerd gedistribueerd databasesysteem op basis van Massively Parallel Processing (MPP).
- [Apache Spark on Azure HDInsight](https://docs.microsoft.com/nl-nl/azure/hdinsight/hdinsight-apache-spark-overview): open-source parallelverwerkingsframework voor big-data-analysetoepassingen.
- [Azure Active Directory](https://docs.microsoft.com/nl-nl/azure/active-directory/): cloudgebaseerde directory- en identiteitsbeheerservice.

Daarnaast kunt u de data die u met Tableau Server gebruikt, opslaan met behulp van een van de volgende Microsoft-functies. Tableau biedt systeemeigen data[connectors](https://help.tableau.com/current/pro/desktop/nl-nl/help.htm#exampleconnections_overview.htm) waarmee u verbinding kunt maken met data in de volgende Microsoft-databronnen:

- [Azure Synapse Analytics](https://help.tableau.com/current/pro/desktop/nl-nl/examples_azure_sql_dw.htm): clouddatawarehouse voor ondernemingen.
- [Microsoft Access](https://help.tableau.com/current/pro/desktop/nl-nl/examples_access.htm): beheersysteem voor relationele databases dat deel uitmaakt van Microsoft Office.
- [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/nl-nl/examples_msas.htm): tool voor online analytische en transactionele verwerking (OLAP) en data-mining in Microsoft SQL Server.
- [Microsoft Excel](https://help.tableau.com/current/pro/desktop/nl-nl/examples_excel.htm): spreadsheet inbegrepen in Microsoft Office.
- [Microsoft PowerPivot](https://help.tableau.com/current/pro/desktop/nl-nl/examples_powerpivot.htm): Microsoft Excel-invoegtoepassing waarmee u data uit meerdere bronnen in één werkmap kunt importeren, draaitabellen en draaigrafieken kunt maken en de data kunt analyseren.
- [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/nl-nl/examples_sqlserver.htm): beheersysteem voor relationele databases dat gebruikmaakt van gestructureerde querytaal (SQL).

## Andere artikelen in deze sectie