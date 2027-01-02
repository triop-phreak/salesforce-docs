---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd403d270b08f55e8703181dc15e0d66af2279e1c837fb94c7c142711ad4fb79
title: Risorse per gli sviluppatori - API REST
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/prep_conductor_developer_resources.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/prep_conductor_developer_resources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd5eddd33b23bacf0f674aa94bf51895d98542a522a11ca1588571ea3fbdcaca
description: Use Tableau Server REST APIs to automate flow management and integration.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Passa al contenuto principale](#main-content)

# Risorse per gli sviluppatori - API REST

Utilizza le API REST di Tableau Server per automatizzare e integrare Tableau in modo snello nei flussi di lavoro esistenti. L’API REST di Tableau Server consente l’accesso programmatico per lavorare con i propri contenuti, gli utenti, i siti e adesso i flussi. Gestisci il provisioning, le autorizzazioni e la pubblicazione in Tableau Server o Tableau Cloud attraverso HTTP. L’API REST ti consente di accedere alle funzionalità che supportano le origini dati, i progetti, le cartelle di lavoro, gli utenti dei siti, i siti e i flussi. Puoi utilizzare questo accesso per creare applicazioni personalizzate o per programmare interazioni con le risorse del server.

L’API REST di Tableau supporta le funzionalità di flusso seguenti:

Sono stati aggiunti nuovi endpoint di flusso per supportare la pubblicazione, la pianificazione, l’esecuzione su richiesta dei flussi, la gestione delle autorizzazioni, il download dei flussi e altre attività simili. Per un elenco completo di tutti i nuovi endpoint di API REST per i flussi, consulta [Metodi di flusso](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_flow.htm).

Gli [endpoint esistenti](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm) sono stati inoltre aggiornati per supportare la funzionalità di flusso, ad esempio la creazione di nuove pianificazioni per i flussi, la creazione di nuovi siti, l’aggiornamento di siti esistenti e la gestione di autorizzazioni predefinite.

**Nota**: la licenza Data Management è necessaria quando si utilizza l’API REST per eseguire i flussi.