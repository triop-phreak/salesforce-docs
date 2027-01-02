---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e2f0cc97c4f0a761a5c9403ae8aea7709a9217f9d1156977cc341f2515975b2e
title: Utgående privat anslutning för Snowflake
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/private_connect_setup_aws_snowflake.md
canonical_url: https://help.tableau.com/current/online/sv-se/private_connect_setup_aws_snowflake.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 995ab910ea5b9fa9fab02115a734323a7abc7d24089ca53187635289a38d8359
description: Set up a private connection for Snowflake in Tableau Cloud.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Utgående privat anslutning för Snowflake

I det här avsnittet beskrivs konfigurationsinformation som är specifik för dataleverantören. Allmän information om hur du konfigurerar en privat anslutning finns i [Utgående privat anslutning](https://help.tableau.com/current/online/sv-se/private_connect_setup_overview.htm) och information om hur du konfigurerar Tableau Cloud-slutpunkten finns i [Konfigurera Utgående privat anslutning: Tableau Cloud](https://help.tableau.com/current/online/sv-se/private_connect_setup_tableau_cloud.htm).

## Förutsättningar

- Din Snowflake-version är Business Critical Edition.
- Ditt Snowflake-konto har minst ett lager.
- Om du använder OAuth använder du en extern OAuth-leverantör i stället för Snowflake OAuth. Mer information om hur du använder en extern OAuth-leverantör med Snowflake finns i [Extern OAuth för Snowflake](https://help.tableau.com/current/pro/desktop/sv-se/snowflake_oauth_idp.htm).
- Valfritt, men praktiskt: Du har åtkomst till en Snowflake-kontoadministratörsanvändare för att köra Snowflake-funktionen [SYSTEM$GET\_PRIVATELINK\_CONFIG](https://docs.snowflake.com/en/sql-reference/functions/system_get_privatelink_config). Om du inte har det kan du få informationen från Snowflake-supporten vid behov.

## Tableau Cloud-information för dataleverantören

Snowflake-supporten behöver IAM ARN för att aktivera PrivateLink.

Så här hämtar du IAM ARN:

1. Logga in på Tableau Cloud Manager (TCM).
2. Gå till Inställningar.
3. Välj fliken Privat anslutning.
4. Utöka IAM-regioner och ARN.
5. Lokalisera regionen för din Tableau Cloud-plats.
6. På menyn Åtgärder (...) väljer du Kopiera IAM ARN.

När du har IAM ARN öppnar du ett Snowflake-supportärende. Be om att PrivateLink ska aktiveras och tillhandahåll IAM ARN för att tillåta anslutningar därifrån.

## Dataleverantörsinformation för Tableau Cloud

Som Snowflake-kontoadministratör anropar du [funktionen SYSTEM$GET\_PRIVATELINK\_CONFIG](https://docs.snowflake.com/en/sql-reference/functions/system_get_privatelink_config) och hämtar följande värden från utdatan:

- privatelink-vpce-id
- privatelink-account-url

Om du inte har åtkomst till ett Snowflake-kontoadministratörskonto använder du ditt Snowflake-supportärende och ber om värdena för **privatelink-vpce-id** och **privatelink-account-url**.

När du har fått värdena anger du dem i Tableau Cloud-dialogrutan Skapa en privat anslutning:

- Ange värdet för **privatelink-vpce-id** i fältet Slutpunktstjänstens namn.
- Ange värdet för **privatelink-account-url** i fältet Anpassad adress.