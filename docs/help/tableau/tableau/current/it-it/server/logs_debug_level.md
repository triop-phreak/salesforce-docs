---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 60fbec511641f142c312ca1a72198ecfd49f504fe6563b3b8984ce44fd006a58
title: Modificare i livelli di registrazione
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/logs_debug_level.md
canonical_url: https://help.tableau.com/current/server/it-it/logs_debug_level.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a7da3746be91263aa129174c7ef444161de10abc9d1e35511ff29236fd63da07
description: Change logging levels for Tableau Services Manager and Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Modificare i livelli di registrazione

Per impostazione predefinita, Tableau Services Manager (TSM) e Tableau Server registrano gli eventi a livello di **Informazioni**. Puoi modificare questa impostazione se devi raccogliere maggiori informazioni (se stai lavorando con il Supporto di Tableau, per esempio).

È consigliabile non aumentare i livelli di registrazione, tranne che per la risoluzione di un problema, quando richiesto dal servizio di assistenza. È consigliabile impostare un livello di registrazione solo per eseguire il debug di un problema specifico. La modifica dei livelli di registrazione può avere il seguente impatto:

- L’aumento del livello di registrazione a `debug` o `trace` aumenta la quantità di informazioni registrate e può avere un impatto significativo sulle prestazioni. Riproduci il problema e quindi reimposta il livello di registrazione a informazioni.
- L’impostazione del livello di registrazione su `warn` o `error` può ridurre la quantità di informazioni al punto da renderle inutili per l’assistenza Tableau.

**Nota:** quando esegui la registrazione al livello `DEBUG`, vengono raccolte informazioni complete sull’ambiente all’avvio di Tableau. Ciò significa che se sono presenti informazioni riservate in una variabile di ambiente, potrebbero essere incluse in un log. Con la registrazione al livello predefinito `INFO`, vengono raccolte solo informazioni sicure sull’ambiente.

## Livelli di registrazione

I livelli di registrazione seguenti sono elencati in ordine di aumento delle informazioni registrate:

- disattivo
- fatale
- errore
- avviso
- Informazioni, ovvero impostazione predefinita
- debug
- traccia

## Modificare i livelli di registrazione

Imposta i livelli di registrazione per TSM e Tableau Server utilizzando le chiavi di configurazione di **tsm configuration set**. La chiave utilizzata dipende dal componente di TSM o Tableau Server per cui vuoi modificare il livello di registrazione.

### Configurazione dinamica dei livelli di registrazione

Nella versione 2020.2 è stata introdotta la configurazione dinamica. La funzionalità è stata ampliata nelle versioni successive. Se si modificano solo i livelli di registrazione per uno o più di questi componenti ed è in esecuzione la versione appropriata di Tableau, è possibile modificare i livelli di registrazione senza riavviare Tableau Server.

Questi livelli di registrazione sono configurabili dinamicamente, a partire da queste versioni:

- 2020.2 - servizi tsm (`tsm.log.level`) e servizi applicazioni di controllo (`tsm.controllerapp.log.level`).
- 2020.3 - Gestione componenti in background (`backgrounder.log.level`), Controller cluster (`clustercontroller.log.level`), Data Server (`dataserver.log.level`), Archivio file (`filestore.log.level`), Proprietà origine dati (`tdsservice.log.level`) e VizQL Server (`vizqlserver.log.level`).
- 2020.4 - sono stati aggiunti Contenitore di microservizi interattivi (`tomcatcontainer.log.level`) e Server applicazioni (`vizportal.log.level`).

## Chiavi di configurazione per modificare i livelli di registrazione

