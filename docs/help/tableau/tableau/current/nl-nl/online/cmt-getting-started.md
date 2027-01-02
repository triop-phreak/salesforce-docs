---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 27dd91bc27ccc358c0850774bcb2e85653a05a3648040675250a890d7e987ece
title: Aan de slag met de Content Migration Tool van Tableau
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/cmt-getting-started.md
canonical_url: https://help.tableau.com/current/online/nl-nl/cmt-getting-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6c411b3b1dbffa981ad79fbbe4196b6d42939e7a38e748d3482aefef5795becc
description: Get started with the Content Migration Tool, including requirements and compatibility.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Aan de slag met de Content Migration Tool van Tableau

Dit artikel helpt u op weg met de Content Migration Tool van Tableau. Het bevat links naar andere artikelen met informatie die u moet voorbereiden voordat u de Content Migration Tool installeert en stappen om een migratieplan te ontwerpen en bestaande installaties te upgraden.

## Vóór de installatie

### Installatievereisten

De Content Migration Tool kan alleen worden geïnstalleerd op Windows-besturingssystemen. Voordat u gaat installeren, moet u verbinding kunnen maken met de bronsite van Tableau (de site vanwaar u migreert) en de bestemmingssite (de site waarnaar u migreert) vanaf de computer waarop Content Migration Tool is geïnstalleerd. Zowel de bron- als de bestemmingssites moeten een geldige [Advanced Management](https://help.tableau.com/current/online/nl-nl/itm_intro.htm)\-licentie hebben. Zie [Content Migration Tool van Tableau installeren](https://help.tableau.com/current/online/nl-nl/cmt-install.htm) voor meer informatie over het installeren en upgraden van Content Migration Tool.

### Compatibiliteit met Tableau Cloud

Content Migration Tool\-versie 2022.2.1 en hoger ondersteunen inhoudsmigratie voor alle Tableau Cloud\-implementaties. Wij raden u aan de meest recente versie van [Tableau Advanced Management](https://www.tableau.com/nl-nl/support/releases/advanced-management) te installeren vanaf de downloadpagina om te profiteren van de nieuwste functies en oplossingen.

### Compatibiliteit met Tableau Server

De Content Migration Tool ondersteunt inhoudsmigratie voor Tableau Server\-versies 2019.3 en hoger.

De tabel vermeldt compatibele versies van Tableau Server op basis van de geïnstalleerde versie van Content Migration Tool.

| CMT-versie | Tableau Server\-versie |
| --- | --- |
| 2025.2x | 2023.3x - 2025.1.x |
| 2025.1x | 2023.3x - 2025.1.x |
| 2024.3x | 2022.3x - 2024.2.x |
| 2024.2x | 2022.3x - 2024.2.x |
| 2024.1x | 2022.1x - 2024.1.x |
| 2023.3.x | 2021.4.x - 2023.3.x |
| 2023.2.x | 2021.3.x - 2023.2.x |
| 2023.1.x | 2021.2.x - 2023.1.x |
| 2022.4.x | 2021.1.x - 2022.4.x |
| 2022.3.x | 2020.4.x - 2022.3.x |
| 2022.2.x | 2020.3.x - 2022.2.x |
| 2022.1.x | 2020.2.x - 2022.1.x |
| 2021.4.x | 2020.1.x - 2021.4.x |
| 2021.3.x | 2019.4.x - 2021.3.x |
| 2021.2.x | 2019.3.x - 2021.2.x |
| 2021.1.x | 2019.3.x - 2021.1.x |
| 2020.4.x | 2019.3.x - 2020.4.x |
| 2020.3.x | 2019.3.x - 2020.3.x |

**Opmerking:** Als u een Tableau Server\-implementatie hebt, kunt u inhoud migreren tussen projecten op een Tableau Server\-installatie en een Tableau Cloud\-site. Beide sites moeten een geldige Advanced Management\-licentie hebben.

### Compatibiliteit met Tableau-inhoud

Content Migration Tool ondersteunt het migreren van werkmappen en gepubliceerde databronnen die zijn opgeslagen in de acht meest recente versies van Tableau. Hoewel u bestaande databronnen kunt migreren, kunnen alleen databronnen die gebruikmaken van de verbindingstypen in de onderstaande tabel tijdens de migratie worden gewijzigd en aangepast. Zie Databrontransformaties in [Migratieplannen: Werkmappen](https://help.tableau.com/current/online/nl-nl/cmt-plan_workbooks.htm) en [Migratieplannen: Gepubliceerde databronnen](https://help.tableau.com/current/online/nl-nl/cmt-plan_datasources.htm) voor meer informatie.

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Actian Matrix</p><p>Actian Vectorwise</p><p>Amazon Athena</p><p>Amazon Aurora</p><p>Amazon EMR</p><p>Amazon Redshift</p><p>Apache Drill</p><p>Aster Database</p><p>Box</p><p>Cloudera Hadoop</p><p>Tekstbestand met scheidingstekens</p><p>EXASOL</p><p>Firebird</p><p>Google Analytics</p><p>Google BigQuery</p><p>Google Cloud SQL</p></td><td><p>Google Drive</p><p>HortonWorks Hadoop Hive</p><p>HP Vertica</p><p>IBM DB2</p><p>IBM Netezza</p><p>Map R Hadoop Hive</p><p>Microsoft Access</p><p>Microsoft Analysis Services</p><p>Microsoft Excel</p><p>Microsoft Excel Direct</p><p>Microsoft OneDrive</p><p>Microsoft SQL Server</p><p>MySQL</p><p>OData</p><p>Oracle</p><p>Oracle Essbase</p></td><td><p>Pivotal Greenplum Database</p><p>PostgreSQL</p><p>Progress OpenEdge</p><p>Salesforce</p><p>SAP HANA</p><p>SAP Sybase ASE</p><p>SAP Sybase IQ</p><p>Snowflake</p><p>Spark SQL</p><p>Statistiekbestand</p><p>Tableau-extract</p><p>Tableau gepubliceerde databron</p><p>Teradata</p><p>Tekstbestand</p><p>Web Data Connector</p><p>Andere databases (ODBC)</p></td></tr></tbody></table>

## Na de installatie

### Beperkingen bij het migreren van inhoud

Zorg ervoor dat u, voordat u begint, de beperkingen begrijpt bij het migreren van inhoud met behulp van Content Migration Tool. Zie [Migratiebeperkingen](https://help.tableau.com/current/online/nl-nl/cmt-migration_limitations.htm) voor meer informatie.

### Een migratieplan maken

Content Migration Tool begeleidt u door het migreren van inhoud tussen projecten op één site, naar een nieuwe site op dezelfde Tableau Server\-instantie en naar sites die op andere Tableau Server\-instanties bestaan. Het plan dat u maakt, kan worden opgeslagen en opnieuw worden gebruikt voor toekomstige migraties. Zie [Overzicht migratieplan](https://help.tableau.com/current/online/nl-nl/cmt-depl_plan_overview.htm) voor meer informatie.