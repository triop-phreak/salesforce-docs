---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7f65e6cb9ceb1faa3995c33841897465de8d9ef1559f879deab340241d88be29
title: OAuth esterno per Snowflake
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/snowflake_oauth_idp.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/snowflake_oauth_idp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3adb6f542dac5adeaadc0c0116844f9edb6fe15842db8bd304bca0566245f4a1
description: Configure external OAuth to federate identity from an IdP to Snowflake.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# OAuth esterno per Snowflake

A partire da Tableau 2024.3, puoi utilizzare OAuth 2.0/OIDC per federare l’identità da un provider di identità esterno a Snowflake.

A seconda del provider di identità, sono necessari diversi passaggi per configurare l’integrazione. Questa panoramica di alto livello intende guidarti nella configurazione, senza fornire i dettagli necessari che troverai nella documentazione del tuo provider di identità. Si presuppone che tu abbia familiarità con la configurazione di OAuth e comprenda i dettagli tecnici richiesti per impostare l'autenticazione con un provider di identità esterno.

## Configurare l'IdP in Snowflake

Per informazioni sulla configurazione dell'IdP, consulta [Panoramica di OAuth esterno](https://docs.snowflake.com/en/user-guide/oauth-ext-overview) nel sistema della Guida di Snowflake.

## Configurare l'IdP in Tableau

1. Crea i client OAuth nell’IdP per Tableau Desktop e per Tableau Cloud o Tableau Server. Il client Desktop abilita [PKCE](https://auth0.com/docs/get-started/authentication-and-authorization-flow/authorization-code-flow-with-pkce)e utilizza reindirizzamenti `http://localhost` .
2. Crea il file di configurazione OAuth di Tableau. Per maggiori dettagli su come fare, consulta [Configurazione e utilizzo di OAuth](https://tableau.github.io/connector-plugin-sdk/docs/oauth) su [github](https://tableau.github.io/connector-plugin-sdk/docs/oauth) e gli esempi [qui](https://github.com/tableau/connector-plugin-sdk/tree/master/samples/components/oauth). Siamo lieti di ricevere ulteriori esempi per altri IdP.
    
    - Assicurati di anteporre il prefisso “custom\_” agli ID di configurazione OAuth di Tableau.
        
        **Nota:** gli ID di configurazione OAuth prevedono un limite massimo di 36 caratteri. ID più lunghi potrebbero non generare un errore, ma non funzioneranno.
    - Se il tuo IdP supporta la porta localhost dinamica, disabilita `OAUTH_CAP_FIXED_PORT_IN_CALLBACK_URL`. Se il tuo IdP non la supporta, assicurati di aggiungere diversi URL di callback localhost all’elenco consentiti nel file di configurazione e nell’IdP.
3. Installa il nuovo file di configurazione di Tableau OAuth nella cartella OAuthConfigs associata a ciascuna applicazione sugli host desktop (Tableau Desktop, Tableau Prep Builder, Tableau Bridge) e su ciascun sito Tableau Server e Tableau Cloud che utilizzerà OAuth tramite la pagina Impostazioni sito. Per maggiori dettagli, consulta [Configurazioni OAuth personalizzate in Tableau Desktop](https://tableau.github.io/connector-plugin-sdk/docs/oauth#custom-oauth-configs-on-desktop) e [Client OAuth a livello di sito](https://tableau.github.io/connector-plugin-sdk/docs/oauth#site-level-oauth-clients) (in inglese).

## Connettersi a Snowflake

Durante la connessione, è necessario selezionare OAuth e scegliere la configurazione OAuth installata in precedenza.

![](/tableau/current/it-it/server-linux/it-it/Img/snowflake_connect_oauth.png)

## Okta

Se si utilizza Okta, è meglio utilizzare un “server di autorizzazione personalizzato” anziché il “server di autorizzazione dell’organizzazione”. I server di autorizzazione personalizzati sono più flessibili. Esiste un server di autorizzazione personalizzato creato per impostazione predefinita, denominato “predefinito”. L’URL di autorizzazione dovrebbe essere simile al seguente:

`https://${yourOktaDomain}/oauth2/{authServerName}/v1/authorize`

![Dashboard di Okta](/tableau/current/it-it/server-linux/it-it/Img/athena_okta.png)