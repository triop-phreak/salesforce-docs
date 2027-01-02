---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3f483a087a4dc9ea13b0555b2c808cbfc9e7b39b1efa2a146a2e44dbd7833736
title: Esplorare le dashboard con Guida ai dati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/data_guide.md
canonical_url: https://help.tableau.com/current/online/it-it/data_guide.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e6a7d6dd754e604c59311cac2d9cc54ff3cd89456308b0fd44afdf371a7d5691
description: Use Data Guide to add author descriptions and surface insights about a dashboard for users.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Esplorare le dashboard con Guida ai dati

Ti è mai capitato di scoprire una nuova dashboard Tableau e di chiederti che tipo di dati contiene o come utilizzarla? O hai mai pubblicato una nuova dashboard e desiderato di poter includere istruzioni su come utilizzare la tua dashboard?

Guida ai dati offre informazioni utili su una dashboard e informazioni dettagliate sui dati che contiene. Guida ai dati consente ai creatori di dashboard di fornire contenuto esplicativo agli utenti finali, come descrizioni e collegamenti alle risorse, direttamente nella dashboard. E la Guida ai dati fa emergere automaticamente informazioni dettagliate basate su [Interpreta i dati](https://help.tableau.com/current/pro/desktop/it-it/explain_data.htm) per aiutare gli utenti a trovare outlier significative e ottenere spiegazioni relative a un indicatore. Interpreta la visualizzazione (basata su Interpreta i dati) identifica le misure outlier e i potenziali driver principali alla loro base.

Questi dettagli rilevanti dal punto di vista contestuale possono aiutare gli utenti di dashboard a esplorare e utilizzare le nuove dashboard in modo più semplice, per consentire loro di trovare informazioni dettagliate più rapidamente, certi di visualizzare i dati giusti, fornire il contesto per i dati e generare confidenza nella loro comprensione della visualizzazione.

In alternativa, se disponi di un sito Tableau Cloud con Tableau+, puoi utilizzare la funzionalità Narrazioni della dashboard di Tableau Agent per esplorare la tua dashboard con l’intelligenza artificiale. Per maggiori informazioni, consulta [Creare narrazioni della dashboard con Tableau Agent (Beta)](https://help.tableau.com/current/pro/desktop/it-it/dashboard-narratives.htm).

## Personalizzare la Guida ai dati come autore

1. Dalla tua dashboard, scegli il pulsante Modifica.
2. Scegli Guida ai dati nella barra degli strumenti.
3. Nel riquadro Guida ai dati, digita una descrizione per consentire ai tuoi utenti finali di capire lo scopo della tua dashboard.
4. Seleziona Aggiungi collegamento e inserisci un’etichetta descrittiva per il testo del collegamento e l’URL.
5. Scegli OK.
6. Seleziona una visualizzazione (un foglio nel dashboard). La Guida ai dati si aggiorna automaticamente, in modo da consentire di aggiungere una descrizione e risorse aggiuntive pertinenti per ciascuna visualizzazione nella dashboard.
7. Digita una descrizione e aggiungi collegamenti pertinenti per la visualizzazione.
8. Scegli OK.

> [!TIP]
> 
> **Suggerimento:** per utilizzare la Guida ai dati per scrivere testo alternativo personalizzato in modo da migliorare l’accessibilità delle visualizzazioni, consulta [Mostra altro testo e rendilo utile](https://help.tableau.com/v0.0/pro/desktop/it-it/accessibility_create_view.htm#show-more-text-and-make-it-helpful).

## Esplorare la Guida ai dati come utente di dashboard

1. Dalla dashboard scegli Guida ai dati nella barra degli strumenti.
2. Leggi la descrizione della dashboard ed esplora le risorse fornite dall’autore della dashboard.
3. Espandi Dati in questa dashboard e Outlier rilevati per maggiori informazioni sui dati sottostanti utilizzati nella dashboard.
4. Seleziona una visualizzazione (un oggetto del dashboard).
5. Leggi la descrizione della visualizzazione ed esplora le risorse fornite dall’autore della dashboard.
6. Espandi Riepilogo dati e Outlier rilevati per maggiori informazioni sui dati utilizzati in quella visualizzazione.
7. Seleziona un indicatore (o più indicatori), ad esempio una barra in un grafico o una regione in una mappa, per visualizzare informazioni su Dati in questo indicatore e Filtri applicati. Seleziona un singolo indicatore per visualizzare le possibili spiegazioni per il relativo valore.  
      
    ![Breve animazione che mostra come la Guida ai dati mostra informazioni diverse quando fai clic su una dashboard, una vista o un indicatore](/tableau/current/it-it/online/it-it/Img/data_guide_ovw.gif)

## Esplorare Guida ai dati a diversi livelli

Per impostazione predefinita, la Guida ai dati è chiusa all’apertura di una cartella di lavoro. E puoi aprire la Guida ai dati nella barra degli strumenti. Nella parte superiore del riquadro di Guida ai dati, puoi vedere il nome della dashboard o visualizzazione che hai selezionato. Come autore della dashboard, puoi scrivere descrizioni sia per la dashboard che per le singole visualizzazioni che costituiscono la dashboard.

### Comprendere i dettagli a livello di dashboard

A livello di dashboard, Guida ai dati:

- Visualizza il nome della dashboard, l’autore e la data di pubblicazione più recente.
- Può includere una descrizione scritta dall’autore della dashboard e collegamenti alle risorse correlate, come video o pagine wiki.
- Elenca le origini dati utilizzate dalla dashboard e dettagli sui dati, ad esempio le dimensioni e le misure utilizzate.
- Rivela gli outlier rilevati nella dashboard e identificati da Interpreta i dati. Per maggiori informazioni, consulta [Introduzione a Interpreta i dati](https://help.tableau.com/current/online/it-it/explain_data_basics.htm).  
      
    ![Il riquadro Guida ai dati a livello di dashboard](/tableau/current/it-it/online/it-it/Img/data_guide_dashboard_level.png)

### Comprendere i dettagli a livello di visualizzazione

Quando un utente seleziona una visualizzazione specifica (oggetto della dashboard), Guida ai dati:

- Visualizza il nome della visualizzazione.
- Può includere una descrizione scritta dall’autore della dashboard e collegamenti alle risorse correlate, come video o pagine wiki.
- Elenca le origini dati utilizzate dalla dashboard, comprese le dimensioni e le misure utilizzate.
- Elenca i filtri applicati e i dati utilizzati nella visualizzazione, in modo da poter identificare in che modo i dati vengono influenzati dai filtri con cui interagiscono gli utenti. Vengono visualizzati solo i filtri che un utente può modificare.
- Contiene un riepilogo dei dati utilizzati nella visualizzazione, incluso il numero di punti dati e i dettagli di ordinamento.
- Rivela gli outlier rilevati nella visualizzazione e identificati da Interpreta i dati. Per maggiori informazioni, consulta [Introduzione a Interpreta i dati](https://help.tableau.com/current/online/it-it/explain_data_basics.htm).  
      
    ![Il riquadro Guida ai dati a livello di visualizzazione](/tableau/current/it-it/online/it-it/Img/data_guide_viz_level.png)

### Comprendere i dettagli a livello di indicatore

Quando un utente seleziona un indicatore o più indicatori (ad esempio una regione su una mappa), Guida ai dati:

- Visualizza il nome del marcatore.
- Elenca i filtri applicati e i dati utilizzati nella visualizzazione, così sai cosa include e cosa esclude.
- Rivela gli outlier rilevati nella visualizzazione e identificati da Interpreta i dati. Per maggiori informazioni, consulta [Introduzione a Interpreta i dati](https://help.tableau.com/current/online/it-it/explain_data_basics.htm).
    
      
    ![Il riquadro Guida ai dati a livello di indicatore](/tableau/current/it-it/online/it-it/Img/data_guide_mark_level.png)

### Ottenere i suggerimenti sulle metriche di Tableau Pulse

In Tableau Cloud, quando un utente seleziona una visualizzazione, la Guida ai dati mostra le metriche consigliate in base ai campi utilizzati in tale visualizzazione. Gli utenti possono selezionare una metrica consigliata per continuare a configurarla in Tableau Pulse. Per maggiori informazioni, consulta [Creare metriche con Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm).

Se non sono presenti campi che possono essere consigliati, ma l’origine dati utilizzata dalla visualizzazione è un’origine dati pubblicata, gli utenti possono selezionare l’origine dati a cui connettersi in Tableau Pulse. Se la Guida ai dati non è in grado di suggerire metriche, campi o un’origine dati, gli utenti possono comunque aprire Tableau Pulse per creare le metriche da zero.

![Riquadro Guida ai dati con le metriche consigliate](/tableau/current/it-it/online/it-it/Img/pulse_data_guide_bootstrapping.png)

## Controlla la visibilità di Guida ai dati

Per impostazione predefinita, la Guida ai dati è chiusa all’apertura di una cartella di lavoro. Quando apri o chiudi la Guida ai dati, rimane in questo stato per tutte le cartelle di lavoro sul sito. Nella versione 2023.1 o successive, un amministratore del sito può nascondere la Guida ai dati per tutti gli utenti. Questa operazione rimuove il pulsante Guida ai dati dalla barra degli strumenti di Tableau su tutte le cartelle di lavoro del sito. Per nascondere la Guida ai dati:

1. Dal pannello a sinistra scegli Impostazioni.
2. Dalla scheda Generale scorri fino alla sezione Disponibilità delle storie basate sui dati.
3. Scegli Nascondi.
4. Scegli Salva.