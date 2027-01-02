---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7aba90f4d56b4ac67f59fe01218b851704f9dad829d91330971813b66f73a7cf
title: Creare e interagire con i flussi sul Web
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/web_author_flows.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/web_author_flows.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7cd71d57aaa163a17c0ee380f8d462421317879be55fb741d809da983bcc9abe
description: Create and interact with flows on the web in Tableau Cloud.
---
[Passa al contenuto principale](#main-content)

# Creare e interagire con i flussi sul Web

A partire dalla versione 2020.4, puoi creare e interagire con i flussi in Tableau Server per pulire e preparare i dati. Connettiti ai tuoi dati, crea un nuovo flusso o modifica un flusso esistente: il tuo lavoro viene salvato automaticamente dopo pochi secondi. Crea bozze di flusso disponibili solo per te o pubblica il flusso per renderlo disponibile per altri utenti. Esegui singoli flussi direttamente dal web oppure esegui automaticamente i flussi in base a una pianificazione utilizzando Tableau Prep Conductor se Data Management è concesso in licenza. Per maggiori informazioni, consulta [Tableau Prep sul Web](https://help.tableau.com/current/server-linux/it-it/prep_web_auth.htm).

Per maggiori informazioni sul processo Creazione flusso Tableau Prep in Tableau Server, consulta [Creazione flusso Tableau Prep](https://help.tableau.com/current/server-linux/it-it/server_process_prep_flow_authoring.htm).

Completa le attività descritte in questo articolo per abilitare il Web authoring per i flussi e altre funzionalità dei flussi sul Web.

## Attivare o disattivare il Web authoring dei flussi per un sito

Abilitata per impostazione predefinita, questa opzione determina se gli utenti possono creare e modificare flussi in Tableau Server o Tableau Cloud.

1. In un browser web accedi al server come amministratore, passa al sito e fai clic su Impostazioni.
2. Nella sezione **Web authoring** deseleziona o seleziona Flussi. Consenti agli utenti di modificare i flussi dal proprio browser per attivare o disattivare la funzionalità.
    
    ![Le impostazioni di Web authoring e la casella per "Flussi. Consenti agli utenti di modificare i flussi nel browser.” è abilitata ed evidenziata.](/tableau/current/it-it/server-linux/it-it/Img/prep_pwa_admin.png)
3. Se desideri che la modifica abbia effetto immediato, riavvia il server. In caso contrario, la modifica avrà effetto dopo la scadenza della sessione server o al momento dell’accesso degli utenti dopo la disconnessione.

## Abilitare le attività collegate

_Supportato in Tableau Cloud e Tableau Server versione 2021.3 e successive._

Utilizza l’opzione Attività collegate per pianificare fino a 20 flussi da eseguire in sequenza, uno dopo l’altro. Le attività collegate possono essere eseguite solo in base a pianificazioni con l’opzione Attività collegate selezionata. Per maggiori informazioni sull’impostazione di attività collegate, consulta Pianificare attività collegate.

A partire dalla versione 2022.1, le attività collegate sono abilitate per impostazione predefinita in Impostazioni server e per tutte le nuove pianificazioni di flusso create dall’utente. Nelle versioni precedenti gli amministratori devono prima abilitare l’opzione.

Se disponi di più siti, puoi disattivare le attività collegate per i singoli siti deselezionando le caselle di controllo descritte di seguito.

Se l’impostazione viene disattivata dopo la pianificazione delle attività collegate, tutte le attività in esecuzione verranno completate e le attività collegate pianificate verranno nascoste e non saranno più visualizzate nella scheda Attività pianificate.

**Abilita attività collegate** (versione 2021.4 e precedenti)

1. In un browser Web accedi al server come amministratore e passa al sito in cui desideri abilitare le attività collegate per i flussi. In quel sito, fai clic su Impostazioni.
2. Nella sezione **Attività collegate** seleziona Consenti agli utenti di pianificare attività collegate per consentire agli amministratori di configurare le pianificazioni per l’esecuzione di attività collegate.
3. Seleziona Consenti agli utenti di eseguire manualmente le attività collegate utilizzando Esegui ora per consentire agli utenti di eseguire attività di flusso collegate utilizzando Esegui ora.
    
    ![Impostazione del sito con due caselle di controllo per abilitare la pianificazione o l'esecuzione manuale delle attività collegate.](/tableau/current/it-it/server-linux/it-it/Img/prep_linked_tasks_settings.png)

## Abilitare i parametri del flusso

Consenti agli utenti di pianificare ed eseguire flussi che includono parametri. I parametri consentono agli utenti di ridimensionare i propri flussi creandoli una sola volta, quindi modificando i valori dei parametri per adattarli a diversi scenari dei dati.  

I parametri possono essere immessi in una fase di input per nome e percorso del file, nome della tabella o quando si utilizzano query SQL personalizzate, in una fase di output per nome e percorso del file e nome della tabella e in qualsiasi tipo di fase per filtri o valori calcolati.

A partire da Tableau Prep Builder e Tableau Cloud versione 2023.2, puoi aggiungere parametri di sistema ai nomi degli output dei flussi per includere automaticamente la data e l’ora di inizio dell’esecuzione del flusso.

Le impostazioni dei parametri del flusso possono essere applicate a livello di server per includere tutti i siti in Tableau Server. Le impostazioni possono essere disabilitate a livello di sito per includere solo siti specifici.

Per maggiori informazioni sull’utilizzo dei parametri nei flussi, consulta [Creare e utilizzare parametri nei flussi](https://help.tableau.com/current/prep/it-it/prep_parameters.htm) nella Guida di Tableau Prep.

1. In un browser Web accedi al server come amministratore e passa al sito in cui desideri abilitare i parametri del flusso. In quel sito, fai clic su Impostazioni.
2. Nella sezione **Parametri del flusso** seleziona Consenti agli utenti di eseguire e pianificare flussi che utilizzano parametri per abilitare la funzionalità.
3. (versione 2023.2 e successive) Seleziona Consenti i parametri generati dal sistema come timestamp da applicare ai nomi di output per consentire agli utenti di aggiungere una data o un timestamp al nome dell’output del flusso in fase di esecuzione per i tipi di output di file e origini dati pubblicate.
4. Seleziona Consenti parametri che possono accettare qualsiasi input per consentire a chiunque esegua il flusso di immettere qualsiasi valore di parametro nel flusso in fase di esecuzione.
    
    > [!IMPORTANT]
    > 
    > **Importante**: l’impostazione di questa opzione consente a qualsiasi utente del flusso di immettere qualsiasi valore in un parametro, esponendo potenzialmente dati a cui l’utente non dovrebbe avere accesso.
    
    Se questa opzione non è selezionata, gli utenti possono solo effettuare una selezione dall’elenco predefinito di valori dei parametri e tutti i flussi che includono parametri che accettano qualsiasi valore non possono essere eseguiti o pianificati per l’esecuzione.
    
    ![Finestra di dialogo Parametri del flusso. Tutte le caselle sono selezionate: Consenti agli utenti di eseguire e pianificare flussi che utilizzano parametri, Consenti i parametri generati dal sistema come timestamp da applicare ai nomi di output e Consenti parametri che possono accettare qualsiasi input. ](/tableau/current/it-it/server-linux/it-it/Img/prep_parameters_settings.png)

## Abilitare Tableau Prep Conductor

Se Data Management è concesso in licenza, abilita questa opzione per consentire agli utenti di pianificare e tenere traccia dei flussi in Tableau Server e Tableau Cloud. Per informazioni sui requisiti di configurazione aggiuntivi per Tableau Prep Conductor, consulta [Tableau Prep Conductor](https://help.tableau.com/current/server/it-it/server_process_prep_conductor.htm).

1. In un browser Web accedi al server come amministratore e passa al sito in cui desideri abilitare Tableau Prep Conductor. In quel sito, fai clic su Impostazioni.
2. Nella sezione **Tableau Prep Conductor** seleziona Consenti agli utenti di pianificare e monitorare i flussi per abilitare la funzionalità.
    
    ![Nelle impostazioni di Tableau Prep Conductor è selezionata la casella “Consenti agli utenti di pianificare e monitorare i flussi”.](/tableau/current/it-it/server-linux/it-it/Img/prep_pwa_admin3.png)

## Abilitare Esegui ora

Puoi determinare se gli utenti o solo gli amministratori possono eseguire manualmente i flussi utilizzando l’opzione Esegui ora. Data Management non ha l’obbligo di eseguire i flussi manualmente.

1. In un browser Web accedi al server come amministratore e passa al sito in cui desideri abilitare Esegui ora per i flussi. In quel sito, fai clic su Impostazioni.
2. Nella sezione **Esegui ora** seleziona Consenti agli utenti di eseguire manualmente i processi utilizzando Esegui ora per abilitare la funzionalità.
    
    ![Nelle impostazioni di Esegui ora, la casella “Consenti agli utenti di eseguire manualmente i processi utilizzando Esegui ora” è selezionata.](/tableau/current/it-it/server-linux/it-it/Img/prep_pwa_admin2.png)
    
    Deseleziona la casella di controllo se solo gli amministratori del server possono eseguire i flussi manualmente.

## Sottoscrizioni ai flussi

Controlla se gli utenti possono ricevere notifiche dei flussi sulle attività pianificate per le esecuzioni dei flussi riuscite. Data Management è necessario per abilitare le notifiche.

1. In un browser Web accedi al server come amministratore e passa al sito in cui desideri abilitare le notifiche del flusso. In quel sito, fai clic su Impostazioni.
2. Nella sezione **Sottoscrizioni flusso** seleziona Consenti agli utenti di inviare o ricevere e-mail che includono dati di output del flusso per abilitare la funzionalità. ![Impostazione del sito Sottoscrizioni flusso che mostra la casella di controllo selezionata per l'invio e la ricezione di notifiche e-mail.](/tableau/current/it-it/server-linux/it-it/Img/prep_conductor_subscribe_site.png)
    
    **Nota**: l’opzione per allegare all’e-mail un tipo di file .csv o .xlsx è disponibile solo per gli ambienti locali.

## Abilitare le estensioni di Tableau Prep

_Supportate in Tableau Server e Tableau Cloud a partire dalla versione 2021.2.0_

Imposta questa opzione per controllare se gli utenti possono connettersi a Einstein Discovery per eseguire modelli predittivi sui dati nel loro flusso.

Puoi utilizzare i modelli basati su Einstein Discovery per ottenere previsioni con punteggi in blocco per i dati nel flusso durante l’authoring di flussi sul Web. Le previsioni possono aiutarti a prendere decisioni più informate e intraprendere azioni per migliorare i risultati aziendali.

Dovrai configurare impostazioni aggiuntive per includere le previsioni nel flusso. Per maggiori informazioni, consulta [Aggiungere le previsioni di Einstein Discovery al flusso](https://help.tableau.com/current/prep/it-it/prep_predictions.htm) e [Configurare l’integrazione di Einstein Discovery](https://help.tableau.com/current/server/it-it/config_einstein_extensions.htm#einstein-discovery-tableau-prep-extensions).

1. In un browser Web accedi al server come amministratore e passa al sito in cui desideri abilitare le estensioni di Tableau Prep. In tale sito, fai clic su Impostazioni > Estensioni.
2. Nella sezione **Estensioni di Tableau Prep** seleziona Consenti agli utenti di connettersi a Einstein Discovery per abilitare la funzionalità.
    
    ![Casella di testo che descrive le estensioni di Tableau Prep. La casella “Consenti all'utente di connettersi a Einstein Discovery” è selezionata.](/tableau/current/it-it/server-linux/it-it/Img/prep_pwa_admin_einstein_discovery.png)

## Disattivare o attivare il salvataggio automatico

Abilitata per impostazione predefinita, questa funzionalità salva automaticamente il lavoro di un utente su un flusso a intervalli di pochi secondi.

Sebbene non sia consigliabile, gli amministratori possono disabilitare il salvataggio automatico in un sito utilizzando il metodo "Update Site" dell’API REST di Tableau Server e l’impostazione `flowAutoSaveEnabled`. Per maggiori informazioni, consulta [Metodi dell’API REST di Tableau Server per i siti: Update Site](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_sites.htm#update_site). Per maggiori informazioni sul salvataggio automatico sul Web, consulta [Disattivare o attivare il salvataggio automatico](#autosave).

Per maggiori informazioni sulla configurazione delle impostazioni del sito, consulta [Informazioni di riferimento su Impostazioni del sito](https://help.tableau.com/current/server/it-it/sites_add.htm) nella Guida di Tableau Server.

## Altri articoli in questa sezione