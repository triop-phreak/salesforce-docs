---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8039af5f7a7b1bba4a7c7eb89216543b18da73bc710bc370002ba220442b9b42
title: Utgående privat anslutning för Teradata Vantage Cloud
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/private_connect_setup_aws_teradata_cloud.md
canonical_url: https://help.tableau.com/current/online/sv-se/private_connect_setup_aws_teradata_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 06244663c6a95af7f48e194915ecc0645d1f877340ee06edce616f449a723572
description: Set up a private connection for Teradata Vantage Cloud in Tableau Cloud.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Utgående privat anslutning för Teradata Vantage Cloud

> [!WARNING]
> 
> Data Cloud har bytt namn till Data 360 från och med den 14 oktober 2025. Under övergångstiden kan du se hänvisningar till Data Cloud i vårt program och i vår dokumentation. Även om namnet är nytt är funktionaliteten och innehållet oförändrat.

I det här avsnittet beskrivs konfigurationsinformation som är specifik för dataleverantören. Allmän information om hur du konfigurerar en privat anslutning finns i [Utgående privat anslutning](https://help.tableau.com/current/online/sv-se/private_connect_setup_overview.htm) och information om hur du konfigurerar Tableau Cloud-slutpunkten finns i [Konfigurera Utgående privat anslutning: Tableau Cloud](https://help.tableau.com/current/online/sv-se/private_connect_setup_tableau_cloud.htm).

## Förutsättningar

1. Du har tillgång till en Teradata Vantage Cloud-databas.
2. Du kan kontakta en Teradata-administratör.
3. Tableau Cloud-platsen och Teradata Vantage Cloud-databas finns i samma AWS-region. Du hittar en tabell med Tableau Cloud-datacenter och associerade regioner i [IP-adresser för Tableau Cloud](https://help.tableau.com/current/online/sv-se/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).
4. Teradata Cloud-administratören har utfört stegen i följande avsnitt i Teradata-dokumentationen:

- [Konfigurera PrivateLink för AWS](https://docs.teradata.com/r/Lake-Getting-Started-with-VantageCloud-Lake/First-Sign-On-by-Organization-Admin-Create-an-Environment/Step-2-Set-the-Environment-Connection-Type/Set-Up-PrivateLink-for-AWS) (på engelska) (Läs [Tableau Cloud-information för dataleverantören](#Tableau) för att få det kontonummer som ska läggas till i godkännandelistan för konton.)
- [Skapa slutpunkter för AWS](https://docs.teradata.com/r/Lake-Getting-Started-with-VantageCloud-Lake/First-Sign-On-by-Organization-Admin-Create-an-Environment/Step-2-Set-the-Environment-Connection-Type/Set-Up-PrivateLink-for-AWS/Create-Endpoints-for-AWS)

## Tableau Cloud-information för dataleverantören

IAM ARN måste läggas till som ett tillåtet huvudnamn för slutpunktstjänsten i AWS. Teradata-administratören behöver också Tableaus kontonummer för AWS-regionen.

Så här hämtar du IAM ARN:

1. Logga in på Tableau Cloud Manager (TCM).
2. Gå till Inställningar.
3. Välj fliken Privat anslutning.
4. Utöka IAM-regioner och ARN.
5. Lokalisera regionen för din Tableau Cloud-plats.
6. På menyn Åtgärder (...) väljer du Kopiera IAM ARN.

När du har kopierat Tableau Clouds IAM ARN ska du tillåta det som ett tillåtet huvudnamn för slutpunktstjänsten enligt instruktionerna i [Configure an endpoint service](https://docs.aws.amazon.com/vpc/latest/privatelink/configure-endpoint-service.html#add-remove-permissions) (på engelska).

Så här får du tag på kontonumret:

1. Klistra in IAM ARN någonstans där allt visas för dig (till exempel i en textredigerare).
2. Leta upp kontonumret i IAM ARN. Det är siffersträngen i mitten. Exempel:

- ARN: `arn:aws:iam::012345678910:role/tab-private-connect`
- Kontonummer: `012345678910`

Ge kontonumret till Teradata-administratören.

## Dataleverantörsinformation för Tableau Cloud

När Teradata Cloud-administratören har följt stegen i avsnittet Förutsättningar kan de ge dig slutpunktsadressen. Använd slutpunktsadressen som Tjänstnamn för slutpunkt i dialogrutan Skapa privat anslutning i Tableau Cloud.