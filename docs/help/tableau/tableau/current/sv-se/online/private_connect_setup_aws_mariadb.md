---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 59c78a46a4f188047839fa62414c0a38979058a4593a4d1eb9256168045385a6
title: Utgående privat anslutning för MariaDB
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/private_connect_setup_aws_mariadb.md
canonical_url: https://help.tableau.com/current/online/sv-se/private_connect_setup_aws_mariadb.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fdb4a43385aad78af8c383e2acf91ab7a9423ed32604327448e42a48041b1295
description: Set up a private connection for MariaDB in Tableau Cloud.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Utgående privat anslutning för MariaDB

> [!WARNING]
> 
> Data Cloud har bytt namn till Data 360 från och med den 14 oktober 2025. Under övergångstiden kan du se hänvisningar till Data Cloud i vårt program och i vår dokumentation. Även om namnet är nytt är funktionaliteten och innehållet oförändrat.

I det här avsnittet beskrivs konfigurationsinformation som är specifik för dataleverantören. Allmän information om hur du konfigurerar en privat anslutning finns i [Utgående privat anslutning](https://help.tableau.com/current/online/sv-se/private_connect_setup_overview.htm) och information om hur du konfigurerar Tableau Cloud-slutpunkten finns i [Konfigurera Utgående privat anslutning: Tableau Cloud](https://help.tableau.com/current/online/sv-se/private_connect_setup_tableau_cloud.htm).

## Förutsättningar

1. Om databasen finns i RDS: [Konfigurera Amazon RDS-miljön](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_SettingUp.html) (på engelska)
2. [Skapa och anslut till en MariaDB-databasinstans (på engelska)](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_GettingStarted.CreatingConnecting.MariaDB.html)
3. [Skapa en belastningsutjämnare för instansen](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html) (på engelska). Om Tableau Cloud-platsen och MariaDB-instansen finns i olika regioner ser du till att belastningsutjämnaren driftsätts i flera AWS-tillgänglighetszoner.
4. [Skapa en VPC-slutpunktstjänst för belastningsutjämnaren för nätverk](https://docs.aws.amazon.com/vpc/latest/privatelink/create-endpoint-service.html) (på engelska). Om Tableau Cloud-platsen och MariaDB-instansen finns i olika regioner ser du till att Tableau Cloud-platsens region finns på slutpunktstjänstens flik Regioner som stöds.

## Tableau Cloud-information för dataleverantören

IAM ARN måste läggas till som ett tillåtet huvudnamn för slutpunktstjänsten i AWS.

Så här hämtar du IAM ARN:

1. Logga in på Tableau Cloud Manager (TCM).
2. Gå till Inställningar.
3. Välj fliken Privat anslutning.
4. Utöka IAM-regioner och ARN.
5. Lokalisera regionen för din Tableau Cloud-plats.
6. På menyn Åtgärder (...) väljer du Kopiera IAM ARN.

När du har kopierat Tableau Clouds IAM ARN ska du tillåta det som ett tillåtet huvudnamn för slutpunktstjänsten enligt instruktionerna i [Configure an endpoint service](https://docs.aws.amazon.com/vpc/latest/privatelink/configure-endpoint-service.html#add-remove-permissions) (på engelska).

## Dataleverantörsinformation för Tableau Cloud

Använd AWS Management Console eller AWS CLI för att hämta det slutpunktstjänstnamn som behövs i Tableau Cloud-dialogrutan Skapa en privat anslutning.

## Alternativt tillvägagångssätt

Som ett alternativ till stegen på hög nivå i Förutsättningar och efterföljande avsnitt kan du läsa blogginlägget [Enhance Agentforce data security with Private Connect for Salesforce Data Cloud and Amazon Redshift – Part 3](https://aws.amazon.com/blogs/big-data/enhance-agentforce-data-security-with-private-connect-for-salesforce-data-cloud-and-amazon-redshift-part-3/) (på engelska) som innehåller information om hur du konfigurerar en privat anslutning mellan Redshift och Salesforce Data Cloud. Justera instruktionerna på det sätt som beskrivs nedan så att de fungerar med MariaDB och Tableau Cloud i stället.

Följ anvisningarna under de här avsnitten i blogginlägget:

- Create a security group for the Network Load Balancer (Skapa en säkerhetsgrupp för belastningsutjämnaren för nätverk)
- Create a target group (Skapa en målgrupp)
- Create a load balancer (Skapa en belastningsutjämnare)

Från avsnittet Create an endpoint service (Skapa en slutpunktstjänst) i blogginlägget:

- I stället för steg 9–12 använder du avsnittet [Tableau Cloud-information för dataleverantören](#private-connect-info-for-data-provider) ovan för att hämta IAM ARN.
- I steg 14 använder du IAM ARN istället för huvudnamns-ID:t när du lägger till tillåtna huvudnamn för slutpunktstjänsten.
- Anteckna slutpunktstjänstens namn i steg 15.
- För steg 17 och senare konfigurerar du den privata anslutningen i Tableau Cloud i enlighet med [Konfigurera en privat anslutning: Tableau Cloud](https://help.tableau.com/current/online/sv-se/private_connect_setup_tableau_cloud.htm).