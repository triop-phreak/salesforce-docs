---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4ebb2f95e7abca6e571024c0f9ef41065ba0cfc7cba3d827a90a2cabdebc7f44
title: Installera Tableau Server på Microsoft Azure
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/ts_azure_welcome.md
canonical_url: https://help.tableau.com/current/server/sv-se/ts_azure_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 37ba7f1b61f24fcb58619cdb14c52446a4336418606bfb912ed219024e6014b0
description: Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre
---
[Hoppa till huvudinnehåll](#main-content)

# Installera Tableau Server på Microsoft Azure

## Detta är arkiverat innehåll

Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre.

Det senaste innehållet om Tableau Server-driftsättningar finns i avsnittet [Driftsätta](https://help.tableau.com/current/server/sv-se/install.htm) i hjälpen för Tableau Server.

För de kunder som kommer åt det rekommenderar vi Tableau Cloud. Mer information finns i:

- [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm)
- [Provversion av Tableau Cloud för administratörer](https://help.tableau.com/current/server-linux/sv-se/install.htm)
- [Tableau Cloud: Kom igång för administratörer](https://www.tableau.com/sv-se/learn/get-started/online-admin)

## Introduktion

När du installerar Tableau Server på en virtuell dator i Microsoft Azure har du fortfarande de avancerade funktionerna hos Tableau Server i en lokal miljö. Det är ett utmärkt val att köra Tableau Server på en virtuell dator i Microsoft Azure om du kunna skala upp och ut, utan att behöva köpa och underhålla kostsamma egna servrar. Du kan till exempel konfigurera Tableau Server att vara högt tillgänglig och integreras med alla vanliga företagsprogram (till exempel Active Directory) som många organisationer förlitar sig på.

Letar du efter Tableau Server i Linux? Se [Installera Tableau Server på Microsoft Azure](https://help.tableau.com/current/server-linux/sv-se/ts_azure_welcome.htm "Öppnar avsnittet på en ny webbläsarflik").

Tableau Server Kan använda många av de inbyggda funktionerna i Azure:

- [Azure SQL-databas](https://docs.microsoft.com/en-us/azure/sql-database/): Relationsdatabas som använder Microsoft SQL Servermotorn.
- [Azure Synapse Analytics](https://docs.microsoft.com/en-us/azure/sql-data-warehouse/): (tidigare Azure SQL Data Warehouse) Molnbaserat distribuerat databassystem som använder MPP (Massively Parallel Processing).
- [Apache Spark på Azure HDInsight](https://docs.microsoft.com/en-us/azure/hdinsight/hdinsight-apache-spark-overview): Paralellbearbetningsram med öppen källkod för analysprogram för stordata.
- [Azure Active Directory](https://docs.microsoft.com/en-us/azure/active-directory/): Molnbaserad katalog- och identitetshanteringstjänst.

Dessutom kan du lagra data som du använder med Tableau Server med hjälp av någon av följande funktioner från Microsoft. Tableau har inbyggda [datakopplingar](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#exampleconnections_overview.htm) som du kan använda till att ansluta till data i följande Microsoft-datakällor:

- [Azure Synapse-analys](https://help.tableau.com/current/pro/desktop/sv-se/examples_azure_sql_dw.htm): Molndatalager för företag.
- [Microsoft Access](https://help.tableau.com/current/pro/desktop/sv-se/examples_access.htm): Relationsdatabashanteringssystem som ingår i Microsoft Office..
- [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/sv-se/examples_msas.htm): Analys-och transaktionsbearbetning online (OLAP) och datautvinningsverktyg i Microsoft SQL Server.
- [Microsoft Excel](https://help.tableau.com/current/pro/desktop/sv-se/examples_excel.htm): Kalkylbladsverktyg som ingår i Microsoft Office.
- [Microsoft PowerPivot](https://help.tableau.com/current/pro/desktop/sv-se/examples_powerpivot.htm): Tillägg i Microsoft Excell som gör att du kan importera data från flera källor i en enda arbetsbok, skapa pivottabeller och pivotdiagram, samt analysera data.
- [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/sv-se/examples_sqlserver.htm): Relationsdatabashanteringssystem som använder Structured Query Language (SQL).

## Andra artiklar i det här avsnittet