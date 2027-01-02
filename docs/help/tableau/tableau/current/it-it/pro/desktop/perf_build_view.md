---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b39690628efbab81c3b1897535c040aed0d4dd7041780cd5713e0434b2d6af41
title: Progettare prestazioni mentre si genera una vista
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/perf_build_view.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/perf_build_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c263ef889c70aee79f57d0b57102e47b9c9d2be75ebe3e9c5f9b19c95aec8b40
description: Design for performance while building a view in Tableau.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Progettare prestazioni mentre si genera una vista

Sei connesso ai tuoi dati e hai creato l’origine dati. Il passaggio successivo consiste nell’iniziare la creazione di una vista in Tableau. Vi sono alcuni aspetti che devi tenere presenti durante la creazione della cartella di lavoro affinché le sue prestazioni risultino più rapide sia nel corso del processo, che successivamente.

## Utilizzare Descrivi campo per conoscere i dati

Anziché trascinare una dimensione sullo spazio righe in modo da poter tenere d’occhio i dati, che richiede che Tableau esegua il rendering dei dati come campi incrociati, ovvero uno dei tipi di visualizzazione più lenti, opta per l’opzione Descrivi campo. Fai clic con il pulsante destro del mouse sul campo nel riquadro Dati per visualizzare una descrizione del tipo di dati come indicato dall’origine dati, nonché un esempio dei valori del membro di dimensione.

## Mantenere le cartelle di lavoro a una dimensione ragionevole

Minore è il numero di fogli di lavoro e origini dati in una cartella di lavoro, più veloce sarà l’esecuzione. Se hai un argomento di grandi dimensioni da esplorare e sei tentato dal riunirlo all’interno di una singola cartella di lavoro, ti invitiamo a ripensarci. Presta attenzione, se la cartella di lavoro inizia a rallentare con l’aggiunta di una nuova vista e di altre query. Se le prestazioni non sono più ottimali man mano che incrementi l’ambito della cartella di lavoro, valuta l’idea di suddividerla in file separati.

## Disattivare gli aggiornamenti automatici

Quando inserisci un campo in uno spazio, Tableau genera la vista eseguendo una query ai dati. Se crei una vista dati densa, le query potrebbero richiedere molto tempo e rallentare notevolmente le prestazioni del sistema. In questo caso, puoi disattivare le query in Tableau mentre costruisci la vista. Puoi quindi riattivare le query quando sei pronto per visualizzare il risultato. Per maggiori informazioni, consulta [Disattivare gli aggiornamenti automatici per aumentare le prestazioni](https://help.tableau.com/current/pro/desktop/it-it/queries_autoupdates.htm).

## Cercare gli avvisi

Tableau mostra una finestra di dialogo di avviso relativa alle prestazioni quando tenti di posizionare una dimensione grande (con molti membri) su uno spazio qualsiasi. Nella finestra di dialogo sono disponibili quattro opzioni, come illustrato di seguito. Se scegli di aggiungere tutti i membri, potrebbe verificarsi un peggioramento significativo delle prestazioni.

![Messaggio di avviso visualizzato quando il numero di membri aggiunti a uno spazio supera il massimo consigliato, con in evidenza l’opzione per filtrare e quindi aggiungere.](/tableau/current/it-it/pro/desktop/it-it/Img/wwd_warning.png)

Potresti visualizzare un avviso anche quando tenti di creare troppi riquadri in una tabella. In questo caso, Tableau ti avvisa che la tabella richiesta "supera il numero massimo consigliato di riquadri". È preferibile non superare il numero consigliato di riquadri, in parte perché non otterrai una vista utile.