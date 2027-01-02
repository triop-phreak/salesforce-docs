---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a8ad02ee8e1a84e43de8a6a60472fecb710fd43fec77f0a691804b32cfd9a656
title: Abilitare Tableau Catalog
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/dm_catalog_enable.md
canonical_url: https://help.tableau.com/current/online/it-it/dm_catalog_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fba7a4ff5214b40d6118c3dfbb82b76d6091847db79b521aa7896c40b06df2e1
description: Enable Tableau Catalog to discover and index content and metadata on your site.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Abilitare Tableau Catalog

[Tableau Catalog](https://help.tableau.com/current/online/it-it/dm_catalog_overview.htm) individua e indicizza tutti i contenuti del sito Tableau Cloud o di Tableau Server, tra cui cartelle di lavoro, origini dati, fogli, metriche e flussi.(La funzionalità legacy Metriche è stata ritirata nel febbraio 2024 per Tableau Cloud e in Tableau Server versione 2024.2. Per maggiori informazioni, consulta [Creare metriche e risolverne i problemi (ritirato)](https://help.tableau.com/current/online/it-it/metrics_create.htm).) L’indicizzazione è usata per raccogliere informazioni sul contenuto, o metadati, sullo schema e sulla derivazione del contenuto.Quindi, dai metadati, Catalog identifica tutti i database, i file e le tabelle utilizzati dal contenuto del sito di Tableau Cloud o di Tableau Server.

Catalog è disponibile con la licenza di Data Management.Per maggiori informazioni, consulta [Informazioni su Data Management](https://help.tableau.com/current/online/it-it/dm_overview.htm)

Oltre a Catalog, i metadati sul contenuto sono accessibili sia dall’[API dei metadati di Tableau](https://help.tableau.com/current/api/metadata_api/en-us/index.html) che dall’API REST di Tableau utilizzando i [metodi per i metadati](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_metadata.htm).

## Catalog su Tableau Cloud

Catalog viene abilitato automaticamente se nel tuo sito Tableau Cloud è presente Data Management.

Se disponi di Tableau Cloud Standard ed esegui l’upgrade a un’edizione che include Data Management, un amministratore del sito deve attivare Catalog una volta:

1. Accedi a Tableau Cloud utilizzando le tue credenziali di amministratore.
2. Dal riquadro di navigazione a sinistra, fai clic su Impostazioni.
3. Nella scheda Generale, in Tableau Catalog, seleziona la casella di controllo Attiva Tableau Catalog.

Quando nel tuo sito Tableau Cloud è presente Data Management, i contenuti esistenti nel sito Tableau Cloud vengono indicizzati.Il tempo necessario per indicizzare i tuoi contenuti dipende dalla loro quantità.Dopo che il contenuto è stato inizialmente indicizzato, Catalog monitora i nuovi contenuti pubblicati e altre modifiche alle risorse e continua a indicizzare in background.

Se esegui il downgrade del tuo sito a Standard, Catalog viene disattivato.

## Risoluzione dei problemi relativi a Catalog

Gli utenti potrebbero riscontrare uno dei seguenti problemi durante l’utilizzo di Catalog.

#### Messaggi di superamento del limite di timeout e del limite del nodo

Per garantire che le attività di Catalog che devono restituire numerosi risultati non occupino tutte le risorse di sistema, Catalog implementa sia limiti di timeout che del nodo.

- **Limite di timeout**
    
    Quando le attività in Catalog raggiungono il limite di timeout, verrà visualizzato il seguente messaggio:
    
    "_Visualizzazione di risultati parziali. Limite di tempo per la richiesta scaduto.Riprova più tardi._" o TIME\_LIMIT\_LIMIT\_EXCEEDEDED
- **Limite del nodo**
    
    Quando le attività in Catalog raggiungono il limite del nodo, verrà visualizzato il seguente messaggio:
    
    NODE\_LIMIT\_EXCEEDED