---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f8fb6ff05ae71b75ba876912320d9fb28d11439d301d3458dbd8509a3e75b26d
title: Tableau Server installeren op Amazon Web Services
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/ts_aws_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/ts_aws_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 63bc52ee9aab8ebe0d371d46bc305a8ef8a72989465211058c47f9800fad1eef
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server installeren op Amazon Web Services

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server-linux/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

Voor de klanten die toegang hebben, raden wij Tableau Cloud aan. Zie voor meer details:

- [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm)
- [Tableau Cloud-proefversie voor beheerders](https://help.tableau.com/current/server-linux/nl-nl/install.htm)
- [Tableau Cloud: aan de slag voor beheerders](https://www.tableau.com/nl-nl/learn/get-started/online-admin)

## Inleiding

Wanneer u Tableau Server installeert op een virtuele machine (VM) van Amazon Web Services (AWS) beschikt u nog steeds over de geavanceerde mogelijkheden van Tableau Server in een lokale omgeving. Tableau Server uitvoeren op een VM van AWS is een uitstekende keuze als u de flexibiliteit wilt hebben om op te schalen en uit te breiden zonder dat u een duur serverpark hoeft aan te schaffen en te onderhouden. U kunt Tableau Server bijvoorbeeld configureren voor hoge beschikbaarheid en integratie met alle gangbare bedrijfsapplicaties (bijvoorbeeld Active Directory) waar veel organisaties op vertrouwen.

Zoekt u naar Tableau Server in Windows? Zie [Tableau Server installeren op Amazon Web Services](https://help.tableau.com/current/server/nl-NL/ts_aws_welcome.htm "Opent een onderwerp in een nieuw browsertabblad").

Tableau Server kan profiteren van veel systeemeigen AWS-services:

- [Amazon CloudWatch](https://aws.amazon.com/cloudwatch): monitort de componenten van uw AWS-gebaseerde oplossing.
- [Amazone Route53](https://aws.amazon.com/route53): DNS-webservice voor het verbinden van gebruikersverzoeken met uw AWS-infrastructuur.
- [AWS Certificate Manager](https://aws.amazon.com/certificate-manager): helpt u bij het implementeren van SSL- en TLS-certificaten voor gebruik met AWS.
- [AWS CloudFormation](https://aws.amazon.com/cloudformation): helpt u bij het op een gecontroleerde manier maken en beheren van gerelateerde AWS-bronnen met behulp van vooraf gedefinieerde sjablonen.
- [Elastic Load Balancing](https://aws.amazon.com/elasticloadbalancing):u kunt Elastic Load Balancing gebruiken om Tableau-aanvragen te verdelen over meerdere Tableau-gateways.

Daarnaast kunt u de data die u met Tableau Server gebruikt, opslaan met behulp van een van de volgende AWS-functies. Tableau biedt systeemeigen [dataconnectors](https://help.tableau.com/current/pro/desktop/nl-nl/help.htm#exampleconnections_overview.htm) waarmee u verbinding kunt maken met data in de volgende AWS-databronnen:

- [Amazone Athena](https://help.tableau.com/current/pro/desktop/nl-nl/examples_amazonathena.htm): interactieve queryservice waarmee u data in Amazon S3 kunt analyseren met behulp van SQL.
- [Amazon Aurora for MySQL](https://help.tableau.com/current/pro/desktop/nl-nl/examples_amazonaurora.htm): hoogwaardige MySQL-compatibele database.
- [Amazon EMR Hadoop Hive](https://help.tableau.com/current/pro/desktop/nl-nl/examples_amazonemr.htm): beheerd Hadoop-framework voor het verwerken van grote hoeveelheden data.
- [Amazon Redshift](https://help.tableau.com/current/pro/desktop/nl-nl/examples_amazonredshift.htm): datawarehousingoplossing voor het opslaan en minen van grote hoeveelheden data.
- Amazon Relational Database Service (Amazon RDS): relationele databaseoplossing ondersteunt [Amazon Aurora for MySQL](https://help.tableau.com/current/pro/desktop/nl-nl/examples_amazonaurora.htm), [PostgreSQL](https://help.tableau.com/current/pro/desktop/nl-nl/examples_postgresql.htm), [MySQL](https://help.tableau.com/current/pro/desktop/nl-nl/examples_mysql.htm), [MariaDB](https://help.tableau.com/current/pro/desktop/nl-nl/examples_mariadb.htm), [Oracle](https://help.tableau.com/current/pro/desktop/nl-nl/examples_oracle.htm) en [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/nl-nl/examples_sqlserver.htm).
- Amazon Simple Storage Service (Amazon S3): cloudgebaseerde opslagoplossing.

## Andere artikelen in deze sectie