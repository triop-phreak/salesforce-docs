---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6c4aebde2ddb5f98cb6591111d4430041a144bf0f9d17fcab21b40a3b74fce72
title: tabcmd
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/tabcmd.md
canonical_url: https://help.tableau.com/current/online/it-it/tabcmd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aa4339c312e902bca16316985409b1f96678cd7e264db1961e7a278eef0c8be0
description: Install and use the tabcmd command-line utility for Tableau.
---
[Passa al contenuto principale](#main-content)

# tabcmd

**Importante:** tra agosto 2024 e marzo 2025, i siti Tableau Cloud sono stati sottoposti a migrazione a Salesforce [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1). In seguito alla migrazione, tabcmd 1.0 non è più supportato. Pianifica la migrazione a tabcmd 2.0 il prima possibile per evitare eventuali problemi. Questo ritiro non ha alcun impatto su Tableau Server.

**Nota:** nella maggior parte dei casi, è necessario utilizzare l’utilità della riga di comando tabcmd 2.0 (tabcmd 2.0) con Tableau Cloud. Tabcmd 2.0 è disponibile in [Tableau tabcmd](https://tableau.github.io/tabcmd). Con questa nuova versione puoi eseguire comandi tabcmd in MacOS e Linux, autenticarti utilizzando token di accesso personali (PAT) e assicurare la conformità all’autenticazione a più fattori (MFA). La versione 2.0 sfrutta endpoint pubblici disponibili in Tableau Server Client (TSC) basato su Python.

Tableau offre l’utilità della riga di comando tabcmd che consente di automatizzare le attività di amministrazione del sito di Tableau Cloud. Ad esempio, la creazione o l’eliminazione di utenti, progetti e gruppi.

**Importante:** tabcmd 1.0 non supporta l’autenticazione a più fattori (MFA). Per utilizzare tabcmd con Tableau Cloud, utilizza [Tableau tabcmd 2.0](https://tableau.github.io/tabcmd) (nuova finestra). Per maggiori informazioni su Tableau Cloud e MFA, consulta [Autenticazione a più fattori e Tableau Cloud](https://help.tableau.com/current/online/it-it/to_security_mfa.htm).

## Installare tabcmd

**Nota:** queste istruzioni riguardano l’installazione dell’utilità della riga di comando tabcmd 1.0. Per installare l’utilità della riga di comando tabcmd 2.0, vai a [Tableau tabcmd](https://tableau.github.io/tabcmd) (nuova finestra).

Quando esegui l’upgrade a una nuova versione di Tableau Server o Tableau Cloud, se è necessaria una versione aggiornata di tabcmd, puoi scaricarla dalla pagina Versioni di Tableau _Server_ del sito web di Tableau.

Per Tableau Server è consigliabile scaricare la versione corrispondente alla versione del server in uso. Per Tableau Cloud è consigliabile scaricare sempre l’ultima versione per evitare problemi causati da incompatibilità della versione. In entrambi i casi, l’utilizzo di una versione non aggiornata di tabcmd può provocare errori e risultati imprevedibili.

1. Apri un browser Web e passa alla pagina [Versioni di Tableau Server](https://www.tableau.com/it-it/support/releases/server). Visita questa pagina anche se utilizzi Tableau Online.
2. Se utilizzi:
    
    - **Tableau Cloud**, usa [Tableau tabcmd 2.0](https://tableau.github.io/tabcmd) (nuova finestra).
    - **Tableau Server (Windows o Linux)**, seleziona la versione corrispondente alla versione del server in uso.
    
    In entrambi i casi, se le informazioni espanse mostrano le versioni di manutenzione, seleziona quella più recente o quella che corrisponde alla versione del server.
    
    ![Seleziona la versione del server in uso (la versione più recente per Tableau Cloud)](/tableau/current/it-it/online/it-it/Img/tabcmd_download1.png)
    
    In questo modo accederai alla pagina delle note sulla versione, denominata Problemi risolti, in cui potrai trovare informazioni sui miglioramenti della sicurezza e i problemi risolti.
3. Scorri fino alla sezione **Scarica file** nei problemi risolti, quindi seleziona il collegamento per il download di tabcmd compatibile con il computer su cui eseguirai i comandi tabcmd. 
    
    ![Seleziona il programma di installazione di tabcmd per il computer in cui verrà utilizzato (a 32 o 64 bit)](/tableau/current/it-it/online/it-it/Img/tabcmd_download.png)
    
    Tale computer sarà definito nei passaggi rimanenti come "il computer di tabcmd".
4. Salva il programma di installazione nel computer di tabcmd o in una posizione accessibile da tale computer .
5. Completa i passaggi di installazione a seconda del sistema operativo del computer di tabcmd:
    
    - Windows
        
        Per impostazione predefinita, tabcmd viene installato in `C:\Program Files\Tableau\Tableau Server\<version>\extras\Command Line Utility`. Puoi modificare questo percorso durante l’installazione ed è consigliabile installare tabcmd in una cartella denominata `tabcmd` alla radice dell’unità C:\\ (`C:\tabcmd`). Questo rende più semplice individuare ed eseguire lo strumento e consente di superare alcune limitazioni del sistema operativo Windows se si aggiunge la directory tabcmd alla variabile di Windows PATH.
        
        **Nota:** il programma di installazione di tabcmd non aggiunge la directory tabcmd alla variabile di Windows PATH. Puoi aggiungerla manualmente oppure includere il percorso completo per tabcmd ogni volta che viene richiamata.
        
        Puoi installare tabcmd in Windows in due modi:
        
        - Fai doppio clic sul programma di installazione per eseguire i passaggi nell’interfaccia utente:
            
            1. Accetta il contratto di licenza.
            2. Se vuoi eseguire l’installazione in una posizione non predefinita, fai clic su Personalizza e digita o seleziona la posizione in cui installare tabcmd.
            3. Fai clic su Installa.
                
                Se richiesto da Windows Defender Firewall o Controllo dell’account utente, fai clic su **Consenti accesso**.
        - Esegui il programma di installazione da un prompt dei comandi:
            
            1. Apri un prompt dei comandi come amministratore sul computer tabcmd.
            2. Passa alla directory in cui hai copiato il file di installazione di tabcmd.
            3. Installa tabcmd:
                
                tableau-setup-tabcmd-tableau-<version\_code>-x64.exe /quiet ACCEPTEULA=1
                
                Per eseguire l’installazione in un percorso non predefinito:
                
                tableau-setup-tabcmd-tableau-<version\_code>-x64.exe /quiet ACCEPTEULA=1 INSTALLDIR="<path\\to\\install\\directory>"
                
                Ad esempio:
                
                tableau-setup-tabcmd-tableau-<version\_code>-x64.exe /quiet ACCEPTEULA=1 INSTALLDIR="C:\\tabcmd"
                
                Per un elenco completo delle opzioni della riga di comando che è possibile utilizzare con il programma di installazione di tabcmd, esegui il programma di installazione con /?. Per maggiori informazioni sulle opzioni della riga di comando del programma di installazione di tabcmd, consulta [Switch e proprietà di installazione per tabcmd (Windows)](https://help.tableau.com/current/online/it-it/tabcmd_install_flags.htm).
        
        Il programma di installazione di tabcmd crea log in `C:\Users\<user>\AppData\Local\Temp` che puoi utilizzare in caso di problemi durante l’installazione di tabcmd. I log utilizzano la convenzione di denominazione `Tableau_Server_Command_Line_Utility_(<version_code>)_##############.log`.
    - Linux
        
        **Nota:** per eseguire tabcmd su un computer Linux, è necessario che sia installato Java 11. Nei sistemi di tipo RHEL, verrà installato come dipendenza durante l’installazione di tabcmd. Nei sistemi Ubuntu devi installare Java 11 separatamente se non è già installato.  
          
        A partire da luglio 2022, le distribuzioni Debian non sono più supportate. Per maggiori informazioni, consulta [questo post della Community Tableau](https://community.tableau.com/s/news/a0A4T0000011xDOUAY/debian-end-of-life).
        
        1. Accedi come utente con accesso sudo al computer di tabcmd.
        2. Passa alla directory in cui hai copiato il pacchetto `.rpm` o `.deb` che hai scaricato.
            
            - Per distribuzioni di tipo RHEL, incluso CentOS, esegui il seguente comando:
                
                `sudo yum install tableau-tabcmd-<version>.noarch.rpm`
            - Su Ubuntu, esegui il seguente comando:
                
                `sudo apt-get install ./tableau-tabcmd-<version>_all.deb`
    
    Per disinstallare tabcmd da un computer Linux, consulta la documentazione relativa alla variante di Linux in esecuzione.
6. (Facoltativo) Aggiungi il percorso completo in cui è installato tabcmd al percorso di sistema per consentire di eseguire i comandi tabcmd senza dover passare a tale percorso oppure specifica il percorso con ogni comando. I passaggi da eseguire dipendono dal tipo e dalla versione del sistema operativo. Per maggiori informazioni, consulta [PATH\_(variable)](https://en.wikipedia.org/wiki/PATH_\(variable\)).

## Come usare tabcmd

I passaggi fondamentali per l’utilizzo di tabcmd sono i seguenti:

1. Apri il prompt dei comandi come amministratore.
    
    **Nota:** non utilizzare PowerShell per eseguire comandi tsm su Windows. L’utilizzo di PowerShell può causare un comportamento imprevisto.
2. Su un computer Windows, se hai installato tabcmd su un computer diverso dal nodo iniziale, passa alla directory in cui è stato installato tabcmd.
    
    Su un computer Linux non è necessario cambiare la directory di installazione.
3. Esegui il comando tabcmd.

Quando utilizzi tabcmd, è necessario stabilire una sessione autenticata del server. La sessione identifica il server o il sito di Tableau Cloud e l’utente che esegue la sessione. Puoi prima avviare una sessione e specificare il comando in un secondo momento oppure avviare una sessione ed eseguire un comando contemporaneamente.

**Importante:** se stai utilizzando tabcmd per eseguire più attività, dovrai eseguire le attività una dopo l’altra (in modo seriale), anziché allo stesso momento (in parallelo).

I comandi (ad esempio `login`) e le opzioni (come `-s`, `-u` ecc.) non fanno distinzione tra maiuscole e minuscole, ma i valori forniti sì (ad esempio `User@Example.com`).

## Esempi

Il comando seguente illustra l’avvio di una sessione:

`tabcmd login -s https://prod-useast-b.online.tableau.com -t mysite -u authority@email.com -p password`

Ecco come avviare una sessione ed eliminare una cartella di lavoro con un solo comando in cui non è necessario `login`:

`tabcmd delete "Sales_Workbook" -s https://prod-useast-b.online.tableau.com -t campaign -u admin@email.com -p password`

Le opzioni `-s`, `-t`, `-u`e `-p` sono tra le variabili globali di tabcmd, le quali possono essere utilizzate con qualsiasi comando.

Per maggiori informazioni, consulta[Comandi tabcmd](https://help.tableau.com/current/online/it-it/tabcmd_cmd.htm).