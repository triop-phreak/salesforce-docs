---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a8bf72f37275553e88005eeaea224626048a175969cea7443810b6bbd0e15587
title: Configurare Snowflake per l'autenticazione tramite coppia di chiavi
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/snowflake_key_pair_auth.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/snowflake_key_pair_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 541d33972e2791b2606eaf627562d3e241bf9dda38a22734d0015ca71ed8d9be
description: Configure Tableau for Snowflake key-pair authentication.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Configurare Tableau per l’autenticazione tramite coppia di chiavi Snowflake

Per pubblicare cartelle di lavoro o flussi utilizzando origini dati Snowflake protette con autenticazione tramite coppia di chiavi da Tableau Desktop o Tableau Prep a un sito Tableau Cloud o Tableau Server, devi configurare anche tale sito affinché supporti tali credenziali. Ciò comporta l'aggiunta di dettagli di autenticazione nuovi o aggiornati per l'autenticazione tramite coppia di chiavi Snowflake alla sezione Credenziali salvate in Impostazioni account.

**Note**

- Per supportare l’utilizzo dell’autenticazione tramite coppia di chiavi per connettersi a Snowflake, devi installare un driver ODBC da Snowflake (versione 3.4.0 o successiva).
- Per creare le chiavi per questa autenticazione è necessario utilizzare OpenSSL versione 3.x o successiva.
- Ogni istanza di Tableau Desktop che utilizza dati Snowflake protetti dall’autenticazione tramite coppia di chiavi richiederà all’utente di fornire il file chiave durante la connessione ai dati. Per ulteriori informazioni, consulta [Snowflake](https://help.tableau.com/current/pro/desktop/it-it/examples_snowflake.htm).
- Le cartelle di lavoro, le origini dati e i flussi di Prep che contengono l’autenticazione tramite coppia di chiavi devono essere pubblicati su Tableau Cloud o Tableau Server da Tableau Desktop o Tableau Prep Builder.
- L’autenticazione tramite coppia di chiavi non è attualmente supportata per gli elementi seguenti:
    
    - Web authoring di cartelle di lavoro o origini dati, inclusa la modifica di cartelle di lavoro pubblicate o origini dati esistenti sul Web
    - Web authoring di Prep, inclusa la modifica di flussi Prep esistenti sul Web
    - Connessioni virtuali

## Aggiungere dettagli di autenticazione della coppia di chiavi

1. Accedi a Tableau Cloud o Tableau Server e passa alla pagina Impostazioni account.
2. Individua l'area Credenziali salvate per le origini dati nella sezione Sicurezza.
3. Accanto a Snowflake, fai clic su Aggiungi.
4. Nella finestra Aggiungi una nuova credenziale salvata, seleziona Autenticazione tramite coppia di chiavi, quindi fai clic Aggiungi.
5. Nella finestra Aggiungi credenziale di autenticazione tramite coppia di chiavi, immetti il server Snowflake in uso, il ruolo (facoltativo) e il nome utente associato a queste credenziali.
    
    Nota: ruolo e nome utente fanno distinzione tra maiuscole e minuscole e devono corrispondere a quanto salvato in Tableau Cloud o Tableau Server in Impostazioni account > Informazioni coppia di chiavi Snowflake.
6. In File chiave privata, fai clic su Scegli un file e seleziona il file .p8 contenente la tua chiave privata.
7. (Facoltativo) Se alla chiave è associata una password o una passphrase, immettila nel campo Password, quindi fai clic su Aggiungi.

A questo punto, puoi condividere le cartelle di lavoro e i flussi protetti dall’autenticazione tramite coppia di chiavi da Tableau Desktop o Tableau Prep Builder al sito.

## Vedi anche

- [Snowflake](https://help.tableau.com/current/pro/desktop/it-it/examples_snowflake.htm) - Scopri come impostare una connessione a Snowflake per recuperare e analizzare i dati.