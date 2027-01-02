---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2b23bdd888c64ffe4e329311934716cfde58f63b490d945523d594bd02f9d591
title: Installera Tableau Server på Alibaba Cloud
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/ts_alibaba_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/ts_alibaba_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db809432e6082826a08e86a8bee221ec09e3b5203d78100cfe033560f953604f
description: Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre
---
[Hoppa till huvudinnehåll](#main-content)

# Installera Tableau Server på Alibaba Cloud

## Detta är arkiverat innehåll

Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre.

Det senaste innehållet om Tableau Server-driftsättningar finns i avsnittet [Driftsätta](https://help.tableau.com/current/server-linux/sv-se/install.htm) i hjälpen för Tableau Server.

För de kunder som kommer åt det rekommenderar vi Tableau Cloud. Mer information finns i:

- [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm)
- [Provversion av Tableau Cloud för administratörer](https://help.tableau.com/current/server-linux/sv-se/install.htm)
- [Tableau Cloud: Kom igång för administratörer](https://www.tableau.com/sv-se/learn/get-started/online-admin)

## Introduktion

När du installerar Tableau Server på en Alibaba Cloud Elastic Compute Service-instans (ECS) så har du fortfarande de avancerade funktionerna från Tableau Server i en lokal miljö. Att köra Tableau Server på en ECS-instans är ett utmärkt val om du vill åt flexibiliteten med att skala upp och skala ut utan att behöva köpa och underhålla en massa dyra servrar. Du kan till exempel konfigurera Tableau Server att vara högt tillgänglig och integreras med alla vanliga företagsprogram (till exempel Active Directory) som många organisationer förlitar sig på.

Letar du efter Tableau Server i Windows? Se [Installera Tableau Server på Alibaba Cloud](https://help.tableau.com/current/server/sv-se/ts_alibaba_welcome.htm "Öppnar avsnittet på en ny webbläsarflik").

Du kan lagra de data du använder med Tableau Server i följande Alibaba-databaser:

- [Apsara DB RDS för Microsoft SQL Server](https://www.alibabacloud.com/product/apsaradb-for-rds-sql-server): En databasvärdtjänst på begäran för Microsoft SQL Server.
- [Apsara DB RDS för MySQL](https://www.alibabacloud.com/product/apsaradb-for-rds-mysql): En databasvärdtjänst på begäran för MySQL.
- [Apsara DB RDS för PostgreSQL](https://www.alibabacloud.com/product/apsaradb-for-rds-postgresql): En databasvärdtjänst på begäran för PostgreSQL.

Du kan använda följande inbyggda [datakopplingar](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#exampleconnections_overview.htm) för att ansluta till dina data i Alibaba-molnet:

- [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/sv-se/examples_sqlserver.htm): Anslut till en Microsoft SQL Server-databas.
- [MySQL](https://help.tableau.com/current/pro/desktop/sv-se/examples_mysql.htm): Anslut till en MySQL-databas.
- [PostgreSQL](https://help.tableau.com/current/pro/desktop/sv-se/examples_postgresql.htm): Anslut till en PostgreSQL-databas.
- [Övriga databaser (JDBC)](https://help.tableau.com/current/pro/desktop/sv-se/examples_otherdatabases_jdbc.htm): Anslut till en databas med hjälp av Java Database Connectivity-standarden (JDBC).
- [Övriga databaser (ODBC)](https://help.tableau.com/current/pro/desktop/sv-se/examples_otherdatabases.htm): Anslut till en databas med hjälp av Open Database Connectivity-standarden (ODBC).

## Andra artiklar i det här avsnittet