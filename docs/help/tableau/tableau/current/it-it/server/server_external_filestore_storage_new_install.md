---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 16ef8f93fd02cb32909ad4e4e1738c75df9d77138226e832ed9b34c6950c6611
title: Installare Tableau Server con l’archivio file esterno
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/server_external_filestore_storage_new_install.md
canonical_url: https://help.tableau.com/current/server/it-it/server_external_filestore_storage_new_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1988ff298768a26365210b5c0525491f14044a609961fef46c86f1337b9d6301
description: Install Tableau Server with External File Store on a network share.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Installare Tableau Server con l’archivio file esterno

Questo argomento illustra il processo di configurazione di una condivisione di rete come archivio file di Tableau Server per una nuova installazione. Se stai tentando di eseguire questa operazione su un’installazione esistente di Tableau Server con l’archivio file in esecuzione in locale, consulta [Riconfigurare l’archivio file](https://help.tableau.com/current/server/it-it/server_external_filestore_storage_reconfigure.htm).

## Prerequisiti

- Devi usare Tableau Server 2020.1 o versione successiva.
- Devi disporre di una condivisione di rete utilizzabile come opzione di archiviazione. Per le raccomandazioni relative alla soluzione di archiviazione, consulta [Considerazioni sulle prestazioni per l’archivio file esterno](https://help.tableau.com/current/server/it-it/server_external_filestore_performance.htm).
    
    Utilizza una **condivisione SMB** per le installazioni Windows.
    
    Stima delle dimensioni dello spazio di archiviazione: è necessario tenere conto della quantità di spazio di archiviazione necessaria per la pubblicazione e l’aggiornamento delle estrazioni. Devi inoltre tenere conto delle dimensioni del backup del repository, a meno che tu non scelga l’opzione per eseguire il backup del repository separatamente, come descritto nell’argomento [Opzione 2: Eseguire il backup del repository separatamente](https://help.tableau.com/current/server/it-it/server_external_filestore_storage_backup_restore.htm#backup-repository-separately).
    
    - Estrazioni:
        - Prendi in considerazione il numero di estrazioni che verranno pubblicate in Tableau Server e le dimensioni di ognuna. Testa le tue esigenze pubblicando più estrazioni in Tableau Server e quindi controlla lo spazio su disco utilizzato. Puoi utilizzare questa quantità di spazio su disco per determinare il numero di operazioni di estrazione che verranno pubblicate in Tableau Server e il modo in cui aumenterà la dimensione delle estrazioni esistenti.
        - Considera lo spazio necessario nella directory temporanea durante un aggiornamento delle estrazioni. La directory temporanea, in cui è archiviata un’estrazione durante un aggiornamento, può richiedere una dimensione fino al triplo di quella finale dell’estrazione.
    - Backup del repository:
        - Per ottenere una stima dei dati del repository, controlla le dimensioni della directory `<data directory>/pgsql/data/base`.
        - Per ottenere le dimensioni esatte dei dati del repository, apri il file di backup e utilizza le dimensioni del file `workgroup.pg_dump`.
- Devi disporre delle funzionalità di Advanced Management abilitate sul server. Per maggiori informazioni su Advanced Management, consulta [Informazioni su Tableau Advanced Management su Tableau Server](https://help.tableau.com/current/server/it-it/itm_intro.htm).

## Installare Tableau Server con l’archivio file esterno

Puoi installare Tableau Server con l’archivio file usando una condivisione di rete per archiviare i dati di Tableau Server. Questa soluzione evita la necessità di eseguire il processo dell’archivio file in locale. Per ulteriori informazioni su questa soluzione e i relativi vantaggi, consulta [Archivio file esterno di Tableau Server](https://help.tableau.com/current/server/it-it/server_external_filestore_storage.htm).

Utilizza la seguente procedura per installare Tableau Server con l’archivio file esterno durante l’installazione:

### Fase 1: configurare una condivisione di rete

Sul file server:

1. Crea e condividi una directory da utilizzare come archivio file esterno di Tableau Server.
2. Assicurati che la condivisione di rete sia accessibile come directory nella stessa posizione su tutti i nodi di Tableau Server.
3. Crea la directory tableau nella condivisione di rete e concedi accesso completo a **Servizio di rete** e all’account utente di dominio che prevedi di utilizzare per l’utente **Esegui come**.
    
    È consigliabile denominare la directory "**tableau**".
    
    `\\hostname\<network share>\tableau\`
    
    **Nota:**  
    \- L’account Servizio di rete può essere utilizzato per accedere alle risorse su computer remoti all’interno dello stesso dominio Active Directory, ma è consigliabile configurare un account di dominio per l’account di servizio **Esegui come** da utilizzare in questo scenario. Per maggiori informazioni, consulta [Account servizio Esegui come](https://help.tableau.com/current/server/it-it/runas.htm).  
    \- I servizi eseguiti come account Servizio di rete accedono alle risorse di rete utilizzando le credenziali dell’account computer nel formato _<nome\_dominio>\\<nome\_computer>$_.  
    Se utilizzi Active Directory per gestire le autorizzazioni e l’accesso agli utenti, ecco un modo consigliato per gestire le autorizzazioni per la condivisione di rete:  
    \- Crea un gruppo di sicurezza di Active Directory.  
    \- Aggiungi a questo gruppo gli account computer per il cluster Tableau insieme all’**utente Run-As**.  
    \- Concedi l’accesso al gruppo di sicurezza nella condivisione di rete. In questo modo, se devi aggiungere o rimuovere un computer dal cluster, è sufficiente apportare la modifica al gruppo di sicurezza.
4. **Verifica che la condivisione di rete sia configurata correttamente**: da Tableau Server esegui un comando per scrivere in una condivisione di rete e assicurati di poter eseguire la scrittura.

### Fase 2: scaricare e installare TSM

1. Scarica il programma di installazione di Tableau Server.
2. Apri un prompt dei comandi come utente con accesso con privilegi di amministratore nel computer in cui desideri installare Tableau Server.
3. Esegui il programma di installazione dalla riga di comando utilizzando le opzioni /SILENT e /ACCEPTEULA:
    
    `tableau-setup-tsm-<branch>.<build>-x64.exe/SILENT/ACCEPTEULA`
    
    **Nota:** esistono diverse opzioni di installazione che puoi specificare durante l’installazione dall’interfaccia della riga di comando, ad esempio per modificare i percorsi di installazione e dei log o specificare la porta del controller TSM. Per un elenco completo degli switch che puoi specificare durante l’installazione dall’interfaccia della riga di comando, consulta [Switch e proprietà di installazione per Tableau Server](https://help.tableau.com/current/server/it-it/silent_installer_flags.htm).

### Fase 3: attivare e registrare Tableau Server

Specifica il codice di Tableau Server e il codice di Advanced Management nella fase di attivazione. Dovrai eseguire il comando indicato di seguito due volte: la prima con il codice prodotto di Tableau Server, la seconda con il codice prodotto di Advanced Management:

`tsm licenses activate -k <product key>`

### Fase 4. Abilitare l’archivio file esterno

La configurazione di Tableau Server con il repository esterno può essere effettuata solo utilizzando l’interfaccia della riga di comando di TSM.

1. Abilita la funzionalità di archiviazione in rete utilizzando i seguenti comandi tsm:
    
    `tsm topology external-services storage enable --network-share \\hostname\<network share>\tableau\`
    
    Il programma di installazione crea automaticamente la seguente struttura di directory nella condivisione:
    
    **Backup dei dati PostgreSQL:**
    
    _tableau\_data\\tabsvc\\pg\_backups_
    
    **Nota:** questa directory verrà creata la prima volta che crei un backup.
    
    **Estrazioni e revisioni delle cartelle di lavoro:**
    
    _tableau\_data tabsvc\\dataengine\\extracts_
    
    tableau\_data\\tabsvc\\dataengine\\revisions

### Fase 5: configurare le impostazioni del nodo iniziale

Segui le istruzioni fornite nell’argomento [Configurare le impostazioni iniziali dei nodi](https://help.tableau.com/current/server/it-it/config_general.htm).

### Fase 6: completa l’installazione

Devi creare l’account amministratore iniziale per Tableau Server.

- Se hai configurato un archivio identità locale durante la configurazione, specifica un nome e una password che desideri utilizzare.
- Se hai configurato un archivio identità LDAP o Active Directory durante la configurazione, specifica un account utente che è un membro della directory.

Per creare l’utente iniziale, esegui il comando tabcmd seguente:

`tabcmd initialuser --server localhost:80 --username '<new-admin-username>'`

Dopo aver eseguito il comando, la shell richiederà una password amministratore.

### Fase 7: attività post-installazione

Dopo aver creato l’account amministratore di Tableau Server, continua la distribuzione utilizzando gli argomenti relativi alla configurazione descritti negli argomenti [Attività successive all’installazione](https://help.tableau.com/current/server/it-it/config_post_install.htm).

## Chi può farlo

Gli amministratori di Tableau Server possono installare e configurare Tableau Server e l’archivio file esterno. Inoltre, è necessario disporre delle autorizzazioni e dell’accesso per configurare la condivisione di rete per l’utilizzo con Tableau Server.

## Successivo

[Backup e ripristino con l’archivio file esterno](https://help.tableau.com/current/server/it-it/server_external_filestore_storage_backup_restore.htm)