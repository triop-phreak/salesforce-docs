---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ca937b6c74a816e56d3c389f3fd08a55da62daeeb4f57f30a61401e0934340fc
title: Utilizzare le app connesse di Tableau per l’integrazione delle applicazioni
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/connected_apps.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/connected_apps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c6d47fe6df0882a2c0e188d333c97fb2d24d412c3f080aa278538d7fdeb5b82b
description: Use Tableau connected apps to establish trust for embedding content and authorizing REST API access.
---
[Passa al contenuto principale](#main-content)

# Utilizzare le app connesse di Tableau per l’integrazione delle applicazioni

A partire da Tableau Server 2022.1, le app connesse di Tableau consentono un’esperienza di autenticazione semplice e sicura, facilitando una relazione di trust esplicita tra il sito Tableau Server e le applicazioni esterne in cui è incorporato il contenuto di Tableau. , le app connesse di Tableau hanno esteso le proprie funzionalità di supporto dell’autorizzazione dell’API REST. Inoltre, a partire da ottobre 2023, l’autorizzazione dell’API REST tramite le app connesse è rispettata dall’API dei metadati di Tableau. A partire da febbraio 2025, l’autorizzazione dell’API REST tramite le app connesse è rispettata dal servizio VizQL Data di Tableau.

**Nota:** le app connesse di Tableau e le app connesse di Salesforce sono diverse e offrono funzionalità differenti. Attualmente, le app connesse a Tableau sono ottimizzate per incorporare viste e metriche di Tableau nelle applicazioni esterne e utilizzate per autorizzare l’accesso all’API REST di Tableau. A ottobre 2023 Tableau ha ritirato la possibilità di incorporare le metriche in Tableau Cloud e Tableau Server versione 2023.3.

Esistono due tipi di app connesse che puoi configurare: trust diretto o trust OAuth 2.0.

### Trust diretto

Usando il _trust diretto_ , puoi:

- Limitare l’accesso ai contenuti che possono essere incorporati e alle posizioni in cui tali contenuti possono essere incorporati
- Offrire agli utenti la possibilità di accedere ai contenuti incorporati utilizzando l’accesso Single Sign-On (SSO) senza dover eseguire l’integrazione con un provider di identità (IdP)
- Offrire agli utenti la possibilità di autenticarsi direttamente dalla tua applicazione esterna
- Autorizzare programmaticamente l’accesso all’API REST di Tableau e all’API dei metadati di Tableau (a partire da Tableau Server di ottobre 2023) per conto degli utenti utilizzando un token Web JSON (JWT)
- Autorizzare programmaticamente l’accesso all’API REST di Tableau e al servizio VizQL Data di Tableau (a partire da Tableau Server di febbraio 2025) per conto degli utenti utilizzando un token Web JSON (JWT)
- Definire l’ambito delle funzionalità dell’API REST di Tableau che gli utenti o le applicazioni possono eseguire
- Abilitare funzionalità aggiuntive come:
    - Appartenenza ai gruppi dinamica tramite asserzioni (a partire da Tableau Server 2024.2)
    - Funzioni per gli attributi utente (a partire da Tableau Server 2025.1)
    - Token esterni per SCIM (a partire da Tableau Server 2025.3)

Per ulteriori informazioni su questo tipo di app connessa, consulta [Configurare le app connesse con un trust diretto](https://help.tableau.com/v0.0/server-linux/it-it/connected_apps_direct.htm) .

### Trust OAuth 2.0

Usando _OAuth 2.0 trust_ , puoi:

- Limitare l’accesso ai contenuti che possono essere incorporati e alle posizioni in cui tali contenuti possono essere incorporati
- Offrire agli utenti la possibilità di accedere ai contenuti incorporati utilizzando l’accesso Single Sign-On (SSO) tramite provider di identità (IdP)
- Fornire l’accesso utilizzando il protocollo standard OAuth 2.0
- Autorizzare programmaticamente l’accesso all’API REST di Tableau e all’API dei metadati (a partire da Tableau Server di ottobre 2023) per conto degli utenti
- Autorizzare programmaticamente l’accesso all’API REST di Tableau e al servizio VizQL Data (a partire da Tableau Server di febbraio 2025) per conto degli utenti
- Definire l’ambito delle funzionalità dell’API REST di Tableau che gli utenti o le applicazioni possono eseguire
- Abilitare funzionalità aggiuntive come:
    - Appartenenza ai gruppi dinamica tramite asserzioni (a partire da Tableau Server 2024.2)
    - Funzioni per gli attributi utente (a partire da Tableau Server 2025.1)
    - Token esterni per SCIM (a partire da Tableau Server 2025.3)

Per maggiori informazioni su questo tipo di app connessa, consulta [Configurare le app connesse con Trust OAuth 2.0](https://help.tableau.com/v0.0/server-linux/it-it/connected_apps_eas.htm).

## Altri articoli in questa sezione