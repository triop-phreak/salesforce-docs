---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ee0043aa1985e6dae320e554c97b71093f8e544b58e7b599dd6f1159fb52e23c
title: Uitgaande privéverbinding voor Snowflake
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/online/private_connect_setup_aws_snowflake.md
canonical_url: https://help.tableau.com/v0.0/online/nl-nl/private_connect_setup_aws_snowflake.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 08b6432a6b79df4004397d252c7004f522952be716c07d19afdf7c0ea4e89629
description: Set up a private connection for Snowflake in Tableau Cloud.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Uitgaande privéverbinding voor Snowflake

In dit onderwerp vindt u configuratie-informatie die specifiek geldt voor de dataprovider. Algemene informatie over het instellen van een privéverbinding vindt u in [Uitgaande privéverbinding](https://help.tableau.com/v0.0/online/nl-nl/private_connect_setup_overview.htm). En informatie over het instellen van het Tableau Cloud-eindpunt vindt u in [Uitgaande privéverbinding instellen: Tableau Cloud](https://help.tableau.com/v0.0/online/nl-nl/private_connect_setup_tableau_cloud.htm).

## Vereisten

- Uw Snowflake-editie is een Business Critical-editie.
- Uw Snowflake-account heeft minimaal één magazijn.
- Als u OAuth gebruikt, gebruik dan een externe OAuth-provider in plaats van Snowflake OAuth. Zie [Externe OAuth voor Snowflake](https://help.tableau.com/current/pro/desktop/nl-nl/snowflake_oauth_idp.htm) voor meer informatie over het gebruik van een externe OAuth-provider met Snowflake.
- Optioneel, maar handig: u hebt toegang tot een Snowflake-accountbeheerder om de Snowflake-opdracht [SYSTEM$GET\_PRIVATELINK\_CONFIG-functie](https://docs.snowflake.com/en/sql-reference/functions/system_get_privatelink_config) uit te voeren. Als dat niet het geval is, kunt u de informatie opvragen bij de Snowflake-ondersteuning.

## Tableau Cloud-informatie voor de dataprovider

Snowflake-ondersteuning heeft de IAM ARN nodig om PrivateLink in te schakelen.

De IAM ARN verkrijgen:

1. Log in bij Tableau Cloud Manager (TCM).
2. Ga naar Instellingen.
3. Selecteer het tabblad Privéverbinding.
4. Vouw IAM-regio's en ARN's uit.
5. Zoek de regio voor uw Tableau Cloud-site.
6. Selecteer in het menu Acties (...) de optie IAM ARN kopiëren.

Nadat u de IAM ARN hebt gekregen, opent u een Snowflake-ondersteuningscase. Vraag of PrivateLink ingeschakeld kan worden en geef ze de IAM ARN zodat verbindingen mogelijk zijn.

## Informatie over de dataprovider voor Tableau Cloud

Als u Snowflake-accountbeheerder bent, roept u de [SYSTEM$GET\_PRIVATELINK\_CONFIG-functie](https://docs.snowflake.com/en/sql-reference/functions/system_get_privatelink_config) aan en haalt u deze waarden uit de uitvoer:

- privatelink-vpce-id
- privatelink-account-url

Als u geen toegang hebt tot een Snowflake-account voor een accountbeheerder, gebruik dan uw Snowflake-ondersteuningscase en vraag naar de waarden van **privatelink-vpce-id** en **privatelink-account-url**.

Nadat u deze waarden hebt, voert u ze in via het dialoogvenster Privéverbinding maken van Tableau Cloud:

- Voer de waarde in van **privatelink-vpce-id** in het veld Eindpuntservicenaam.
- Voer de waarde in van **privatelink-account-url** in het veld Aangepast adres.