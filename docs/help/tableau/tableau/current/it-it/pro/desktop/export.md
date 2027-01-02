---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 51faab27cdfd2d42829a0497b34ebfb54feb3ea0c535a0e7791c67eb639e5413
title: Scaricare viste e cartelle di lavoro
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/export.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/export.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4303eee8ccb07dd6d53b2c65ae19189303266e483318d53ac8d90ccf5a871b59
description: Download views and workbooks as an image, PDF, CSV, PowerPoint, and other formats on Tableau Cloud or Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Scaricare viste e cartelle di lavoro

**Nota:** per creare un collegamento a viste in altri formati anziché scaricarle, consulta [Collegamento a un PNG, PDF o CSV di una vista](https://help.tableau.com/current/pro/desktop/it-it/link_view.htm).In alternativa, se utilizzi Tableau Desktop, consulta [Esportare le viste](https://help.tableau.com/current/pro/desktop/it-it/save_export_image.htm) ed [Esportare i dati](https://help.tableau.com/current/pro/desktop/it-it/save_export_data.htm).

1. Nella parte superiore di una vista in Tableau Cloud o Tableau Server, fai clic su Scarica.In alternativa, fai clic sul pulsante di download ![Icona di download, rappresentata da un rettangolo con una freccia rivolta verso il basso.](/tableau/current/it-it/pro/desktop/it-it/Img/download_icon.png) visualizzato nella pagina.
    
    ![Icona di download con l’opzione di scelta del formato da scaricare.](/tableau/current/it-it/pro/desktop/it-it/Img/export1_92.png)
2. Seleziona un formato di download:
    
    **Nota:** i formati di download disponibili dipendono dalle autorizzazioni concesse dai proprietari del contenuto di Tableau e dagli amministratori del sito.
    
    ![Menu di scelta rapida con l’opzione per scaricare PowerPoint evidenziata.](/tableau/current/it-it/pro/desktop/it-it/Img/export_pp_online2.png)
    
    - **Immagine**: scarica un’immagine della vista in formato .png.Tutti i filtri, i parametri o le selezioni attualmente applicati in Tableau vengono riportati nell’immagine scaricata.Per le viste che includono estensioni o oggetti Pulse, consulta [Esportazione di viste con estensioni e oggetti Pulse](#Exportin).
    - **Dati**: apre una nuova scheda nella finestra del browser e visualizza i dati della vista sotto forma di riepilogo e di dettaglio.Puoi quindi scaricare i dati come file .csv (valori separati da virgola).
        
        Quando esegui il download da una dashboard, fai prima clic sul foglio specifico con i dati desiderati.
    - **Campi incrociati**: apre una finestra di dialogo per selezionare le opzioni di download.Se stai visualizzando una dashboard, seleziona un foglio della dashboard da scaricare.In Seleziona formato seleziona .csv o .xlsx (Microsoft Excel).
        
        Per le dashboard, verranno elencati tutti i fogli, inclusi i fogli nascosti.
        
        Tutti i filtri, i parametri o le selezioni attualmente applicati in Tableau vengono riportati nella tabella a campi incrociati scaricata.
    - **PDF**: apre una finestra di dialogo per selezionare le opzioni di download.In **Includi**, seleziona la parte della cartella di lavoro che vuoi scaricare.Seleziona la vista corrente, fogli specifici di una cartella di lavoro o una dashboard oppure tutto.Seleziona Ridimensionamento per controllare l’aspetto dell’immagine nel PDF.Seleziona Dimensioni foglio e Orientamento.
        
        Se scarichi una dashboard in formato PDF, gli oggetti della pagina Web non vengono inclusi.
    - **PowerPoint**: scarica i fogli selezionati come immagini in singole diapositive in una presentazione di PowerPoint.Per le viste senza schede, puoi selezionare solo il contenuto attualmente visibile.Tuttavia, i fogli nascosti visibili in una dashboard possono essere selezionati scegliendo Fogli specifici da questa cartella di lavoro.Se selezioni il foglio di una storia, tutti i punti della storia saranno esportati come diapositive separate.
        
        Tutti i filtri, i parametri o le selezioni attualmente applicati in Tableau vengono riportati nella presentazione esportata.Il file PowerPoint generato include una diapositiva con il nome della cartella di lavoro e la data di generazione del file.Il titolo è un collegamento ipertestuale che apre la cartella di lavoro in Tableau Cloud o Tableau Server.
    - **Cartella di lavoro Tableau**: scarica una cartella di lavoro che puoi aprire con Tableau Desktop.In alternativa, puoi selezionare Server > Apri cartella di lavoro in Tableau Desktop.
        
        Puoi scaricare la cartella di lavoro in versioni diverse di Tableau o mantenere la versione corrente.Ad esempio, se la cartella di lavoro deve essere aperta in Tableau Desktop2022.2, seleziona Tableau 2022.2.Per informazioni sulla compatibilità delle versioni, consulta [Rendere le cartelle di lavoro compatibili con le versioni precedenti](https://help.tableau.com/current/pro/desktop/it-it/publish_version_compatibility.htm).
        
        Quando si scaricano cartelle di lavoro e viste, il contenuto dei file .twb o .twbx viene archiviato come testo normale.Tutti i dati, compresi i valori dei filtri che possono fornire indicazioni semantiche sui dati, saranno leggibili da chiunque apra il file.

## Esportazione di viste con estensioni e oggetti Pulse

A partire da Tableau versione 2026.1, le esportazioni di immagini in Tableau Cloud supportano le estensioni di visualizzazione, le estensioni di dashboard e gli oggetti dashboard di Pulse per i download di immagini, le sottoscrizioni e le esportazioni delle API REST.Le esportazioni in PDF e PowerPoint non supportano questi oggetti e potrebbero apparire vuote.

### Elementi esportati

- **Tableau Cloud:** nelle esportazioni sono inclusi solo le estensioni attendibili di Tableau e gli oggetti Pulse.Il rendering delle estensioni abilitate alla rete non viene eseguito.
- **Tableau Server:** le esportazioni includono i contenuti accessibili tramite il servizio Snapshot contenuti Web in base ai criteri di rete dell’organizzazione, tra cui estensioni abilitate alla rete, oggetti pagina Web e oggetti immagine Web.Gli oggetti Pulse non sono supportati.
- Tableau Desktop: le esportazioni di immagini supportano le estensioni di dashboard, ma non le estensioni di visualizzazione.

### Stato di rendering e creazione

- Le esportazioni riflettono lo stato pubblicato o una vista personalizzata salvata.Le selezioni manuali o le evidenziazioni temporanee non vengono mantenute.
- Nel Web authoring, devi salvare la cartella di lavoro prima che questi oggetti vengano visualizzati in un download.

### Miglioramento della funzionalità di esportazione delle immagini per Tableau Server

A partire da Tableau versione 2026.3.1, Tableau Server include il servizio Snapshot contenuti Web per le esportazioni di immagini delle viste con contenuti sottoposti a rendering Web su Windows e su Linux.

- **Come funziona:** quando una vista contiene contenuti con rendering Web che l’esportazione legacy non riesce ad acquisire, il servizio carica la vista con un client server e genera un’immagine snapshot (PNG).
- **Confini di rete:** in Tableau Server, il servizio si attiene ai criteri di rete e alle impostazioni del firewall della tua organizzazione.
- **Controlli TSM:** per impostazione predefinita viene eseguita una sola istanza.Puoi scegliere la scalabilità su più nodi o disabilitare il servizio per utilizzare solo le esportazioni legacy.

**Nota:** il download di quantità molto grandi di dati può influire sulle prestazioni del server e potrebbe non essere completato correttamente.Verifica l’output quando esegui processi di esportazione in blocco o generi esportazioni da viste complesse.