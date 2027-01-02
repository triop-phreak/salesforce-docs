---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9b59e0ebd15ce0955a7312973445fbd9ef1f7f655833035cdc6bbeebc617cc0c
title: Lavorare con metriche e dashboard di Tableau Pulse
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/pulse_dashboard.md
canonical_url: https://help.tableau.com/current/online/it-it/pulse_dashboard.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac8df693f746ba2a0dda28d964caab6e02fd2774ecbbda0b1a7d699f59883ab0
description: Add Tableau Pulse metrics to dashboards and see recommended metrics to create from a dashboard.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Lavorare con metriche e dashboard di Tableau Pulse

Inserisci le metriche di Tableau Pulse nelle dashboard con l'oggetto dashboard Pulse e crea le metriche consigliate in base ai dati utilizzati in una dashboard.

## Aggiungere metriche a una dashboard

Per visualizzare le metriche insieme ad altri contenuti in una dashboard, aggiungere l'oggetto Metrica Pulse. Le metriche disponibili per l'aggiunta a una dashboard sono quelle che si collegano alle stesse origini dati pubblicate utilizzate dalla cartella di lavoro. Per maggiori informazioni sugli oggetti della dashboard, consulta [Aggiungere oggetti della dashboard e impostarne le opzioni](https://help.tableau.com/current/pro/desktop/it-it/dashboards_create.htm#add-dashboard-objects-and-set-their-options).

1. In una dashboard, dalla sezione Oggetti, trascina l'oggetto Metrica Pulse sulla dashboard.
2. Seleziona una definizione di metrica per visualizzare l'elenco delle metriche basate su tale definizione. Se non vengono visualizzate definizioni di metriche, creane una in Tableau Pulse.
3. Seleziona una metrica.
4. Per la visualizzazione della metrica, scegli se visualizzare la scheda completa o una scheda compatta.
5. Per impostare per la metrica lo stesso stile delle schede nella home page di Tableau Pulse, attiva Utilizza lo stile Tableau Pulse. Lo stile Tableau Pulse aggiunge angoli arrotondati e un bordo rialzato. Senza questa opzione di stile, le metriche in una dashboard sono simili ad altri oggetti dashboard senza bordo.
6. Per fare in modo che la metrica venga filtrata quando gli utenti selezionano i filtri della dashboard, attiva Rispondi alla selezione filtro. Per capire quali filtri si applicano alle metriche di Pulse, consulta [Impatto dei filtri della dashboard sulle metriche di Pulse](#filters).
7. Per collegare la scheda della metrica alla pagina di esplorazione delle informazioni dettagliate di Tableau Pulse, attiva Collega a Tableau Pulse. Il collegamento viene aperto in una nuova scheda.
8. Seleziona Aggiungi alla dashboard.

Dopo aver aggiunto un oggetto Metrica di Pulse, puoi modificare la metrica o regolare le impostazioni selezionando Configura dal menu contestuale dell'oggetto.

![Menu contestuale dell'oggetto dashboard](/tableau/current/it-it/online/it-it/Img/pulse_dashboard_object_configure.png)

### Impatto dei filtri della dashboard sulle metriche di Pulse

Affinché una metrica di Pulse risponda a un filtro della dashboard, il filtro deve soddisfare determinate condizioni.

- Il filtro proviene dalla stessa origine dati a cui si connette la definizione di metrica.
- Il filtro è un filtro della metrica regolabile nella definizione di metrica.
- Il filtro è una dimensione. I filtri temporali e della misura di una dashboard non filtrano le metriche di Pulse.
- Il filtro viene applicato tramite un filtro esposto (consulta [Visualizzare i filtri interattivi nella vista](https://help.tableau.com/current/pro/desktop/it-it/filtering.htm#ShowFilter)) oppure selezionando Mantieni solo o Escludi in un indicatore o in un’intestazione (consulta [Selezionare per mantenere o escludere punti dati nella vista](https://help.tableau.com/current/pro/desktop/it-it/filtering.htm#SelectData)). Le azioni di filtro che inviano informazioni tra i fogli (consulta [Azioni di filtro](https://help.tableau.com/current/pro/desktop/it-it/actions_filter.htm)) non filtrano le metriche di Pulse.

Se sono presenti più filtri per la stessa dimensione in una dashboard, le metriche di Pulse rispondono alla combinazione di filtri in base a queste regole.

- Se l’insieme di filtri prevede sia l’inclusione che l’esclusione di valori, alla metrica si applica l’insieme combinato dei valori selezionati. Pertanto, se il filtro 1 include i valori A e B e il filtro 2 include i valori B e C, alla metrica vengono applicati i filtri per A, B e C.
- Se il filtro 1 include un insieme di valori e il filtro 2 esclude lo stesso insieme di valori, i filtri si annullano e alla metrica non viene applicato alcun filtro.
- Se il filtro 1 include valori ed il filtro 2 esclude valori ma i valori non sono uguali, alla metrica vengono applicati i valori che non si annullano. Pertanto, se il filtro 1 include A, B e C e il filtro 2 esclude A e B, l’unico valore incluso è C.
- Se sono selezionati tutti i valori per il filtro 1, da includere o escludere, questo viene considerato come se non venisse applicato nessun filtro. Pertanto, alla metrica si applica solo il filtro 2, in cui sono state effettuate selezioni.

## Visualizzare le metriche consigliate per una dashboard

Per iniziare a generare una definizione di metrica, puoi crearne una dall’elenco di metriche consigliate mostrato per le dashboard.

1. Durante la visualizzazione della dashboard da cui desideri creare una definizione di metrica, seleziona il pulsante Guida ai dati nella barra degli strumenti.
2. Nella dashboard seleziona la visualizzazione con i dati che desideri utilizzare.
    
    La Guida ai dati mostra le metriche consigliate per questa visualizzazione. A seconda del livello di adeguatezza dei dati della visualizzazione ai requisiti di una metrica, è possibile che le metriche consigliate non vengano mostrate. Se la Guida ai dati non è in grado di consigliare una metrica completa, potrebbe mostrare le misure o le dimensioni suggerite oppure l’origine dati primaria utilizzata per la connessione.  
      
    ![Riquadro Guida ai dati con le metriche consigliate](/tableau/current/it-it/online/it-it/Img/pulse_data_guide_bootstrapping.png)
3. Seleziona un elemento consigliato per configurarlo in Tableau Pulse.
4. L’elemento consigliato è precompilato nell’editor delle definizioni di Tableau Pulse. Per completare l’impostazione della definizione, consulta [Configurare la definizione di base](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#create).