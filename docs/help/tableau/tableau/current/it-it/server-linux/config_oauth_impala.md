---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a72415d1c8368df079ee3efdd20c0ebd536e83944b80100d683e6fda845d462c
title: Configurare OAuth esterno per Impala
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/config_oauth_impala.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/config_oauth_impala.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 46b935b4a0dacd3a43eb2102ce1643f2905ec54d280ded27ccca86dc6af9dc72
description: Configure external OAuth 2.0/OIDC identity federation for Impala in Tableau.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Configurare OAuth esterno per Impala

A partire da Tableau 2025.3 per Tableau Desktop e Tableau Server e Tableau 2026.1 per Tableau Cloud, puoi utilizzare OAuth 2.0/OIDC per federare l’identità da un provider di identità esterno a Impala.

A seconda del provider di identità, sono necessari diversi passaggi per configurare l’integrazione.Questa è una panoramica generale.

## Configurare l’IdP in Impala

Per informazioni sulla configurazione dell’IdP in Impala, consulta l’articolo sulla [configurazione dell’autenticazione OAuth](https://docs.cloudera.com/cdp-private-cloud-base/7.1.9/impala-secure/topics/impala-oauth.html "Collegamento alla documentazione di Cloudera relativa alla configurazione di OAuth in Impala") nella documentazione di Cloudera.

## Configurare l’IdP

1. Crea nell’IdP i client OAuth per Tableau Desktop e Tableau Server o Tableau Cloud.Il client Tableau Desktop deve abilitare [`PKCE`](https://auth0.com/docs/get-started/authentication-and-authorization-flow/authorization-code-flow-with-pkce) e utilizzare reindirizzamenti `http://localhost`.
2. Crea i file di configurazione OAuth di Tableau.Per maggiori dettagli su come fare, consulta [Configurazione e utilizzo di OAuth](https://tableau.github.io/connector-plugin-sdk/docs/oauth) su [GitHub](https://tableau.github.io/connector-plugin-sdk/docs/oauth "Documentazione di OAuth su GitHub") e gli esempi disponibili [qui](https://github.com/tableau/connector-plugin-sdk/tree/master/samples/components/oauth "Esempi di OAuth su GitHub.").Siamo lieti di ricevere esempi per altri IdP.
    
    1. Assicurati di anteporre il prefisso “`custom_`” agli ID di configurazione OAuth di Tableau.
        
        **Nota:** gli ID di configurazione OAuth prevedono un limite massimo di 36 caratteri.ID più lunghi potrebbero non generare un errore, ma non funzioneranno.
    2. Se il tuo IdP supporta la porta localhost dinamica, disabilita `OAUTH_CAP_FIXED_PORT_IN_CALLBACK_URL`.Se il tuo IdP non la supporta, assicurati di aggiungere diversi URL di callback localhost all’elenco consentiti nel file di configurazione e nell’IdP.
3. Installa i nuovi file di configurazione Tableau OAuth nella cartella `OAuthConfigs` associata a ciascuna applicazione sugli host desktop (Tableau Desktop, Tableau Prep Builder, Tableau Bridge) e su ciascun sito Tableau Server e Tableau Cloud che utilizzerà OAuth tramite la pagina Impostazioni sito.Per maggiori dettagli, consulta [Configurazioni OAuth personalizzate in Tableau Desktop](https://tableau.github.io/connector-plugin-sdk/docs/oauth#custom-oauth-configs-on-desktop) e [Client OAuth a livello di sito](https://tableau.github.io/connector-plugin-sdk/docs/oauth#site-level-oauth-clients) (in inglese).

## Connettersi a Impala

L’utente deve selezionare Accesso con OAuth e selezionare il provider OAuth installato in precedenza.

![](/tableau/current/it-it/server-linux/it-it/Img/impala_oauth_connect.png)