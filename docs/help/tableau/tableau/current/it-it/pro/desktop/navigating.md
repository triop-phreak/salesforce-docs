---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc770ccc9f5b0377e47a3ad6230c01eb5cc0bfd0a847944dfa3e9ea75a44446b
title: Esplorare il proprio sito Tableau
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/navigating.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/navigating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: be1b3f2bb5d4a26de15456d9c6c46d3fb5ee5bba203ce87b4f7ac7753527a6ec
description: Tour your Tableau site to find projects, workbooks, views, and data sources.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Esplorare il proprio sito Tableau

Quando accedi a Tableau Server o Tableau Cloud, la prima pagina visualizzata è simile all’esempio seguente.

![Pagina Home](/tableau/current/it-it/pro/desktop/it-it/Img/home_overview_262.4.png)

- **A** -[Selettore del sito](#Identify)(sew hai accesso a più di un sito)
- **B** - Home
- **C** - Menu di navigazione
- **D** - Notifiche
- **E** -[Impostazioni del contenuto e dell’account](https://help.tableau.com/current/pro/desktop/it-it/useracct.htm)

Possono essere visualizzate funzionalità aggiuntive se il tuo sito dispone della licenza di Data Management, che include Tableau Catalog, Tableau Prep Conductor e altre funzionalità di gestione dei dati. Quando Tableau Catalog è abilitato, è possibile visualizzare una pagina Risorse esterne, visualizzare le informazioni sulla derivazione dei dati e altro ancora. Puoi anche visualizzare le connessioni virtuali elencate come un altro tipo di contenuto di Tableau. Per maggiori informazioni, consulta Utilizzare Data Management nella Guida di [Tableau Cloud](https://help.tableau.com/current/online/it-it/dm_overview.htm) o [Tableau Server](https://help.tableau.com/current/server/it-it/dm_overview.htm).

Inoltre, dalla pagina Home o Esplora puoi caricare le cartelle di lavoro direttamente sul tuo sito Tableau. A partire da Tableau Cloud versione 2026.2.4 è anche possibile caricare flussi. Per maggiori informazioni, consulta [Caricare cartelle di lavoro in un sito Tableau](https://help.tableau.com/current/pro/desktop/it-it/upload.htm) o [Gestire un flusso](https://help.tableau.com/current/online/it-it/prep_conductor_manage_flow.htm).

## Esplorare e trovare contenuti

Fai clic su Esplora nel menu di navigazione per visualizzare tutto il contenuto a cui hai accesso attraverso il tuo sito Tableau. Il ruolo e le autorizzazioni del sito determinano il contenuto che puoi visualizzare e le opzioni disponibili.

![Pagina Esplora](/tableau/current/it-it/pro/desktop/it-it/Img/navigate_site.png)

- **A** - Menu del tipo di contenuto
- **B** - [Ricerca rapida](https://help.tableau.com/current/pro/desktop/it-it/search.htm#Quick)
- **C** - Filtra i risultati

Per impostazione predefinita, Esplora mostra i Progetti principali. Per visualizzare altri tipi di contenuto, selezionali dal menu a discesa del tipo di contenuto.

![Menu del tipo di contenuto in Esplora](/tableau/current/it-it/pro/desktop/it-it/Img/explore_content_type.png)

### Progetti

I progetti consentono di organizzare il contenuto nel sito. I progetti di alto livello possono contenere altri progetti (nidificati), con una gerarchia navigabile come il file system nel computer.

Quando apri un progetto, viene visualizzato tutto il contenuto presente in un’unica pagina, inclusi eventuali progetti nidificati.

![Pagina Progetto](/tableau/current/it-it/pro/desktop/it-it/Img/mycontent_project.png)

Per visualizzare solo tipi di contenuto specifici in un progetto, fai clic sul menu a discesa Tipo di contenuto e seleziona i tipi di contenuto che desideri visualizzare. Puoi selezionare l’opzione Mostra le cartelle di lavoro come viste per visualizzare tutte le singole viste e le viste personalizzate di una cartella di lavoro presenti nella pagina del progetto.

![Menu del tipo di contenuto in Progetto](/tableau/current/it-it/pro/desktop/it-it/Img/content_type.png)

### Cartelle di lavoro

Una pagina di cartella di lavoro mostra le viste incluse nella cartella di lavoro, le origini dati utilizzate dalla cartella di lavoro, le metriche create dalle viste nella cartella di lavoro, le viste personalizzate, le sottoscrizioni utente alla cartella di lavoro o alle singole viste, i dati di derivazione (se Tableau Catalog è abilitato ) e le statistiche sull’utilizzo.

![Pagina Cartella di lavoro](/tableau/current/it-it/pro/desktop/it-it/Img/mycontent_wkbks.png)

Per maggiori informazioni sulla creazione di cartelle di lavoro, consulta [Creator: introduzione al Web authoring](https://help.tableau.com/current/pro/desktop/it-it/getstarted_web_authoring.htm).

### Viste

In una pagina di vista vengono mostrate le opzioni per interagire con la vista, incluse le opzioni di condivisione, sottoscrizione e modifica. Le opzioni disponibili nella barra degli strumenti variano a seconda della configurazione del sito e delle tue autorizzazioni.

![Pagina Vista](/tableau/current/it-it/pro/desktop/it-it/Img/mycontent_view.png)

Quando una cartella di lavoro viene pubblicata da Tableau Desktop con l’opzione Mostra fogli come schede selezionata, puoi visualizzare ogni foglio facendo clic sulle schede sotto la barra degli strumenti della vista.

![Barra degli strumenti di Tableau Cloud con opzioni di navigazione per Panoramica, Prodotto, Clienti, Spedizione, Prestazioni, Modello di commissione, Dettagli ordine, Previsione e Previsione ipotetica. La barra dei menu include pulsanti per modificare i dati e visualizzare i dati originali.](/tableau/current/it-it/pro/desktop/it-it/Img/nav_tab_view1.png)

Per maggiori dettagli su come lavorare con le viste, consulta [Cosa posso fare in una vista Web di Tableau?](https://help.tableau.com/current/pro/desktop/it-it/viewer_tut.htm)

### Metriche

Una pagina di metrica mostra il valore corrente per la metrica, l’ultimo aggiornamento della metrica e i dettagli sulla metrica, ad esempio il proprietario, la descrizione e la definizione. Se la metrica ha una dimensione della data come parte della relativa definizione, verrà mostrata una sequenza temporale che visualizza i valori cronologici per la metrica.

![Pagina Metrica](/tableau/current/it-it/pro/desktop/it-it/Img/mycontent_metric.png)

Per maggiori informazioni sulle metriche, consulta [Creare metriche e risolverne i problemi (ritirato)](https://help.tableau.com/current/pro/desktop/it-it/metrics_create.htm).

**Ritiro della funzionalità legacy Metriche**

La funzionalità legacy Metriche di Tableau è stata ritirata in Tableau Cloud di febbraio 2024 e Tableau Server versione 2024.2. Nell’ottobre 2023, Tableau ha ritirato la possibilità di incorporare le metriche legacy in Tableau Cloud e in Tableau Server versione 2023.3. Con Tableau Pulse abbiamo sviluppato un’esperienza migliorata per tenere traccia delle metriche e porre domande sui dati. Per maggiori informazioni, consulta [Creare metriche con Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm) per conoscere la nuova esperienza e [Creare metriche e risolverne i problemi (ritirato)](https://help.tableau.com/current/online/it-it/metrics_create.htm) per informazioni sulla funzionalità ritirata.

### Origini dati

Una pagina dell’origine dati mostra le connessioni ai database o ai dati basati su file e le cartelle di lavoro connesse all’origine dati. Se l’origine dati è un’estrazione, la pagina mostra gli aggiornamenti pianificati delle estrazioni.

Puoi utilizzare Chiedilo ai dati per esaminare i dati direttamente dalla pagina dell’origine dati. Digita una domanda e ottieni immediatamente una visualizzazione come risposta. Per maggiori informazioni, consulta [Creare automaticamente le viste con Chiedilo ai dati](https://help.tableau.com/current/pro/desktop/it-it/ask_data.htm).

![Pagina Origine dati](/tableau/current/it-it/pro/desktop/it-it/Img/mycontent_dspage.png)

Durante la visualizzazione dell’elenco di origine dati, per visualizzare i dettagli di autenticazione e connessione, seleziona Connessioni dal menu Mostra come.

![Opzioni del menu Origine dati](/tableau/current/it-it/pro/desktop/it-it/Img/contentanal_ds_show.png)

### Lenti di Chiedilo ai dati

Una lente di Chiedilo ai dati fornisce un sottoinsieme curato di dati da un’origine dati, rendendo più facile trovare risposte pertinenti alle tue domande. Per maggiori informazioni, consulta [Creare lenti che focalizzano Chiedilo ai dati per destinatari specifici](https://help.tableau.com/current/pro/desktop/it-it/ask_data_lenses.htm#ask_data_lenses.htm).

![Pagina Lente di Chiedilo ai dati](/tableau/current/it-it/pro/desktop/it-it/Img/ask_data_lens_page.png)

### Ruoli dati

Una pagina del ruolo dati mostra i ruoli dati personalizzati pubblicati nel sito o nel server. Puoi creare ruoli dati personalizzati in Tableau Prep Builder utilizzando i valori dei campi nell’insieme di dati e pubblicarli su Tableau Server o Tableau Cloud per condividerli con gli altri utenti. Puoi utilizzare i ruoli dati per convalidare i valori dei campi durante la pulizia dei dati.

![Tabella che visualizza i valori dei ruoli dati, completa di barra di ricerca e con un elenco parziale di nomi.](/tableau/current/it-it/pro/desktop/it-it/Img/mycontent_data_role.png)

Per maggiori informazioni sulla creazione e l’utilizzo dei ruoli dati per la pulizia dei dati, consulta [Utilizzare i ruoli dati per convalidare i dati](https://help.tableau.com/current/prep/it-it/prep_validate_data.htm) nella Guida online di Tableau Prep.

### Flussi

La pagina del flusso consente di visualizzare, modificare, monitorare e gestire il flusso ed eseguirlo su richiesta. Se disponi di una licenza di Data Management con Tableau Prep Conductor attivato, puoi pianificare l’esecuzione del flusso o configurare attività collegate per eseguire più flussi uno dopo l’altro.

![Pagina Flusso](/tableau/current/it-it/pro/desktop/it-it/Img/mycontent_flow.png)

Per maggiori informazioni sull’utilizzo dei flussi, consulta [Mantenere aggiornati i dati relativi ai flussi](https://help.tableau.com/current/prep/it-it/prep_conductor_overview.htm) nella guida di Tableau Prep.

### Connessioni virtuali

Le connessioni virtuali forniscono un punto di accesso centrale ai dati. Puoi utilizzare una connessione virtuale per creare un’origine dati, una cartella di lavoro o un flusso. Puoi avere la certezza che i dati siano sempre aggiornati, perché la pianificazione dell’aggiornamento dell’estrazione è già stata impostata. Inoltre, puoi condividere i contenuti liberamente, sapendo che non metterai a rischio la sicurezza perché i criteri dati che applicano la sicurezza a livello di riga vengono sempre applicati. Per maggiori informazioni, consulta Utilizzare una connessione virtuale nella Guida di [Tableau Cloud](https://help.tableau.com/current/online/it-it/dm_vconn_use.htm) o [Tableau Server](https://help.tableau.com/current/server/it-it/dm_vconn_use.htm).

![Selezione di una connessione virtuale durante la connessione ai dati](/tableau/current/it-it/pro/desktop/it-it/Img/dm_vconn_content_type_tour.png)

## Accedere rapidamente ai contenuti importanti

Oltre a esplorare i contenuti nei progetti, sfrutta le seguenti aree del sito per tenere traccia degli elementi che sono importanti per te:

- Spazio personale: una posizione privata in cui gli utenti Explorer e Creator possono salvare o modificare il proprio lavoro. Per maggiori informazioni, consulta [Creare e modificare contenuti privati nello spazio personale](https://help.tableau.com/current/pro/desktop/it-it/personal_space.htm).
- Preferiti - Aggiungi qualsiasi tipo di contenuto ai preferiti.
- Recenti - Visualizza le viste, le metriche e i flussi a cui hai eseguito l’accesso più di recente.
- Condivisi con me - Trova gli elementi che ti hanno inviato altri utenti.
- Raccolte - Crea la tua raccolta di elementi correlati o accedi alle raccolte create da altri utenti. Per maggiori informazioni, consulta [Organizzare gli elementi in una raccolta](https://help.tableau.com/current/pro/desktop/it-it/collections.htm).

## Visualizzare il contenuto come elenco o griglia

Puoi visualizzare il contenuto come elenco o griglia di anteprime facendo clic sulle icone Visualizza come.

Questa è la vista a elenco:

![Vista a elenco](/tableau/current/it-it/pro/desktop/it-it/Img/navigate_list.png)

Nella vista a elenco:

- ![Icona di un progetto](/tableau/current/it-it/pro/desktop/it-it/Img/project_icon.png) indica un progetto
- ![Icona di una cartella di lavoro](/tableau/current/it-it/pro/desktop/it-it/Img/wkbk_icon.png) indica una cartella di lavoro
- ![Icona di una vista](/tableau/current/it-it/pro/desktop/it-it/Img/view_icon.png) indica una vista
- ![Icona di una metrica](/tableau/current/it-it/pro/desktop/it-it/Img/metrics_icon.png) indica una metrica
- ![Icona di una lente di Chiedilo ai dati](/tableau/current/it-it/pro/desktop/it-it/Img/lens_icon.png) indica una lente di Chiedilo ai dati
- ![Icona di un’origine dati](/tableau/current/it-it/pro/desktop/it-it/Img/datasource_icon_published.png) indica un’origine dati
- ![Icona di un ruolo dati](/tableau/current/it-it/pro/desktop/it-it/Img/data_role_icon.png) indica un ruolo dei dati
- ![Icona di un flusso](/tableau/current/it-it/pro/desktop/it-it/Img/flow_icon.png) indica un flusso
- ![Icona di una connessione virtuale](/tableau/current/it-it/pro/desktop/it-it/Img/vconn_icon.png) indica una connessione virtuale

Questa è la vista a griglia:

![Vista anteprime](/tableau/current/it-it/pro/desktop/it-it/Img/navigate_thumbnail.png)

Nella vista a griglia puoi passare il puntatore sulle anteprime per visualizzare i dettagli relativi al contenuto.

![Informazioni per una vista](/tableau/current/it-it/pro/desktop/it-it/Img/content_tooltip.png)

## Ordinare il contenuto

Per ordinare gli elementi, fai clic sul menu a discesa Ordina per. Puoi ordinare in base a caratteristiche quali nome, proprietario, numero di viste e data di creazione.

In questo esempio vengono visualizzate le opzioni di ordinamento per il numero di viste di pagina.

![Selezione dell’opzione di ordinamento](/tableau/current/it-it/pro/desktop/it-it/Img/nav_sort.png)

Puoi inoltre ordinare un elenco facendo clic sull’intestazione della colonna. Una freccia indica l’ordine: crescente (freccia su) o decrescente (freccia giù).

![Clic sull’intestazione per ordinare](/tableau/current/it-it/pro/desktop/it-it/Img/navigate_list_sort.png)

## Identificare i siti e navigare nei siti

Ogni sito su Tableau Server e Tableau Cloud dispone di un nome e un ID.

In Tableau Server, se esiste un solo sito, tale sito è definito come predefinito. Quando accedi al sito Predefinito, l’URL del browser sarà simile al seguente:

https://server-name/#/home

Se hai accesso a più siti, selezionane uno quando esegui l’accesso.

Su Tableau Cloud o su un’istanza di Tableau Server che esegue più siti, l’URL del browser include #/sito/ seguito dall’ID del sito. Se l’URL non include /sito, hai effettuato l’accesso al sito predefinito.

L’URL seguente mostra un sito Tableau Server locale con ID finance:

**https://localhost/#/site/finance/home**

Dopo aver effettuato l’accesso, puoi passare a un altro sito selezionandolo dal selezionatore siti. Se hai accesso a un solo sito, non visualizzerai il selettore del sito.

![Menu Sito](/tableau/current/it-it/pro/desktop/it-it/Img/ms_sitemenu2.png)

## Tableau Pulse

Disponibile per Tableau Cloud, Tableau Pulse ti aiuta a rimanere aggiornato con i tuoi dati fornendo informazioni dettagliate sulle metriche. Puoi seguire le metriche per ricevere un riepilogo con le modifiche ai dati tramite e-mail o in Slack e visitare la pagina dei dettagli di una metrica in Tableau Cloud per porre domande sui dati e saperne di più.

![Panoramica delle metriche di Pulse](/tableau/current/it-it/pro/desktop/it-it/Img/pulse_metric_details.png)

Le metriche di Tableau Pulse sono basate sulle origini dati pubblicate sul tuo sito Tableau, ma le metriche di Tableau Pulse sono separate dagli altri contenuti del sito e non vengono visualizzate nei progetti in Esplora. Per accedere a Tableau Pulse, dal menu di navigazione seleziona Pulse. Per maggiori informazioni, consulta [Creare metriche con Tableau Pulse](https://help.tableau.com/current/online/it-it/pulse_create_metrics.htm).

![Punto di ingresso di Pulse nella navigazione del sito](/tableau/current/it-it/pro/desktop/it-it/Img/pulse_nav_entry.png)