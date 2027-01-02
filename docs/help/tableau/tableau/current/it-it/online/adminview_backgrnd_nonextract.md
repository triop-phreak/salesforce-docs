---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: db69a786eb6333ff117d7b5ba4c19a594029520d8e405d5653cf2eee8bcfa5e1
title: Attività in background per non estrazioni
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/adminview_backgrnd_nonextract.md
canonical_url: https://help.tableau.com/current/online/it-it/adminview_backgrnd_nonextract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 269efae5a914f1decd9e6b70a92bf5f3e65f7f7417fa2e7e3bada49c7f30b2c4
description: Use the Background Tasks for Non-Extracts admin view to monitor server jobs that are not related to standard extract refreshes.
---
[Passa al contenuto principale](#main-content)

# Attività in background per non estrazioni

La vista Attività in background per non estrazioni visualizza le attività eseguite dal server non relative agli aggiornamenti delle estrazioni Online standard. Ad esempio, i processi di aggiornamento di Bridge, le connessioni OAuth modificate, le notifiche di sottoscrizione e così via. Questa vista fornisce un’istantanea dell’attività di Tableau Cloud degli ultimi 30 giorni.

La tabella elenca le attività eseguite nell’intervallo di tempo specificato. Fai clic su Positivo o Errore per filtrare la tabella in base allo stato. Seleziona un’attività specifica nella tabella Numero di attività riuscite o non riuscite su questo sito per aggiornare il grafico Quali attività in background sono state eseguite su questo sito per l’attività selezionata.

Le attività possono avere uno stato positivo o di errore. Per informazioni dettagliate sull’attività, utilizza il mouse per passare all’icona di esito positivo o negativo.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Icona</th><th>Descrizione</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/online/it-it/Img/icon_adminview_error.png" alt="Icona di errore nella vista amministratore."></td><td><b>Errore</b>: il server non è stato in grado di completare l’attività.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/online/it-it/Img/icon_adminview_success.png" alt="Icona di risultato positivo nella vista amministratore."></td><td><b>Positivo</b>: il server ha completato l’attività.</td></tr></tbody></table>

I dettagli relativi all’attività che puoi visualizzare sono l’ID, lo stato, la priorità e il momento in cui è stata creata, avviata e completata. È anche possibile visualizzarne il tempo di esecuzione: il tempo di esecuzione totale del processo in background, che include il tempo di esecuzione del processo e l’overhead del processo in background, ad esempio l’inizializzazione e la pulizia. Puoi inoltre visualizzare il componente di Selezione background in cui è in esecuzione il processo.