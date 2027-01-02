---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0b75b1dc8cbab88d56859aac5bcfa25706f70f271e4074edf0d9c9d169a72e7f
title: Installera Tableau Server på Amazon Web Services
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/ts_aws_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/ts_aws_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 15efc4b2c41a61a0fb0bf33768fa8c44b87ce332468658defb09f183b5e8fb9e
description: Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre
---
[Hoppa till huvudinnehåll](#main-content)

# Installera Tableau Server på Amazon Web Services

## Detta är arkiverat innehåll

Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre.

Det senaste innehållet om Tableau Server-driftsättningar finns i avsnittet [Driftsätta](https://help.tableau.com/current/server-linux/sv-se/install.htm) i hjälpen för Tableau Server.

För de kunder som kommer åt det rekommenderar vi Tableau Cloud. Mer information finns i:

- [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm)
- [Provversion av Tableau Cloud för administratörer](https://help.tableau.com/current/server-linux/sv-se/install.htm)
- [Tableau Cloud: Kom igång för administratörer](https://www.tableau.com/sv-se/learn/get-started/online-admin)

## Introduktion

När du installerar Tableau Server på en virtuell dator i Amazon Web Services (AWS) har du fortfarande avancerade funktioner i Tableau Server i en lokal miljö. Det är ett utmärkt val att köra Tableau Server på en virtuell dator i AWS om du vill ha flexibilitet att skala upp och skala ut utan att behöva köpa och underhålla en dyr serverflotta. Du kan till exempel konfigurera Tableau Server att vara högt tillgänglig och integreras med alla vanliga företagsprogram (till exempel Active Directory) som många organisationer förlitar sig på.

Letar du efter Tableau Server i Windows? Se [Installera Tableau Server på Amazon Web Services](https://help.tableau.com/current/server/sv-se/ts_aws_welcome.htm "Öppnar avsnittet på en ny webbläsarflik").

Tableau Server kan använda många inbyggda AWS-tjänster:

- [Amazon CloudWatch](https://aws.amazon.com/cloudwatch): Övervakar komponenterna i din AWS-baserade lösning.
- [Amazon Route53](https://aws.amazon.com/route53): DNS-webbtjänst för anslutning av användarförfrågningar till AWS-infrastrukturen.
- [AWS Certificate Manager](https://aws.amazon.com/certificate-manager): Hjälper dig att distribuera SSL- och TLS-certifikat för användning med AWS.
- [AWS CloudFormation](https://aws.amazon.com/cloudformation): Hjälper dig att skapa och hantera relaterade AWS-resurser på ett kontrollerat sätt med hjälp av fördefinierade mallar.
- [Elastic Load Balancing](https://aws.amazon.com/elasticloadbalancing): Du kan använda Elastic Load Balancing för att sprida Tableau-förfrågningar över flera Tableau-gatewayer.

Dessutom kan du lagra de data du använder med Tableau Server med hjälp av någon av följande AWS-funktioner. Tableau innehåller interna [datakopplingar](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#exampleconnections_overview.htm) som gör att du kan ansluta till data i följande AWS-datakällor:

- [Amazon Athena](https://help.tableau.com/current/pro/desktop/sv-se/examples_amazonathena.htm): Interaktiv frågetjänst som du kan använda för att analysera data i Amazon S3 med hjälp av SQL.
- [Amazon Aurora for MySQL](https://help.tableau.com/current/pro/desktop/sv-se/examples_amazonaurora.htm): MySQL-kompatibel databas med hög prestanda.
- [Amazon EMR Hadoop Hive](https://help.tableau.com/current/pro/desktop/sv-se/examples_amazonemr.htm): Hanterat Hadoop-ramverk för bearbetning av stora datamängder.
- [Amazon Redshift](https://help.tableau.com/current/pro/desktop/sv-se/examples_amazonredshift.htm): Datalagringslösning för lagring och utvinning av stora datamängder.
- Amazon Relational Database Service (Amazon RDS): Relationsdatabaslösning med stöd för [Amazon Aurora för MySQL](https://help.tableau.com/current/pro/desktop/sv-se/examples_amazonaurora.htm), [PostgreSQL](https://help.tableau.com/current/pro/desktop/sv-se/examples_postgresql.htm), [MySQL](https://help.tableau.com/current/pro/desktop/sv-se/examples_mysql.htm), [MariaDB](https://help.tableau.com/current/pro/desktop/sv-se/examples_mariadb.htm), [Oracle](https://help.tableau.com/current/pro/desktop/sv-se/examples_oracle.htm) och [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/sv-se/examples_sqlserver.htm).
- Amazon Simple Storage Service (Amazon S3): Molnbaserad lagringslösning.

## Andra artiklar i det här avsnittet