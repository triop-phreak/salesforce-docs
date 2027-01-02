---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c4e313a59b6ab213da3a4de1060bf9e948545876cbee1f906a73d10ae1a28f6
title: Tableau Server installeren op de Alibaba Cloud
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/ts_alibaba_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/ts_alibaba_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f7cb9a5e30454a42d13d170db1a917d5fb4c7cbec45ab2299808b3a26380592a
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server installeren op de Alibaba Cloud

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server-linux/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

Voor de klanten die toegang hebben, raden wij Tableau Cloud aan. Zie voor meer details:

- [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm)
- [Tableau Cloud-proefversie voor beheerders](https://help.tableau.com/current/server-linux/nl-nl/install.htm)
- [Tableau Cloud: aan de slag voor beheerders](https://www.tableau.com/nl-nl/learn/get-started/online-admin)

## Inleiding

Wanneer u Tableau Server installeert op een Alibaba Cloud Elastic Compute Service (ECS)-instantie beschikt u nog steeds over de geavanceerde mogelijkheden van Tableau Server in een lokale omgeving. Tableau Server uitvoeren op een ECS-instantie is een uitstekende keuze als u de flexibiliteit wilt hebben om omhoog te schalen en uit te breiden zonder dat u een duur serverpark hoeft aan te schaffen en te onderhouden. U kunt Tableau Server bijvoorbeeld configureren voor hoge beschikbaarheid en integratie met alle gangbare bedrijfsapplicaties (bijvoorbeeld Active Directory) waar veel organisaties op vertrouwen.

Zoekt u naar Tableau Server in Windows? Zie [Tableau Server installeren op de Alibaba Cloud](https://help.tableau.com/current/server/nl-NL/ts_alibaba_welcome.htm "Opent een onderwerp in een nieuw browsertabblad").

U kunt de data die u met Tableau Server gebruikt, opslaan in de volgende Alibaba-databases:

- [Apsara DB RDS voor Microsoft SQL Server](https://www.alibabacloud.com/product/apsaradb-for-rds-sql-server) (in het Engels) is een on-demand databasehostingservice voor Microsoft SQL Server.
- [Apsara DB RDS voor MySQL](https://www.alibabacloud.com/product/apsaradb-for-rds-mysql) (in het Engels) is een on-demand databasehostingservice voor MySQL.
- [Apsara DB RDS voor PostgreSQL](https://www.alibabacloud.com/product/apsaradb-for-rds-postgresql) (in het Engels) is een on-demand databasehostingservice voor PostgreSQL.

U kunt de volgende systeemeigen [dataconnectors](https://help.tableau.com/current/pro/desktop/nl-nl/help.htm#exampleconnections_overview.htm) gebruiken om verbinding te maken met uw data in de Alibaba-cloud:

- [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/nl-nl/examples_sqlserver.htm): maak verbinding met een Microsoft SQL Server-database.
- [MySQL](https://help.tableau.com/current/pro/desktop/nl-nl/examples_mysql.htm): maak verbinding met een MySQL-database.
- [PostgreSQL](https://help.tableau.com/current/pro/desktop/nl-nl/examples_postgresql.htm): maak verbinding met een PostgreSQL-database.
- [Andere databases (JDBC)](https://help.tableau.com/current/pro/desktop/nl-nl/examples_otherdatabases_jdbc.htm): maak verbinding met een database met behulp van de JDBC-standaard (Java Database Connectivity).
- [Andere databases (ODBC)](https://help.tableau.com/current/pro/desktop/nl-nl/examples_otherdatabases.htm): maak verbinding met een database via de ODBC-standaard (Open Database Connectivity).

## Andere artikelen in deze sectie