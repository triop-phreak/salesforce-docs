---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a2f82272785ab566ee59b4aafd489ef30284b99e5b454974a3e9f10264cc1b79
title: Fase 7. Preparare Tableau Next
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/tableau-next/tableau_next_setup_guide_build.md
canonical_url: https://help.tableau.com/current/tableau-next/it-it/tableau_next_setup_guide_build.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 12ea58ce1ed15d9f31ddbd653702b9bc1268d47115735caee6f24e8c0c8608c3
description: "Step 7 of Tableau Next setup: build workspaces, models, metrics, and dashboards."
products:
  - Tableau Next
---
[Passa al contenuto principale](#main-content)

# Fase 7. Preparare Tableau Next

> [!WARNING]
> 
> A partire dal 14 ottobre 2025, Data Cloud è stato ribattezzato Data 360. Durante la transizione potresti riscontrare ancora riferimenti a Data Cloud nell’applicazione e nella documentazione. Anche se il nome è cambiato, la funzionalità e i contenuti rimangono invariati.

**Chi esegue questa fase?** Qualsiasi utente con l’insieme di autorizzazioni Amministratore Tableau Next, Analista piattaforma Tableau Next o Analista self-service Tableau Next.

**Informazioni su questa fase:** una volta completata la configurazione e abilitate le funzionalità, tu e il tuo team siete pronti ad analizzare i dati in Tableau Next e a eseguire operazioni su di essi.

## Creare aree di lavoro

**Perché:** tutti gli elementi in Tableau Next vengono creati all’interno di un’area di lavoro. Un’area di lavoro è una posizione flessibile in cui gli analisti possono creare e riutilizzare risorse di analisi per rispondere alle domande sui dati.

Come fare

1. Nella home page di Tableau Next, fai clic su Nuova area di lavoro.
2. Assegna un nome all’area di lavoro.
3. Aggiungi una descrizione per l’area di lavoro.

Ulteriori informazioni: [Analizzare i dati nelle aree di lavoro di Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_about.htm)

## Connettere i dati alle aree di lavoro

**Perché:** Tableau Next si basa su dati presenti in Data Cloud, accedendo a risorse che vi si trovano già o caricando dati (ad esempio un file CSV o Excel) da Tableau Next in Data Cloud.

Come fare

1. Aggiungi una risorsa di dati esistente.
    
    1. Nella scheda dell’area di lavoro, fai clic su Aggiungi, quindi seleziona Asset esistente.
    2. Nella finestra Seleziona un oggetto da aggiungere, seleziona le risorse da caricare.
    3. Per limitare la ricerca, filtra le risorse in base al tipo o immetti un nome nella casella di ricerca.
    4. Fai clic su Seleziona.
2. Carica un file.
    
    1. Da una nuova area di lavoro: fai clic su Connetti a nuovi dati, quindi su Carica file.
    2. Da un’area di lavoro esistente: fai clic su Aggiungi, seleziona Nuovi dati, quindi Carica file.

Ulteriori informazioni: [Aggiungere dati a un’area di lavoro di Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm)

## Creare modelli semantici

**Perché:** con i modelli semantici i dati vengono riuniti in un’unica fonte di verità, accessibile ovunque in Salesforce. I modelli semantici rappresentano un metodo con cui interpretare i dati in modo coerente in Salesforce associandoli alla logica e ai termini aziendali standardizzati.

Come fare

1. Dalla tua area di lavoro fai clic su Aggiungi e seleziona Nuovo modello semantico.
2. Seleziona l’oggetto modello di dati con cui desideri creare relazioni e fai clic su Seleziona.
3. Per aggiungere un altro oggetto dati, in Oggetti dati fai clic sull’icona con il segno più.
4. Se desideri connettere gli oggetti dati in base a un campo comune, puoi creare una relazione. Puoi eseguire questa operazione manualmente oppure farti [suggerire le relazioni](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm) da Einstein.
5. Fai clic su Mostra suggerimenti, quindi rivedi i suggerimenti e applicali, se necessario. Puoi sempre attivare o disattivare i suggerimenti utilizzando l’interruttore Relazioni suggerite.
6. Continua a creare il tuo modello aggiungendo altri oggetti dati, campi calcolati, parametri e viste logiche. Per maggiori informazioni, consulta [Struttura dei dati in un modello semantico](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_model_builder.htm).

**Nota:** se desideri utilizzare Concierge per esplorare i dettagli e le dashboard delle metriche con il linguaggio naturale, devi abilitare Preparazione per agente Analytics per il modello semantico partendo dal quale la metrica o la dashboard è stata creata.

Ulteriori informazioni: [Informazioni sui modelli semantici](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_models.htm)

## Definire e aggiungere metriche

**Perché:** una metrica è un KPI aziendale che puoi monitorare nel tempo e utilizzare per valutare le prestazioni e i processi aziendali. Una metrica deriva da una o più misure. A una metrica puoi applicare un sentimento (stabilendo, ad esempio, se un aumento è positivo o negativo), un’aggregazione (ad esempio somma, aggregazione non cumulativa, media, minimo, massimo) e altri contesti aziendali.

Come fare

1. Dalla tua area di lavoro apri il modello che desideri utilizzare per definire una metrica.
2. Per creare una nuova metrica, dal menu a discesa Nuovo seleziona Metriche.
3. Definisci la metrica. Per maggiori informazioni, consulta [Creazione di una metrica per un modello semantico in Data 360](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm).

Ulteriori informazioni: [Informazioni sulle metriche](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)

## Creare visualizzazioni e dashboard

**Perché:** Tableau Next è una piattaforma per l’analisi visiva. Le visualizzazioni e le dashboard sono essenziali per analizzare i dati in Tableau Next.

Come fare

La creazione di visualizzazioni e dashboard è troppo complessa per una singola sezione dettagliata di questa guida. Leggi questi documenti di guida per capire come creare visualizzazioni e dashboard ricche di funzionalità in Tableau Next.

- [Creazione di visualizzazioni approfondite in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm)
    
    Le visualizzazioni sono rappresentazioni visive dei dati sotto forma di grafico o diagramma. Una visualizzazione è uno strumento potente per l’esplorazione e l’analisi dei dati. In Tableau Next puoi creare visualizzazioni con funzionalità, filtri, calcoli e azioni di livello avanzato.

- [Creazione di cruscotti digitali efficaci con Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm)
    
    La dashboard di Tableau Einstein è progettata per semplificare il flusso di lavoro fornendo una panoramica chiara e intuitiva di tutte le informazioni critiche che ti servono. Che si tratti di tenere traccia delle metriche delle prestazioni, gestire le attività o monitorare dati chiave, le dashboard riuniscono tutto in un’unica posizione.

## Condividere e incorporare risorse

**Perché:** condividi le tue aree di lavoro e le tue risorse con altri utenti. Incorpora le metriche e le dashboard di Tableau Next all’interno di pagine Lightning.

Come fare

1. Condividi una risorsa di Tableau Next con un utente
    
    1. In un’area di lavoro, in una dashboard, in una visualizzazione o in un modello semantico, fai clic su Condividi.
    2. Nella scheda Gestisci accesso, immetti il nome dell’utente con cui desideri creare una condivisione, quindi seleziona l’utente.
    3. Per le aree di lavoro, seleziona il ruolo Viewer o Editor per l’utente. Per altri tipi di risorse è disponibile solo il ruolo Viewer.
    4. Fai clic su Aggiungi.
    5. Fai clic su Fine per chiudere le opzioni di condivisione.
2. Aggiungi una dashboard di Tableau Next a una pagina Lightning
    
    1. Nella pagina Lightning in cui desideri incorporare una dashboard, fai clic sull’icona Imposta e seleziona Modifica pagina.
    2. Dalla tavolozza dei componenti del Generatore di app Lightning seleziona Cruscotto digitale Tableau Next e trascina il componente sulla pagina.
    3. Nel pannello delle proprietà del componente, utilizza l’elenco a discesa della dashboard per selezionare la dashboard in cui incorporare e configurare il resto delle proprietà.
    4. Dopo aver incorporato il componente, salva e attiva la pagina Lightning.
3. Aggiungi una dashboard di Tableau Next a una pagina Lightning
    
    1. Nella pagina Lightning in cui desideri incorporare una metrica fai clic sull’icona Configurazione e seleziona Modifica pagina.
    2. Dalla tavolozza dei componenti del Generatore di app Lightning seleziona Metrica Tableau Next e trascina il componente nella pagina.
    3. Nel riquadro delle proprietà del componente, configura le proprietà.
    4. Dopo aver incorporato il componente, salva e attiva la pagina Lightning.

Ulteriori informazioni: [Condividere e incorporare](https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_share.htm&type=5)

## Il gioco è fatto!

Congratulazioni! Hai creato contenuto di analisi in Tableau Next.

## Risorse

- [Analisi dei dati in aree di lavoro di Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_about.htm&type=5)
- [Aggiungere dati a un’area di lavoro di Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm&type=5)
- [Creare una relazione con Relazioni suggerite](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm)
- [Abilitare Preparazione per agente Analytics](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_agent_readiness_enable.htm)
- [Struttura dei dati in un modello semantico](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_model_builder.htm)
- [Informazioni sui modelli semantici](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_models.htm)
- [Creazione di una metrica per un modello semantico in Data 360](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm)
- [Informazioni sulle metriche](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)
- [Creazione di visualizzazioni approfondite in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm)
- [Creazione di cruscotti digitali efficaci con Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm)
- [Condividere e incorporare](https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_share.htm&type=5)