---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f29af20f7da9d3f770fa2f494cbf869925ac6892db03bbe82b1813989e98d8c7
title: Uitgaande privéverbinding voor Snowflake
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/private_connect_setup_aws_snowflake.md
canonical_url: https://help.tableau.com/current/online/nl-nl/private_connect_setup_aws_snowflake.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ffd29b1e14605f06cb55a27730d640d047f71c21784e2ec1d7675f34d1179ab3
description: Set up a private connection for Snowflake in Tableau Cloud.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Uitgaande privéverbinding voor Snowflake

In dit onderwerp vindt u configuratie-informatie die specifiek geldt voor de dataprovider. Algemene informatie over het instellen van een privéverbinding vindt u in [Uitgaande privéverbinding](https://help.tableau.com/current/online/nl-nl/private_connect_setup_overview.htm). En informatie over het instellen van het Tableau Cloud-eindpunt vindt u in [Uitgaande privéverbinding instellen: Tableau Cloud](https://help.tableau.com/current/online/nl-nl/private_connect_setup_tableau_cloud.htm).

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