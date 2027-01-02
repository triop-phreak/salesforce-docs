---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9ae452138d8a3a94f1f0510e9570955c6b46e933d5515b684143254769ef77ff
title: Eseguire il ripristino da un backup
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/db_restore.md
canonical_url: https://help.tableau.com/current/server/it-it/db_restore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 551d707ac858976020b83db2276a2316b4131d8b60632754818b8a0375f574bc
description: Restore Tableau Server data from a backup file using tsm maintenance restore.
---
[Passa al contenuto principale](#main-content)

# Eseguire il ripristino da un backup

Utilizza il comando `tsm maintenance restore` per ripristinare i dati di Tableau Server. Puoi eseguire questa operazione se si è verificato un errore di sistema e desideri ripristinare i dati, se devi tornare a una versione precedente di Tableau Server (ad esempio, in caso di problemi con un aggiornamento) o se stai trasferendo Tableau Server su un nuovo hardware. Puoi usare il comando `tsm maintenance restore` per ripristinare i backup Tableau Server creati utilizzando `tabadmin backup` e `tsm maintenance backup`.

## Limitazioni durante il ripristino di Tableau Server

- Se esegui aggiornamenti Blu/Verde o aggiorni manualmente Tableau Server 2021.4 (o versioni precedenti) utilizzando il metodo di [manutenzione tsm (backup e ripristino)](https://help.tableau.com/current/server/it-it/cli_maintenance_tsm.htm), devi abilitare `legacy-identity-mode` prima di poter eseguire il ripristino su Tableau Server 2022.1 (o versioni successive). Per ulteriori informazioni, vedi [Risolvere i problemi relativi alla migrazione delle identità](https://help.tableau.com/current/server/it-it/identity_migration_troubleshoot.htm).
- I backup del database effettuati in altri modi e le istantanee delle macchine virtuali non sono fonti valide per il ripristino di Tableau Server.
- Quando usi `tsm maintenance restore` per ripristinare i dati di Tableau, i file di estrazione dei dati e i contenuti del database PostgreSQL vengono sovrascritti con i contenuti del file di backup (`.tsbak`). Se stai eseguendo un’installazione distribuita di Tableau Server, effettua il ripristino sul nodo che esegue il controller TSM (in genere si tratta del nodo iniziale).
- Puoi eseguire il ripristino solo da un backup che ha lo stesso tipo di archivio identità del server in esecuzione. Ad esempio, un backup da un server che utilizza l’autenticazione locale può essere ripristinato su un Tableau Server inizializzato con autenticazione locale, ma un backup da un server che utilizza l’autenticazione Active Directory non può essere ripristinato su un server inizializzato con autenticazione locale.
- Puoi ripristinare un file di backup solo su una versione di Tableau Server uguale o più recente rispetto a quella in cui è stato creato il backup. Non è possibile eseguire il ripristino in una versione precedente di Tableau.
- a partire dalla versione 2022.3, i backup creati con tabadmin ("backup pre-TSM") non sono supportati. Non è possibile ripristinare un backup pre-TSM a Tableau Server versione 2022.3 o successiva.
- Durante il ripristino, il processo di ripristino avvierà una reindicizzazione completa del contenuto e delle risorse esterne gestite da Tableau Server. Questo processo utilizza risorse CPU, con un impatto significativo sulle prestazioni durante il backup e il ripristino.

## Ripristinare Tableau Server da un file di backup

**Nota:** questa operazione include i passaggi che potrebbe essere necessario eseguire utilizzando la riga di comando TSM. Per utilizzare all’interfaccia della riga di comando TSM, è necessario che l’amministratore acceda alla riga di comando su uno dei nodi dell’installazione e che le credenziali di amministratore TSM eseguano i comandi TSM.

1. (Facoltativo) Copia il file `.tsbak` nella posizione predefinita del file.
    
    Il comando `restore` prevede un file di backup nella directory definita nella variabile `basefilepath.backuprestore` di TSM. Per impostazione predefinita:
    
    `` `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\backups\` ``
    
    Per maggiori informazioni sui percorsi dei file e su come modificarli, consulta [Percorsi dei file di tsm](https://help.tableau.com/current/server/it-it/cli_default_filepaths_tsm.htm).
    
    **Nota:** se esegui il ripristino di un backup copiato nella cartella dei backup, verifica che l’account di servizio Esegui come, presente nell’interfaccia utente Web di TSM in **Sicurezza**, disponga almeno dell’accesso in lettura al file di backup. In caso contrario, il processo di ripristino potrebbe non essere in grado di decomprimere il file di backup e il ripristino avrà esito negativo.
2. Arresta il server. Nel prompt dei comandi, digita:
    
    `tsm stop`
3. Esegui il ripristino da un file di backup. Nel prompt dei comandi, digita:
    
    `tsm maintenance restore --file <file_name>`
    
    Nella riga precedente sostituisci `<file_name>` con il nome del file di backup da cui desideri eseguire il ripristino.
4. Riavvia il server:
    
    `tsm start`