---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eb3fc4a8ba187a2e9180e5af16e70869be634a2930d3701b346fbb85ef5397a7
title: Viste amministrative per i flussi
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/prep_conductor_admin_views.md
canonical_url: https://help.tableau.com/current/online/it-it/prep_conductor_admin_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4a4c4fb13eb2ae79b63f34f96c10017d4d1974a87c9e8f6dfa6563f2a6011ad2
description: Use administrative views to monitor flow activity and performance.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Passa al contenuto principale](#main-content)

# Viste amministrative per i flussi

Le viste amministrative possono essere utilizzate per monitorare le attività correlate ai flussi, la cronologia delle prestazioni e spazio su disco utilizzato. La pagina **Stato** contiene una cartella di lavoro Tableau incorporata con diverse viste amministrative, le quali possono essere utilizzate per monitorare diversi tipi di server o attività di sito.

## Chi può farlo?

Gli amministratori del sito Tableau possono visualizzare e lavorare con le viste amministrative.

## Azioni per tutti gli utenti

Utilizza questa vista per raccogliere informazioni sulle modalità di utilizzo dei flussi. Sono incluse azioni come la pubblicazione, il download e le esecuzioni del flusso. Puoi filtrare le viste in base ad azioni, sito e intervallo di tempo. Il conteggio Utenti totali mostra il numero di utenti che hanno eseguito un’azione. Questo valore non è interessato da alcun filtro. Il valore Attivi mostra il numero di utenti attivi durante il periodo di tempo selezionato e che hanno effettuato una delle azioni selezionate.

![Una vista amministrativa che mostra un grafico a linee sui flussi e sul loro utilizzo.](/tableau/current/it-it/online/it-it/Img/prep_conductor_admin_views_action_allusers.png)

## Azioni di utenti specifici

Utilizza questa vista per raccogliere informazioni sulle attività di un singolo utente con i flussi. Puoi filtrare la vista in base al nome utente, al tipo di azione e all’intervallo di tempo.

![Vista amministrativa che mostra informazioni sulle attività di un singolo utente con i flussi.](/tableau/current/it-it/online/it-it/Img/prep_conductor_admin_views_action_specificuser.png)

## Azioni di utenti recenti

Questa vista mostra quali utenti sono stati attivi su Tableau Cloud nelle ultime 24 ore.

Può essere utile se devi eseguire alcune attività di manutenzione sul server e desideri sapere quali e quanti utenti andranno a interessare e le attività che stanno effettuando.

La vista mostra gli utenti **Attivo**, **Attivo di recente** e **Inattivo** che hanno attualmente effettuato l’accesso a Tableau Cloud.

Per questa vista, un utente attivo è colui che ha eseguito un’azione negli ultimi 5 minuti, un utente recentemente attivo è colui che ha eseguito un’azione entro 30 minuti e un utente inattivo è colui che ha eseguito un’azione più di 30 minuti fa.

Seleziona un utente per visualizzare solo le azioni che ha eseguito di recente. Posiziona il puntatore del mouse su un’azione per visualizzarne i dettagli.

![Una vista amministrativa che mostra quali utenti sono stati attivi su Tableau Server oppure su Tableau Cloud nelle ultime 24 ore.](/tableau/current/it-it/online/it-it/Img/prep_conductor_admin_views_action_recentusers.png)

## Ritardi dell’attività Gestione componenti in background

Questa vista mostra il ritardo per le attività di aggiornamento delle estrazioni, di sottoscrizione e di flusso, ovvero la quantità di tempo che intercorre tra il momento in cui sono pianificate per l’esecuzione e quello in cui vengono effettivamente eseguite. Puoi utilizzare la vista per aiutarti a identificare i punti in cui puoi migliorare le prestazioni del server distribuendo le pianificazioni delle attività e ottimizzando le attività stesse.

![Una vista amministrativa che mostra i tempi di attesa per Estrazione, Sottoscrizione e Flusso.](/tableau/current/it-it/online/it-it/Img/prep_conductor_admin_views_backgrounder_delays.png)

Tra i possibili motivi di ritardo e i modi in cui è possibile ridurlo vi sono i seguenti:

- Molte attività sono programmate per lo stesso orario.
    
    Nella vista di esempio, le attività che mostrano lunghi ritardi sono raggruppate alla stessa ora ogni giorno, creando picchi nel tempo di attesa. È possibile impostare il filtro Sequenza temporale su un singolo giorno per visualizzare i ritardi dell’attività in base all’ora e identificare le ore del giorno in cui sono pianificate contemporaneamente molte attività. Una soluzione è quella di distribuire le attività in fasce orarie non di punta per ridurre il carico sul server.

## Attività in background per non estrazioni

Le attività in background sono create per eseguire flussi (pianificati e ad hoc). Puoi utilizzare questa vista per visualizzare quante attività di flusso hanno avuto successo o non sono riuscite su questo sito. Per informazioni dettagliate su un’attività, posiziona il puntatore del mouse sull’icona.

![Vista amministrativa che mostra quante attività di flusso sono riuscite o non sono riuscite su questo sito.](/tableau/current/it-it/online/it-it/Img/prep_conductor_admin_views_backgrounder_tasks.png)

## Prestazioni delle esecuzioni di flusso

Utilizza questa vista per visualizzare la cronologia delle prestazioni di tutti i flussi di un sito. Puoi filtrare per nome del flusso, nome della fase di output, proprietario del flusso, tipo di esecuzione (pianificata o ad hoc) e ora di avvio dell’esecuzione del flusso.

![Vista amministrativa che mostra le prestazioni del flusso nel tempo. Ogni punto sul grafico corrisponde a un'esecuzione specifica del flusso e viene visualizzato il nome del flusso, la fase di output, il proprietario del flusso, il tipo di esecuzione e gli orari di inizio e fine.](/tableau/current/it-it/online/it-it/Img/prep_conductor_admin_views_flow_performance.png)

Le domande a cui puoi rispondere utilizzando questa vista includono:

- **Quali attività di flusso sono attualmente programmate?** - A tale scopo, utilizza il filtro Ora di inizio e seleziona l’intervallo di tempo desiderato. Ad esempio, per visualizzare le attività di flusso programmate nelle 3 ore successive, seleziona **Ore**\-> **Avanti** e immetti **3**.
- **Qual è la durata delle attività di flusso?** - Per rispondere a questa domanda, fai clic su un indicatore nella vista per visualizzare i dettagli, inclusa la durata dell’attività.
- **Quanti flussi sono stati eseguiti ad hoc e quanti sono stati programmati?** - Per rispondere a questa domanda, utilizza il filtro **Tipo di esecuzione** e seleziona **Ad hoc** o **Programmato**.

Questa vista può anche mostrare le seguenti informazioni:

- I flussi con la frequenza di esecuzione più alta hanno il maggior numero di indicatori.
- Per visualizzare i flussi in esecuzione contemporaneamente, passa il puntatore su un indicatore che mostra "**In corso**" o "**In attesa**" e seleziona "**Mantieni solo**" per filtrare tutti i flussi in esecuzione.
- Per visualizzare i flussi eseguiti contemporaneamente durante un intervallo di tempo specifico, seleziona un intervallo per il filtro **Ora di inizio**. Ad esempio, seleziona "**Prossime tre ore**" per vedere quali flussi verranno eseguiti nelle tre ore successive.

## Statistiche utilizzo spazio

Utilizza questa vista per identificare quali output di flusso occupano la maggior parte dello spazio disco sul server. L’utilizzo dello spazio su disco viene visualizzato per utente, per progetto e per dimensione dell’output del flusso ed è arrotondato per difetto al numero più vicino.

![Vista amministrativa che mostra quali output di flusso occupano la maggior parte dello spazio su disco sul server.](/tableau/current/it-it/online/it-it/Img/prep_conductor_admin_views_spaceusage.png)

Utilizza il filtro Dimensioni min per controllare quali output di flusso vengono visualizzati, in base alla quantità di spazio che occupano. Utilizza il filtro Tipo di oggetto per i flussi.

- **Quali utenti usano più spazio?** Questa sezione mostra gli utenti che possiedono i flussi (quando si filtra in base ai flussi) che occupano la quantità di spazio maggiore. Fai clic su un nome utente per filtrare i due grafici successivi per quell’utente.
- **Quali progetti usano più spazio?** Questa sezione mostra i progetti che con i flussi (quando si filtra in base ai flussi) che occupano la quantità di spazio maggiore.
- **Quali cartelle di lavoro, origini dati e flussi utilizzano più spazio?** Questa sezione mostra i flussi (quando si filtra in base ai flussi) che occupano la quantità di spazio maggiore.

## Chi può farlo

- **Amministratori sito Tableau**:
    - Impostazione delle notifiche e-mail a livello di sito
    - Visualizzazione di errori
    - Ripresa delle attività sospese
    - Visualizzazione di avvisi
- **Proprietari di flussi, responsabili di progetto e utenti autorizzati a visualizzare il flusso**:
    - Visualizzazione di errori
    - Ripresa delle attività sospese
    - Visualizzazione degli avvisi (proprietari dei flussi)