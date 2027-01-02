---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c0de78cd1d9b0029af2b3ba19ff7addd4004f4f8641a5fd8734e481e53a6654
title: Origine dati Sottoscrizioni
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/adminview_insights_subscriptions.md
canonical_url: https://help.tableau.com/current/online/it-it/adminview_insights_subscriptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1fee64946a5030b72e956eb31e43b4018fe4176944f5c3ea638a29b5b6f787cc
description: Build custom views from the Subscriptions data source covering recipients, schedules, and job status.
---
[Passa al contenuto principale](#main-content)

# Origine dati Sottoscrizioni

L’origine dati Sottoscrizioni fornisce dettagli sulle sottoscrizioni nel sito, inclusi il nome del creatore e del destinatario, l’elemento di contenuto, lo stato del processo e le pianificazioni. Gli amministratori del sito possono utilizzare questi dati per migliorare l’esperienza di visualizzazione per gli utenti che accedono ai contenuti tramite sottoscrizioni.

A partire da febbraio 2024, l’origine dati Sottoscrizioni include le informazioni di Tableau Pulse per il sito. I campi “Nome gruppo di sottoscrittori” e “LUID gruppo di sottoscrittori” sono stati inclusi nella cartella Utente. Questi campi visualizzano il nome gruppo e il LUID quando un utente segue una metrica come parte di un gruppo.

## Creazione di viste personalizzate

Se sei amministratore del sito o hai accesso al progetto Admin Insights, puoi accedere alle origini dati di Admin Insights direttamente da Tableau Cloud utilizzando Web authoring o tramite Tableau Desktop per creare viste personalizzate. Per maggiori informazioni sulla connessione alle origini dati di Admin Insights, consulta [Utilizzare Admin Insights per creare viste personalizzate](https://help.tableau.com/current/online/it-it/adminview_insights.htm).

### Esempio: con quale frequenza gli utenti ricevono le sottoscrizioni?

Utilizza la procedura seguente per creare una vista che mostri la frequenza con cui gli utenti ricevono le sottoscrizioni.

1. Connettiti alle origini dati Sottoscrizioni ed Eventi TS.
2. Seleziona Dati > Modifica relazioni di combinazione.
3. Nella finestra di dialogo Relazioni di combinazione imposta l’origine dati primaria su Sottoscrizioni e seleziona il pulsante di opzione Personalizzato.
4. Fai clic su Aggiungi.
5. Nella finestra di dialogo Aggiungi/Modifica mapping campo esegui il mapping di E-mail sottoscrittore a Nome utente attore e fai clic su OK.
6. Fai clic su OK per uscire dalla finestra di dialogo Relazioni di combinazione.
7. Nel riquadro Dati trascina E-mail sottoscrittore, Oggetto e Ultimo invio (locale) nello spazio Righe.
8. Nel riquadro Dati trascina Numero di eventi nello spazio Colonne.
9. Verifica che LUID elemento, Tipo di elemento e Nome utente attore siano campi di collegamento nel riquadro Dati. Se ci sono collegamenti interrotti, fai clic sull’icona accanto al nome campo per collegare le due origini dati.
10. Nel riquadro Dati trascina Stato sottoscrizione su Colore nella scheda Indicatori.

### Esempio: quali sono le metriche di Pulse più popolari?

Utilizza la procedura seguente per creare una vista che mostri le metriche di Tableau Pulse più popolari.

1. Connettiti all’origine dati Sottoscrizioni.
2. Nel riquadro Dati trascina Tipo di elemento nello spazio Filtri e seleziona la casella di controllo Metrica nella finestra di dialogo.
3. Trascina LUID elemento e Nome elemento nello spazio Righe.
4. Trascina CNT (LUID utente sottoscrittore) nello spazio Colonne.
5. Dalla barra degli strumenti seleziona il pulsante Ordinamento decrescente per ordinare l’asse X.
    
    **Nota:** la visualizzazione mostra gli utenti sottoscritti singolarmente. Per visualizzare gli utenti sottoscritti per gruppo, utilizza i campi “Nome gruppo di sottoscrittori” e “LUID gruppo di sottoscrittori”.
6. Nel menu fai clic su Analisi > Crea campo calcolato.
    
    1. Nome:
        
        Is Group Follow
    2. Calcolo:
        
        NOT ISNULL(Subscriber Group LUID)
7. Nel riquadro Dati trascina Seguita dal gruppo su Colore nella scheda Indicatori.
8. Trascina Nome gruppo di sottoscrittori su Dettagli nella scheda Indicatori.
    
    > [!TIP]
    > 
    > **Suggerimento:** sapere quali utenti hanno scelto di seguire una metrica da soli, invece di essere aggiunti da altri, può essere utile per identificare quali metriche sono realmente popolari.
9. Nel menu fai clic su Analisi > Crea campo calcolato.
    
    1. Nome:
        
        User Self-Followed
    2. Calcolo:
        
        NOT \[Is Group Follow\] AND \[Created By User Email\] <> \[Subscriber Email\]
10. Nel riquadro Dati trascina Seguita autonomamente dagli utenti su Colore nella scheda Indicatori.

## Utilizzare i dati in modo più efficace

Utilizzando Tableau Prep, puoi creare un join tra Sottoscrizioni ed altre origini dati di Admin Insights nei seguenti campi per ottenere maggiore visibilità sul tuo sito. Se stai analizzando i dati di più siti di Tableau Cloud, devi anche creare un join in base a “LUID sito = LUID sito”.

- Crea un join di Sottoscrizioni con Eventi TS in base a “E-mail sottoscrittore = Nome utente attore”

Per maggiori informazioni, consulta [Aggregare, creare un join o unificare i dati](https://help.tableau.com/current/prep/it-it/prep_combine.htm) nella Guida di Tableau Prep.

## Schema dei dati

Nella tabella seguente sono elencati i campi inclusi nell’origine dati Sottoscrizioni. Ogni riga di dati corrisponde a una combinazione di sottoscrizione e destinatario.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Cartella</th><th>Nome del campo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td rowspan="5">Content</td><td>Item LUID</td><td>Stringa</td><td>LUID dell’elemento incluso nella sottoscrizione</td></tr><tr><td>Item Type</td><td>Stringa</td><td>Tipo di elemento incluso nella sottoscrizione, ovvero una cartella di lavoro o una vista.</td></tr><tr><td>Item Name</td><td>Stringa</td><td>Nome visualizzato dell’elemento incluso nella sottoscrizione</td></tr><tr><td>Item Owner Email</td><td>Stringa</td><td>Indirizzo e-mail del proprietario dell’elemento</td></tr><tr><td>Item Hyperlink</td><td>Stringa</td><td>URL completo dell’elemento sul sito</td></tr><tr><td rowspan="14">Subscription</td><td>Data Conditions</td><td>Stringa</td><td>Condizione per l’invio delle sottoscrizioni, ovvero sempre o quando sono disponibili dati</td></tr><tr><td>Has Image Attached</td><td>Booleano</td><td>Indica se all’e-mail di sottoscrizione è allegata un’immagine</td></tr><tr><td>Has PDF Attached</td><td>Booleano</td><td>Indica se all’e-mail di sottoscrizione viene allegato un PDF</td></tr><tr><td>Is Extract Refresh Triggered</td><td>Booleano</td><td>Indica se l’estrazione dati associata alla sottoscrizione è stata aggiornata</td></tr><tr><td>Schedule LUID</td><td>Stringa</td><td>LUID della pianificazione</td></tr><tr><td>Schedule Name</td><td>Stringa</td><td>Nome della pianificazione</td></tr><tr><td>Subject</td><td>Stringa</td><td>Oggetto della sottoscrizione</td></tr><tr><td>Subscription LUID</td><td>Stringa</td><td>LUID della sottoscrizione</td></tr><tr><td>Subscription Status</td><td>Stringa</td><td>Stato della sottoscrizione, ovvero attiva o sospesa.</td></tr><tr><td>Subscription ID</td><td>Numero</td><td>ID della sottoscrizione</td></tr><tr><td>Created At</td><td>Data/ora</td><td>Data e ora di creazione della sottoscrizione in formato UTC</td></tr><tr><td>Created At (Local)</td><td>Data/ora</td><td>Data e ora di creazione della sottoscrizione, regolate in base al parametro Fuso orario.</td></tr><tr><td>Last Sent</td><td>Data/ora</td><td>Data e ora dell’ultimo invio della sottoscrizione in formato UTC</td></tr><tr><td>Last Sent (Local)</td><td>Data/ora</td><td>Data e ora dell’ultimo invio della sottoscrizione, regolate in base al parametro Fuso orario.</td></tr><tr><td rowspan="6">User</td><td>Created By User Email</td><td>Stringa</td><td>Indirizzo e-mail dell’utente che ha creato la sottoscrizione</td></tr><tr><td>Created By User LUID</td><td>Stringa</td><td>LUID dell’utente che ha creato la sottoscrizione</td></tr><tr><td>Subscriber Email</td><td>Stringa</td><td>Indirizzo e-mail dell’utente che riceve la sottoscrizione</td></tr><tr><td>Subscriber User LUID</td><td>Stringa</td><td>LUID dell’utente che riceve la sottoscrizione</td></tr><tr><td>Subscriber Group Name</td><td>Stringa</td><td>Nome del gruppo, se l’utente segue una metrica e fa parte di un gruppo.</td></tr><tr><td>Subscriber Group LUID</td><td>Stringa</td><td>LUID del gruppo, se l’utente segue una metrica e fa parte di un gruppo.</td></tr><tr><td rowspan="6">Schedule</td><td>Day of Month</td><td>Stringa</td><td>Giorno del mese in cui verrà eseguita questa pianificazione</td></tr><tr><td>Day of Week</td><td>Stringa</td><td>Giorno della settimana in cui verrà eseguita questa pianificazione</td></tr><tr><td>Schedule Type</td><td>Stringa</td><td>Indica se la pianificazione viene eseguita su base oraria, giornaliera, settimanale o mensile.</td></tr><tr><td>Minute Interval</td><td>Stringa</td><td>Frequenza di esecuzione della pianificazione in minuti.</td></tr><tr><td>Start At Minute</td><td>Stringa</td><td>Ora del giorno in cui inizierà la pianificazione</td></tr><tr><td>End At Minute</td><td>Stringa</td><td>Ora del giorno in cui terminerà la pianificazione</td></tr><tr><td rowspan="6">Task</td><td>Task LUID</td><td>Stringa</td><td>LUID dell’attività</td></tr><tr><td>Task ID</td><td>Numero</td><td>ID dell’attività</td></tr><tr><td>Task Type</td><td>Stringa</td><td>Tipo di processo in background associato a questa attività, ad esempio estrazione, sottoscrizione o aggiornamento di Bridge.</td></tr><tr><td>Consecutive Failure Count</td><td>Numero</td><td>Numero di tentativi non riusciti dell’attività</td></tr><tr><td>Historical Queue Time</td><td>Numero</td><td>Quantità di tempo in secondi per cui l’attività è rimasta in coda.</td></tr><tr><td>Historical Run Time</td><td>Numero</td><td>Quantità di tempo in secondi impiegata per il completamento dell’attività. Non include il tempo di coda.</td></tr><tr><td rowspan="4">-</td><td>Admin Insights Published At</td><td>Data/ora</td><td>Data e ora dell’ultima pubblicazione dell’origine dati Admin Insights in formato UTC</td></tr><tr><td>Number of Recipients</td><td>Numero</td><td>Conteggio valori univoci dei destinatari</td></tr><tr><td>Number of Subscriptions</td><td>Numero</td><td>Conteggio valori univoci delle sottoscrizioni</td></tr><tr><td>Timezone</td><td>Stringa</td><td>Specifica il fuso orario per la visualizzazione delle date. Questo campo rappresenta un valore intero utilizzato per determinare il numero di ore di offset rispetto all’ora UTC. Non tiene conto delle modifiche dovute all’ora legale.</td></tr></tbody></table>