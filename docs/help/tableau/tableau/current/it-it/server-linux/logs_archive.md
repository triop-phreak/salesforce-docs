---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 79602b67a6b6c206492122ab6c359501156323868427a94cd92cf0058934f547
title: Snapshot dei file di registro (archiviare file di registro)
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/logs_archive.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/logs_archive.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 59bba39ed8ae55620c00e450bfbe34b3d3523e6373d4f2eba31e1886f4a5d11f
description: Generate and send log file snapshots (archive logs) for Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Snapshot dei file di registro (archiviare file di registro)

Tableau Server include funzionalità per generare uno snapshot dei file di registro ai fini dell’archiviazione. Se prevedi di pulire ed eliminare i file di registro meno recenti come parte della regolare manutenzione del server, puoi considerare l’archiviazione di file di registro in un percorso di archiviazione off-server prima di eliminarli.

In alternativa, se lavori con il Supporto di Tableau su un caso, il responsabile del supporto potrebbe richiedere uno snapshot di file di registro del server.

In questo argomento viene descritto:

- Come generare uno snapshot di file di registro
- Come inviare lo snapshot direttamente al Supporto di Tableau dagli strumenti di amministrazione di Tableau Server
- Come scaricare lo snapshot
- Come eliminare i registri archiviati

1. Apri TSM in un browser:
    
    https://<nome-computer-tsm>:8850. Per maggiori informazioni, consulta [Accedere all’interfaccia utente Web di Tableau Services Manager](https://help.tableau.com/current/server-linux/it-it/sign_in_tsm.htm).
