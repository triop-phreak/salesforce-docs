---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b294024c16c23591ef67df8fa2538e70062bbe072886622aa5dadc95fbc1c0a6
title: Accedere ai contenuti di Tableau in Microsoft 365
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/teams_explore.md
canonical_url: https://help.tableau.com/current/online/it-it/teams_explore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a5cf5679e935612038604e2135f7f566bf605e4a96cc89a9fcdde5e081b20fc
description: Access and share Tableau content in Microsoft Teams, Word, and PowerPoint.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Accedere ai contenuti di Tableau in Microsoft 365

L’app Tableau per Microsoft 365 è disponibile in Teams, Word e PowerPoint.Con l’app Teams puoi interagire con viste (visualizzazioni) e metriche e condividerle in messaggi, canali e riunioni.Con gli add-on Word e PowerPoint puoi aggiungere snapshot di viste e metriche a documenti e diapositive e aggiornare tali snapshot per includere i dati più recenti.Con l’add-on Excel puoi esportare i dati dalle viste e dalle origini dati pubblicate di Tableau in un foglio di lavoro, aggiornarli su richiesta e ripubblicare i dati di Excel in Tableau Cloud.

Affinché l’app Tableau sia disponibile in Microsoft 365, l’amministratore deve distribuirla e connetterla al sito Tableau.Per informazioni sull’installazione dell’app Tableau come amministratore, consulta [Configurare l’app Tableau per Microsoft 365](https://help.tableau.com/current/online/it-it/teams_set_up.htm).

Nota: se hai impostato la lingua in Tableau o Microsoft 365 su una lingua supportata da Tableau diversa dall’inglese (Stati Uniti), potresti vedere testo in inglese non localizzato.

## Usare l’app Teams

Se l’amministratore non ha preinstallato l’app, ma l’ha distribuita per la tua organizzazione, puoi installare l’app autonomamente.Per sapere come, consulta [Aggiungere un’app a Microsoft Teams](https://support.microsoft.com/it-it/office/add-an-app-to-microsoft-teams-b2217706-f7ed-4e64-8e96-c413afd02f77) nella documentazione di Microsoft Teams.

L’app Teams include tre schede: Tableau, Pulse e Configurazione.La scheda Tableau mostra le viste aggiunte ai preferiti.La scheda Pulse mostra le metriche che segui e un riepilogo delle informazioni dettagliate su tali metriche.Tieni presente che la scheda Pulse viene visualizzata solo per i siti Tableau Cloud.La scheda Configurazione ti consente di impostare il sito che Microsoft Teams controlla quando cerchi contenuti e, se sei un amministratore di Tableau, di aggiungere e rimuovere le configurazioni del sito.

Se non disponi di viste preferite o metriche seguite, non vedrai alcun contenuto nell’app.Accedi direttamente al tuo sito Tableau per aggiungere le viste come preferiti e per seguire le metriche.Per maggiori informazioni, consulta [Contrassegnare come preferiti](https://help.tableau.com/current/pro/desktop/it-it/favorites.htm) e [Seguire le metriche](https://help.tableau.com/current/online/it-it/pulse_explore_metrics.htm#follow-metrics).Sebbene sia possibile aggiungere altri tipi di contenuti come preferiti, oltre alle viste i contenuti preferiti non vengono visualizzati nell’app Tableau.Se desideri visualizzare tutte le viste in una cartella di lavoro, aggiungi le singole viste ai preferiti.

### Esplorare contenuti in Teams

Nella scheda Tableau o Pulse, fai clic sulla scheda di una vista o di una metrica per aprire la versione interattiva completa.La metrica o la vista interattiva consente di visualizzare maggiori dettagli sui dati e di filtrarli in base a diverse dimensioni o intervalli di tempo.

#### Cercare contenuti

Se conosci il nome di una vista o di una metrica, puoi cercarla nell’app Tableau.Puoi anche immettere l’URL di una vista nella barra di ricerca per accedere a contenuti specifici o viste personalizzate.

1. Nella scheda Tableau o Pulse seleziona l’icona di ricerca.
    
    ![Punto di ingresso alla ricerca nell’app Tableau](/tableau/current/it-it/online/it-it/Img/teams_app_search.png)
2. Immetti il nome della vista o della metrica.
3. Seleziona il pulsante Apri accanto al nome della vista o della metrica per passare alla versione interattiva.

#### Seguire una metrica

Ogni metrica rappresenta un insieme univoco di filtri.Quando filtri una metrica esistente, crei una nuova metrica, se non ne esiste già una con quella combinazione di filtri.Segui la nuova metrica per visualizzarla nella scheda Pulse e nel riepilogo delle informazioni dettagliate.

1. In una metrica seleziona l’icona Segui per sottoscrivere questa metrica.
    
    ![Icona Segui su una metrica](/tableau/current/it-it/online/it-it/Img/teams_app_follow.png)
    
    Seleziona nuovamente il pulsante per smettere di seguire la metrica.

#### Condividere contenuti

1. In una vista o una metrica seleziona l’icona Condividi.
    
    ![Icona Condividi](/tableau/current/it-it/online/it-it/Img/teams_app_share.png)
2. Seleziona la persona, la chat di gruppo o il canale con cui condividere i contenuti.
3. Seleziona Condividi.

#### Cambiare sito

1. Nella scheda Tableau o Pulse seleziona il nome del sito dal menu di navigazione.Se all’app Tableau sono connessi più siti, viene visualizzato un elenco di siti.
    
    ![Opzioni per cambiare sito](/tableau/current/it-it/online/it-it/Img/teams_app_switch_site.png)
2. Seleziona il sito a cui desideri passare.

### Aggiungere contenuti di Tableau a canali e riunioni

#### Aggiungere contenuti in una scheda di canale

1. Nel canale in cui desideri aggiungere contenuti di Tableau seleziona l’icona + per aggiungere una scheda.
    
    ![Opzioni della scheda per l’aggiunta di un canale](/tableau/current/it-it/online/it-it/Img/teams_app_channel_tab.png)
2. Dall’elenco delle app seleziona l’app Tableau.
3. Seleziona i contenuti da aggiungere.Per aggiungere una vista personalizzata, seleziona il pulsante di ricerca e immetti l’URL della vista.Puoi aggiungere una vista e fino a cinque metriche per scheda.Per aggiungere altri contenuti di Tableau, aggiungi una seconda scheda.
    
    ![Viste e metriche di Tableau da aggiungere](/tableau/current/it-it/online/it-it/Img/teams_app_pin_content.png)
4. Seleziona Salva.
5. Facoltativamente, per rinominare la scheda, seleziona il menu a discesa nella scheda, quindi seleziona Rinomina.
    
    ![Opzione Rinomina per la scheda Tableau](/tableau/current/it-it/online/it-it/Img/teams_app_rename_tab.png)

#### Aggiungere contenuti di Tableau a una riunione

Devi creare una riunione prima di poter aggiungere contenuti di Tableau.Non puoi aggiungere app di terze parti durante la creazione di una riunione.

1. Nell’app Calendario trova la riunione a cui vuoi aggiungere contenuti di Tableau, quindi seleziona Modifica.
2. Seleziona Altre opzioni.
3. Dalla barra degli strumenti seleziona App.
4. Dall’elenco delle app seleziona l’app Tableau.
5. Seleziona i contenuti da aggiungere.
6. Seleziona Salva.
7. Salva le modifiche apportate alla riunione.
8. Dopo aver avviato la riunione, seleziona la scheda Tableau.I contenuti di Tableau verranno aperti in un pannello laterale e saranno visibili solo a te.
9. Nel pannello laterale seleziona il pulsante di condivisione con la fase.In questo modo i contenuti risulteranno visibili agli altri partecipanti alla riunione.Tieni presente che i contenuti che condividi vengono mostrati agli altri come li vedi tu, in modo simile a come funziona la condivisione dello schermo.Se per i dati è impostata la sicurezza a livello di riga, la tua vista dei dati è disponibile per tutti i partecipanti alla riunione.

### Condividere i contenuti di Tableau nei messaggi

Se conosci l’URL di una vista o di una metrica, puoi condividere rapidamente i contenuti incollandolo l’URL in un messaggio.L’estensione per i messaggi di Tableau trasforma il collegamento in una scheda che mostra il titolo del contenuto e un’anteprima e include un pulsante per aprire la metrica o la vista interattiva completa.Se non conosci l’URL dei contenuti che vuoi inviare, puoi cercare i contenuti da condividere.

1. In un messaggio seleziona l’icona + (Azioni e app).
2. Seleziona l’app Tableau.
3. Cerca nel sito Tableau la vista o la metrica che desideri condividere.
4. Seleziona la vista o la metrica.La generazione della scheda per questi contenuti richiede qualche istante.
    
    ![Scheda della metrica in un messaggio Team](/tableau/current/it-it/online/it-it/Img/teams_app_metric.png)
5. Invia il messaggio.

### Ricevere riepiloghi e avvisi di Tableau Pulse

Se segui le metriche in Tableau Pulse, riceverai riepiloghi su tali metriche insieme a eventuali avvisi relativi a tali metriche.Questi riepiloghi e avvisi vengono inviati nei messaggi di chat dall’app Tableau e vengono visualizzati anche nella scheda Attività di questa app.

I riepiloghi di Tableau Pulse vengono configurati sul tuo sito Tableau Cloud, non nell’app Teams.La configurazione del tuo sito Tableau si applica a tutti i canali in cui ricevi i riepiloghi.

- Per ordinare le metriche in un riepilogo, consulta [Personalizzare la home page e i riepiloghi](https://help.tableau.com/current/online/it-it/pulse_explore_metrics.htm#Grouping).
- Per regolare la frequenza di invio del riepilogo, mostrare solo le metriche preferite in un riepilogo o disattivare il riepilogo, consulta [Gestire il riepilogo di Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_explore_metrics.htm#manage-digest).
- Per disattivare gli avvisi per metriche specifiche, consulta [Disattivare gli avvisi per una metrica](https://help.tableau.com/current/online/it-it/pulse_alerts.htm#turn-off).

Il riepilogo contiene fino a 10 delle metriche che segui.Se segui più di 10 metriche, vai alla scheda Pulse nell’app Tableau per visualizzare tutte le tue metriche.

## Usare gli add-on Word e PowerPoint

L’add-on Tableau viene visualizzato nella scheda Home di Microsoft Word e PowerPoint.Per informazioni su come accedere a un add-on, consulta [Iniziare a usare il componente aggiuntivo per Office](https://support.microsoft.com/it-it/office/start-using-your-office-add-in-82e665c4-6700-4b56-a3f3-ef5441996862) nella documentazione Microsoft.Tieni presente che, affinché l’app Tableau sia disponibile per l’uso, l’amministratore di Microsoft 365 deve prima distribuirla e connetterla a un sito Tableau.

### Aggiungere una visualizzazione o una metrica a documenti e diapositive

Con l’add-on Tableau puoi aggiungere uno snapshot di una visualizzazione o di una metrica a documenti e diapositive.Nota che le metriche di Tableau Pulse sono disponibili esclusivamente per Tableau Cloud.

Queste immagini mostrano l’ora in cui sono state aggiunte e l’utente che le ha aggiunte, e i collegamenti delle immagini al contenuto in Tableau Cloud o Tableau Server.L’immagine è la stessa per tutti gli utenti, quindi se ai dati è applicata la sicurezza a livello di riga, l’immagine mostra la vista dei dati specifici per l’utente che ha aggiunto l’immagine.Se altri utenti aprono il collegamento dell’immagine in Tableau Cloud o Tableau Server, visualizzeranno la vista interattiva o la metrica in base alle loro credenziali.

1. Dalla scheda Home seleziona l’add-on Tableau.
2. Seleziona Inserisci immagine della visualizzazione o Inserisci immagine di Pulse.
    
    ![Inserire opzioni di visualizzazione o metrica per l’add-on Microsoft 365](/tableau/current/it-it/online/it-it/Img/microsoft_365_add_in.png)
3. Cerca il nome della vista o della metrica che desideri aggiungere oppure seleziona una delle tue viste preferite o delle metriche che segui.
4. Nell’anteprima della vista o della metrica seleziona Inserisci immagine.

Se disponi dell’URL del sito Tableau dei contenuti che vuoi aggiungere, puoi scegliere Inserisci contenuti da URL.

#### Utilizzare una vista personalizzata per visualizzare dati filtrati

Per aggiungere una vista filtrata dei dati, inserisci una vista personalizzata.

1. Apri la vista in Tableau Server o Tableau Cloud.
2. Filtra la vista per mostrare i dati da includere nello snapshot, quindi crea una vista personalizzata.Per maggiori informazioni, consulta [Usare le viste personalizzate](https://help.tableau.com/current/server/it-it/customview.htm).
3. Apri l’add-on Tableau in Word o PowerPoint.
4. Seleziona Inserisci contenuti da URL, quindi incolla l’URL per la vista personalizzata.

### Aggiornare una visualizzazione o una metrica

L’immagine è uno snapshot scattato nel momento in cui viene aggiunto.Se l’immagine non rappresenta più i dati più recenti, aggiornala.

1. Dalla scheda Home seleziona l’add-on Tableau.
2. Seleziona Aggiorna dati.L’add-on Tableau identifica tutte le immagini di Tableau nel documento o nelle diapositive.
3. Seleziona i contenuti che desideri aggiornare, quindi seleziona Aggiorna selezione.

## Utilizzare l’add-on Excel

L’add-on Tableau per Microsoft Excel ti consente di spostare i dati tra Tableau e le tue cartelle di lavoro.Puoi estrarre i dati dalle viste e dalle origini dati pubblicate di Tableau in un foglio di lavoro, aggiornarli su richiesta e ripubblicare i dati di Excel in Tableau Cloud.

L’add-on viene visualizzato nella scheda Home di Microsoft Excel e si apre in un riquadro attività allo stesso modo degli add-on Word e PowerPoint.

Nota: l’importazione di dati in Excel e la pubblicazione di dati di Excel sono supportate in Tableau Cloud.La pubblicazione in Tableau Cloud da Excel non è supportata in Tableau Server.

Per iniziare, seleziona l’add-on Tableau nella scheda Home, seleziona il sito Tableau, quindi scegli se importare dati da Tableau o esportare dati di Excel in Tableau Cloud.

### Importare dati da Tableau

1. Apri Excel e seleziona l’add-on Tableau nella scheda Home per aprire il riquadro attività.
2. Scegli il sito Tableau.
3. Scegli un tipo di origine dati.

Sono disponibili due percorsi di importazione:

Le **importazioni di origini dati pubblicate** offrono un generatore di query completo con controlli di aggregazione e selezione dei campi

Le **importazioni di viste e URL di Tableau** inseriscono i dati così come sono senza filtri aggiuntivi.

#### Da un foglio di lavoro o da una vista

1. Cerca in base al nome o incolla un URL.
2. Visualizza l’anteprima dei dati.
3. Scegli quali righe importare.

Le importazioni sono soggette ai limiti standard dei fogli di lavoro di Excel.I dati oltre tale limite vengono troncati.Per maggiori informazioni sui limiti dei fogli di lavoro di Excel, consulta [Specifiche e limiti di Excel](https://support.microsoft.com/it-it/excel/excel-specifications-and-limits).

Le opzioni delle righe sono:

- Adatta automaticamente alla capacità: inserisce dati fino ai limiti standard del foglio di lavoro di Excel.
- Prime N righe
- Ultime N righe

**Nota**: solo il primo foglio delle dashboard viene esposto per l’importazione.Per importare un foglio di lavoro specifico, passa direttamente a tale foglio di lavoro.

#### Da un URL

1. Incolla l’URL e seleziona Cerca.
2. Visualizza l’anteprima dei dati, quindi seleziona Importa dati da Tableau.
3. Seleziona OK per confermare.

#### Da un’origine dati pubblicata

1. Verifica che l’origine sia contrassegnata con il tag `Excel`.Solo le origini con il tag vengono visualizzate.
2. Seleziona l’origine e seleziona Crea nuova query.
3. Scegli i campi con il selettore campi (Seleziona tutto o Deseleziona tutto).
4. Facoltativamente, seleziona Disaggrega dati per i dettagli a livello di riga.Questa operazione può richiedere tempo o causare un timeout e, una volta applicata l’aggregazione, la disaggregazione non è più disponibile.
5. Modifica i tipi di campo e l’aggregazione secondo le tue esigenze.
6. Seleziona Configura importazione.
7. Visualizza l’anteprima, quindi seleziona Importa dati da Tableau.

Gli insiemi di campi di grandi dimensioni possono attivare un avviso di troncamento.In questo caso, crea un’origine dati pubblicata di dimensioni inferiori contenente solo i campi necessari.

#### Gestire le importazioni di grandi dimensioni

Poiché i limiti standard di Excel hanno una portata molto ampia, filtra i campi in Tableau, riduci i campi o usa l’aggregazione anziché il dettaglio a livello di riga per rispettarli.

Alle misure vengono applicate aggregazioni predefinite in base alle selezioni effettuate nel selettore campi, a meno che tu non abbia scelto la disaggregazione.

Per evitare timeout, gli insiemi di dati di grandi dimensioni vengono aggiornati in segmenti incrementali anziché tramite un’unica richiesta di grande portata. Lo stato di avanzamento è visibile nel riquadro attività.Se l’esecuzione di una query richiede più di 30 secondi, viene visualizzata una notifica e il processo continua in background.

### Aggiornare i dati

- Seleziona Aggiorna dati dal menu dell’add-on.
- Seleziona gli elementi da aggiornare.
- Seleziona la destinazione dei dati aggiornati.Puoi scegliere Aggiorna in un nuovo foglio o Aggiorna nel foglio corrente. In questo caso i tuoi dati verranno sovrascritti.
- Seleziona Aggiorna dati.

Il risultato di ogni aggiornamento (utente, timestamp e stato) viene visualizzato nel riquadro attività dell’add-on.

### Esportare i dati di Excel in Tableau Cloud

L’esportazione dei dati di Excel in Tableau Cloud si basa sull’API Esplora in Tableau, che precarica una sessione di Web authoring con i dati del foglio di lavoro.

1. Apri l’add-on in Excel.
2. Scegli il sito Tableau Cloud.
3. Seleziona Esporta dati
4. Seleziona i fogli da esportare, quindi seleziona Esporta in Tableau Cloud.
5. Per completare il processo di esportazione, rivedi i dati in Tableau Cloud selezionando Visualizza dati in Tableau Cloud.
6. In Tableau Cloud seleziona Pubblica per salvare la nuova cartella di lavoro.

**Nota**: le tabelle pivot, le celle unite e le immagini in Excel non sono compatibili con Tableau Cloud.I contenuti incompatibili risultano disattivati e bloccano l’esportazione finché non li rimuovi.

#### Considerazioni sulla condivisione

La condivisione di una cartella di lavoro con contenuti di Tableau incorporati al suo interno non trasferisce le autorizzazioni di Tableau.Ogni utente che desideri aggiornare le immagini di Tableau o reimportare i dati deve disporre delle autorizzazioni appropriate per l’origine dati o la vista pertinente.Le autorizzazioni per i dati di Tableau sottostanti sono sempre valide, indipendentemente dal fatto che la cartella di lavoro sia stata condivisa.