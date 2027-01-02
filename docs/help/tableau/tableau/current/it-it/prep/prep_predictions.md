---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 413e96761a1b603cea5ffbc8747f8ca9c3042745850a4f6058655715adfe2e6d
title: Aggiungere le previsioni di Einstein Discovery al flusso
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/prep/prep_predictions.md
canonical_url: https://help.tableau.com/current/prep/it-it/prep_predictions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d27fbf87609593c22a487c3af46c2a2963801495053a6d800034032e5c7b2882
description: Add Einstein Discovery predictions to a Tableau Prep flow.
---
[Passa al contenuto principale](#main-content)

# Aggiungere le previsioni di Einstein Discovery al flusso

_Supportato in Tableau Prep Builder versione 2021.1.3 e successive e sul web in Tableau Cloud e Tableau Server versione 2021.2.0 e successive._

Utilizza i modelli basati su Einstein Discovery per ottenere previsioni con punteggi in blocco per i dati nel flusso. Le previsioni possono aiutarti a prendere decisioni più informate e intraprendere azioni per migliorare i risultati aziendali.

Quando si applicano questi modelli, viene aggiunto automaticamente al flusso un nuovo campo per i risultati previsti (sotto forma di punteggi di probabilità o medie stimate). Puoi anche aggiungere i campi dei predittori principali e dei miglioramenti principali ai dati del flusso selezionando queste opzioni quando applichi il modello. I predittori principali mostrano i fattori che hanno contribuito in modo più significativo alla previsione. I miglioramenti principali mostrano le azioni consigliate da intraprendere per migliorare il risultato previsto.

Ad esempio, per prevedere la fidelizzazione dei dipendenti, puoi creare un modello utilizzando dati cronologici (in cui conosci già il risultato) in Einstein Discovery, quindi applicare tale modello all’insieme di dati nel flusso e generare il risultato previsto. I risultati delle previsioni vengono applicati a livello di riga, aiutandoti ad approfondire le analisi in Tableau.

Se è necessario applicare più modelli all’insieme di dati, puoi includere più passaggi di previsione nel flusso. Ogni passaggio di previsione applica un singolo modello di previsione al flusso. A partire dalla versione 2021.2, puoi accedere a più server Einstein Discovery in un unico flusso per scegliere i modelli di cui hai bisogno. Nelle versioni precedenti era possibile utilizzare un singolo server Einstein Discovery per ogni flusso.

**Nota**: per utilizzare questa funzionalità, devi disporre di una licenza Salesforce e di un account utente configurato per accedere a Einstein Discovery. Per maggiori informazioni, consulta [Prerequisiti](#Prerequisites).

## Cos’è Einstein Discovery?

Einstein Discovery integra la business intelligence con la modellazione statistica e l’apprendimento automatico supervisionato per identificare, far emergere e visualizzare informazioni dettagliate dai dati aziendali. Esamina rapidamente milioni di righe di dati per trovare correlazioni importanti, prevedere i risultati e suggerire modi per migliorare i risultati previsti.

Per maggiori informazioni su Einstein Discovery, consulta [Getting Started with Discovery](http://pages.mail.salesforce.com/gettingstarted/analytics-cloud/einstein-data-discovery/) e [Explain, Predict, and Take Action with Einstein Discovery](https://help.tableau.com/current/prep/it-it/%3Chttp://Explain, Predict, and Take Action with Einstein Discovery in Salesforce>) nella Guida di Salesforce. Puoi anche espandere le tue conoscenze con il percorso [Gain Insight with Einstein Discovery](https://trailhead.salesforce.com/en/content/learn/trails/wave_analytics_einstein_discovery) in [Trailhead](https://trailhead.salesforce.com/en/home).

**Nota**: Einstein Discovery in Tableau è basato su [salesforce.com](https://www.salesforce.com/). Consulta il tuo contratto con [salesforce.com](https://www.salesforce.com/) per i termini applicabili.

## Prerequisiti

Per configurare e utilizzare le previsioni di Einstein Discovery nel flusso, sono necessari determinati accessi, licenze e autorizzazioni in Salesforce e Tableau.

#### Requisiti di Salesforce

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">requisito</th><th class="table--plain" style="text-align: left;">description</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Licenza Salesforce</b></p></td><td class="table--plain"><p>Una delle licenze seguenti:</p><ul><li>Licenza per Einstein Discovery in Tableau</li><li>Licenza per Tableau CRM Plus</li><li>Licenza per Einstein Predictions</li></ul><p>Queste licenze sono disponibili a un costo aggiuntivo.</p></td></tr><tr><td class="table--plain"><p><b>Account utente di Salesforce</b></p></td><td class="table--plain"><p>Account configurato per l’accesso a Einstein Discovery.</p><p>Se utilizzi la licenza per Einstein Discovery in Tableau, all’account utente deve essere assegnata l’autorizzazione di sistema <b>View Einstein Discovery Recommendations Via Connect API</b>.</p><p>Se utilizzi la licenza per Tableau CRM Plus o per Einstein Predictions:</p><ul><li>Per ottenere previsioni utilizzando modelli di Einstein Discovery già distribuiti, all’account deve essere assegnata l’autorizzazione di sistema <b>View Einstein Discovery Recommendations</b>.</li><li>Per compilare, distribuire e gestire le previsioni in Einstein Discovery, all’account deve essere assegnata l’autorizzazione <b>Manage Einstein Discovery</b>.</li></ul><p>Per configurare gli account utente, consulta <a href="https://help.salesforce.com/articleView?id=sf.bi_edd_help_setup.htm&amp;type=5" target="_blank" title="Collegamento all’argomento Set Up Einstein Discovery nella Guida di Salesforce." alt="Link to Set Up Einstein Discovery help topic in Salesforce help.">Set Up Einstein Discovery</a> nella Guida di Salesforce.</p></td></tr><tr><td class="table--plain"><p><b>Impostazioni dell’amministratore</b></p></td><td class="table--plain"><p>Gli amministratori di Salesforce dovranno:</p><ul><li><b>Estensioni di Tableau Prep</b>: configurare Salesforce per la <a href="https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm" target="_blank">creazione di un'app client esterna</a> (scelta consigliata) oppure per la <a href="https://help.salesforce.com/articleView?id=sf.connected_app_create.htm&amp;type=5" target="_blank">creazione di un'app connessa</a>(scelta deprecata) per Tableau Server (<a href="https://help.salesforce.com/articleView?id=sf.connected_app_create_basics.htm&amp;type=5" target="_blank">di base</a>). Richiesto solo per Tableau Server.</li></ul></td></tr></tbody></table>

#### Requisiti di Tableau Prep

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">requisito</th><th class="table--plain" style="text-align: left;">description</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Licenza e autorizzazioni di Tableau Prep</b></p></td><td class="table--plain"><p>Licenza Creator.</p><p>L’utente Creator deve essere in grado di eseguire l’accesso all’account dell’organizzazione Salesforce per accedere alle definizioni di previsione e aggiungere modelli al flusso.</p></td></tr><tr><td class="table--plain"><p><b>Account utente di Tableau</b></p></td><td class="table--plain"><p>In Tableau Server e Tableau Cloud versione 2021.2 e successive, gli utenti possono salvare le credenziali dell’account utente Salesforce insieme al proprio account utente Tableau.</p><p>Per maggiori informazioni sulla connessione ai dati di Salesforce, consulta <a href="https://help.tableau.com/current/prep/it-it/prep_connect.htm#salesforce_data" class="xref">Connettersi a dati di Salesforce</a>.</p></td></tr><tr><td class="table--plain"><b>Impostazioni dell’amministratore</b></td><td class="table--plain"><p>Gli amministratori di Tableau Server dovranno configurare Tableau Server per l’integrazione con Einstein Discovery per Tableau Prep. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server/it-it/config_einstein_extensions.htm#einstein-discovery-tableau-prep-extensions" target="_blank">Configurare l’integrazione Einstein Discovery</a> nella Guida di Tableau Server.</p></td></tr></tbody></table>

## Aggiunta dei dati di previsione al flusso

**Nota:** nella versione 2021.1.4 e precedenti, i flussi che includono fasi di previsione possono essere eseguiti solo manualmente in Tableau Prep Builder.

Per applicare le previsioni di Einstein Discovery al flusso, sono necessari i seguenti elementi:

- Accesso a un’organizzazione Salesforce.
- Accesso a Tableau Prep Builder versione 2021.1.3 o successiva.
- Per la creazione o l’esecuzione di flussi sul web, accedi a Tableau Cloud o Tableau Server versione 2021.2 o successiva, che offre il supporto per le previsioni di Einstein Discovery.
- Modelli di previsione di Einstein Discovery distribuiti in Salesforce.
- Dati di origine in Tableau Prep con campi che corrispondono ai campi del modello richiesti dal modello di previsione di Einstein Discovery.

1. Apri Tableau Prep e connettiti a un’origine dati.
2. Applica eventuali operazioni di pulizia, in base alle esigenze.
3. Fai clic sull’icona del segno più ![Pulsante con il segno più.](/tableau/current/it-it/prep/it-it/Img/prep_addicon.png) e seleziona Previsione dal menu Aggiungi.
    
    ![Menu aperto della linea di flusso di Tableau Prep con l’opzione Previsione selezionata.](/tableau/current/it-it/prep/it-it/Img/prep_predictions_menu.png)
4. Nel riquadro Previsione della scheda Impostazioni esegui una di queste operazioni, a seconda della versione:
    
    - **Versione 2021.2 e successive**: nel menu a discesa Connessione, connettiti al server Salesforce o seleziona il server Salesforce dall’elenco se hai già stabilito una connessione.
        
        ![Scheda Impostazioni selezionata e menu Connessione aperto. Salesforce è selezionato.](/tableau/current/it-it/prep/it-it/Img/Prep_predictions_select_connection.png)
    - **Versione 2021.1.4 e precedenti**: fai clic su Connetti a Einstein Discovery.
        
        ![Un messaggio di errore chiede di immettere le credenziali Salesforce per la connessione a Einstein Discovery.](/tableau/current/it-it/prep/it-it/Img/prep_predictions_signin.png)
    
    Quando ti connetti per la prima volta, viene aperta una pagina Web che richiede di accedere all’account Salesforce utilizzando le credenziali di Salesforce. Dopo aver eseguito l’accesso, viene aperta una pagina Web che richiede se consentire a Tableau di accedere ai dati di Salesforce. Fai clic su **Consenti** per continuare, quindi chiudi la scheda visualizzata nel browser.
5. Fai clic su Seleziona definizione di previsione. Verrà aperto l’elenco dei modelli distribuiti a cui hai accesso. I modelli sono creati e distribuiti in Salesforce utilizzando Einstein Discovery. Per maggiori informazioni sui modelli predittivi, consulta [About Models](https://help.salesforce.com/articleView?id=sf.bi_edd_model_about.htm&type=5) nella Guida di Salesforce.
    
    ![Schermata Previsione impostata sulla scheda Impostazioni. Pulsante Seleziona definizione di previsione selezionato.](/tableau/current/it-it/prep/it-it/Img/prep_predictions_definition1.png)
6. Nella finestra di dialogo Definizioni di previsione seleziona la definizione di previsione mappata all’insieme di dati. Per generare i risultati previsti utilizzando i dati del flusso, tutti i campi del modello devono essere mappati a un campo del flusso corrispondente.
    
    ![Finestra di dialogo Definizioni di previsione con una tabella di definizioni. È selezionata l’opzione Previsione fidelizzazione dipendenti.](/tableau/current/it-it/prep/it-it/Img/prep_predictions_definition2.png)
7. Nella sezione Opzioni seleziona fino a 3 predittori e miglioramenti principali da includere nei dati del flusso. Si tratta di dati supplementari che puoi aggiungere al flusso.
    
    - I predittori principali indicano quali fattori hanno contribuito maggiormente al risultato previsto.
    - I miglioramenti principali suggeriscono le azioni da intraprendere per migliorare il risultato previsto.
    
    ![Nella scheda Impostazioni, sotto l’intestazione Opzioni sono selezionate le caselle di controllo Principali predittori e Principali miglioramenti.](/tableau/current/it-it/prep/it-it/Img/prep_predictions_options.png)
8. Nella sezione Mappa campi mappa i campi del flusso ai campi del modello.
    
    - Tutti i campi del modello devono essere mappati a un campo del flusso corrispondente.
    - I nomi dei campi che corrispondono esattamente vengono mappati in modo automatico.
    - Non puoi mappare lo stesso campo del flusso a più campi del modello.
    - I tipi di dati dei campi del modello e del flusso devono corrispondere.
        
        Se al campo del flusso è assegnato a un tipo di dati diverso, sarà necessario modificarlo in modo che corrisponda al tipo di dati assegnato al campo del modello.
        
        Per modificare il tipo di dati, nella sezione Mappa campi fai clic sul tipo di dati per il campo del flusso, quindi seleziona il nuovo tipo di dati nel menu. Potrai ripristinare il tipo di dati in una fase di pulizia successiva.
        
        Per maggiori informazioni sulla modifica dei tipi di dati, consulta [Rivedi i tipi di dati assegnati ai tuoi dati](https://help.tableau.com/current/prep/it-it/prep_explore.htm#reviewdatatypes).
    
    ![Opzioni Mappa campi, che comprendono dimensioni e misure.](/tableau/current/it-it/prep/it-it/Img/prep_predictions_map_fields.png)
9. Per applicare le impostazioni ed eseguire il modello sui dati, fai clic su Applica. I risultati della previsione vengono visualizzati nel riquadro del profilo e nella griglia dei dati.
    
    Se modifichi le impostazioni, puoi fare di nuovo clic su Applica per eseguire nuovamente il modello con le modifiche apportate. Se esci dal passaggio Previsione prima di fare clic su Applica, il modello non verrà eseguito e le modifiche andranno perse.
    
    ![Flusso di Tableau Prep Builder che mostra una previsione aggiunta nel flusso.](/tableau/current/it-it/prep/it-it/Img/prep_predictions_results.png)

### Analisi dei risultati

Dopo aver applicato il modello predittivo ai dati del flusso, puoi generare l’output del flusso e utilizzare la nuova origine dati per analizzare i risultati previsti a livello di riga in Tableau. Per comprendere i risultati del modello di previsione, analizziamo un esempio.

In questo argomento abbiamo applicato il modello di previsione della fidelizzazione dei dipendenti ai dati dei dipendenti in Tableau Prep per ottenere un punteggio che indica con quale probabilità un dipendente rimarrà in azienda.

Abbiamo ottenuto i seguenti risultati:

![Tabella con un campo selezionato nella colonna ID dipendente.](/tableau/current/it-it/prep/it-it/Img/prep_predictions_results2.png)

Analizziamo le informazioni fornite da questi risultati per il dipendente 2:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Domanda</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Previsione</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">Dov’è?</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Con quale probabilità questo dipendente rimarrà in azienda?</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Einstein Discovery prevede una probabilità dell’81,38% che rimanga nell’azienda.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Campo Previsione</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Quali fattori influiscono su questo risultato?</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gli anni con il manager attuale riducono le possibilità che questo dipendente rimanga del 2,2%.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Campo Predittore 1 (predittore principale)</p><p>Impatto del predittore 1 (impatto percentuale del predittore principale)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Cosa può migliorare questo risultato previsto?</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">L’aumento del compenso mensile del dipendente a un valore compreso tra 4.923 e 5.725 incrementa la probabilità che il dipendente rimanga del 3,86%.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Campo Miglioramento 1 (miglioramento principale)</p><p>Impatto del miglioramento 1 (impatto percentuale della modifica consigliata)</p></td></tr></tbody></table>