2. Fai clic su Manutenzione.
3. Genera uno snapshot di file di registro.
    
    1. Nella pagina Manutenzione server, in File di registro, fai clic su Genera snapshot di file di registro.
        
        Viene visualizzata una finestra di dialogo delle opzioni:
        
        ![Una finestra di dialogo con campi modulo per generare uno snapshot dei file di log.](/tableau/current/it-it/server-linux/it-it/Img/tsm-ui-log-snapshot-linux.png)
    2. Nella pagina Opzioni, immetti o seleziona le opzioni desiderate, inclusi una descrizione, un intervallo di tempo dei file di registro da includere e i tipi facoltativi di registri da includere ( Includi dati Postgres, Includi dettagli crash recenti), quindi fai clic su Genera snapshot di registro di file.
    
    L’istantanea del file di log viene salvata in una posizione fissa sul computer in cui sono installati TSM e Tableau Server. Se si dispone di un’installazione multi-nodo, l’istantanea viene salvata nel nodo iniziale del cluster. La posizione è specificata dalla variabile `basefilepath_log_archives`.
    
    Per impostazione predefinita, lo snapshot viene salvato in:
    
    `/var/opt/tableau/tableau_server/data/tabsvc/files/log-archives`
    
    È possibile trovare la posizione corrente eseguendo una query nell’impostazione `basefilepath.log_archives` e modificando la posizione tramite specifica di un nuovo valore per `basefilepath.log_archive`. Per maggiori informazioni, consulta [Percorsi dei file di tsm](https://help.tableau.com/current/server-linux/it-it/cli_default_filepaths_tsm.htm).
4. Dopo aver generato lo snapshot, puoi selezionarlo e caricarlo per il Supporto, scaricarlo nel computer locale o eliminarlo:
    
    ![Una tabella con i file di log generati e le opzioni per generare, scaricare, caricare o eliminare i file di log.](/tableau/current/it-it/server-linux/it-it/Img/tsm-maint-gen-snapshot-actions.png)
5. Per scaricare una copia locale dello snapshot o per eliminarlo, seleziona lo snapshot sotto File di registro e quindi seleziona l’azioneappropriata.

### Caricare gli snapshot di registro per il Supporto di Tableau

1. Fai clic sulla scheda Manutenzione.
2. Seleziona lo snapshot che vuoi inviare.
    
    ![Una tabella con i file di log generati e le opzioni per generare, scaricare, caricare o eliminare i file di log.](/tableau/current/it-it/server-linux/it-it/Img/tsm-maint-gen-snapshot-actions.png)
3. Fai clic su Carica nel caso del Supporto.
4. Nella finestra di dialogo visualizzata, immetti il numero di caso del Supporto e l' indirizzo e-mail del contatto, quindi fai clic su Carica snapshot.
    
    ![Finestra Carica in Caso di assistenza tecnica con campi per fornire dettagli su uno snapshot del file di log da inviare all’assistenza tecnica di Tableau.](/tableau/current/it-it/server-linux/it-it/Img/tsm-maint-snapshot-upload.png)

Per ulteriori metodi per inviare archivi di file di log all’assistenza di Tableau, consulta [Sending Large Files to Tableau Support](https://help.salesforce.com/s/articleView?id=001537676&type=1) nella Guida di Salesforce.

Puoi creare un archivio snapshot dei file di registro di Tableau Server utilizzando il comando [`tsm maintenance ziplogs`](https://help.tableau.com/current/server-linux/it-it/cli_maintenance_tsm.htm#tsm4ziplogs).

Per impostazione predefinita, questo comando crea un file zip contenente tutti i file di registro. Se esegui un’installazione distribuita di Tableau Server, esegui questo passaggio dal nodo iniziale. I registri da tutti i nodi verranno inclusi nel file zip.

**Nota:** se non riesci a eseguire correttamente il comando ziplogs, puoi comprimere manualmente i log di Tableau Server. Per maggiori informazioni, consulta [Risoluzione dei problemi di Tableau Server su Linux](https://help.tableau.com/current/server-linux/it-it/troubleshoot_linux.htm#ManuallyGatherLogs).

Per creare uno snapshot di file di registro:

1. Sul nodo iniziale, apri una sessione di terminale.
2. Digita il seguente comando:
    
    `tsm maintenance ziplogs -l -f <filename>`
    
    in cui `<filename>` è il nome del file di archivio compresso che vuoi creare. Scegli un nome univoco senza spazi. Se esiste già un file ziplog con lo stesso nome di file, la creazione del file avrà esito negativo a meno che tu non includa l’opzione `-o` per forzare una sovrascrittura, eliminare il file esistente o specificare un nome diverso nel comando.
    
    Puoi specificare un intervallo di tempo per lo snapshot e i tipi di registri da includere. Ad esempio, se sai quando si è verificato un errore, usa le opzioni `--startdate` e `--enddate` per acquisire i registri di alcune ore prima e dopo l'errore:
    
    `tsm maintenance ziplogs -f <filename> --startdate "<mm/dd/yyyy H:mm>" --enddate "<mm/dd/yyyy H:mm>"`
    
    Per maggiori informazioni, consulta [tsm maintenance ziplogs](https://help.tableau.com/current/server-linux/it-it/cli_maintenance_tsm.htm#tsm4ziplogs).
    
    L’istantanea del file di log viene salvata in una posizione fissa sul computer in cui sono installati TSM e Tableau Server. Se si dispone di un’installazione multi-nodo, l’istantanea viene salvata nel nodo iniziale del cluster. La posizione è specificata dalla variabile `basefilepath_log_archives`.
    
    Per impostazione predefinita, lo snapshot del file di registro viene salvato in:
    
    `/var/opt/tableau/tableau_server/data/tabsvc/files/log-archives`
    
    Puoi trovare la posizione corrente eseguendo una query sull’impostazione `basefilepath.log_archives` :
    
    tsm configuration get -k basefilepath.log\_archive
    
    e modifica la posizione specificando un nuovo valore per `basefilepath.log_archive`:
    
    tsm configuration set -k basefilepath.log\_archive -v "<drive>:/new/directory/path"
    
    Per maggiori informazioni, consulta [Percorsi dei file di tsm](https://help.tableau.com/current/server-linux/it-it/cli_default_filepaths_tsm.htm).

### Inviare archivi di file di registro al Supporto di Tableau

Puoi inviare file di registro al Supporto di Tableau come parte di un caso dell’assistenza clienti (è necessario un numero di assistenza clienti). Prima di inviare un file di registro, utilizza il comando `tsm maintenance ziplogs` per combinare i file di registro in un unico archivio di file zip.

- In una sessione di terminale, digita il comando seguente nel :
    
    `[tsm maintenance send-logs](https://help.tableau.com/current/server-linux/it-it/cli_maintenance_tsm.htm#tsmSendLogs) -f <zip file name> -c <case number> -e <email address>`
    
    in cui `<case number>` è il numero di caso del supporto, `<email address>` è l’indirizzo e-mail di contatto per questo caso del supporto e `<zip file name>` il nome del file dell’archivio con estensione .zip.

Per ulteriori metodi per inviare archivi di file di log all’assistenza di Tableau, consulta [Sending Large Files to Tableau Support](https://help.salesforce.com/s/articleView?id=001537676&type=1) nella Guida di Salesforce.