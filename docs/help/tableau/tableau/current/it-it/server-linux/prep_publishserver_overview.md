---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ce0e5cdef531a867378be2158fcd0e4fa219910904b35f3f7b5a12de486fe334
title: Tableau Prep Conductor
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/prep_publishserver_overview.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/prep_publishserver_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e5cac6c6cd8105a57fd177b688b61148354d07658b60724a30a8a7eacba70ad3
description: Overview of Tableau Prep Conductor scheduling and tracking on Tableau Server.
products:
  - Tableau Prep
  - Tableau Server
  - Tableau Data Management
---
[Passa al contenuto principale](#main-content)

# Tableau Prep Conductor

Tableau Prep Conductor ti consente di sfruttare le funzionalità di pianificazione e monitoraggio disponibili in Tableau Server per eseguire automaticamente i flussi in modo da aggiornare l’output del flusso. Tableau Prep Conductor fa parte di Tableau Data Management, introdotto in Tableau Server versione 2019.1, e deve essere abilitato per pianificare l’esecuzione dei flussi.

Per maggiori informazioni sul processo di Tableau Prep Conductor in Tableau Server, consulta [Tableau Prep Conductor](https://help.tableau.com/current/server-linux/it-it/server_process_prep_conductor.htm)

**Nota**: a partire dalla versione 2020.4, la licenza Data Management è necessaria per eseguire i flussi in base a una pianificazione e quando si utilizza l’API REST per l’esecuzione dei flussi.  
Data Management non è necessario per pubblicare flussi ed eseguirli manualmente sul Web. Inoltre, gli utenti Creator possono creare e modificare i flussi direttamente sul server.  

I flussi creati in Tableau Prep Builder devono essere pubblicati su Tableau Server prima che possano essere pianificati per l’esecuzione.

La pubblicazione dei flussi è simile alla pubblicazione di origini dati e cartelle di lavoro con Tableau Desktop. Puoi creare un pacchetto di file con il flusso o specificare una connessione diretta alle origini dati per aggiornare l’input del flusso man mano che i dati cambiano. Se il flusso si connette ai database, specifica il tipo di autenticazione e imposta le credenziali per accedere ai dati.

Inoltre, puoi pubblicare un flusso per condividerlo con altri utenti o per continuare a modificarlo sul Web. Ad esempio, pubblica un flusso incompleto su Tableau Server, quindi apri il flusso sul Web in modalità di modifica per continuare a lavorarci. Puoi anche creare un flusso che contiene solo fasi di input (configurate correttamente) e condividerlo con i colleghi, che potranno quindi scaricare il flusso sui loro computer e creare e pubblicare i propri flussi.

Affinché i flussi vengano eseguiti, devono includere le fasi di output e non presentare errori o funzionalità incompatibili. Per maggiori informazioni sulla pubblicazione di un flusso, consulta [Pubblicare un flusso in Tableau Server o Tableau Cloud](https://help.tableau.com/current/prep/it-it/prep_conductor_publish_flow.htm). Per maggiori informazioni sull’incompatibilità, consulta [Compatibilità della versione con Tableau Prep](https://help.tableau.com/current/prep/it-it/prep_conductor_compatibility.htm).

È facile tenere traccia dello stato di integrità dei flussi. Se un flusso non viene eseguito a causa di errori, come un calcolo non valido o una connessione non riuscita, puoi correggere l’errore direttamente in Tableau Server. Puoi modificare la connessione o modificare il flusso per correggere l’errore, quindi ripubblicarlo per riprendere da dove avevi interrotto.

La tabella seguente mostra le funzionalità di gestione del flusso disponibili con e senza Data Management e Tableau Prep Conductor abilitato.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th><span class="mc-variable Variables.DM_sku variable">Data Management</span> con Tableau Prep Conductor abilitato</th><th>Senza <span class="mc-variable Variables.DM_sku variable">Data Management</span></th></tr><tr><td><ul><li><p>Visualizzare e monitorare i dettagli relativi al flusso, incluse le attività recenti nelle pagine del <span class="uicontrol">Contenuto</span>.</p></li><li><p>Modificare il flusso (a partire dalla versione 2020.4).</p></li><li><p>Visualizzare i risultati del flusso e gli eventuali errori nella scheda<span class="uicontrol"> Storico esecuzioni</span>.</p></li><li><p>Utilizzare le <span class="uicontrol">Viste amministrative</span> per monitorare l’attività del server e del sito, inclusa una nuova vista che tiene traccia della cronologia delle prestazioni del flusso.</p></li><li><p>Eseguire i flussi utilizzando l’API REST.</p></li><li><p>Visualizzare gli avvisi dettagliati per flussi non riusciti.</p></li><li><p>Impostare avvisi di notifica via email per inviare email ai proprietari del flusso che notificano quando il flusso non è stato eseguito e perché.</p><p>Per maggiori informazioni sull’impostazione degli avvisi, consulta <a href="https://help.tableau.com/current/server/it-it/prep_conductor_monitor_flow.htm">Monitorare l’integrità e le prestazioni del flusso</a>.</p></li></ul></td><td><ul><li><p>Visualizzare i dettagli relativi al flusso, incluse le attività recenti nelle pagine del <span class="uicontrol">contenuto</span>.</p></li><li><p>Modificare il flusso (a partire dalla versione 2020.4).</p></li><li><p>Visualizzare e modificare le connessioni nella scheda <span class="uicontrol">Connessioni</span>.</p></li></ul></td></tr></tbody></table>

## Abilitare Tableau Prep Conductor su Tableau Server

Prima di iniziare a pubblicare i flussi in Tableau Server, è necessario configurare o verificare le impostazioni a livello di server e a livello di sito per preparare Tableau Server in modo che consenta i flussi di pubblicazione, pianificazione e monitoraggio.

Esamina gli argomenti seguenti per capire la gestione licenze di Tableau Prep Conductor e come abilitare Tableau Prep Conductor:

- [Abilitare e configurare Tableau Prep Conductor su Tableau Server](https://help.tableau.com/current/server-linux/it-it/prep_conductor_config_server_overview.htm): questo argomento fornisce istruzioni dettagliate su come abilitare e configurare Tableau Prep Conductor e su come preparare Tableau Server per consentire i flussi di lavoro di pubblicazione, pianificazione, gestione e manutenzione.
- [Licenza di Data Management](https://help.tableau.com/current/server-linux/it-it/dm_license.htm)

## Altri articoli in questa sezione