---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: de186ff4934f34a4c91e4964975f742c6d4231c5d7af70a2737d910e0e7a4b49
title: Creazione flusso Tableau Prep
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server_process_prep_flow_authoring.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server_process_prep_flow_authoring.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6d1f1373a20f2823fc27212d41483b3249548bc0af4783a7f4e87a9ed10e06e2
description: Understand the Tableau Prep Flow Authoring process for web flow creation.
---
[Passa al contenuto principale](#main-content)

# Creazione flusso Tableau Prep

Il processo Creazione flusso Tableau Prep fornisce l’esperienza interattiva di Prep per i flussi nel browser, consentendo agli utenti di creare e interagire con i flussi su Tableau Server per pulire e preparare i dati. Per maggiori informazioni, consulta [Creare e interagire con i flussi sul Web](https://help.tableau.com/current/server-linux/it-it/web_author_flows.htm). È stato aggiunto nella versione 2020.4.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau Prep Flow Authoring </p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Stato</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lo stato del processo Tableau Prep Flow Authoring è visibile nella pagina di stato. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/service_viewstatus.htm" class="xref">Visualizzazione dello stato del processo del server</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registrazione</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">I log generati dal processo Tableau Prep Flow Authoring si trovano in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>floweditor</code>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/logs_loc.htm" class="xref">Log di Tableau Server e percorsi dei file di log</a>.</td></tr></tbody></table>

Creazione flusso Tableau Prep è abilitato per impostazione predefinita. Utilizza questi componenti:

- **Servizio Minerva di Tableau Prep**: utilizzato da Creazione flusso Tableau Prep per eseguire query sulle origini dati. Per impostazione predefinita, è attivato automaticamente in un nodo in cui è abilitato Creazione flusso Tableau Prep.
- **Motore dati**: il motore dati crea le estrazioni di dati ed elabora le query. Per impostazione predefinita, è attivato automaticamente in un nodo in cui è abilitato Creazione flusso Tableau Prep.
- **Gateway**: il processo Gateway gestisce tutte le richieste di Tableau Server provenienti da browser, Tableau Desktop e altri client. Per impostazione predefinita, è attivato automaticamente in un nodo in cui è abilitato Creazione flusso Tableau Prep.

## Consigli sulle prestazioni e sulla scalabilità

Creazione flusso Tableau Prep può comportare un utilizzo intensivo della CPU e della RAM. È consigliabile monitorare il server e regolare la distribuzione in base alle esigenze, isolando la creazione di flussi in un nodo distinto o aggiungendo risorse server.

### Isolare la creazione di flussi in un nodo distinto

L’esecuzione di Creazione flusso Tableau Prep in un nodo distinto isola i flussi di lavoro per la creazione dei flussi dagli altri carichi di lavoro di Tableau. Se disponi di un server con molti aggiornamenti delle estrazioni e numerose attività di modifica e accesso alle visualizzazioni e non desideri causare interruzioni di questo carico di lavoro, è consigliabile isolare la creazione dei flussi Prep in un nodo del server distinto. Ciò significa che tutte le modifiche ai flussi vengono indirizzate a un nodo dedicato. Per maggiori informazioni, consulta [Configurazione dei nodi](https://help.tableau.com/current/server-linux/it-it/config_nodes.htm).

**Nota:** il Web authoring di Prep utilizza servizi condivisi come Server applicazioni (VizPortal), il repository PostgreSQL, Cache Server e Hyper. Se tali servizi hanno già raggiunto la capacità massima, potrebbero richiedere ulteriori risorse a causa del carico aggiuntivo per il Web authoring di Prep. Perché il Web authoring di Prep funzioni, il cache server deve essere in esecuzione sul nodo con il numero più basso tra quelli in cui è impostato. Ad esempio, se il cache server è configurato sui nodi 2, 3 e 4, ma è inattivo sul nodo 2, il Web authoring di Prep non funzionerà. Per maggiori dettagli consulta [Cache server non in esecuzione nel nodo con il numero più basso (in inglese)](https://help.salesforce.com/s/articleView?id=003962421&type=1) nella Knowledge Base.

Se esegui Tableau Server su un cluster multi-nodo, puoi dedicare uno o più nodi per l’esecuzione di Gestione componenti in background. Utilizzando il processo Gestione componenti in background, puoi isolare i carichi di lavoro in background come Tableau Prep Conductor da tutti i carichi di lavoro interattivi, come la creazione dei flussi Prep e VizQL Server. Per maggiori informazioni, consulta [Processo di Gestione componenti in background di Tableau Server](https://help.tableau.com/current/server-linux/it-it/server_process_backgrounder.htm) e [Gestione del carico di lavoro attraverso i ruoli dei nodi](https://help.tableau.com/current/server-linux/it-it/server_node_roles.htm).

Per le distribuzioni basate su core e sugli utenti, è fortemente consigliato che almeno un nodo sia dedicato ai flussi per ottenere prestazioni ottimali. Sebbene sia possibile eseguire flussi su qualsiasi core Server con licenza, gli acquisti di core di risorse aggiuntivi devono eseguire solo Tableau Prep Conductor, non aggiornamenti delle estrazioni o processi VizQL.

### Aggiungere risorse

Quando ti occorrono ulteriori risorse, puoi aggiungere più nodi all’ambiente server. Durante la pianificazione dei nodi, diversi fattori possono influenzare la decisione sulla quantità di hardware aggiuntivo da allocare.

 Gli aspetti principali da considerare durante la pianificazione dei nodi sono:

- Numero di utenti simultanei o sessioni simultanee previsti durante le ore di punta. Puoi impostare il numero di sessioni simultanee per utente utilizzando l’opzione TSM `maestro.sessionmanagement.maxConcurrentSessionPerUser`. Per maggiori informazioni, consulta [Opzioni di tsm configuration set](https://help.tableau.com/current/server-linux/it-it/cli_configuration-set_tsm.htm).
- Numero di nodi di input di dati che i flussi hanno in media e la quantità di dati dei flussi. Puoi impostare il limite massimo di campionamento delle righe utilizzando l’opzione TSM `maestro.app_settings.sampling_max_row_limit`. Per maggiori informazioni, consulta [Opzioni di tsm configuration set](https://help.tableau.com/current/server-linux/it-it/cli_configuration-set_tsm.htm).
- Complessità dei flussi creati e numero di nodi. Tipi di nodi come join, unioni, aggregazioni e pivot in generale richiederanno più risorse.

### Offerte di licenza aggiuntive

Per la configurazione dei nodi sono necessarie licenze aggiuntive per Data Management e Advanced Management.

<table style="width: 100%;"><colgroup><col style="width: 206px;"><col></colgroup><thead><tr><th>OFFERTA</th><th>Consente di:</th></tr></thead><tbody><tr><td><span class="mc-variable Variables.DM_sku variable">Data Management</span></td><td><p>Configurare un nodo per eseguire solo flussi o configurare un nodo per eseguire tutti i processi tranne i flussi. Tableau Prep Conductor deve essere in esecuzione sul nodo.</p><p>La licenza di <span class="mc-variable Variables.DM_sku variable">Data Management</span> include Tableau Prep Conductor, che consente di pianificare e monitorare i flussi. La licenza è destinata a una singola distribuzione di Tableau Server, che può essere basata su ruoli o basata su core.</p><p>Come utente Creator, <span class="mc-variable Variables.DM_sku variable">Data Management</span> non ha l’obbligo di creare e modificare i flussi direttamente sul server.</p></td></tr><tr><td><span class="mc-variable Variables.ITM_name variable">Advanced Management</span></td><td>Configurare dove vengono elaborati i diversi tipi di carichi di lavoro tramite le regole dei nodi. Ad esempio, puoi eseguire i flussi su un nodo e le sottoscrizioni e gli avvisi su un altro nodo.</td></tr></tbody></table>

## Topologia e configurazione

Per rendere Creazione flusso Tableau Prep a disponibilità elevata, configura due istanze di Creazione flusso Tableau Prep nei nodi quando lo abiliti.

Ecco un esempio di configurazione a due nodi:

![Esempio di configurazione a due nodi](/tableau/current/it-it/server-linux/it-it/Img/prep_flow_authoring_config2.png)

Ecco un esempio di pagina di stato per una configurazione a due nodi:

![Esempio di stato di una configurazione a due nodi](/tableau/current/it-it/server-linux/it-it/Img/prep_flow_authoring_status2.png)

Ecco un esempio di configurazione a quattro nodi:

![Esempio di configurazione a due nodi](/tableau/current/it-it/server-linux/it-it/Img/prep_flow_authoring_config4.png)

Ecco un esempio di pagina di stato per una configurazione a quattro nodi:

![Esempio di stato di una configurazione a due nodi](/tableau/current/it-it/server-linux/it-it/Img/prep_flow_authoring_status4.png)