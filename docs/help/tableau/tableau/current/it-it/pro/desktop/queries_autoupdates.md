---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 869112780895de925234d91c2dc7f5857ca04ca6d7aaff10849791010f903f2d
title: Disattivare gli aggiornamenti automatici per aumentare le prestazioni
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/queries_autoupdates.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/queries_autoupdates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2923a43c3550ed93885aecd68f1b7c8bfe2ce8b24457379bcf154d7d30ea9506
description: Turn off automatic updates to boost performance while building views.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Disattivare gli aggiornamenti automatici per aumentare le prestazioni

Quando inserisci un campo in uno spazio, Tableau genera la vista la vista risultante eseguendo una query nell’origine dati. Quando si crea una vista dati complessa che coinvolge molti campi, queste query possono richiedere molto tempo. Per migliorare le prestazioni, puoi disattivare gli aggiornamenti automatici durante la composizione di una vista ed eseguire la query sull’origine dati al termine.

## Aggiornamenti automatici per i fogli di lavoro

Per disattivare gli aggiornamenti per i fogli di lavoro, fai clic sul pulsante Pausa aggiornamenti automatici ![Icona Query automatiche selezionata.](/tableau/current/it-it/pro/desktop/it-it/Img/autoqueries_selected.png) sulla barra degli strumenti. Puoi inoltre attivare e disattivare gli aggiornamenti automatici premendo F10 (Opzione+Comando+0 su Mac) sulla tastiera.

Mentre gli aggiornamenti automatici sono disattivati, puoi aggiornare la vista in qualsiasi momento facendo clic sul pulsante Esegui aggiornamento ![Icona Aggiorna.](/tableau/current/it-it/pro/desktop/it-it/Img/runquery.png) sulla barra degli strumenti o premendo F9 (Maiuscole+Comando+0 su Mac).

### Identificazione degli stati non validi quando gli aggiornamenti automatici sono disattivati

È possibile che si verifichi uno stato non valido quando gli aggiornamenti automatici sono disattivati. In questo caso, la vista viene desaturata e i comandi non validi sono disabilitati. La vista e i comandi diventano nuovamente disponibili facendo clic su Esegui aggiornamento nella barra degli strumenti.

Ad esempio, la vista seguente contiene gli aggiornamenti automatici disabilitati. Quando l’aggregazione per Profitto viene modificata da un somma a una media, la vista diventa desaturata per segnalare che la vista corrente non è valida.

![Confronto tra una vista con gli aggiornamenti automatici disattivati e la stessa vista dopo che l’aggregazione per Profitto è stata modificata da sommatoria a media.](/tableau/current/it-it/pro/desktop/it-it/Img/manage_queries1.png)

## Aggiornamenti automatici per i filtri

Quando modifichi un filtro, oppure quando disattivi gli aggiornamenti automatici per i fogli di lavoro, Tableau continua a eseguire query sull’origine dati per aggiornare la vista. Quando utilizzi un set di dati di grandi dimensioni, l’azione di query continua può rallentare le prestazioni, perciò Tableau offre anche la possibilità di sospendere gli aggiornamenti automatici dei filtri. Se sospendi gli aggiornamenti automatici per i filtri, puoi apportare tutte le modifiche necessarie senza dover attendere che Tableau aggiorni il filtro ogni volta.

Per sospendere gli aggiornamenti automatici per i filtri, fai clic sulla freccia a discesa sul pulsante Sospendi aggiornamenti automatici nella barra degli strumenti e seleziona Aggiorna automaticamente i filtri per cancellare il segno di spunta.

Per riprendere gli aggiornamenti automatici per i filtri, fai clic sulla freccia giù sul pulsante Sospendi aggiornamenti automatici nella barra degli strumenti e seleziona nuovamente Aggiorna automaticamente i filtri. Puoi inoltre fare clic sul pulsante Esegui aggiornamento ![Icona Aggiorna.](/tableau/current/it-it/pro/desktop/it-it/Img/runquery.png) sulla barra degli strumenti per aggiornare manualmente la vista in qualsiasi momento.

## In che modo gli aggiornamenti automatici influenzano dashboard e storie

Puoi configurare gli aggiornamenti automatici in base alla vista. Ciò significa che puoi avere una dashboard in cui alcune viste si aggiornano automaticamente e altre no. Allo stesso modo, puoi avere una storia in cui alcuni punti della storia si aggiornano automaticamente, mentre altri no. Tuttavia, quando le dashboard o le storie sono pubblicate su Tableau Server, gli aggiornamenti automatici non influenzano nessuna delle viste che contribuiscono a una storia o dashboard, o influenzano tutte le viste.