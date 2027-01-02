---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8cb272c527025073a4ed4d4a5eb14f55d183390fae9946fdd97f1ca0e6e9b79b
title: Tableau Prep Conductor
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/prep_conductor_online_intro.md
canonical_url: https://help.tableau.com/current/online/it-it/prep_conductor_online_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2c9624d59f58b6c39ba0fcebbbdbb9a244c4ac438f3cf3b80742eea533fee0ce
description: Overview of Tableau Prep Conductor scheduling and tracking on Tableau Cloud.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Tableau Prep Conductor

Tableau Prep Conductor ti consente di sfruttare le funzionalità di pianificazione e monitoraggio disponibili in Tableau Cloud per eseguire automaticamente i flussi in modo da aggiornare l’output del flusso. Tableau Prep Conductor è incluso in Data Management e deve essere abilitato per pianificare l’esecuzione dei flussi.

**Nota**: Data Management è richiesto solo se si prevede di eseguire flussi in base a una pianificazione o di impostare notifiche e-mail. La licenza Data Management non è necessaria per pubblicare flussi ed eseguirli manualmente sul Web. Un utente Creator può anche creare e modificare i flussi direttamente sul server. Per maggiori informazioni sulla creazione di flussi sul Web, consulta [Tableau Prep sul Web](https://help.tableau.com/current/online/it-it/prep_web_auth.htm).

I flussi creati in Tableau Prep Builder devono essere pubblicati su Tableau Cloud prima che possano essere pianificati per l’esecuzione. La pubblicazione dei flussi è simile alla pubblicazione di origini dati e cartelle di lavoro. Puoi creare un pacchetto di file con il flusso o specificare una connessione diretta alle origini dati per aggiornare l’input del flusso man mano che i dati cambiano. Se il flusso si connette ai database, specifica il tipo di autenticazione e imposta le credenziali per accedere ai dati.

Inoltre, puoi pubblicare un flusso per condividerlo con altri utenti o per continuare a modificarlo sul Web. Ad esempio, pubblica un flusso incompleto su Tableau Cloud, quindi apri il flusso sul Web in modalità di modifica per continuare a lavorarci. Puoi anche creare un flusso che contiene solo fasi di input (configurate correttamente) e condividerlo con i colleghi, che potranno quindi scaricare il flusso sui loro computer e creare e pubblicare i propri flussi.

Affinché i flussi vengano eseguiti, devono includere le fasi di output e non presentare errori o funzionalità incompatibili. Per maggiori informazioni sulla pubblicazione di un flusso, consulta [Pubblicare un flusso in Tableau Server o Tableau Cloud](https://help.tableau.com/current/prep/it-it/prep_conductor_publish_flow.htm). Per maggiori informazioni sull’incompatibilità, consulta [Compatibilità della versione con Tableau Prep](https://help.tableau.com/current/prep/it-it/prep_conductor_compatibility.htm).

La tabella seguente mostra le funzionalità di gestione del flusso disponibili con e senza Data Management e Tableau Prep Conductor abilitato.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th><span class="mc-variable Variables.DM_sku variable">Data Management</span> con Tableau Prep Conductor abilitato</th><th>Senza <span class="mc-variable Variables.DM_sku variable">Data Management</span></th></tr><tr><td><ul><li><p>Visualizzare e monitorare i dettagli relativi al flusso, incluse le attività recenti nelle pagine del <span class="uicontrol">Contenuto</span>.</p></li><li>Modificare il flusso (a partire dalla versione 2020.4).</li><li><p>Visualizzare i risultati del flusso e gli eventuali errori nella scheda<span class="uicontrol"> Storico esecuzioni</span>.</p></li><li><p>Utilizzare le <span class="uicontrol">Viste amministrative</span> per monitorare l’attività del server e del sito, inclusa una nuova vista che tiene traccia della cronologia delle prestazioni del flusso.</p></li><li><p>Eseguire i flussi utilizzando l’API REST.</p></li><li><p>Visualizzare gli avvisi dettagliati per flussi non riusciti.</p></li><li><p>Impostare avvisi di notifica via email per inviare email ai proprietari del flusso che notificano quando il flusso non è stato eseguito e perché.</p><p>Per maggiori informazioni sull’impostazione degli avvisi, consulta <a href="https://help.tableau.com/current/online/it-it/prep_conductor_monitor_flow.htm">Monitorare l’integrità e le prestazioni del flusso</a>.</p></li></ul></td><td><ul><li><p>Visualizzare i dettagli relativi al flusso, incluse le attività recenti nelle pagine del <span class="uicontrol">contenuto</span>.</p></li><li><p>Modificare il flusso (a partire dalla versione 2020.4).</p></li><li><p>Visualizzare e modificare le connessioni nella scheda <span class="uicontrol">Connessioni</span>.</p></li></ul></td></tr></tbody></table>

## Abilitare Tableau Prep Conductor su Tableau Cloud

Dopo aver acquistato e ottenuto in licenza Data Management, devi abilitare Prep Conductor su Tableau Cloud. Per maggiori informazioni, consulta [](https://help.tableau.com/current/online/it-it/prep_conductor_configure_online)[Attivare Tableau Prep Conductor nel sito di Tableau Cloud](https://help.tableau.com/current/online/it-it/prep_conductor_configure_online.htm) e [Licenza di Data Management](https://help.tableau.com/current/online/it-it/dm_license.htm).

## Altri articoli in questa sezione