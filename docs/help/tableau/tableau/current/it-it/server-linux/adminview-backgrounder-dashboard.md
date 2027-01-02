---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5ea08fbfc524a92c074584847c5339f8481d7c2c61a0cc4912d182a557ce3a18
title: Dashboard Selezione background
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/adminview-backgrounder-dashboard.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/adminview-backgrounder-dashboard.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0f7c9e812fa098392a3f831ade00e0130bfe78cc56ffb2f32bcc5c9c326150aa
description: Use the Backgrounder Dashboard to monitor background job counts, status, and queue delays.
---
[Passa al contenuto principale](#main-content)

# Dashboard Selezione background

La vista **Dashboard Selezione background** è una panoramica dei processi in background. Utilizzando questa vista, puoi trovare ulteriori informazioni su:

- Tempo necessario per l’esecuzione dei processi.
- Periodi in cui Selezione background è occupato o sovraccarico.
- Processi completati correttamente, non riusciti o annullati.

Nota: questa vista non include i processi di esecuzione del flusso.

> [!IMPORTANT]
> 
> Nelle versioni precedenti di Tableau Server, tutte le viste amministratore venivano visualizzate nella stessa cartella di lavoro, in schede distinte. Tuttavia, le due nuove viste amministratore sono visualizzate come cartelle di lavoro distinte e non fanno parte della cartella di lavoro della vista amministratore esistente. Puoi passare alle nuove viste amministratore dalla pagina Stato del server o Stato del sito:  
> ![Pagina sullo stato del sito su Tableau Cloud con un elenco di opzioni sullo stato del sito, tra cui dashboard Gestione di componenti in background, statistiche sui contenuti inutilizzati e utilizzo delle licenze basato sull'accesso.](/tableau/current/it-it/server-linux/it-it/Img/new-admin-views-nav.png)

## Riepilogo e filtri

![Una dashboard include un grafico a linee di serie temporali della durata di ciascun processo di gestione componenti in background negli ultimi 31 giorni, completato da un secondo grafico che mostra un istogramma dei tempi totali di esecuzione dei processi.](/tableau/current/it-it/server-linux/it-it/Img/admin-view-backgrounder-dashboard.png)

**A** - Nella parte superiore è presente un grafico di riepilogo che indica il numero di processi completati, non riusciti o annullati. Puoi fare clic sulle sezioni del grafico a barre per filtrare le informazioni in base allo stato dei processi. Questo filtro viene applicato all’intera vista e le informazioni visualizzate includono solo i processi con lo stato selezionato.

**B -** Puoi trovare ulteriori opzioni di filtro facendo clic sull’icona del filtro. Viene visualizzato un riquadro Filtro che consente di filtrare in base a **Tipo di attività**, **Periodo esecuzione processo**, **Sito**, **Progetto**, **Proprietario contenuto**, **Pianificazione** e **ID selezione background**. L’ID selezione background è univoco per un processo di Selezione background. Puoi utilizzarlo per visualizzare le informazioni sulle attività eseguite da ogni processo di Selezione background. Quando selezioni uno o più di questi filtri, tali filtri vengono applicati all’intera vista.

![Finestra di dialogo Filtri dashboard.](/tableau/current/it-it/server-linux/it-it/Img/admin-view-backgrounder-dashboard-filters.png)

## Dettagli

La vista Dashboard Selezione background contiene quattro sezioni, ognuna delle quali mostra informazioni diverse sui processi. Ciascuna di queste sezioni contiene più filtri nel menu a discesa che puoi applicare a tale sezione specifica.

1. **La sezione in alto a sinistra** fornisce informazioni sui processi con lo stato selezionato o i filtri selezionati utilizzando il riquadro Filtro. Se non viene effettuata alcuna selezione, sono inclusi tutti i processi.
    
    Le informazioni visualizzate variano anche in base alla selezione effettuata utilizzando il menu a discesa:
    
    1. **Tempo di esecuzione totale:** mostra il tempo di esecuzione totale per tutti i processi con lo stato selezionato e tutti gli altri filtri selezionati.
        
        Ad esempio, se hai selezionato Stato processo: Non riuscito e Tipo di attività: Sottoscrizioni, il grafico mostra tutti i processi di sottoscrizione non riusciti.
    2. **Numero di processi**: mostra il numero di processi eseguiti per lo stato del processo selezionato e per tutti gli altri filtri selezionati.
    3. **Ritardo massimo**: mostra la durata della coda dei processi prima dell’esecuzione.
    
    ![Un grafico a linee che mostra il ritardo massimo dei processi nel tempo.](/tableau/current/it-it/server-linux/it-it/Img/admin-view-backgrounder-dashboard-top-left-section.png)
2. **La sezione in alto a destra** fornisce informazioni su quanto è occupato o sovraccarico Selezione background in un giorno e a un’ora specifici. Le informazioni visualizzate, tuttavia, dipendono dalle selezioni dei filtri effettuate per lo stato del processo e dalle altre opzioni nel riquadro Filtro.
    
    ![Una mappa di calore che rappresenta visivamente il tempo impiegato per l'esecuzione di ogni processo durante la settimana.](/tableau/current/it-it/server-linux/it-it/Img/admin-view-backgrounder-dashboard-top-right-section.png)
    
    Se fai clic sull’icona delle informazioni nella parte superiore destra di questa sezione, viene visualizzata una legenda dei colori.
    
    - Le variazioni del colore blu sono correlate al numero di processi in esecuzione in tale periodo di tempo. Più scuro è il blu, più processi sono in esecuzione.
    - Le variazioni del colore arancione sono correlate ai tempi della coda. Più scuro è l’arancione, più lungo è il tempo della coda.
    - Utilizzando entrambe queste metriche, puoi identificare quando Selezione background è occupato (blu scuro) o sovraccarico (arancione scuro).
    
    ![Una mappa a colori a due variabili che illustra la correlazione tra i tempi di coda e i processi di gestione componenti in background in esecuzione.](/tableau/current/it-it/server-linux/it-it/Img/admin-view-backgrounder-dashboard-info-map.png)
3. **La sezione in basso a sinistra** fornisce informazioni sul tempo di esecuzione relative ai processi con lo stato selezionato o gli altri filtri selezionati utilizzando il riquadro Filtro. Se non viene effettuata alcuna selezione, sono inclusi tutti i processi. Seleziona gli indicatori nelle sezioni superiori per popolare questa sezione con i dettagli relativi al contenuto selezionato.
    
    ![Grafico a barre con il tempo di esecuzione totale per ogni processo, in base al titolo.](/tableau/current/it-it/server-linux/it-it/Img/admin-view-backgrounder-dashboard-bottom-left-section.png)
    
    Le selezioni nell’elenco a discesa offrono più opzioni e le informazioni visualizzate cambiano di conseguenza:
    
    - Quando è selezionato **Titolo**, vengono visualizzate le informazioni sul tempo di esecuzione per ogni singolo processo.
    - Quando è selezionato **Progetto**, viene visualizzato il tempo di esecuzione totale per ogni progetto.
    - Quando è selezionato **Creator processo**, viene visualizzato il tempo di esecuzione totale per i processi creati da un utente specifico.
    - Quando è selezionato **Sito**, viene visualizzato il tempo di esecuzione totale per i processi in tale sito specifico.
    - Quando è selezionato **Pianificazione**, viene visualizzato il tempo di esecuzione totale per i processi che utilizzano tale pianificazione specifica.
4. **La sezione in basso a destra** indica il tempo necessario per l’esecuzione di ogni processo.
    
    ![Diagramma a scatola che mostra la distribuzione della durata di un processo in base al processo.](/tableau/current/it-it/server-linux/it-it/Img/admin-view-backgrounder-dashboard-botton-right-section.png)