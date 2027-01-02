---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 45bf5d067465298db3ce93ea11f096cebb5c6abc8e294759266be0a56df96a24
title: Ottenere lo stato di gestione degli eventi
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/dm_tools_eventing.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/dm_tools_eventing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8968317f0c4bdaab6686114b5284a3c1481535255a0cf85a0417f17f15930cbe
description: Use the Eventing API to gauge Tableau Catalog (Metadata API) indexing performance.
---
[Passa al contenuto principale](#main-content)

# Ottenere lo stato di gestione degli eventi

Dopo aver abilitato Tableau Catalog (o l’API dei metadati di Tableau) nell’ambiente Tableau Server, è possibile usare l’API di gestione degli eventi per misurare le prestazioni di indicizzazione.

La procedura descritta di seguito deve essere eseguita da un amministratore del server.

## Fase 1: eseguire l’autenticazione tramite l’API REST

Per accedere all’API di gestione degli eventi, è innanzitutto necessario eseguire l’autenticazione in Tableau Server e ottenere un token. Puoi eseguire questa operazione usando l’API REST di Tableau. Per maggiori informazioni, consulta [Accesso e disconnessione (autenticazione)](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_auth.htm) nella Guida dell’API REST.

In alternativa, puoi accedere a Tableau Server tramite le tue credenziali di amministrazione.

## Fase 2: eseguire una richiesta GET

Esegui la seguente richiesta GET o incolla l’URL nel browser:

http://my\_tableau\_server/api/metadata/v1/control/eventing/status

### Valori di stato nella risposta

I valori seguenti vengono restituiti dall’API di gestione degli eventi.

- `contentType` è il tipo di contenuto indicizzato più di recente.
- `queueSize` è il numero di elementi nella coda di indicizzazione. Più grande è la dimensione della coda, maggiore è il tempo necessario per la visualizzazione degli elementi in Catalog o nell’API dei metadati. Se le dimensioni della coda aumentano nel tempo, potrebbe essere necessario regolare la capacità di Gestione processi in background per supportare i contenitori non interattivi e il processo di indicizzazione. Per maggiori informazioni, consulta [Memoria per i contenitori di microservizi non interattivi](https://help.tableau.com/current/server-linux/it-it/dm_catalog_enable.htm#Memory).
- `checkpointCreatedTime` è l’ora dell’ultima registrazione, in UTC, dell’indicizzazione di un elemento. L’API di gestione degli eventi controlla l’ultimo elemento indicizzato ogni cinque minuti.

### Risposta di esempio

La richiesta restituisce testo JSON. Per visualizzare il codice JSON in un formato più leggibile, puoi usare un visualizzatore JSON o un componente aggiuntivo del browser.

{        

   "contentType": "PublishedDatasource",

   "queueSize": 312,

   "checkpointCreatedTime": "2020-07-29T23:50:25.763Z"

}