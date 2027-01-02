---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1c1a97f071ed1c810142af43ed9d5f8ab5aae7286da73acfafcc12dbb0ae885f
title: Eseguire il backup dei dati di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/db_backup.md
canonical_url: https://help.tableau.com/current/server/it-it/db_backup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 452d36291d63c6bc1de000ae3e4aa84c9d365a3430ea7f39b0ca82b33e3aa5cb
description: Back up Tableau Server data using the tsm maintenance backup command, including scheduling.
---
[Passa al contenuto principale](#main-content)

# Eseguire il backup dei dati di Tableau Server

Il backup regolare di Tableau Server è un passaggio importante della corretta amministrazione e manutenzione del server. Puoi usare il comando `tsm maintenance restore` per ripristinare i backup Tableau Server creati utilizzando il comando `tsm maintenance backup`. I backup del database effettuati in altri modi e le istantanee delle macchine virtuali non sono fonti valide per il ripristino di Tableau Server, dunque è cruciale che tu disponga di un backup aggiornato.

Puoi eseguire il ripristino solo da un backup che ha lo stesso tipo di archivio identità del server in esecuzione. Ad esempio, un backup da un server che utilizza l’autenticazione locale può essere ripristinato su un Tableau Server inizializzato con autenticazione locale, ma un backup da un server che utilizza l’autenticazione Active Directory non può essere ripristinato su un server inizializzato con autenticazione locale.

Stai cercando Tableau Server su Linux? Vedi [Eseguire il backup dei dati di Tableau Server](https://help.tableau.com/current/server-linux/it-it/db_backup.htm "Apre l’argomento in una nuova scheda del browser").

I dati di Tableau Server includono i file di estrazione dati, nonché il database PostgreSQL Tableau, che contiene le cartelle di lavoro e i metadati utente, oltre che i dati di configurazione. Quando utilizzi TSM per creare un backup, tutti questi dati vengono salvati in un unico file con estensione .tsbak. Se esegui un’installazione distribuita dei dati di Tableau Server, verrà eseguito il backup dei dati di tutti i nodi.

La cadenza dei backup dipende dal tuo ambiente, inclusa l’intensità dell’utilizzo del server e la quantità e la frequenza di modifica dei contenuti e degli utenti. Eventuali modifiche o aggiornamenti che si verificano dopo il backup andranno persi in presenza di un errore di sistema che rende necessario il ripristino di Tableau Server. Maggiore è l’attività, più sarà frequente la necessità di eseguire il backup del server.

Oltre ai backup pianificati regolarmente, è consigliabile creare _sempre_ un backup prima di eseguire l’aggiornamento a una nuova versione di Tableau Server. Il processo di aggiornamento non crea un backup tranne quando la versione di PostGRES viene aggiornata, quindi il processo di aggiornamento crea un backup solo PostGRES da utilizzare internamente.

Per proteggerti dalla perdita di dati, dopo la creazione del backup ti consigliamo di memorizzare il file con estensione .tsbak in un computer che non rientra nell’installazione di Tableau Server.

## Utilizzo dello spazio su disco per il backup

Lo spazio libero su disco necessario per creare un backup varia a seconda della quantità di dati nel repository di Tableau Server e dei servizi dell’archivio file, nonché della relativa installazione sullo stesso sistema del servizio tabadmincontroller. Durante i backup, le attività in background per la pulizia delle vecchie estrazioni vengono temporaneamente sospese. Questo significa che, per tutta la durata del backup, gli aggiornamenti delle estrazioni manterranno dei file aggiuntivi che si aggiungeranno allo spazio su disco utilizzato. Se il backup richiede molto tempo o se l’organizzazione utilizza numerose estrazioni che vengono aggiornate con regolarità, ciò può comportare un notevole utilizzo temporaneo dello spazio su disco. I file temporanei verranno rimossi al termine del backup.

La seguente tabella elenca i requisiti di spazio su disco per il backup in base al fatto che il nodo ospiti il repository, l’archivio file, il controller o una combinazione di questi elementi. Negli ambienti Tableau Server multi-nodo è necessario stimare lo spazio su disco richiesto in ogni nodo.

<table style="max-width: 100%;" class="simple-table"><colgroup><col style="width: 110px;"><col style="width: 110px;"><col style="width: 107px;"><col></colgroup><tbody><tr><th>Repository</th><th>Archivio file</th><th>Controller</th><th>Spazio su disco richiesto</th></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td>&nbsp;</td><td>&nbsp;</td><td><p>3 volte i dati del repository + 250 MB</p><p>Per ottenere una stima dei dati del repository, controlla le dimensioni della directory <code>&lt;data directory&gt;/pgsql/data/base</code>.</p><p>Per ottenere le dimensioni esatte dei dati del repository, apri il file di backup e utilizza le dimensioni del file workgroup.pg_dump.</p></td></tr><tr><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td>&nbsp;</td><td><p>1,5 volte i dati dell’archivio file</p><p>Per ottenere una stima dei dati dell’archivio file (estrazioni, flussi ecc.), controlla la dimensione della directory <code>&lt;data directory&gt;/dataengine</code>.</p></td></tr><tr><td>&nbsp;</td><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td>3 volte i dati del repository + 250 MB+ 2,5 volte i dati dell’archivio file</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td>&nbsp;</td><td>3 volte i dati del repository + 250 MB+ 1,5 volte i dati dell’archivio file</td></tr><tr><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td>3 volte i dati del repository + 250 MB+ 1,5 volte i dati dell’archivio file</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td>3 volte i dati del repository + 250 MB+ 2,5 volte i dati dell’archivio file</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td>3 volte i dati del repository + 250 MB+ 1,5 volte i dati dell’archivio file</td></tr></tbody></table>

## Ottimizzazione del backup di Tableau Server

Esistono diversi modi per massimizzare l’efficienza del backup. Il tuo ambiente può avere un impatto sull’efficacia di ciascuno di essi, quindi verifica i tuoi dati per vedere cosa funziona meglio.

**Ottimizzazione con le configurazioni della topologia:**

- L’utilizzo di un archivio file che si trova nella stessa posizione del controller di amministrazione può ridurre il tempo necessario per il backup di Tableau Server, diminuendo o eliminando la necessità di trasferire dati tra i nodi durante il processo di backup. Questo vale in particolare se l’organizzazione utilizza numerose estrazioni.
- Anche l’utlizzo del repository (pgsql) nella stessa posizione del nodo Controller di amministrazione può contribuire a ridurre i tempi di backup, ma il risparmio di tempo è meno significativo rispetto a quello dell’archivio file.

Solitamente il controller di amministrazione si trova sul nodo iniziale, fatta eccezione per il caso in cui sia stato riscontrato un errore del nodo iniziale che ha comportato lo spostamento del controller su un altro nodo.

Ottimizzazione con strategie di backup:

Il backup è un processo che richiede molte risorse. Se possibile, eseguire i backup in fasce orarie non di punta è generalmente una buona strategia. Tuttavia, questo dipende dalle tue esigenze, dalla frequenza con cui vengono aggiornati i dati di Tableau Server e dai requisiti di ripristino. Per una spiegazione dettagliata del backup e del ripristino di emergenza, consulta [Ripristino di emergenza di Tableau Server](https://www.tableau.com/sites/default/files/whitepapers/disaster_recovery_whitepaper_0.pdf). Ecco alcune strategie di backup che puoi adottare in base alle tue esigenze

- **Tipo di archiviazione:** in generale per i backup sono consigliate unità SSD (Solid State Drive). Le unità SSD aiutano a rendere i backup più veloci rispetto ai tradizionali dischi rotanti.
- **Compressione dei backup**: puoi eseguire i backup con o senza compressione. Quando esegui il backup con compressione, le dimensioni del backup saranno relativamente più piccole, ma le prestazioni risulteranno inferiori. Pertanto, se il tuo obiettivo è la velocità, scegli l’opzione `--skip-compression`:
    
    Utilizza l’opzione `--skip-compression` durante il backup di Tableau Server. In questo modo il backup viene creato senza usare la compressione e si traduce in un file di backup di dimensioni maggiori, ma può ridurre il tempo necessario per completare il backup. Per maggiori informazioni, consulta [tsm maintenance backup](https://help.tableau.com/current/server/it-it/cli_maintenance_tsm.htm#tsm).
- **Backup degli snapshot:** questa opzione è disponibile solo se Tableau Server è stato configurato con l’archivio file esterno. Sebbene le prestazioni dei backup degli snapshot dipendano dal tipo di sistema NAS (Network Attached Storage), in generale i backup degli snapshot sono più veloci dei backup tradizionali di Tableau Server. Per maggiori informazioni, consulta [Archivio file esterno di Tableau Server](https://help.tableau.com/current/server/it-it/server_external_filestore_storage.htm).

## Creare un backup tramite l’interfaccia della riga di comando TSM (CLI)

Utilizza il comando `tsm maintenance backup` per creare un backup dei dati gestiti da Tableau Server. Tali dati includono i file di estrazione dati, nonché il database PostgreSQL Tableau, che contiene le cartelle di lavoro e i metadati utente, oltre che i dati di configurazione.

**Importante:** non utilizzare l'opzione `pg-only` durante la generazione di un backup, a meno che non venga indicato dall'Assistenza Tableau. Questa opzione eseguirà il backup solo del repository e _non può_ essere utilizzata per ripristinare il server. Il suo utilizzo principale è la risoluzione dei problemi e l'Assistenza Tableau ti chiederà di creare un backup `--pg-only` se necessario.

Prima di eseguire il backup di Tableau Server, verifica che le autorizzazioni siano configurate correttamente per gli scenari seguenti:

- Tableau Server installato su un’unità non predefinita: se hai installato Tableau Server su un’unità o una cartella non predefinita, sarà necessario configurare manualmente le autorizzazioni per l’account Servizio di rete. Potrebbe inoltre essere necessario configurare autorizzazioni aggiuntive per l’account di servizio Esegui come. Vedi [Installazione in una posizione non predefinita](https://help.tableau.com/current/server/it-it/runas_confirm_read_ex.htm#Installi).
- Per eseguire il backup di Tableau Server su Windows in un’unità di rete, l’account computer deve disporre dell’accesso in scrittura alla condivisione di rete in cui vengono scritti i file di backup (questo normalmente non avviene ed è tua responsabilità effettuare tale configurazione se desideri eseguire il backup del server in una condivisione di rete).

Per eseguire il backup dei dati di configurazione del server, utilizza il comando [tsm settings](https://help.tableau.com/current/server/it-it/cli_settings_tsm.htm). Quando usi il comando `tsm maintenance backup`, la data corrente verrà aggiunta al file di backup:

`tsm maintenance backup -f <backup_file> -d`

Per maggiori informazioni, consulta [tsm maintenance backup](https://help.tableau.com/current/server/it-it/cli_maintenance_tsm.htm#tsm).

## Creare un backup di pre-aggiornamento

È consigliabile creare sempre un backup prima dell’aggiornamento di Tableau Server. Puoi creare un backup mentre Tableau Server è in esecuzione, riducendo così il tempo in cui il server non sarà disponibile durante l’aggiornamento. Il processo di creazione di un backup di pre-aggiornamento è il medesimo dei backup regolari, ma devi tenere conto anche delle installazioni distribuite.

**Nota:** per evitare conflitti tra i nodi meno recenti e la nuova installazione, è consigliabile disinstallare Tableau Server da tutti i nodi non inclusi nella nuova installazione.

## Backup durante gli upgrade

Durante un upgrade di Tableau Server, se necessario, potrebbe essere creato un backup temporaneo del database per consentire le migrazioni eseguite come parte degli upgrade. Questa operazione viene eseguita durante l’upgrade e nella maggior parte dei casi non ha alcun impatto osservabile sul processo di upgrade. In alcuni casi particolari, l’impatto può essere più significativo:

- Upgrade a Tableau Server 2022.1 (o versione successiva) dalla versione 2021.4 (o precedente) - Se esegui aggiornamenti Blu/Verde o aggiorni manualmente Tableau Server 2021.4 (o versioni precedenti) utilizzando il metodo di [manutenzione tsm (backup e ripristino)](https://help.tableau.com/current/server/it-it/cli_maintenance_tsm.htm), devi abilitare `legacy-identity-mode` prima di poter eseguire il ripristino su Tableau Server 2022.1 (o versioni successive). Per ulteriori informazioni, vedi [Risolvere i problemi relativi alla migrazione delle identità](https://help.tableau.com/current/server/it-it/identity_migration_troubleshoot.htm).
- Aggiornamenti della versione principale di pgsql: se un upgrade include un aggiornamento della versione principale del database utilizzato per il repository di Tableau, il backup interno dell’upgrade viene eseguito senza compressione per risparmiare tempo. Ciò richiede ulteriore spazio temporaneo su disco durante il processo di upgrade.
    
    Versioni di Tableau Server che includono un aggiornamento della versione principale del database: 2020.4.

## Pianificazione e gestione dei backup

A partire dalla versione 2020.4.0, puoi utilizzare i comandi tsm per pianificare un backup. Devi eseguire questa operazione dalla riga di comando (non esiste un’interfaccia utente di TSM per pianificare i backup). Il comando `[tsm maintenance backup](https://help.tableau.com/current/server/it-it/cli_maintenance_tsm.htm#tsm)` consente di creare e aggiornare le pianificazioni di backup. I comandi `[tsm schedules](https://help.tableau.com/current/server/it-it/cli_schedules_tsm.htm)` consentono di visualizzare, eliminare, sospendere, riprendere e aggiornare le pianificazioni.

### Per pianificare un backup:

1. Apri un prompt dei comandi come amministratore sul nodo iniziale (il nodo in cui è installato TSM).
2. Esegui questo comando:
    
    tsm maintenance backup -f <backup-file> -sr <recurrence> -st <time-to-run> -sd <days-to-run> -sn <schedule-name>
    
    Ad esempio, per creare una pianificazione di backup denominata "monthly-backup" che viene eseguita il 15 di ogni mese alle 2:00 e genera un file denominato `<yyyy.mm.dd.hh.mm>-ts-mid_month_backup.tsbak`:
    
    tsm maintenance backup -f ts-mid\_month\_backup -sr monthly -st 02:00 -sd 15 -sn monthly-backup

### Per visualizzare un backup pianificato:

1. Apri un prompt dei comandi come amministratore sul nodo iniziale (il nodo in cui è installato TSM).
2. Esegui questo comando:
    
    tsm schedules list 
    
    Puoi ordinare le pianificazioni in base all’ora di esecuzione pianificata, dalla prima all’ultima, oppure per nome utilizzando le opzioni `--next-run` o `--schedule-name`. In alternativa, puoi visualizzare i dettagli per una singola pianificazione utilizzando l’opzione `--schedule-id`. Quando visualizzi una singola pianificazione, vengono mostrati ulteriori dettagli, come il momento in cui è stata creata, quante volte è stata eseguita e opzioni specifiche utilizzate durante l’esecuzione. Le opzioni per i processi sono mostrate in formato JSON come "Job args".

### Per aggiornare un backup pianificato:

1. Apri un prompt dei comandi come amministratore sul nodo iniziale (il nodo in cui è installato TSM).
2. Esegui questo comando:
    
    tsm schedules update --schedule-id <ID> --schedule-time <time-to-run> --schedule-recurrence <frequency> --schedule-days <day-to-run>
    
    **Nota:** per aggiungere o modificare un nome, utilizza il comando `tsm-maintenance-backup`.

### Per sospendere o riprendere una pianificazione di backup:

1. Apri un prompt dei comandi come amministratore sul nodo iniziale (il nodo in cui è installato TSM).
2. Esegui uno dei seguenti comandi:
    
    - Per sospendere una pianificazione:
        
        tsm schedules suspend --schedule-id <scheduleID>
    - Per riprendere una pianificazione sospesa:
        
        tsm schedules resume --schedule-id <scheduleID>

## Script del processo di backup

Se esegui spesso le operazioni backup, puoi creare uno script che effettui al tuo posto il backup e le attività correlate. Tali attività includono:

- Eliminazione dei file e delle cartelle prima di eseguire il backup.
- Esecuzione del backup stesso.
- Copia del file di backup in un computer separato ai fini di una conservazione sicura.

In questa sezione vengono illustrati i comandi `tsm` che è possibile utilizzare per eseguire un backup e le attività correlate.

**Nota:** TSM è un file batch. Per eseguire comandi tsm in un altro file batch, utilizza il comando `call` . Ad esempio, "`call tsm maintenance ziplogs`". In questo modo, il controllo tornerà al file batch. È inoltre necessario autenticarsi su TSM prima di emettere qualsiasi comando. Per maggiori informazioni, consulta [Eseguire l’autenticazione con la CLI di tsm](https://help.tableau.com/current/server/it-it/tsm.htm#Authenti).

### Rimuovere i file di log e cancellare le cartelle temporanee

Puoi cancellare il file di log e i file temporanei meno recenti di Tableau Server per ridurre il tempo necessario di creazione del backup, ma anche per ottenere il file di backup più piccolo possibile.

Per cancellare i file di log più vecchi di qualche giorno, esegui questo comando:

`[tsm maintenance cleanup](https://help.tableau.com/current/server/it-it/cli_maintenance_tsm.htm#cleanup)`

### Eseguire il backup

**Nota:** Per eseguire il backup di Tableau Server su Windows in un’unità di rete, l’account computer deve disporre dell’accesso in scrittura alla condivisione di rete in cui vengono scritti i file di backup (questo normalmente non avviene ed è tua responsabilità effettuare tale configurazione se desideri eseguire il backup del server in una condivisione di rete).

Per creare il backup, usa il comando `[tsm maintenance backup](https://help.tableau.com/current/server/it-it/cli_maintenance_tsm.htm#tsm)`:

`tsm maintenance backup --file <backup_file> --append-date`

Tieni presente quanto segue in relazione al comando:

- Aggiungi `--append-date` al comando per includere la data nel nome del file di backup.
- Il file di backup viene assemblato in una posizione temporanea nella directory dei dati e quindi scritto nella directory definita nella variabile TSM `basefilepath.backuprestore`. Per impostazione predefinita:
    
    `` `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\backups\` ```<filename>.tsbak`
    
    Per maggiori informazioni sui percorsi in cui vengono scritti i file di backup e su come modificarli, consulta [Percorsi dei file di tsm](https://help.tableau.com/current/server/it-it/cli_default_filepaths_tsm.htm). **Nota:** anche quando si modifica il percorso di backup, il processo di backup utilizza un percorso temporaneo nella directory dei dati per assemblare il file di backup.

### Copiare il file di backup su un altro computer

Come procedura consigliata, una volta creato il backup, copia il file di backup in un’altra posizione che è separata da Tableau Server.