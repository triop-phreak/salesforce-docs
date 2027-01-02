---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e418bf1c240789b1aa9b174bc7e205941f1fae8c48d2417544ce2c4c41af330b
title: Introduzione a Tableau Mobile
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/mobile/mobile-user/tableau_mobile_get_started.md
canonical_url: https://help.tableau.com/current/mobile/mobile-user/it-it/tableau_mobile_get_started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0bcb4d0a19ac2c251a81b7cd953126653256820e3eb672ecee5b017085d21170
description: "Suggerimento: vuoi distribuire Tableau Mobile per la tua organizzazione?Consulta la Guida alla distribuzione di Tableau Mobile"
---
[Passa al contenuto principale](#main-content)

# Introduzione a Tableau Mobile

> [!TIP]
> 
> **Suggerimento:** vuoi distribuire Tableau Mobile per la tua organizzazione?Consulta la [Guida alla distribuzione di Tableau Mobile](https://help.tableau.com/current/mobile/mobile-admin/it-it/admin_mobile_intro.htm).

## Note sulla versione

### Elementi aggiunti a ottobre 2026

#### Controllare Tableau Mobile con la voce

Ora puoi utilizzare comandi vocali per spostarti all’interno dei contenuti di Tableau e controllare le notifiche e gli avvisi.Questi comandi sono attualmente disponibili solo per iOS.Per utilizzare questi comandi, prima di tutto attiva VoiceOver per iOS.Per l’elenco completo dei comandi vocali, consulta [Navigare utilizzando i comandi vocali (solo iOS)](https://help.tableau.com/current/mobile/mobile-user/it-it/tableau_mobile_explore.htm#voice).

**Avviso:** l’aggiornamento a iOS 27 potrebbe impedirti di accedere a Tableau Server o Tableau Cloud.Per maggiori informazioni, consulta [L’accesso a Tableau Mobile potrebbe non riuscire su iOS 27](https://help.salesforce.com/s/articleView?id=005460854&type=1) (in inglese).

### Elementi aggiunti ad agosto 2026

#### Comprendere i grafici delle metriche con i riepiloghi per le utilità per la lettura dello schermo

Con l’impostazione AI Summaries for Screen Readers (Riepiloghi IA per le utilità per la lettura dello schermo), Tableau Mobile utilizza le funzionalità di intelligenza artificiale sul tuo dispositivo per generare una descrizione dei grafici sparkline per le metriche di Tableau Pulse.La descrizione include dettagli chiave sugli elementi visivi del grafico, per consentirti di comprendere i dati quando utilizzi VoiceOver in iOS o TalkBack in Android.I dati non vengono mai inviati al provider di IA.Queste descrizioni vengono crittografate e archiviate in modo sicuro sul tuo dispositivo.Per informazioni su come modificare le impostazioni per Tableau Mobile, consulta [Modificare le impostazioni o passare da un sito all’altro](#Change).

#### Prepararsi al ritiro dell’app Tableau Mobile per Workspace ONE

L’app Tableau Mobile per Workspace ONE per i sistemi di gestione delle applicazioni mobili verrà ritirata.Se utilizzi l’app Tableau Mobile per Workspace ONE, contatta l’amministratore per assistenza con il passaggio a un’altra app.Per maggiori informazioni sul ritiro dell’app, consulta [Distribuire l’app con la gestione delle applicazioni mobili](https://help.tableau.com/current/mobile/mobile-admin/it-it/admin_mobile_intro.htm#deploy-the-app-with-mobile-application-management).

### Elementi aggiunti a luglio 2026

#### Visualizzare le metriche in modalità scura

La scheda Tableau Pulse ora utilizza il tema che hai impostato per Tableau Mobile.Puoi modificare il tema nelle impostazioni di Tableau Mobile.

1. Seleziona l’icona del menu (☰) nell’angolo in alto a sinistra della schermata.
2. Seleziona Impostazioni.
3. In Tema, seleziona Modalità scura.

![Scheda Pulse con metriche in modalità scura](/tableau/current/it-it/mobile/mobile-user/it-it/Img/pulse_dark_mode_mobile.png)

#### Esaminare i dettagli sui dati

Ora puoi accedere ai dettagli sui dati in Tableau Mobile.I dettagli sui dati contengono informazioni sull’origine dati e sui campi utilizzati da una vista, nonché informazioni sull’utilizzo di tale vista.Per accedere ai dettagli sui dati, in una vista seleziona il menu Azioni (⋯), quindi seleziona Visualizza i dettagli sui dati.

I dettagli sui dati fanno parte di Tableau Catalog.Per visualizzare i dettagli sui dati, la licenza di Tableau deve includere Data Management e l’amministratore deve attivare Tableau Catalog per il sito.Per maggiori informazioni, consulta [Informazioni su Tableau Catalog](https://help.tableau.com/current/online/it-it/dm_catalog_overview.htm).

![Opzione di menu Dettagli dati in una dashboard](/tableau/current/it-it/mobile/mobile-user/it-it/Img/mobile_data_details1.png)![Dettagli dati con le viste del foglio](/tableau/current/it-it/mobile/mobile-user/it-it/Img/mobile_data_details2.png)

#### Sincronizzare le metriche quando il dispositivo è bloccato (solo iOS)

Attiva la nuova impostazione di Tableau Mobile Accesso al sistema per consentire al widget delle metriche di Pulse di sincronizzarsi con i dati anche quando il dispositivo è bloccato.Se non attivi questa impostazione, il widget può sincronizzarsi solo quando il dispositivo è sbloccato.Per maggiori informazioni sul widget, consulta [Configurare il widget di Tableau per mostrare le metriche nella schermata Home](https://help.tableau.com/current/mobile/mobile-user/it-it/tableau_mobile_interact.htm#widget).

Gli amministratori possono applicare questa impostazione con l’impostazione AppConfig `DisableSystemAccessWhenLocked`.Per ulteriori informazioni, consulta [Personalizzare Tableau Mobile con AppConfig](https://help.tableau.com/current/mobile/mobile-admin/it-it/admin_mobile_ace.htm).

Questa impostazione riguarda i dispositivi iOS.I dispositivi Android possono sincronizzarsi con i tuoi dati quando sono bloccati senza alcuna configurazione aggiuntiva.

1. Seleziona l’icona del menu (☰) nell’angolo in alto a sinistra della schermata.
2. Seleziona Opzioni widget.
3. Seleziona l’icona delle impostazioni nell’angolo in alto a destra della schermata.
4. Attiva l’interruttore Accesso al sistema.

![Impostazione Accesso al sistema nella schermata delle impostazioni del widget](/tableau/current/it-it/mobile/mobile-user/it-it/Img/mobile_system_access.png)

### Elementi aggiunti a maggio 2026

#### Passare rapidamente tra i fogli in una cartella di lavoro

In una cartella di lavoro con più fogli, ora puoi usare tre dita per passare da un foglio all’altro.Se desideri passare a un foglio specifico, puoi comunque utilizzare l’icona delle viste nell’intestazione per selezionarlo.

![Passaggio rapido tra i fogli della cartella di lavoro Supermercato](/tableau/current/it-it/mobile/mobile-user/it-it/Img/mobile_switch_sheets.gif)

### Elementi aggiunti ad aprile 2026

#### Monitorare le metriche di Pulse dalla schermata Home

Per tenere d’occhio le tue metriche di Pulse preferite, aggiungi il widget Tableau alla schermata Home.Per fare in modo che il widget mostri le metriche di Pulse, dovrai aggiungere le metriche come preferite e regolare le impostazioni dell’app per consentire al widget di accedere ai tuoi dati.Per informazioni su come configurare le impostazioni e selezionare le metriche per il widget, consulta [Configurare il widget di Tableau per mostrare le metriche nella schermata Home](https://help.tableau.com/current/mobile/mobile-user/it-it/tableau_mobile_interact.htm#widget).

![Widget che mostra le metriche per il tempo di conversazione e l’attesa](/tableau/current/it-it/mobile/mobile-user/it-it/Img/pulse_mobile_widget.png)

### Elementi aggiunti a gennaio 2026

#### Disattivare gli avvisi per una metrica

Quando una metrica che stai seguendo passa a un intervallo di soglia sfavorevole o mostra una nuova tendenza sfavorevole, ricevi un avviso.Se non desideri ricevere avvisi per una metrica specifica, disattiva gli avvisi per tale metrica.Per disattivare gli avvisi, seleziona il menu Azioni (⋯) per la metrica interessata, quindi seleziona Disattiva avvisi.In alternativa, scorri rapidamente verso sinistra su un avviso, quindi seleziona Disattiva.

![Scorri rapidamente verso sinistra per disattivare l’avviso](/tableau/current/it-it/mobile/mobile-user/it-it/Img/pulse_mobile_turn_off_alert.png)

Per visualizzare l’elenco delle metriche per cui hai disattivato gli avvisi, seleziona l’icona degli avvisi nell’angolo in alto a destra della schermata Home di Pulse, quindi seleziona la scheda Avvisi disattivati.Se decidi di ricevere nuovamente gli avvisi, scorri rapidamente verso sinistra su una metrica, quindi seleziona Attiva.

### Elementi aggiunti a novembre 2025

#### Ricevere notifiche push per modifiche importanti alle tue metriche

Tableau Mobile ora ti invia avvisi sotto forma di notifiche push quando rileva modifiche sfavorevoli alle metriche che segui,ad esempio quando una metrica passa a un intervallo di soglia sfavorevole e quando viene rilevata una nuova tendenza sfavorevole.Tocca un avviso per ulteriori informazioni su queste modifiche ai dati.

![Notifica su dispositivo mobile per una tendenza sfavorevole](/tableau/current/it-it/mobile/mobile-user/it-it/Img/pulse_mobile_push_notification.png)

Per ricevere le notifiche push, devi attivare le notifiche per l’app Tableau sul tuo dispositivo.Se hai attivato le notifiche, riceverai queste notifiche anche se l’app Tableau Mobile è chiusa.Se hai un dispositivo Android, quando installi l’app Tableau queste notifiche sono disattivate per impostazione predefinita.

##### Attivare le notifiche su Android

1. Sul tuo dispositivo Android, passa a Settings (Impostazioni) > Notifications (Notifiche) > App notifications (Notifiche app).
2. Dal menu, seleziona All apps (Tutte le app).
3. Seleziona Tableau.
4. Nelle categorie di notifica, seleziona Show unused categories (Mostra categorie inutilizzate).
5. Seleziona Other (Altro).
6. Assicurati che l’interruttore Tableau Pulse sia attivato.

##### Attivare le notifiche su iOS

1. Sul tuo dispositivo iOS, passa a Settings (Impostazioni) > Notifications (Notifiche).
2. Seleziona Tableau.
3. Assicurati che l’interruttore Allow Notifications (Consenti notifiche) sia attivato.

### Elementi aggiunti ad agosto 2025

#### Esplorare i suggerimenti di Tableau Pulse

Consulta la sezione Suggerimenti per te nella scheda Pulse per esplorare le metriche di tendenza.Selezionando l'intestazione dei suggerimenti puoi accedere a una schermata con altri suggerimenti.Sui siti con un'edizione in licenza di Tableau+, vengono visualizzate anche le domande consigliate da porre con Domande e risposte avanzate.Per informazioni sulla visibilità di questi suggerimenti, consulta [Nascondere e mostrare i suggerimenti di Tableau Pulse](https://help.tableau.com/current/mobile/mobile-user/it-it/tableau_mobile_interact.htm#pulse-recommendations).

![Suggerimenti sulle metriche di Tableau Pulse](/tableau/current/it-it/mobile/mobile-user/it-it/Img/pulse_mobile_recommendations.png)

#### Accedere facilmente alle visualizzazioni connesse a Snowflake

Per le visualizzazioni che richiedono di connettersi a un'origine dati Snowflake, Tableau Mobile ora gestisce l'autenticazione nell'app, quindi non è necessario aprire un browser per l'autenticazione.Per informazioni sulla configurazione di una connessione Snowflake, consulta [Configurare OAuth per le connessioni Snowflake](https://help.tableau.com/current/pro/desktop/it-it/snowflake_oauth.htm).

### Elementi aggiunti a maggio 2025

#### Aggiungere e rimuovere follower delle metriche

Ora puoi gestire i follower per le metriche nella scheda Pulse in Tableau Mobile.In precedenza, potevi seguire o smettere di seguire le metriche personalmente, ma non potevi aggiungere altri utenti come follower.

Quando modifichi i filtri per una metrica di Tableau Pulse esistente, crei una nuova metrica con quell’insieme di filtri, se non ne esiste già uno.I follower della metrica precedente non vengono trasferiti.Aggiungi i follower in modo che gli altri utenti possano monitorare la nuova metrica.Per maggiori informazioni, consulta [Gestire i follower](https://help.tableau.com/current/mobile/mobile-user/it-it/tableau_mobile_interact.htm#followers).

### Elementi aggiunti ad aprile 2025

#### Disattivare le metriche dal riepilogo delle informazioni dettagliate

Tableau Pulse visualizza un riepilogo delle informazioni dettagliate nella parte superiore della scheda, evidenziando le informazioni chiave delle metriche che segui.Se non vuoi che Tableau Pulse includa informazioni su metriche specifiche in questo riepilogo, puoi disattivare tali metriche.Le metriche disattivate verranno comunque visualizzate nella sezione delle metriche seguite e nei riepiloghi e potrai riattivarle in qualsiasi momento.

Per disattivare una metrica, nella scheda Tableau Pulse, tocca il menu delle azioni (...) per la metrica, quindi seleziona Disattiva dal riepilogo delle informazioni dettagliate.La metrica verrà disattivata al successivo aggiornamento del riepilogo delle informazioni dettagliate.Questa modifica si applica ai riepiloghi delle informazioni dettagliate nell’e-mail e nei riepiloghi di Slack, nonché ai riepiloghi mostrati in Tableau Mobile e Tableau Cloud.Per maggiori informazioni, consulta [Personalizzare la home page e i riepiloghi](https://help.tableau.com/current/online/it-it/pulse_explore_metrics.htm#Grouping).

![Opzione per la disattivazione della metrica](/tableau/current/it-it/mobile/mobile-user/it-it/Img/pulse_mobile_muting.png)

#### Regolare i filtri per le metriche

Ora puoi filtrare per dimensione nelle metriche di Tableau Pulse.In precedenza, era possibile visualizzare questi filtri in Tableau Mobile, ma non era possibile modificarli.Per maggiori informazioni, consulta [Regolare i filtri per le metriche](https://help.tableau.com/current/mobile/mobile-user/it-it/tableau_mobile_interact.htm#time-filter).

![Regolazione dei filtri della metrica](/tableau/current/it-it/mobile/mobile-user/it-it/Img/pulse_mobile_filters.png)

### Elementi aggiunti a marzo 2025

#### Ricevere avvisi relativi a nuove tendenze sfavorevoli

Se Tableau Pulse rileva una nuova tendenza sfavorevole nei dati per una metrica che segui, riceverai una notifica sul tuo dispositivo mobile.Per maggiori informazioni, consulta [Ricevere avvisi sulle informazioni dettagliate di Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_alerts.htm).

![Notifica di Tableau Pulse su una nuova tendenza sfavorevole](/tableau/current/it-it/mobile/mobile-user/it-it/Img/pulse_mobile_alert.png)

#### Scoprire più informazioni approfondite con Domande e risposte avanzate (Tableau+, solo in lingua inglese)

La funzionalità di Domande e risposte avanzate (Scopri) semplifica l'individuazione di informazioni dettagliate su gruppi di metriche aziendali critiche e consente quindi di approfondire i dati nella pagina Scopri.Poiché si basa sull’IA in Tableau, puoi porre domande con parole tue per ottenere risposte sui tuoi dati.

Quando le metriche in Tableau Pulse vengono raggruppate per origine dati, definizione o intervallo di tempo, Scopri utilizza un algoritmo statistico per esaminare le metriche raggruppate e trovare informazioni dettagliate pertinenti, interessanti e adatte per l'analisi.

La funzionalità Domande e risposte avanzate è disponibile come funzionalità premium di Tableau.Per accedere a Domande e risposte avanzate su Tableau Mobile, seleziona Esplora altro su un gruppo di metriche.Per maggiori informazioni, consulta [Fare domande e scoprire informazioni dettagliate in Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_ask_discover_qa.htm).

![Domande e risposte avanzate di Tableau Pulse](/tableau/current/it-it/mobile/mobile-user/it-it/Img/pulse_mobile_discover.png)

### Elementi aggiunti a dicembre 2024

#### Visualizza altre metriche Pulse sul tuo telefono

Il layout rinnovato della scheda Pulse mostra più metriche sullo schermo, perché tu possa ottenere rapidamente una panoramica dei tuoi dati.Questo layout compatto è disponibile per i telefoni.

![Scheda Tableau Mobile Pulse che mostra 5 metriche](/tableau/current/it-it/mobile/mobile-user/it-it/Img/pulse_mobile_home_revamp_multi_metrics.png)

### Elementi aggiunti a ottobre 2024

#### Passaggio tra siti Tableau Cloud

Il selettore di siti è ora disponibile per gli utenti membri di più siti Tableau Cloud.Per informazioni su come spostarsi tra siti, consulta [Modificare le impostazioni o passare da un sito all’altro](#Change).Per informazioni su come semplificare il passaggio tra i siti amministrati, consulta [Semplificare il passaggio tra siti in Tableau Cloud](https://help.tableau.com/current/mobile/mobile-admin/it-it/admin_mobile_sso.htm#switch).

### Elementi aggiunti a settembre 2024

#### Personalizzare la scheda Pulse (solo Tableau+)

Ora puoi personalizzare la scheda Pulse ordinando e raggruppando le metriche per trovare facilmente quelle più importanti per te.Per maggiori informazioni, consulta [Personalizzare la scheda Pulse](https://help.tableau.com/current/mobile/mobile-user/it-it/tableau_mobile_interact.htm#sort).

### Elementi aggiunti a luglio 2024

#### Impostare Pulse come pagina iniziale

Ora puoi impostare la scheda Pulse, Esplora o Home come pagina iniziale in Tableau Mobile.Per maggiori informazioni, consulta [Impostare la pagina iniziale](https://help.tableau.com/current/mobile/mobile-user/it-it/tableau_mobile_explore.htm#start).

#### Modificare il filtro temporale sulle metriche

Quando visualizzi una metrica che segui, puoi regolare il filtro temporale per visualizzare i dati di periodi diversi.Per maggiori informazioni, consulta [Regolare i filtri per le metriche](https://help.tableau.com/current/mobile/mobile-user/it-it/tableau_mobile_interact.htm#time-filter).

### Elementi aggiunti a giugno 2024

#### Promemoria di Tableau Pulse

Hai mai dimenticato di controllare i tuoi dati?Tableau Mobile ora invia un promemoria quando non hai aperto Tableau Pulse di recente, così non perderai più informazioni dettagliate.Puoi attivare o disattivare questo promemoria modificando le impostazioni di notifica del tuo dispositivo relative a Tableau Mobile.

Elementi aggiunti a marzo 2024

#### Tracciamento dei dati e individuazione di informazioni dettagliate con Tableau Pulse

Tableau Pulse è ora disponibile per tutti i siti Tableau Cloud.In Tableau Mobile puoi vedere le metriche di Tableau Pulse che segui, in modo da poter accedere a informazioni dettagliate personalizzate ovunque ti trovi.Per maggiori informazioni, consulta [Utilizzare le metriche di Tableau Pulse per rimanere aggiornati](https://help.tableau.com/current/mobile/mobile-user/it-it/tableau_mobile_interact.htm#pulse).Tieni presente che per accedere a Tableau Pulse in Tableau Mobile, l’amministratore deve attivare Tableau Pulse per il sito.

Elementi aggiunti a gennaio 2024

#### Prova la versione beta di Tableau Pulse

Tableau Pulse è ora disponibile in versione beta per Tableau Mobile.Con Tableau Pulse puoi tenere traccia delle metriche che segui, scoprire informazioni dettagliate e ottenere risposte alle domande sui tuoi dati.Per maggiori informazioni, consulta [Utilizzare le metriche di Tableau Pulse per rimanere aggiornati](https://help.tableau.com/current/mobile/mobile-user/it-it/tableau_mobile_interact.htm#pulse).

Elementi aggiunti a marzo 2023

#### Aggiunta della modalità scura per il tema

Abbiamo aggiunto un nuovo tema con modalità scura in Tableau Mobile.Per attivare la modalità scura, seleziona Impostazioni > Tema.Scegli dall’impostazione predefinita del sistema, che rispetterà la tua preferenza per la modalità scura se impostata a livello di sistema, la modalità chiara e la modalità scura.

![Impostazioni del tema](/tableau/current/it-it/mobile/mobile-user/it-it/Img/mobile_dark_mode.png)

#### Interazione con i dati sottostanti

Quando visualizzi i dati sottostanti per una visualizzazione in Tableau Mobile, ora ottieni una tabella interattiva che puoi filtrare per campo.Per visualizzare i dati sottostanti, dal menu Azioni (…) in una vista, seleziona Scarica \> Dati.

Le opzioni per Visualizza dati in Tableau Mobile sono le stesse di Tableau Cloud o Tableau Server, ma ottimizzate per lo schermo di un dispositivo mobile.Per vedere la nuova esperienza di Visualizza dati, devi essere connesso a Tableau Cloud o Tableau Server versione 2023.1 o successiva.Per informazioni sui dati mostrati da Visualizza dati e su come personalizzarli, consulta [Visualizzare i dati sottostanti](https://help.tableau.com/current/pro/desktop/it-it/inspectdata_viewdata.htm).

Elementi aggiunti a ottobre 2022

#### Apertura più rapida dei collegamenti

Ora, quando apri un collegamento a una vista o una metrica, verrà visualizzata automaticamente l’opzione per accedere al sito pertinente prima di passare al contenuto.In precedenza, se non avevi effettuato l’accesso, veniva visualizzato un errore ed era necessario accedere manualmente al sito.Per maggiori informazioni, consulta [Aprire collegamenti esterni a viste e metriche](https://help.tableau.com/current/mobile/mobile-user/it-it/tableau_mobile_interact.htm#deep-links).

## Informazioni su Tableau Mobile

Tableau Mobile è l’app complementare per Tableau Cloud e Tableau Server che ti permette di accedere al tuo sito Tableau ovunque ti trovi.Disponibile per Android e iOS, Tableau Mobile ti consente di interagire con i contenuti del tuo sito e scoprire informazioni dettagliate sui dati, anche in modalità offline.

![Schermata Home di Tableau Mobile](/tableau/current/it-it/mobile/mobile-user/it-it/Img/mobile_home.png)

Tableau Mobile è progettato per visualizzare le visualizzazioni, ma non per crearle.Per creare una visualizzazione, utilizza Tableau Cloud o Tableau Server in un browser Web.

### Ottenere Tableau Mobile

[![Scaricalo da Google Play](https://help.tableau.com/tableau/current/it-it/mobile/mobile-user/it-it/Img/mobile_google_play.png)](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp)[![Scaricalo dall’App Store](https://help.tableau.com/tableau/current/it-it/mobile/mobile-user/it-it/Img/mobile_app_store.png)](https://apps.apple.com/us/app/tableau-mobile/id434633927)

Consulta le [specifiche tecniche per Tableau Mobile](https://www.tableau.com/it-it/products/techspecs#mobile) per conoscere i requisiti per il sistema operativo e la versione di Tableau.

## Accesso

Per utilizzare Tableau Mobile, devi accedere a un account su Tableau Server o Tableau Cloud.Se non disponi di un account, puoi [registrarti per una versione di prova di Tableau Cloud](https://www.tableau.com/it-it/products/cloud-bi).

Prima di accedere, assicurati di essere connesso alla VPN aziendale, se necessario.Se si verificano ripetuti problemi di accesso, contatta l’amministratore di Tableau.La modalità di autenticazione può variare in base all’ambiente Tableau.

### Confronto tra Tableau Server e Tableau Cloud

Utilizzando un browser Web, visita il sito Tableau.Per determinare se stai utilizzando Tableau Server o Tableau Cloud, confronta l’URL nella barra degli indirizzi con gli esempi seguenti.

- Un sito in Tableau Server: `https://my-server/#/site/my-site/home`
- Un sito in Tableau Cloud: `https://10az.online.tableau.com/#/site/my-site/home`

Non puoi accedere a Tableau Public (https://public.tableau.com) con l’app Tableau Mobile.È tuttavia possibile visitare il [sito Web Tableau Public](https://public.tableau.com) utilizzando un browser per dispositivi mobili.

### Accedere a Tableau Server

1. In Tableau Mobile seleziona Per iniziare se la schermata di accesso non viene visualizzata.
2. Nel campo URL server immetti l’indirizzo di Tableau Server.Inizia con `https://` o `http://` e termina prima del simbolo `/#`.Ad esempio, `https://my-server`.
    
    **Nota:** se ometti `https://` o `http://`dall’URL, Tableau Mobile tenterà di utilizzare solo le connessioni sicure (HTTPS).
    
    HTTP non viene utilizzato quando si omette `http://`, perché non consente la verifica del server e non offre la possibilità di mantenere riservate le comunicazioni.Se il server utilizza HTTP, devi immettere `http://` all’inizio dell’URL per connetterti a tale server.
    
    Potresti anche visualizzare un elenco di server personalizzati aggiunti dall’amministratore.Seleziona uno di questi server per accedere.
3. Seleziona Connettiti al server.
    
    Verrà visualizzata la schermata di accesso del server.Se non riesci ad accedere, contatta l’amministratore di Tableau per assistenza.

### Accedere a Tableau Cloud

1. In Tableau Mobile seleziona Per iniziare se la schermata di accesso non viene visualizzata.
2. Seleziona Connetti a Tableau Cloud.
3. Verrà visualizzata la schermata di accesso di Tableau Cloud.Se non riesci ad accedere, contatta l’amministratore di Tableau per assistenza.

## Modificare le impostazioni o passare da un sito all’altro

1. Seleziona l’icona del menu nell’angolo in alto a sinistra della schermata.
2. Seleziona Impostazioni per modificare le impostazioni predefinite dell’app.
    
    ![Apertura delle impostazioni di Tableau Mobile](/tableau/current/it-it/mobile/mobile-user/it-it/Img/tableau_mobile_settings.gif)
3. Seleziona Cambia sito, quindi seleziona il sito a cui passare.Se il sito a cui vuoi passare non è incluso nell'elenco, seleziona Disconnetti, quindi accedi al nuovo sito.
    
    ![Opzione di menu Cambia sito](/tableau/current/it-it/mobile/mobile-user/it-it/Img/tableau_mobile_site_switch.png)