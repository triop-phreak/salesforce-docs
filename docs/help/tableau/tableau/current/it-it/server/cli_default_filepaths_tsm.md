---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3564ac40c0fe5b961c2c98eede70caae8c045e365d42fa73daeca00886277747
title: Percorsi dei file di tsm
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/cli_default_filepaths_tsm.md
canonical_url: https://help.tableau.com/current/server/it-it/cli_default_filepaths_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7171bea673866469e014e6c5cc2c59a5ae2516902c2453c1e3038d534ef72cea
description: View and change the default file path locations tsm commands use for backups and other files.
---
[Passa al contenuto principale](#main-content)

# Percorsi dei file di tsm

Alcuni comandi tsm leggono i file o scrivono su file in percorsi predefiniti. Questi percorsi predefiniti sono determinati dalle chiavi di configurazione `basefilepath` definite per ogni comando. Puoi utilizzare tsm per visualizzare il valore attuale delle chiavi e per modificare i percorsi.

### Account di sistema NetworkService

In alcune organizzazioni vengono implementate politiche di sicurezza che limitano l’accesso ai file dagli account di sistema, come l’account NetworkService. Se modifichi i percorsi dei file di tsm, devi verificare che l’account di sistema NetworkService disponga dell’autorizzazione completa (con l’ereditarietà delle autorizzazioni abilitata) per il percorso risultante. Inoltre, se modifichi un percorso di file che era originariamente nel percorso `*\data\tabsvc\*`, devi mantenere le autorizzazioni di NetworkService per il percorso originale. Questa autorizzazione deve essere mantenuta perché l’account di sistema NetworkService gestisce le operazioni per Controller di amministrazione di Tableau Server, Servizio file client di Tableau Server e Servizio di coordinamento di Tableau Server.

### Autorizzazioni per il percorso dei file di backup/restore

Autorizzazioni richieste per il percorso del file di backup/ripristino:

- NetworkService: autorizzazione di lettura/scrittura/esecuzione
- Account di servizio Esegui come: autorizzazione di lettura/scrittura/esecuzione

## Percorsi predefiniti per i file

Durante i processi `tsm maintenance backup`, `restore` e `ziplogs` e i processi `tsm sites export` e `sites import` , Tableau Server utilizza i percorsi predefiniti per i file creati o utilizzati da questi comandi.

Per informazioni dettagliate sui requisiti di spazio su disco per il backup di Tableau Server, consulta [Utilizzo dello spazio su disco per il backup](https://help.tableau.com/current/server/it-it/db_backup.htm#BackupDiskSpaceReqs).

Per impostazione predefinita:

- Comandi tsm maintenance:
    
    - **backup**: il file di backup `.tsbak` viene creato in un percorso temporaneo nella directory dei dati sul nodo iniziale e quindi salvato in:
        
        `<install drive>:<install\path>\data\tabsvc\files\backups`
        
        Per impostazione predefinita, è:
        
        `` `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\backups\` ``
        
        Ma se hai installato Tableau in una posizione non predefinita, sarà diverso. Ad esempio, se hai eseguito l’installazione in `D:\Tableau Server`, il backup verrà salvato in:
        
        `D:\Tableau Server\data\tabsvc\files\backups`
        
        **Nota:** il comando tsm maintenance backup non supporta i percorsi di file UNC (Universal Naming Convention) di Microsoft Windows, noti anche come "percorsi di rete" (\\\\<nome computer>\\<cartella>\\<nome file>) come percorso della posizione in cui vengono scritti i file di backup. Utilizza invece i percorsi del file system locale (<lettera unità>:\\<nome cartella\\<nome file>).
        
        - **backup**: percorso di staging temporaneo. Il file di backup `.tsbak` viene creato in un percorso temporaneo nella directory dei dati sul nodo iniziale.
            
            A partire dalla versione 2026.2.0, puoi specificare un percorso temporaneo alternativo per la creazione del file di backup. Può essere utile se il file di backup è di grandi dimensioni o se lo spazio sul nodo iniziale è limitato. Per maggiori informazioni, consulta [backuprestore.use\_custom\_staging\_dir.enabled](https://help.tableau.com/current/server/it-it/cli_configuration-set_tsm.htm#backuprestore_staging).
    - restore: il processo di ripristino ripristina un file di backup da:
        
        `<install drive>:<install\path>\data\tabsvc\files\backups`
        
        Per impostazione predefinita, è:
        
        `` `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\backups\` ``
        
        Ma se hai installato Tableau in una posizione non predefinita, sarà diverso. Ad esempio, se hai installato su `D:\Tableau Server` il processo di ripristino utilizzerà il backup in:
        
        `D:\Tableau Server\data\tabsvc\files\backups`
    - ziplogs: il file ziplogs viene generato in:
        
        `<install drive>:<install\path>\data\tabsvc\files\log-archives`
        
        Per impostazione predefinita, è:
        
        `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\log-archives`
        
        Ma se hai installato Tableau in una posizione non predefinita, sarà diverso. Ad esempio, se hai installato su `D:\Tableau Server` il file ziplogs viene generato in:
        
        `D:\Tableau Server\data\tabsvc\files\log-archives`
- tsm sites
    
    - export: il file di esportazione .zip viene generato nella seguente directory:
        
        `<install drive>:<install\path>\data\tabsvc\files\siteexports`
        
        Per impostazione predefinita, è:
        
        `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\siteexports`
        
        Ma se hai installato Tableau in una posizione non predefinita, sarà diverso. Ad esempio, se hai installato su `D:\Tableau Server` il file di esportazione .zip viene generato in:
        
        `D:\Tableau Server\data\tabsvc\files\siteexports`
    - import: durante il processo di importazione, Tableau Server cerca i file in:
        
        `<install drive>:<install\path>\data\tabsvc\files\siteimports`
        
        Per impostazione predefinita, è:
        
        `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\siteimports`
        
        Ma se hai installato Tableau in una posizione non predefinita, sarà diverso. Ad esempio, se hai installato su `D:\Tableau Server` il processo di importazione, cerca i file in:
        
        `D:\Tableau Server\data\tabsvc\files\siteimports`

## Ottenere il percorso attuale del file

Puoi visualizzare il percorso attuale del file per un comando specifico utilizzando `tsm configuration get`:

- Per i comandi tsm maintenance:
    
    - backup e restore:
        
        `tsm configuration get -k basefilepath.backuprestore`
    - ziplogs:
        
        `tsm configuration get -k basefilepath.log_archive`
- Per i comandi tsm sites:
    
    - export
        
        `tsm configuration get -k basefilepath.site_export.exports`
    - import
        
        `tsm configuration get -k basefilepath.site_import.exports`

## Modificare i percorsi attuali di basefilepath

Puoi modificare alcuni percorsi utilizzati da TSM per le azioni sui file tramite il comando `tsm configuration set` per aggiornare le variabili `basefilepath`. Per informazioni dettagliate sugli specifici percorsi dei file di base, consulta [Opzioni di tsm configuration set](https://help.tableau.com/current/server/it-it/cli_configuration-set_tsm.htm).

La modifica della variabile `basefilepath` non comporta lo spostamento di file esistenti dalla directory originale a quella nuova. Se desideri posizionare i file di backup, di ripristino, di registro o di esportazione dei siti nella nuova directory specificata, dovrai spostarli manualmente. Sei responsabile della creazione del nuovo percorso e dell’impostazione delle autorizzazioni corrette per consentire l’accesso a tsm a tutti i file che verranno inseriti in quel percorso e alla struttura di directory contenente tali file. Se modifichi il percorso del file di base di backup/ripristino, devi eseguire il comando [tsm maintenance validate-backup-basefilepath](https://help.tableau.com/current/server/it-it/cli_maintenance_tsm.htm#tsmValidateBackupBasefilepath) (disponibile nella versione 2022.1 e successive) per verificare che le autorizzazioni siano impostate correttamente.

Il comando `tsm maintenance backup` utilizza un percorso di staging temporaneo nella directory dei dati per le azioni file (assemblaggio, estrazione) prima di salvare il file di backup nel percorso specificato dalla variabile `basefilepath.backuprestore`. A partire dalla versione 2026.2.0, se configuri TSM per utilizzare il percorso specificato da `basefilepath.backuprestore`, il backup viene assemblato in sottodirectory temporanee nel percorso specificato da `basefilepath.backuprestore`. Per le versioni precedenti alla 2026.2.0 la modifica di basefilepath non influisce sulla posizione in cui il comando `tsm maintenance backup` assembla il file di backup.

Non è possibile specificare una posizione `basefilepath.backuprestore` nella radice di un’unità. Deve essere in una cartella.

- Per i comandi tsm maintenance:
    
    - `backup` e `restore`
        
        Per modificare la directory utilizzata dai comandi `backup` e `restore` , esegui il comando seguente:
        
        `tsm configuration set -k basefilepath.backuprestore -v "<drive>:\new\directory\path"`
    - Percorso di staging di `backup`
        
        **Nota:** la possibilità di modificare il percorso di staging è disponibile a partire dalla versione 2026.2.0.
        
        Per modificare il percorso di staging temporaneo utilizzato da `backup` in subdirectory nel percorso di `basefilepath.backuprestore`, esegui questo comando:
        
        `tsm configuration set -k backuprestore.use_custom_staging_dir.enabled -v true`
        
        Se è impostato su `true`, il comando `backup` utilizza directory temporanee nel percorso specificato dal valore di `basefilepath.backuprestore`.
    - Per modificare la directory ziplogs:
        
        `tsm configuration set -k basefilepath.log_archive -v "<drive>:\new\directory\path"`
- Per i comandi tsm sites:
    
    - Per modificare la directory di esportazione dei siti:
        
        `tsm configuration set -k basefilepath.site_export.exports -v "<drive>:\new\directory\path"`
    - Per modificare la directory di importazione dei siti:
        
        `tsm configuration set -k basefilepath.site_import.exports -v "<drive>:\new\directory\path"`

Dopo aver modificato un percorso di file predefinito, devi eseguire le seguenti operazioni:

1. Applica le modifiche in sospeso:
    
    `tsm pending-changes apply`
    
    Se le modifiche in sospeso richiedono il riavvio del server, il comando `pending-changes apply` visualizzerà un messaggio per segnalare che verrà eseguito un riavvio. Questo messaggio viene visualizzato anche se il server è stato arrestato, ma in questo caso il riavvio non viene eseguito. Puoi eliminare la richiesta usando l’opzione `--ignore-prompt`, ma questo non modifica il comportamento del riavvio. Se le modifiche non richiedono un riavvio, vengono applicate senza visualizzare alcun messaggio. Per maggiori informazioni, consulta [tsm pending-changes apply](https://help.tableau.com/current/server/it-it/cli_pending-changes.htm#pending-changes-apply).
2. Arresta Tableau Server:
    
    `tsm stop`
3. Riavvia il Controller TSM:
    
    `net stop tabadmincontroller_0`
    
    `net start tabadmincontroller_0`
4. Attendi alcuni minuti il riavvio del controller. Puoi confermare che il controller si è riavviato con questo comando:
    
    `tsm status -v`
    
    Quando puoi eseguire il comando e il Controller di amministrazione di Tableau Server è elencato come "in esecuzione", il controller è stato riavviato.
5. Avvia Tableau Server:
    
    `tsm start`