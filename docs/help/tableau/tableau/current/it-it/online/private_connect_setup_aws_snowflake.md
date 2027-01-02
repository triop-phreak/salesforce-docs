---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3639d03e9610d613e5aa2dd59bf30e056e93fdcbaa6684fd67623760b4a1d015
title: Private Connect in uscita per Snowflake
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/private_connect_setup_aws_snowflake.md
canonical_url: https://help.tableau.com/current/online/it-it/private_connect_setup_aws_snowflake.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd8ad95218d5ae0e93b92ee5e23cbdd2b31527a3cc6534d10c1a39783d679246
description: Set up a private connection for Snowflake in Tableau Cloud.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Private Connect in uscita per Snowflake

In questo argomento sono trattate informazioni di configurazione specifiche del provider di dati. Per informazioni generali sulla configurazione di una connessione privata, consulta [Private Connect in uscita](https://help.tableau.com/current/online/it-it/private_connect_setup_overview.htm), mentre le informazioni sulla configurazione dell'endpoint di Tableau Cloud sono disponibili in [Configurazione di una connessione privata in uscita: Tableau Cloud](https://help.tableau.com/current/online/it-it/private_connect_setup_tableau_cloud.htm).

## Prerequisiti

- Utilizzi Snowflake Business Critical Edition.
- Il tuo account Snowflake dispone di almeno un warehouse.
- Se utilizzi OAuth, utilizza un provider OAuth esterno anziché Snowflake Oauth. Per maggiori informazioni sull'utilizzo di un provider OAuth esterno con Snowflake, consulta [OAuth esterno per Snowflake.](https://help.tableau.com/current/pro/desktop/it-it/snowflake_oauth_idp.htm)
- Facoltativo, ma pratico: hai accesso a un utente amministratore di account Snowflake per eseguire la [funzione Snowflake SYSTEM$GET\_PRIVATELINK\_CONFIG](https://docs.snowflake.com/en/sql-reference/functions/system_get_privatelink_config). In caso contrario, puoi ottenere le informazioni dall’assistenza Snowflake quando necessario.

## Informazioni di Tableau Cloud per il provider dei dati

Per supportare Snowflake, è richiesto l’IAM ARN per abilitare PrivateLink.

Per ottenere l’IAM ARN:

1. Accedi a Tableau Cloud Manager (TCM).
2. Vai a Impostazioni.
3. Seleziona la scheda Private Connect.
4. Espandi le regioni IAM e ARN.
5. Individua la regione per il tuo sito Tableau Cloud.
6. Nel menu Azioni (...), seleziona Copia IAM ARN.

Dopo avere ottenuto l’IAM ARN apri un caso di assistenza Snowflake. Richiedi l’abilitazione di PrivateLink e fornisci all’assistenza l’IAM ARN da cui consentire le connessioni.

## Informazioni del provider dei dati per Tableau Cloud

In qualità di amministratore di account Snowflake, richiama la [funzione SYSTEM$GET\_PRIVATELINK\_CONFIG](https://docs.snowflake.com/en/sql-reference/functions/system_get_privatelink_config) e dall’output ricava questi valori:

- privatelink-vpce-id
- privatelink-account-url

Se non disponi dell’accesso a un account amministratore di account Snowflake, utilizza il caso di assistenza Snowflake per richiedere i valori di **privatelink-vpce-id** e **privatelink-account-url**.

Dopo aver ottenuto i valori, immettili nella finestra di dialogo Crea connessione privata di Tableau Cloud:

- Immetti il valore di **privatelink-vpce-id** nel campo Nome del servizio endpoint.
- Immetti il valore di **privatelink-account-url** nel campo Indirizzo personalizzato