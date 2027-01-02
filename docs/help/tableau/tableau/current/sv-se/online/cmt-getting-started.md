---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9e6848218bf170ff2dad8762094cc0350c7bb056fc2427a6fef787a900cd8dc7
title: Komma igång med Tableau Content Migration Tool
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/cmt-getting-started.md
canonical_url: https://help.tableau.com/current/online/sv-se/cmt-getting-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e8b65cd7d2ae35fd5bfb313105279752b1b0e2b1254c8377099c3e4f7121e574
description: Get started with the Content Migration Tool, including requirements and compatibility.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Komma igång med Tableau Content Migration Tool

Den här artikeln hjälper dig att komma igång med Tableau Content Migration Tool. Den innehåller länkar till andra artiklar om information som du behöver förbereda innan du installerar Content Migration Tool, samt steg för att utforma en migreringsplan och uppgradera befintliga installationer.

## Före installation

### Installationskrav

Content Migration Tool kan endast installeras på Windows-operativsystem. Innan du installerar måste du kunna ansluta till Tableau-källplatsen (den plats du migrerar från) och målplatsen (den plats du migrerar till) från datorn där Content Migration Tool är installerat. Både käll- och målplatserna måste ha en giltig licens för [Advanced Management](https://help.tableau.com/current/online/sv-se/itm_intro.htm). Mer information om installation och uppgradering av Content Migration Tool finns i [Installera Tableau Content Migration Tool](https://help.tableau.com/current/online/sv-se/cmt-install.htm).

### Kompatibilitet med Tableau Cloud

Content Migration Tool version 2022.2.1 och senare har stöd för innehållsmigrering för alla Tableau Cloud\-driftsättningar. Vi rekommenderar att du installerar den senaste versionen från nedladdningssidan för [Tableau Advanced Management](https://www.tableau.com/sv-se/support/releases/advanced-management) för att ta vara på de senaste funktionerna och korrigeringarna.

### Kompatibilitet med Tableau Server

Content Migration Tool har stöd för innehållsmigrering för Tableau Server version 2019.3 och senare.

Tabellen listar kompatibla versioner av Tableau Server baserat på den installerade versionen av Content Migration Tool.

| CMT-version | Tableau Server\-version |
| --- | --- |
| 2025.2x | 2023.3x–2025.1.x |
| 2025.1x | 2023.3x–2025.1.x |
| 2024.3x | 2022.3x–2024.2.x |
| 2024.2x | 2022.3x–2024.2.x |
| 2024.1x | 2022.1x–2024.1.x |
| 2023.3.x | 2021.4.x–2023.3.x |
| 2023.2.x | 2021.3.x–2023.2.x |
| 2023.1.x | 2021.2.x–2023.1.x |
| 2022.4.x | 2021.1.x – 2022.4.x |
| 2022.3.x | 2020.4.x–2022.3.x |
| 2022.2.x | 2020.3.x–2022.2.x |
| 2022.1.x | 2020.2.x–2022.1.x |
| 2021.4.x | 2020.1.x–2021.4.x |
| 2021.3.x | 2019.4.x–2021.3.x |
| 2021.2.x | 2019.3.x–2021.2.x |
| 2021.1.x | 2019.3.x–2021.1.x |
| 2020.4.x | 2019.3.x–2020.4.x |
| 2020.3.x | 2019.3.x–2020.3.x |

**Obs!** Om du har en Tableau Server\-distribution kan du migrera innehåll mellan projekt på en Tableau Server\-installation och en Tableau Cloud\-plats. Båda platserna måste ha en giltig Advanced Management\-licens.

### Kompatibilitet med Tableau-innehåll

Content Migration Tool har stöd för migrering av arbetsböcker och publicerade datakällor som sparats i de åtta senaste versionerna av Tableau. Medan du kan migrera befintliga datakällor kan endast datakällor som använder anslutningstyperna i tabellen nedan ändras och modifieras under migreringen. Mer information finns i Omvandling av datakällor i [Migreringsplaner: arbetsböcker](https://help.tableau.com/current/online/sv-se/cmt-plan_workbooks.htm) och [Migreringsplaner: publicerade datakällor](https://help.tableau.com/current/online/sv-se/cmt-plan_datasources.htm).

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Actian Matrix</p><p>Actian Vectorwise</p><p>Amazon Athena</p><p>Amazon Aurora</p><p>Amazon EMR</p><p>Amazon Redshift</p><p>Apache Drill</p><p>Aster-databas</p><p>Box</p><p>Cloudera Hadoop</p><p>Avgränsad textfil</p><p>EXASOL</p><p>Firebird</p><p>Google Analytics</p><p>Google BigQuery</p><p>Google Cloud SQL</p></td><td><p>Google Drive</p><p>HortonWorks Hadoop Hive</p><p>HP Vertica</p><p>IBM DB2</p><p>IBM&nbsp;Netezza</p><p>Map R Hadoop Hive</p><p>Microsoft Access</p><p>Microsoft Analysis Services</p><p>Microsoft Excel</p><p>Microsoft Excel Direct</p><p>Microsoft OneDrive</p><p>Microsoft SQL Server</p><p>MySQL</p><p>OData</p><p>Oracle</p><p>Oracle Essbase</p></td><td><p>Pivotal Greenplum-databas</p><p>PostgreSQL</p><p>Progress OpenEdge</p><p>Salesforce</p><p>SAP HANA</p><p>SAP Sybase ASE</p><p>SAP Sybase IQ</p><p>Snowflake</p><p>Spark SQL</p><p>Statistikfil</p><p>Extrakt för Tableau</p><p>Publicerad datakälla för Tableau</p><p>Teradata</p><p>Textfil</p><p>Webbdatakoppling</p><p>Andra databaser (ODBC)</p></td></tr></tbody></table>

## Efter installation

### Begränsningar vid innehållsmigrering

Se till att du förstår begränsningarna innan du migrerar innehåll med Content Migration Tool. Du hittar mer information i [Begränsningar för migrering](https://help.tableau.com/current/online/sv-se/cmt-migration_limitations.htm).

### Skapa en migreringsplan

Content Migration Tool är en vägledning om att migrera innehåll mellan projekt på en enda webbplats, till en ny webbplats på samma Tableau Server\-instans och till platser som finns på olika Tableau Server\-instanser. Planen du skapar kan sparas och användas igen för framtida migreringar. Mer information finns i [Översikt över migreringsplaner](https://help.tableau.com/current/online/sv-se/cmt-depl_plan_overview.htm).