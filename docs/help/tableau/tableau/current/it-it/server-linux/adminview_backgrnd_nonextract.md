---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dbb8c0a0ec0110a62af828e36380beea684d9ca7892611a6e391d0c2372fa619
title: Attività in background per non estrazioni
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/adminview_backgrnd_nonextract.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/adminview_backgrnd_nonextract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c0ff262c31e660fea883e156fcc836baa20bfc89c291e3b0d7371c865a9d6cb8
description: Use the Background Tasks for Non-Extracts admin view to monitor server jobs that are not related to standard extract refreshes.
---
[Passa al contenuto principale](#main-content)

# Attività in background per non estrazioni

La vista Attività in background per non estrazioni visualizza le attività eseguite dal server non relative agli aggiornamenti delle estrazioni. Ad esempio, le connessioni OAuth modificate, le notifiche di sottoscrizione e così via.

![Un grafico delle serie temporali mostra il conteggio delle attività in background completate e interrotte nelle ultime 24 ore, mentre una tabella completa elenca ogni attività e la sua frequenza di esecuzione.](/tableau/current/it-it/server-linux/it-it/Img/adminview_nonextract.png)

La tabella elenca le attività eseguite nell’intervallo di tempo specificato. Fai clic su Positivo o Errore per filtrare la tabella in base allo stato. Seleziona un’attività specifica nella tabella Numero di attività riuscite o non riuscite su questo sito per aggiornare il grafico Quali attività in background sono state eseguite su questo sito per l’attività selezionata.

Le attività possono avere uno stato positivo o di errore. Per informazioni dettagliate sull’attività, utilizza il mouse per passare all’icona di esito positivo o negativo.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Icona</th><th>Descrizione</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server-linux/it-it/Img/icon_adminview_error.png" alt="Icona di errore nella vista amministratore."></td><td><b>Errore</b>: il server non è stato in grado di completare l’attività.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server-linux/it-it/Img/icon_adminview_success.png" alt="Icona di risultato positivo nella vista amministratore."></td><td><b>Positivo</b>: il server ha completato l’attività.</td></tr></tbody></table>

I dettagli relativi all’attività che puoi visualizzare sono l’ID, lo stato, la priorità e il momento in cui è stata creata, avviata e completata. È anche possibile visualizzarne il tempo di esecuzione: il tempo di esecuzione totale del processo in background, che include il tempo di esecuzione del processo e l’overhead del processo in background, ad esempio l’inizializzazione e la pulizia. Puoi inoltre visualizzare il componente di Selezione background in cui è in esecuzione il processo.

## Altri articoli in questa sezione