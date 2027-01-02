---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a7c40884a6eb2e6f2f5cc81c7dbbbc3580fcf11d4f2c62b72f60a3d272a96bc4
title: Interagire con i dati su Tableau Mobile
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/mobile/mobile-user/tableau_mobile_interact.md
canonical_url: https://help.tableau.com/current/mobile/mobile-user/it-it/tableau_mobile_interact.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eedf810c128b9614774030b9124874160ee906f4399ac5789e28e6a457f661e3
description: Utilizzando Tableau Mobile, puoi interagire con le viste e le metriche pubblicate in Tableau Server e Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Interagire con i dati su Tableau Mobile

Utilizzando Tableau Mobile, puoi interagire con le viste e le metriche pubblicate in Tableau Server e Tableau Cloud.

## Utilizzare le metriche di Tableau Pulse per rimanere aggiornati

**Nota:** Tableau Pulse è disponibile esclusivamente per Tableau Cloud. Se Tableau Pulse non è visibile, chiedi all’amministratore di attivarlo per il sito. Per maggiori informazioni su Tableau Pulse, consulta [Informazioni su Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_intro.htm).

Accedi alle metriche di Tableau Pulse che segui su Tableau Mobile e visualizza informazioni dettagliate sui tuoi dati ogni volta che ne hai bisogno. Tableau Pulse è disponibile per Tableau Cloud e combina un livello di metriche, in cui i membri della tua organizzazione definiscono i valori chiave da monitorare, con una piattaforma per informazioni dettagliate che ti informa su tendenze, outlier e altre modifiche di tali metriche. Per informazioni sull’utilizzo di Tableau Pulse in Tableau Cloud, consulta [Esplorare le metriche con Tableau Pulse (solo in inglese)](https://help.tableau.com/current/online/it-it/pulse_explore_metrics.htm) e [Creare metriche con Tableau Pulse (solo in inglese)](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm).

Per aprire Tableau Pulse, seleziona Pulse dalla barra di navigazione. Quando apri Tableau Pulse, viene visualizzato un riepilogo delle principali informazioni dettagliate relative alle tue metriche, insieme a un feed di tutte le metriche che segui. Le informazioni dettagliate e le metriche presentate in questa schermata sono archiviate offline, quindi puoi visualizzare i valori più recenti delle metriche anche se non disponi di una connessione. Se non viene visualizzata un’anteprima offline, l’amministratore potrebbe aver disattivato le anteprime.

![Schermata iniziale di Tableau Pulse](/tableau/current/it-it/mobile/mobile-user/it-it/Img/pulse_mobile_home_revamp_insight_summary.png)

Le metriche non verranno visualizzate se non ne segui nessuna. Per trovare le metriche da seguire, accedi a Tableau Cloud con un browser Web e visita Tableau Pulse per esplorare tutte le metriche sul tuo sito. Per maggiori informazioni, consulta [Introduzione a Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_explore_metrics.htm#get-started-with-tableau-pulse). Se disponi di un ruolo sul sito Creator, Explorer amministratore sito o Explorer (autorizzato a pubblicare), puoi anche creare definizioni di metriche in Tableau Cloud. Per maggiori informazioni, consulta [Creare una definizione di metrica](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm#create-a-metric-definition).

### Esplorare le informazioni dettagliate

Tocca una metrica per aprire la relativa schermata di esplorazione delle informazioni dettagliate. Tutte le metriche selezionate in un riepilogo di Slack o tramite e-mail vengono aperte automaticamente nella schermata di esplorazione delle informazioni dettagliate anche in Tableau Mobile. Nella schermata di esplorazione delle informazioni dettagliate puoi passare dalla scheda Panoramica, che mostra il valore della metrica durante il periodo corrente, alla scheda Ripartizione, che mostra il modo in cui le diverse dimensioni contribuiscono al valore.

![Schermata di esplorazione delle informazioni dettagliate delle metriche](/tableau/current/it-it/mobile/mobile-user/it-it/Img/pulse_mobile_metric.png)

Sotto la sezione della panoramica e della ripartizione, puoi selezionare le domande suggerite per saperne di più sui fattori che determinano le modifiche nei dati. Se sono presenti modifiche insolite dei dati, anche queste vengono evidenziate qui da Tableau Pulse.

![Domande e risposte sulle informazioni dettagliate](/tableau/current/it-it/mobile/mobile-user/it-it/Img/pulse_mobile_qa.png)

### Regolare i filtri per le metriche

1. Apri la metrica che vuoi filtrare.
2. Seleziona l'icona di modifica accanto ai filtri correnti.
3. Regola il periodo di tempo e seleziona i campi da filtrare in base alle dimensioni elencate.  
    ![Opzioni di filtro della metrica](/tableau/current/it-it/mobile/mobile-user/it-it/Img/pulse_mobile_filters.png)
4. Seleziona Applica filtri.

Ogni metrica in Tableau Pulse rappresenta una combinazione univoca di intervallo di tempo e filtri. Quando filtri una metrica, Tableau Pulse crea una nuova metrica a cui vengono applicati i filtri eventualmente non già esistenti. I follower della metrica precedente non vengono trasferiti alla nuova metrica. Per tenere traccia della nuova metrica nella tua e-mail e nei riepiloghi di Slack e nella scheda Tableau Pulse, seguila.

### Gestire i follower

I follower che seguono una metrica possono vederla nella home page di Tableau Pulse e nei riepiloghi di Slack e via e-mail.

#### Aggiungere i follower

1. Nella metrica che desideri gestire, seleziona il menu Azioni (...).
2. Seleziona Gestisci follower.
3. Immetti i nomi utente o gruppo che desideri aggiungere, quindi seleziona Aggiungi.

Se aggiungi un gruppo di utenti a una metrica, tali utenti non potranno rimuoversi singolarmente. Per concedere agli utenti il controllo sulle metriche che seguono, aggiungili uno alla volta.

#### Rimuovere i follower

1. Nella metrica che desideri gestire, seleziona il menu Azioni (...).
2. Seleziona Gestisci follower.
3. Scorri rapidamente verso sinistra sul nome che desideri rimuovere, quindi seleziona Rimuovi.

### Condividere una metrica

Per condividere un collegamento a una metrica, tocca l’icona di condivisione nella parte superiore dello schermo. Questo pulsante apre le opzioni di condivisione per il tuo dispositivo mobile. Tableau Pulse attualmente non supporta la condivisione con altre persone tramite l’opzione di Tableau descritta in [Condividere contenuto](#share).

![Opzione per la condivisione della metrica](/tableau/current/it-it/mobile/mobile-user/it-it/Img/pulse_mobile_share.png)

### Personalizzare la scheda Pulse

Puoi personalizzare la scheda Pulse in Tableau Mobile ordinando e raggruppando le metriche. Ordina le metriche in base alla data dell'ultima osservazione oppure raggruppa le metriche che condividono una definizione di metrica o un'origine dati.

1. Nella scheda Pulse, seleziona l'icona Ordina.  
    ![Icona di ordinamento a forma di freccia](/tableau/current/it-it/mobile/mobile-user/it-it/Img/pulse_mobile_sort.png)
2. Seleziona come desideri ordinare le metriche, ad esempio raggruppandole in base alla definizione di metrica e in ordine crescente.
3. Seleziona Applica per utilizzare questo ordinamento solo in Tableau Mobile oppure seleziona Imposta ordine predefinito per applicare questo ordinamento anche alla home page Web di Tableau Pulse, al riepilogo Slack e al riepilogo e-mail.

### Controllare gli avvisi

Quando una metrica che stai seguendo passa a un intervallo di soglia sfavorevole o mostra una nuova tendenza sfavorevole, ricevi un avviso. Per maggiori informazioni sugli avvisi, consulta [Ricevere avvisi di Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_alerts.htm).

1. Nella scheda Pulse seleziona l’icona degli avvisi nell’angolo in alto a destra.
    
    ![Icona degli avvisi di Pulse](/tableau/current/it-it/mobile/mobile-user/it-it/Img/pulse_mobile_alert_icon.png)
2. La scheda Tutti gli avvisi mostra gli avvisi delle ultime 24 ore. Per visualizzare le metriche per le quali hai disattivato gli avvisi, seleziona la scheda Avvisi disattivati.

### Gestire gli avvisi per una metrica

Puoi stabilire se ricevere avvisi per le singole metriche.

#### Disattivare gli avvisi

1. Nella scheda Tutti gli avvisi scorri rapidamente verso sinistra su una metrica.
2. Seleziona Disattiva. Questa opzione disattiva tutti gli avvisi per la metrica in questione.

#### Attivare gli avvisi

1. Nella scheda Avvisi disattivati scorri rapidamente verso sinistra su una metrica.
2. Seleziona Attiva.

### Configurare il widget di Tableau per mostrare le metriche nella schermata Home

Il widget di Tableau mostra fino a due delle tue metriche di Pulse preferite. Per informazioni sull’aggiunta di widget sul dispositivo, consulta [aggiungere, modificare e rimuovere widget su iPhone](https://support.apple.com/it-it/guide/iphone/iphb8f1bf206/26/ios/26) nel Manuale utente di iPhone e [Aggiungere app, scorciatoie e widget alle schermate Home](https://support.google.com/android/answer/9450271) nella Guida di Android.

1. Dal pannello di navigazione di Tableau Mobile, seleziona Opzioni widget.
    
    ![Pannello di navigazione di Mobile con Opzioni widget evidenziato](/tableau/current/it-it/mobile/mobile-user/it-it/Img/pulse_mobile_options1.png)
2. Le metriche in Ordine di visualizzazione vengono visualizzate nel widget. Le metriche sotto l’elenco dei widget rappresentano le tue metriche preferite rimanenti. Seleziona l’icona ≡ per spostare una metrica verso l’alto o verso il basso. Se non vedi alcuna metrica in questa schermata, aggiungi le metriche che segui ai preferiti selezionando l’icona a forma di stella su una metrica.
    
    ![Opzioni widget che mostra le metriche relative a tempo di conversazione e attesa nella sezione della visualizzazione](/tableau/current/it-it/mobile/mobile-user/it-it/Img/pulse_mobile_options2.png)
3. Nell’angolo superiore destro di Opzioni widget seleziona l’icona delle impostazioni.
4. Disattiva Blocco app e attiva Abilita anteprime offline. È necessario configurare queste impostazioni in questo modo per consentire al widget di Tableau di sincronizzarsi con i dati. Se queste impostazioni sono abilitate o disabilitate dall’amministratore, rivolgiti all’amministratore di Tableau.
    
    ![Schermata delle impostazioni specifiche del widget per Blocco app e Abilita anteprime offline](/tableau/current/it-it/mobile/mobile-user/it-it/Img/pulse_mobile_options3.png)
5. Se disponi di un dispositivo iOS, verrà visualizzata un’impostazione aggiuntiva, **Accesso al sistema**. Attiva questa impostazione per consentire al widget di Pulse di sincronizzarsi con i dati mentre il dispositivo è bloccato.

### Nascondere e mostrare i suggerimenti di Tableau Pulse

La sezione Suggerimenti nella scheda Pulse mostra le metriche di tendenza. Puoi scegliere di nascondere o mostrare questa sezione.

1. Per nascondere la sezione dei suggerimenti, nella scheda Pulse seleziona la X nella scheda Suggerimenti per te.
2. Per ripristinare la sezione dei suggerimenti, apri le impostazioni di Tableau Mobile, quindi seleziona Mostra suggerimenti Pulse.

## Interagire con cartelle di lavoro e viste offline

Tableau Mobile archivia anteprime interattive delle cartelle di lavoro e delle viste a cui puoi accedere in modalità offline. In questo modo, se sei in viaggio e senza connessione, puoi comunque visualizzare i tuoi dati. Queste anteprime indicano l’ora dell’ultima sincronizzazione, in modo da poter sapere quanto sono aggiornate.

Le anteprime vengono generate per le cartelle di lavoro e le viste impostate come pagina iniziale, le cartelle di lavoro e le viste nei preferiti e le cartelle di lavoro e le viste nelle raccolte aggiunte ai preferiti.

Le anteprime consentono di scorrere, eseguire panoramiche e zoom di una visualizzazione, visualizzare informazioni sui dati ed evidenziare indicatori. Le funzionalità seguenti non sono tuttavia disponibili: filtri, informazioni combinate per più indicatori selezionati, Visualizzazione informazioni e analisi avanzate come linee di tendenza e di riferimento.

Quando sei online, queste anteprime vengono visualizzate durante il caricamento della vista più recente. Una volta terminato il caricamento, passerai automaticamente dall’anteprima alla vista più recente. Se interagisci con l’anteprima, il passaggio non verrà eseguito, in modo da non perdere le analisi effettuate. Quando sei pronto per visualizzare la vista più recente, seleziona la freccia nel piè di pagina per eseguire il passaggio.

![Visualizzazione con un messaggio in basso che indica che è disponibile la vista più recente e quando è avvenuta l’ultima sincronizzazione.](/tableau/current/it-it/mobile/mobile-user/it-it/Img/mobile_latest_view.png)

Se la vista non può essere caricata, viene mostrato un messaggio di errore con l’opzione per visualizzare i dettagli dell’errore. Verifica che sia disponibile una connessione e di avere attivato la VPN aziendale, se necessario, per caricare la vista più recente.

Puoi attivare o disattivare le anteprime interattive nelle [impostazioni dell’app](https://help.tableau.com/current/mobile/mobile-user/it-it/tableau_mobile_get_started.htm#Change). Tieni presente che gli amministratori di Tableau Server talvolta disabilitano le anteprime interattive per intere organizzazioni. Le viste particolarmente complesse possono essere visualizzate come immagini anche se sono supportate le anteprime interattive. L’amministratore può modificare la soglia di complessità. Se vengono visualizzate di frequente immagini statiche, richiedi all’amministratore di Tableau di [regolare le impostazioni di rendering sul lato client](https://help.tableau.com/current/mobile/mobile-admin/it-it/admin_mobile_snapshots.htm#optimize-clientside-rendering-with-tableau-server).

## Regolare e confrontare le metriche (ritirato)

**Ritiro della funzionalità legacy Metriche**

La funzionalità legacy Metriche di Tableau è stata ritirata in Tableau Cloud di febbraio 2024 e Tableau Server versione 2024.2. Nell’ottobre 2023, Tableau ha ritirato la possibilità di incorporare le metriche legacy in Tableau Cloud e in Tableau Server versione 2023.3. Con Tableau Pulse abbiamo sviluppato un’esperienza migliorata per tenere traccia delle metriche e porre domande sui dati. Per maggiori informazioni, consulta [Creare metriche con Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm) per conoscere la nuova esperienza e [Creare metriche e risolverne i problemi (ritirato)](https://help.tableau.com/current/online/it-it/metrics_create.htm) per informazioni sulla funzionalità ritirata.

Questa sezione fa riferimento alla funzionalità legacy Metriche. Per informazioni sulle metriche di Tableau Pulse in Tableau Mobile, consulta [Utilizzare le metriche di Tableau Pulse per rimanere aggiornati](#pulse).

Le metriche consentono di tenere traccia dei dati per i numeri di importanza chiave, ad esempio le vendite settimanali. Ottimizzate per i dispositivi mobili, le metriche sono facili da comprendere a colpo d’occhio. Per maggiori informazioni sulle metriche, consulta [Creare metriche e risolverne i problemi](https://help.tableau.com/current/pro/desktop/it-it/metrics_create.htm).

Le metriche hanno una funzionalità disponibile solo in Tableau Mobile che ti consente di regolare l’intervallo di date visualizzato nella sequenza temporale della metrica e di modificare il confronto. Queste regolazioni ti permettono di concentrarti sui dati più importanti.

1. Apri una metrica e seleziona il pulsante Regola e confronta. Questo pulsante viene visualizzato solo per le metriche con una sequenza temporale.
2. In Intervallo di date seleziona l’intervallo che desideri visualizzare nella sequenza temporale.
3. In Confronta con seleziona la data con cui desideri confrontare il valore corrente oppure seleziona Nessun confronto. Ciò influisce sul valore di modifica mostrato sotto il valore della metrica.
4. Per visualizzare una linea di confronto nella sequenza temporale della metrica, attiva Mostra linea di confronto.
5. Seleziona il pulsante Indietro per visualizzare le modifiche applicate alla metrica.

![Grafico di confronto tra i dati di una metrica per due anni](/tableau/current/it-it/mobile/mobile-user/it-it/Img/mobile_metrics_comparison.png)

### Le metriche mostrano i dati dalla prospettiva del relativo proprietario

Quando osservi una metrica, i numeri visualizzati per una misura potrebbero essere diversi da quelli mostrati nella vista connessa. Questo perché alcune viste filtrano i dati in base alle credenziali dell’utente che le visualizza. Le credenziali del proprietario vengono utilizzate quando si ottengono i dati per una metrica, in modo da visualizzare i dati dal punto di vista del proprietario.

## Condividere contenuto

Quando condividi contenuto direttamente con altri utenti tramite Tableau, questi ricevono una notifica con un collegamento a tale contenuto e il contenuto viene aggiunto anche a Condivisi con me, in modo che possano individuarlo facilmente in un secondo momento. Le notifiche possono essere inviate tramite e-mail, nel centro notifiche in-app o nell’app Tableau per Slack se il sito è connesso a un’area di lavoro Slack.

Per condividere direttamente tramite Tableau:

1. Nel contenuto da condividere seleziona l’icona di condivisione.
2. Seleziona Con altri utenti tramite Tableau. Le metriche di Tableau Pulse non supportano la condivisione con altre persone tramite l’opzione di Tableau.  
    ![Menu delle opzioni di condivisione](/tableau/current/it-it/mobile/mobile-user/it-it/Img/mobile_share_options.png)
3. Immetti il nome o il nome utente della persona con cui avviare la condivisione, quindi seleziona l’utente nell’elenco. Per questa persona deve esistere un account nel tuo sito Tableau.
4. Seleziona la freccia di invio.

Le opzioni di condivisione elencate in Altre opzioni ti consentono di copiare il collegamento al contenuto o inviare il collegamento tramite altre app di terze parti che hai installato, ma non prevedono l’invio di una notifica nell’app Tableau o Slack, né la visualizzazione del contenuto in Condivisi con me del destinatario.

La condivisione in Tableau non concede al destinatario l’autorizzazione a visualizzare il contenuto condiviso. Gli utenti possono richiedere l’accesso al contenuto che sono autorizzati a visualizzare se la richiesta di accesso è attivata sul tuo sito. Non è possibile configurare le autorizzazioni in Tableau Mobile. In alternativa, utilizza Tableau Cloud o Tableau Server in un browser Web. Per maggiori informazioni, consulta [Autorizzazioni](https://help.tableau.com/current/server/it-it/permissions.htm).

## Creare collegamenti da una vista a un’altra

I collegamenti da una vista di Tableau a un’altra vengono aperti direttamente in Tableau Mobile anziché in un browser, pertanto non è necessario tornare all’app. Questa soluzione è particolarmente utile se l’organizzazione utilizza gruppi di collegamenti di dashboard che consentono di esplorare altri contenuti Tableau.

## Aprire collegamenti esterni a viste e metriche

Se qualcuno ti invia un collegamento a una vista o a una metrica o se ricevi un’e-mail di notifica con un collegamento, puoi aprire il collegamento direttamente in Tableau Mobile. Basta selezionare il collegamento e questo verrà aperto nell’app oppure in un browser Web e sarà automaticamente eseguito il reindirizzamento all’app. Se viene visualizzato un messaggio che richiede l’autorizzazione per aprire il collegamento in Tableau Mobile, accetta la richiesta.

Se apri un collegamento per una versione di Tableau Server precedente alla 2020.2 o se l’amministratore di Tableau ha disattivato questa funzionalità, il collegamento non viene aperto automaticamente nell’app. Al contrario, il collegamento verrà aperto in un browser Web e sarà possibile selezionare il banner Apri in Tableau Mobile per aprirlo nell’app.

![Open in Tableau Mobile banner](/tableau/current/it-it/mobile/mobile-user/it-it/Img/mobile_open_banner.png)

Per maggiori informazioni, consulta [Controllare i collegamenti diretti per Tableau Mobile](https://help.tableau.com/current/mobile/mobile-admin/it-it/admin_mobile_links.htm).