Questa tabella include sia le chiavi configurabili dinamicamente che quelle non configurabili dinamicamente.

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Chiave di configurazione</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Posizione dei log interessati</b><p>(il percorso inizia con <code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>tsm.log.level</code></p><p>Modifica i livelli di registrazione di TSM per: activationservice, appzookeeper, backuprestore, clientfileservice, databasemaintenance, licenseservice, siteimportexport, tabadminagent, tabadmincontroller, tabsvc</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\&lt;service&gt;\&lt;service&gt;_node&lt;n&gt;-&lt;instance&gt;.log</code></p><p>esempio:<code> \clientfileservice\clientservice_node1-0.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>tsm.controlapp.log.level</code></p><p>Modifica i livelli di registrazione di TSM per: applicazioni di controllo</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\&lt;service&gt;\control_&lt;service&gt;_node&lt;n&gt;-&lt;instance&gt;.log</code></p><p>esempi:<code> \clientfileservice\control_clientservice_node1-0.log</code></p><p><code> \filestore\control_filestore_node1-0.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code> &lt;process&gt;.native_api.log.level</code></p><p>I nomi di processo validi sono: backgrounder, vizportal, vizqlserver, dataserver</p><p><strong>Nota: </strong>questi processi non sono configurabili dinamicamente.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\vizqlserver\*.txt</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>backgrounder.log.level</code></p><p>Modifica i livelli di registrazione per: Gestione componenti in background</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\backgrounder\*.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>clustercontroller.log.level</code></p><p>Modifica i livelli di registrazione per: Controller cluster</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\clustercontroller\*.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>dataserver.log.level</code></p><p>Modifica i livelli di registrazione per: Data Server</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\dataserver\*.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>filestore.log.level</code></p><p>Modifica i livelli di registrazione per: Archivio file</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\filestore\*.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>gateway.log.level</code></p><p>Modifica i livelli di registrazione per: processi di controllo del gateway</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\gateway\*.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>gateway.httpd.loglevel</code></p><p><strong>Nota:</strong> aggiunto nella versione 2021.3.0</p><p>Modifica i livelli di registrazione per: Gateway</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\gateway\*.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>hyper.log.level</code></p><p>Modifica i livelli di registrazione per:&nbsp;Hyper</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\hyper\*.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>tdsservice.log.level</code></p><p>Modifica i livelli di registrazione per: servizio Proprietà origine dati</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\tdsservice\*.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>tomcatcontainer.log.level</code></p><p>Modifica i livelli di registrazione per i microservizi in: Contenitore di microservizi interattivi e Contenitore di microservizi non interattivi</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\tomcatcontainer\*.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>vizportal.log.level</code></p><p>Modifica i livelli di registrazione per: Server applicazioni</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\vizportal\*.log</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>vizqlserver.log.level</code></p><p>Modifica i livelli di registrazione per: VizQL Server</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>\vizqlserver\*.log</code></p></td></tr></tbody></table>

Per maggiori informazioni, consulta [Opzioni di tsm configuration set](https://help.tableau.com/current/server/it-it/cli_configuration-set_tsm.htm).

Se si modificano solo i livelli di registrazione configurabili dinamicamente, non è necessario arrestare o avviare il server (per maggiori informazioni, consulta [Configurazione dinamica dei livelli di registrazione](#DynamicLogLevel) più indietro). Se intendi modificare altri livelli di registrazione, potresti dover arrestare Tableau Server prima di modificare i livelli di registrazione e riavviarlo in un secondo momento. In tali casi, verrà visualizzata una richiesta.

In un’installazione multi-nodo di Tableau Server, imposta i livelli di registrazione dal nodo iniziale.

Per modificare il livello di registrazione:

1. (Facoltativo per i livelli di registrazione configurabili dinamicamente nella versione 2020.2.0 e successive) Arresta Tableau Server aprendo un prompt dei comandi e digitando:
    
    `tsm stop`
2. Imposta il livello di registrazione digitando `tsm configuration set -k <config.key> -v <config_value>`
    
    dove `<config.key>` è una delle chiavi nella tabella precedente e `<config_value>` è un livello di registrazione valido.
    
    Esempi:
    
    - tsm configuration set -k backgrounder.native\_api.log.level -v debug
    - tsm configuration set -k tsm.log.level -v debug
    - tsm configuration set -k tsm.controlapp.log.level -v debug
3. Applica le modifiche in sospeso eseguendo il comando `tsm pending-changes apply`.
4. (Facoltativo, solo se il server è stato arrestato) Avvia Tableau Server eseguendo questo comando:
    
    `tsm start`

## Reimpostare i livelli di registrazione

Dopo aver riprodotto il problema e aver raccolto le relative informazioni, reimposta i livelli di registrazione per evitare un impatto persistente sulle prestazioni e un ulteriore utilizzo di spazio su disco.

In Tableau Server 2026.2 e versioni successive puoi visualizzare e ripristinare tutti i livelli di registrazione dei servizi ai valori predefiniti con i comandi `tsm maintenance log-levels`. Per maggiori informazioni, consulta [tsm maintenance](https://help.tableau.com/current/server/it-it/cli_maintenance_tsm.htm).

- Per visualizzare tutte le configurazioni dei livelli di registrazione prima della reimpostazione, esegui:
    
    `tsm maintenance log-levels list`
- Per impostare tutte le configurazioni dei livelli di registrazione sui valori predefiniti, esegui:
    
    `tsm maintenance log-levels reset`

Per le versioni precedenti di Tableau Server oppure per reimpostare chiavi specifiche, esegui il comando `tsm configuration set` con l’opzione `-d`.

Esempi:

- tsm configuration set -k backgrounder.native\_api.log.level -d
- tsm configuration set -k tsm.log.level -d

Dopo aver reimpostato i livelli di registrazione, devi applicare le modifiche in sospeso. Se stai reimpostando i livelli di registrazione per i processi di Tableau Server, controlla l’elenco delle modifiche in sospeso. Se l’aggiornamento richiede un riavvio, arresta il server, applica le modifiche e quindi riavvialo.