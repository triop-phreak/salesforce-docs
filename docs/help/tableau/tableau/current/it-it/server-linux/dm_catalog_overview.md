---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 801f97dcbe5ae590e660751d8aef3fab34a9dc8edd8fb93094ddcc6ecdde92ff
title: Informazioni su Tableau Catalog
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/dm_catalog_overview.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/dm_catalog_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bceef5c04025e99880cec069e0ac42d0d0cfd91d8d61a38ef198dfe8d22c587e
description: Overview of Tableau Catalog for data discovery, lineage, and curation across your site.
products:
  - Tableau Data Management
---
[Passa al contenuto principale](#main-content)

# Informazioni su Tableau Catalog

> [!WARNING]
> 
> A partire dal 14 ottobre 2025, Data Cloud è stato ribattezzato Data 360. Durante la transizione potresti riscontrare ancora riferimenti a Data Cloud nell’applicazione e nella documentazione. Anche se il nome è cambiato, la funzionalità e i contenuti rimangono invariati.

Il volume, i formati e l’importanza dei dati stanno aumentando, con la conseguenza di ambienti più complessi.Con una tale rapidità di cambiamento, può essere difficile tenere traccia dei dati e del loro utilizzo in ambienti così complessi.Allo stesso tempo, più utenti hanno bisogno di accedere a più dati in più luoghi ed è difficile per gli utenti trovare i dati giusti.In definitiva, questo causa una mancanza di fiducia nei dati perché le persone si chiedono se stanno utilizzando l’origine giusta o se l’origine è aggiornata.

Tableau Catalog integra funzioni come derivazione dei dati, analisi dell’impatto, dizionario dei dati, avvisi sulla qualità dei dati e ricerca nelle applicazioni Tableau, aiutando a risolvere questi problemi in modo diverso rispetto a un catalogo autonomo.Tableau Catalog si concentra sia sul personale IT che sugli utenti finali, in modo che chiunque utilizzi Tableau Server o Tableau Cloud abbia maggiore fiducia nei dati e visibilità su di essi, consentendo al contempo una maggiore individuabilità.Tableau Catalog crea un catalogo a partire dal contenuto di Tableau utilizzato dall’organizzazione, offrendo funzionalità complete come le seguenti:

- **Analisi d’impatto e derivazione dei dati**.
    - Puoi visualizzare le cartelle di lavoro e altri contenuti di Tableau che dipendono da particolari colonne o campi di tabelle o origini dati gestite da te.Quando devi apportare modifiche ai dati, puoi inviare notifiche agli autori di Tableau interessati tramite e-mail.
    - Come autore di una cartella di lavoro, puoi utilizzare la derivazione per tracciare i campi dai quali dipende la tua cartella di lavoro.
    - Come utente, quando utilizza una visualizzazione Tableau, è possibile vedere da dove provengono i dati che sono stati utilizzati per creare la vista.
- **Cura e attendibilità**.Come amministratore dei dati, è possibile aggiungere metadati utili, come descrizioni e certificazioni, in modo che gli utenti trovino i dati giusti.È possibile impostare avvisi sulla qualità dei dati, visualizzare i dettagli sui dati nel riquadro dei dettagli dei dati, certificare le risorse e rimuoverle dal catalogo.
- **Scoperta dei dati**.In Tableau Desktop o Tableau Web authoring puoi utilizzare Tableau Catalog per cercare database, tabelle, origini dati e connessioni virtuali per l’analisi in Tableau e connetterti a tali elementi ai risultati della ricerca.

A partire dalla versione 2019.3, Tableau Catalog è disponibile come parte di Data Management per Tableau Server e Tableau Cloud.Quando il codice prodotto è attivo e abilitato, le caratteristiche del catalogo sopra descritte sono integrate nel prodotto che stai utilizzando, in modo da poter lavorare con i dati dove li trovi.

## Funzionamento di Tableau Catalog

Tableau Catalog rileva e indicizza tutti i contenuti di Tableau presenti nel tuo sito (cartelle di lavoro, origini dati, fogli, connessioni virtuali e flussi) per raccogliere metadati relativi ai contenuti.I metadati consentono di identificare le risorse esterne (database, tabelle e altri oggetti).Conoscere le relazioni tra i contenuti e le risorse esterne consente a Tableau di visualizzare la derivazione dei contenuti e delle risorse esterne.Tableau Catalog consente inoltre agli utenti di connettersi a risorse esterne utilizzando Tableau Server o Tableau Cloud.

Gli utenti del tuo sito possono pubblicare o eliminare contenuti, allegare avvisi o certificazioni sulla qualità dei dati o eseguire qualsiasi altra operazione che modifichi i contenuti o i relativi metadati sul sito e Tableau Catalog aggiornerà le informazioni di conseguenza.

Per informazioni su come utilizzare Tableau Catalog per supportare la governance dei dati nella tua organizzazione, consulta [Governance in Tableau](https://help.tableau.com/current/blueprint/it-it/bp_governance_in_tableau.htm) nella Guida di Tableau Blueprint.

## Termini chiave di Tableau Catalog

- Metadati - Informazioni sui dati.
- Contenuti Tableau- Contenuti creati in Tableau come cartelle di lavoro, origini dati, connessioni virtuali e flussi.
- Risorse esterne - Database (inclusi i file di dati) e tabelle (inclusi gli oggetti simili a tabelle) utilizzati dai contenuti di Tableau, pubblicati su Tableau Server o Tableau Cloud.

## Licenza Tableau Catalog

Tableau Catalog è concesso in licenza tramite Data Management.Per informazioni su come funziona la licenza Data Management, consulta [Licenza di Data Management](https://help.tableau.com/current/server-linux/it-it/dm_license.htm).

## Abilitare Tableau Catalog

Dopo che Tableau Server o Tableau Cloud stato è stato concesso in licenza con funzionalità Data Management, puoi abilitare Tableau Catalog eseguendo una delle seguenti operazioni:

- **Per Tableau Cloud**, non è necessaria alcuna azione a meno che il tuo sito non sia stato aggiornato da Standard.Tableau Catalog è attivo per impostazione predefinita, configurato per l’utilizzo di autorizzazioni derivate e pronto all’uso.Se il tuo sito è stato aggiornato da Standard, un amministratore del sito deve prima attivare Catalog.Per maggiori informazioni, consulta [Abilitare Tableau Catalog](https://help.tableau.com/current/server-linux/it-it/dm_catalog_enable.htm).Per maggiori informazioni sulle autorizzazioni derivate, consulta l’argomento [Autorizzazioni per i metadati](https://help.tableau.com/current/server-linux/it-it/dm_perms_assets.htm#perms).
- **Per Tableau Server**, l’amministratore del server deve prima abilitare l’API dei metadati di Tableau utilizzando il comando `tsm maintenance metadata-services`.Per maggiori informazioni, consulta [Abilitare Tableau Catalog](https://help.tableau.com/current/server-linux/it-it/dm_catalog_enable.htm).
    
    Dopo aver abilitato l’API dei metadati, Tableau Catalog è attivo per impostazione predefinita, configurato per l’utilizzo di autorizzazioni derivate e pronto all’uso.Per maggiori informazioni sulle autorizzazioni derivate, consulta l’argomento [Autorizzazioni per i metadati](https://help.tableau.com/current/server-linux/it-it/dm_perms_assets.htm#perms).

## Caratteristiche e funzionalità

Per ulteriori informazioni sulle funzionalità che è possibile utilizzare con Tableau Catalog, consulta i seguenti articoli della Guida:

### Individuazione dei dati

- Nel riquadro Connetti in Tableau Desktop seleziona Tableau Server in Ricerca dati per [connetterti ai dati utilizzando Tableau Server o Tableau Cloud](https://help.tableau.com/current/pro/desktop/it-it/examples_tableauserver.htm).Quando Tableau Catalog è abilitato, oltre a cercare le origini dati pubblicate a cui connetterti, ora puoi cercare e connetterti a database, tabelle e oggetti specifici utilizzati dalle origini dati pubblicate e dalle cartelle di lavoro su Tableau Server o sul sito di Tableau Cloud.
- Quando Tableau Catalog è abilitato, la [ricerca](https://help.tableau.com/current/pro/desktop/it-it/search.htm) viene estesa per includere risultati basati su colonne, database, tabelle e altri oggetti.
- Se esegui l’authoring sul Web, oltre alle origini dati pubblicate, puoi anche [connetterti a database e tabelle](https://help.tableau.com/current/pro/desktop/it-it/getstarted_web_authoring.htm#tableau-catalog-users-create-workbooks-from-external-assets).
- Se utilizzi Tableau Prep sul Web, puoi [creare nuovi flussi basati su risorse esterne](https://help.tableau.com/current/prep/it-it/prep_startflow.htm#start-a-new-flow), come database e tabelle.
- Se ti [connetti a Salesforce Data Cloud](https://help.tableau.com/current/pro/desktop/it-it/examples_data_cloud.htm), noterai il supporto per gli oggetti Data Cloud nativi integrati in Tableau Catalog.Gli oggetti data lake (DLO), gli oggetti modello di dati (DMO) e gli approfondimenti calcolati sono indicati separatamente nelle pagine di ricerca, connessione e derivazione e questo ne semplifica l’individuazione, la connessione e il riutilizzo.

### Cura e attendibilità

- [Certifica le risorse di dati](https://help.tableau.com/current/server/it-it/datasource_certified.htm) per aiutare gli utenti a trovare dati affidabili e consigliati.
- Imposta gli [avvisi sulla qualità dei dati](https://help.tableau.com/current/server/it-it/dm_dqw.htm) per avvisare gli utenti di problemi di qualità dei dati, come dati inutilizzati o deprecati.
- Aggiungi [etichette della sensibilità](https://help.tableau.com/current/server/it-it/dm_labels_sensitivity.htm) per avvisare gli utenti in merito ai dati che devono essere gestiti con particolare attenzione.
- Aggiungi [etichette personalizzate](https://help.tableau.com/current/server/it-it/dm_labels_custom_categories.htm) per classificare i dati in modo adatto alle esigenze della tua organizzazione.
- [Gestisci le etichette dei dati](https://help.tableau.com/current/server/it-it/dm_labels_manage.htm) per ampliare i nomi e le categorie di etichette disponibili per gli utenti.
- Classifica gli elementi in Tableau Server e Tableau Cloud utilizzando i [tag](https://help.tableau.com/current/pro/desktop/it-it/tags.htm) per consentire agli utenti di filtrare le risorse esterne.
- Analizza meglio le viste pubblicate utilizzando la scheda [Dettagli sui dati](https://help.tableau.com/current/pro/desktop/it-it/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information) per visualizzare le informazioni sui dati utilizzati.
- [Aggiungi descrizioni](https://help.tableau.com/current/pro/desktop/it-it/qs_content_page.htm#add-or-edit-descriptions) a database, tabelle e colonne per aiutare gli utenti a trovare i dati che stanno cercando.

### Derivazione dei dati e analisi di impatto

- Utilizza la [derivazione dei dati](https://help.tableau.com/current/server/it-it/dm_lineage.htm) per tracciare l’origine dati e per analizzare l’impatto delle modifiche ai tuoi dati e identificare quali utenti potrebbero essere interessati.
- [Invia e-mail ai proprietari](https://help.tableau.com/current/server/it-it/dm_lineage.htm#email) di una cartella di lavoro, un’origine dati o un flusso in merito ad aggiornamenti relativi ai dati.Esegui la stessa operazione con i contatti di database, tabelle o di oggetti.

### Risorse per sviluppatori

Puoi utilizzare i metodi dei metadati nell’API REST di Tableau per aggiornare a livello di programmazione alcuni metadati.Per maggiori informazioni sui metodi dei metadati, consulta [Metodi dei metadati](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_metadata.htm) nell’API REST di Tableau Server.

Oltre all’API REST, puoi utilizzare l’[API dei metadati di Tableau](https://help.tableau.com/current/api/metadata_api/en-us/index.html) per eseguire query programmatiche sui metadati del contenuto pubblicato in Tableau Server o Tableau Cloud.L’API dei metadati è veloce e flessibile ed è l’ideale quando cerchi di trovare informazioni specifiche sulla relazione tra i metadati e le loro strutture.Puoi esplorare e testare le query sull’API dei metadati utilizzando uno strumento interattivo nel browser denominato [GraphiQL](https://help.tableau.com/current/api/metadata_api/en-us/docs/meta_api_start.html#explore-the-metadata-api-schema-using-graphiql).

Nota: Tableau Cloud richiede Data Management per accedere all’API dei metadati e a GraphiQL, a differenza di Tableau Server.Questo requisito è stato introdotto con Tableau Cloud di ottobre 2026.Se all’epoca utilizzavi l’API dei metadati senza Data Management, puoi continuare a farlo fino a giugno 2027.