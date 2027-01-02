---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e1be89e7be502bf3a0ada6479ccc1b5b0bc3f0c4778ad431b8f3cbc93be3ba2b
title: Configurare l’integrazione di Einstein Discovery
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/config_einstein_extensions.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/config_einstein_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b8ca5a992847177d5b47411ce8e2734e2927dcfdbe73e88a2c5586acc48a1306
description: Configure Einstein Discovery integration for dashboards, analytics, and Prep flows in Tableau Cloud.
---
[Passa al contenuto principale](#main-content)

# Configurare l’integrazione di Einstein Discovery

A partire dalla versione 2021.1.0, Tableau Server supporta l’integrazione con Einstein Discovery, che rende disponibili le previsioni di Einstein Discovery per gli autori e gli utenti Viewer di cartelle di lavoro e dashboard. A partire dalla versione 2021.2.0, le previsioni di Einstein Discovery sono disponibili anche durante la creazione di flussi sul Web.

Einstein Discovery in Tableau è basato su [salesforce.com](http://salesforce.com/). Consulta il tuo contratto con [salesforce.com](http://salesforce.com/) per i termini applicabili.

Per integrare Einstein Discovery con Tableau Server, sono necessari diversi passaggi di configurazione, alcuni dei quali in Tableau Server e altri nell’organizzazione Salesforce che esegue Einstein Discovery. In questa panoramica vengono descritti questi passaggi per le estensioni di dashboard, le estensioni di analisi e le estensioni di Tableau Prep e vengono forniti collegamenti ad argomenti specifici con le procedure per il completamento della configurazione del server.

Per informazioni dettagliate sull’utilizzo delle previsioni di Einstein Discovery in Tableau, inclusi i requisiti per le licenze e le autorizzazioni, consulta [Integrare le previsioni di Einstein Discovery in Tableau](https://help.tableau.com/current/pro/desktop/it-it/einstein_discovery_predictions.htm) nella Guida di Tableau Desktop e Web authoring. Per informazioni sull’aggiunta di previsioni nei flussi, consulta [Aggiungere le previsioni di Einstein Discovery al flusso](https://help.tableau.com/current/prep/it-it/prep_predictions.htm).

## Estensioni di dashboard Einstein Discovery

L’estensione di dashboard Einstein Discovery consente agli autori delle cartelle di lavoro di rendere disponibili previsioni in tempo reale in Tableau. L’estensione di dashboard fornisce previsioni in modo interattivo, su richiesta, utilizzando i dati di origine in una cartella di lavoro di Tableau e un modello basato su Einstein Discovery distribuito in Salesforce.

Per configurare Tableau Server per l’estensione di dashboard Einstein Discovery, è necessario eseguire queste operazioni:

1. In Tableau Server:
    1. Abilita i token OAuth salvati per le connessioni dati e le estensioni in Tableau Server. [Consentire token di accesso salvati](https://help.tableau.com/current/server-linux/it-it/allow_saved_tokens.htm)
    2. Abilita le estensioni di dashboard per il server. Consulta [Gestire le estensioni di dashboard e di visualizzazione in Tableau Server](https://help.tableau.com/current/server-linux/it-it/dashboard_extensions_server.htm)
2. In Salesforce, nell’organizzazione che esegue Einstein Discovery:
    1. [Configurare CORS in Salesforce.com per l’integrazione di Einstein Discovery in Tableau Server](https://help.tableau.com/current/server-linux/it-it/config_cors_sfdc.htm).
    2. In Salesforce, nell’organizzazione che esegue Tableau CRM, crea un’app connessa. Consulta [Fase 1. Configurare l’integrazione app in Salesforce](https://help.tableau.com/current/server-linux/it-it/config_oauth_sfdc.htm#createSF-connectedApp).
3. In Tableau Server configura il server per le credenziali OAuth salvate di Salesforce utilizzando le informazioni dell’app connessa. [Fase 2. Configurare Tableau Server per OAuth di Salesforce.com](https://help.tableau.com/current/server-linux/it-it/config_oauth_sfdc.htm#configServerSF-SavedOAuth)

## Estensioni di analisi Einstein Discovery

L’estensione di analisi Einstein Discovery offre agli utenti la possibilità di incorporare previsioni direttamente nei campi calcolati di Tableau. Uno script di calcolo tabella richiede le previsioni a un modello distribuito in Salesforce, trasmettendo l’ID della previsione associato e i dati di input richiesti dal modello. Utilizza Model Manager in Salesforce per generare automaticamente uno script di calcolo tabella di Tableau e quindi incollalo in un campo calcolato da utilizzare in una cartella di lavoro di Tableau.

Per configurare Tableau Server per l’estensione di analisi Einstein Discovery, è necessario eseguire queste operazioni:

1. In Tableau Server:
    1. Abilita i token OAuth salvati per le connessioni dati e le estensioni in Tableau Server. [Consentire token di accesso salvati](https://help.tableau.com/current/server-linux/it-it/allow_saved_tokens.htm)
    2. Abilita le estensioni di analisi per il server e configura un tipo di connessione. Consulta [Configurare le connessioni con le estensioni di analisi](https://help.tableau.com/current/server-linux/it-it/config_r_tabpy.htm)
2. In Salesforce, nell’organizzazione che esegue Einstein Discovery, crea un’app connessa. Consulta [Fase 1. Configurare l’integrazione app in Salesforce](https://help.tableau.com/current/server-linux/it-it/config_oauth_sfdc.htm#createSF-connectedApp).
3. In Tableau Server configura il server per le credenziali OAuth salvate di Salesforce utilizzando le informazioni dell’app connessa. [Fase 2. Configurare Tableau Server per OAuth di Salesforce.com](https://help.tableau.com/current/server-linux/it-it/config_oauth_sfdc.htm#configServerSF-SavedOAuth)

## Estensioni di Tableau Prep Einstein Discovery

_Supportate in Tableau Server e Tableau Cloud a partire dalla versione 2021.2.0_

L’estensione di Tableau Prep Einstein Discovery consente agli utenti di incorporare le previsioni Einstein direttamente nei loro flussi durante la creazione dei flussi sul web.

Per configurare Tableau Server o Tableau Cloud per l’estensione di Tableau Prep Einstein Discovery, è necessario eseguire queste operazioni:

1. In Tableau Server:
    1. Abilita i token OAuth salvati per le connessioni dati e le estensioni in Tableau Server. Consulta [Consentire token di accesso salvati](https://help.tableau.com/current/server-linux/it-it/allow_saved_tokens.htm)
    2. Abilita le estensioni di Tableau Prep per il server. Consulta [Abilitare le estensioni di Tableau Prep](https://help.tableau.com/current/server-linux/it-it/web_author_flows.htm#prep_extensions).
2. In Salesforce, nell’organizzazione che esegue Einstein Discovery, crea un’app connessa. Consulta [Fase 1. Configurare l’integrazione app in Salesforce](https://help.tableau.com/current/server-linux/it-it/config_oauth_sfdc.htm#createSF-connectedApp).
3. In Tableau Server configura il server per le credenziali OAuth salvate di Salesforce utilizzando le informazioni dell’app connessa. [Fase 2. Configurare Tableau Server per OAuth di Salesforce.com](https://help.tableau.com/current/server-linux/it-it/config_oauth_sfdc.htm#configServerSF-SavedOAuth)

## Altri articoli in questa sezione