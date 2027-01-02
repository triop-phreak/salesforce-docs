---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 625ad35a68f8b1791fab92b86bb5796e3c2981bc2fcc38bd67f9f0ec27301c2c
title: Migrare Tableau Server da Windows a Linux
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/restore_from_backup_linux.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/restore_from_backup_linux.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a41f937826306510594e6c910c2b125093d3518375f77d1c15663f815e834d59
description: Migrate Tableau Server from Windows to Linux by restoring a backup.
---
[Passa al contenuto principale](#main-content)

# Migrare Tableau Server da Windows a Linux

I clienti che eseguono Tableau Server su Windows possono eseguire la migrazione a Linux eseguendo un backup dell’installazione esistente e ripristinandola come installazione aggiornata su Linux. In questo argomento vengono descritti i passaggi necessari per eseguire questa migrazione. Non puoi eseguire la migrazione o l’aggiornamento da una versione beta di Tableau Server a una versione definitiva.  

I passaggi di base da eseguire per la migrazione da Tableau Server su Windows a Tableau Server su Linux includono:

1. [Fase 1: pianificare la migrazione](#PlanMigration). Pianifica la migrazione, inclusa la raccolta di tutte le informazioni necessarie. In questo passaggio è necessario acquisire familiarità con le potenziali differenze tra Tableau Server su Windows e Tableau Server su Linux.
2. [Fase 2: creare un backup](#CreateWinBackup). Crea un backup di Tableau Server su Windows.
3. [Fase 3: installare Tableau Server su Linux e ripristinare il backup di Windows](#InstallandRestore). Installa una nuova istanza di Tableau Server su Linux in un ambiente di testing in modo da testare la migrazione, quindi ripristina il backup di Windows. Il ripristino del backup di Windows consente di ripristinare il contenuto di Tableau (utenti, progetti, siti, cartelle di lavoro e origini dati), ma non di ripristinare le personalizzazioni, pertanto dovrai configurare Tableau Server su Linux per rispondere alle aspettative della tua organizzazione. Se hai un’installazione multi-nodo, sarà necessario aggiungere nodi e configurarli separatamente.
4. [Fase 4: testare Tableau Server su Linux](#TestTSLinux). Prova Tableau Server su Linux per verificare che il contenuto sia effettivamente disponibile e che gli utenti siano in grado di eseguire tutte le azioni eseguite in Windows. Presta particolare attenzione agli eventuali cambiamenti identificati come potenziali differenze tra Tableau Server su Windows e Tableau Server su Linux. Includi i cointeressati principali nel test per sfruttare la loro conoscenza e per contribuire a comunicare le modifiche future.
5. [Fase 5: installare Tableau Server su Linux nell’ambiente di produzione e ripristinare il backup di Windows](#InstallProd). Quando sei soddisfatto delle funzionalità di Tableau Server su Linux, installa Tableau nel tuo ambiente Linux di produzione e ripristina il backup di Windows.

## Fase 1: pianificare la migrazione

Per eseguire correttamente la migrazione da Windows a Linux dovrai prepararti preventivamente. Dovrai soddisfare i requisiti seguenti:

- **Archivio identità**: Puoi eseguire il ripristino solo da un backup che ha lo stesso tipo di archivio identità del server in esecuzione. Ad esempio, un backup da un server che utilizza l’autenticazione locale può essere ripristinato su un Tableau Server inizializzato con autenticazione locale, ma un backup da un server che utilizza l’autenticazione Active Directory non può essere ripristinato su un server inizializzato con autenticazione locale. Per modificare l’archivio identità da un archivio identità locale a un archivio identità esterno, vedi [Modifica dell’archivio identità](https://help.tableau.com/current/server-linux/it-it/reconfig_change_auth.htm).
- **Amministratore server**: devi disporre della password di almeno uno degli account utente con privilegi di amministratore server dalla distribuzione di Tableau Server di origine (Windows). Devi utilizzare lo stesso utente come amministratore server nella distribuzione di Linux.
- **Installazione di Tableau Server per Linux pulita**: quando installi Tableau Server in Linux nella sezione successiva del presente argomento, assicurati di utilizzare lo stesso tipo di archivio identità utilizzato in Windows e di non creare utenti o contenuto. Quando ripristini il file di backup di Windows nella distribuzione di Tableau Server di Linux, tutti i dati e i contenuti degli utenti verranno sostituiti dal file di backup di Windows.
- **Differenze tra Windows e Linux**: esamina le differenze tra Tableau Server su Windows e su Linux in modo da esserne consapevole e approfondirle nell’ambiente di testing.
    
    - I caratteri personalizzati utilizzati potrebbero dover essere installati nel computer con Linux e potrebbero essere visualizzati diversamente rispetto a Windows.
    - Le opzioni di connessione per Linux sono costituite da un sottoinsieme di quelle disponibili per Tableau Server su Windows. Esamina i tipi di connessione disponibili e verifica che quelli necessari siano supportati.

## Fase 2: creare un backup

Utilizzare TSM per creare il backup.

Se stai migrando da Tableau Server su Windows:

1. Accedi al computer che esegue Tableau Server su Windows.
2. Apri un prompt dei comandi come amministratore.
3. Esegui questo comando:
    
    tsm maintenance backup -f <filename> -d
    
    Includi il flag `-d` per includere la data nel nome del file di backup.

Per maggiori informazioni, consulta [Eseguire il backup dei dati di Tableau Server](https://help.tableau.com/current/server/it-it/db_backup.htm) nella Guida di Tableau Server per Windows.

## Fase 3: installare Tableau Server su Linux e ripristinare il backup di Windows

In un ambiente di testing, installa Tableau Server su Linux:

- Installa Tableau Server per Linux seguendo la procedura, [Installare e configurare Tableau Server](https://help.tableau.com/current/server-linux/it-it/install_config_top.htm). Utilizza lo stesso archivio identità della tua distribuzione di Windows e non creare utenti o contenuto.

Ripristina il backup di Tableau Server su Windows:

1. Copia il file di backup di Windows nel computer che esegue Tableau Server su Linux. Per impostazione predefinita, il processo di ripristino cerca il file in questo percorso:
    
    `` `/var/opt/tableau/tableau_server/data/tabsvc/files/backups/` ``
    
    Puoi modificare il percorso. Per maggiori informazioni, consulta [Percorsi dei file di tsm](https://help.tableau.com/current/server-linux/it-it/cli_default_filepaths_tsm.htm).
2. Esegui il comando seguente per arrestare Tableau Server:
    
    `tsm stop`
3. Esegui il comando seguente per eseguire il ripristino dal file di backup:
    
    `tsm maintenance restore -f <filename.tsbak>`
    
    Dove `<filename.tsbak>` è il nome del file di backup, ad esempio `tabserver-2017-10-20.tsbak`.
    
    Per maggiori informazioni, consulta [tsm maintenance restore](https://help.tableau.com/current/server-linux/it-it/cli_maintenance_tsm.htm#tsm3)
4. Esegui il comando seguente per avviare Tableau Server:
    
    `tsm start`

Dopo aver ripristinato il contenuto di Tableau, potrebbe essere necessario configurare Tableau Server. Se ad esempio esegui la migrazione da un’installazione multi-nodo, dovrai aggiungere e configurare i nodi aggiuntivi. Dovrai inoltre configurare le eventuali personalizzazioni eseguite in Windows, incluse copie di eventuali file di immagini o loghi.

## Fase 4: testare Tableau Server su Linux

Dopo aver installato Tableau Server su Linux e ripristinato il backup di Windows, puoi testare la nuova versione di Tableau Server. Poiché il processo di ripristino ripristina solo il contenuto in Tableau, potresti dover aggiornare la configurazione, la topologia (aggiungendo per esempio nodi aggiuntivi) e tutte le personalizzazioni presenti nell’installazione di Windows.

Ti sarà utile familiarizzare con le differenze note tra Windows e Linux, nonché con le eventuali e potenziali aree problematiche. Testa le funzionalità di base, insieme a eventuali aspetti speciali del server su cui si basa la tua organizzazione. Per esempio, possono esistere origini dati chiave che la tua organizzazione usa con Tableau. Testali per verificare che funzionino come ti aspetti.

Queste sono alcune aree di test da considerare:

- **Accesso utente**. Verifica che gli utenti di Tableau Server, inclusi gli amministratori, possano accedere. Esegui il testing del normale processo di accesso. Fai in modo che alcuni dei tuoi utenti partecipino ai test per assicurarti che siano in grado di registrarsi come previsto e che possano accedere agli stessi contenuti a cui hanno accesso nel tuo ambiente di produzione.
- **Visualizzazione delle viste amministrative incorporate.** Con questa versione di Tableau Server su Linux dovrai installare manualmente i driver PostgreSQL, è da questi che dipendono le viste amministrative. Verifica di aver installato i driver necessari accedendo alle viste amministrative incorporate. Per maggiori informazioni, consulta [Viste amministrative](https://help.tableau.com/current/server-linux/it-it/adminview.htm) .
- **Disponibilità delle origini dati**. Tableau Server su Linux supporta un sottoinsieme delle origini dati di Tableau Server su Windows. Dovrai verificare che le origini dati utilizzate dalla tua organizzazione sono supportate in Linux e installare i driver necessari. Per informazioni dettagliate sulle origini dati supportate, vedi le [Specifiche tecniche di Tableau Server.](https://www.tableau.com/it-it/products/techspecs#server) Per informazioni sull’installazione dei driver, vedi [Driver del database](https://help.tableau.com/current/server-linux/it-it/dbdriver.htm).
- **Accesso a origini dati basate su file su unità condivise.** Le origini dati, ad esempio i file di Excel nelle unità di rete, richiederanno azioni speciali per essere accessibili da Linux. Tu o il reparto IT dovrete montare le unità e aggiornare le cartelle di lavoro utilizzando queste origini dati. Per maggiori informazioni sulla connessione alle unità di rete, consulta la [Community Tableau](https://community.tableau.com/s/question/0D54T00000G54qOSAR/tableau-server-on-linux-connecting-to-a-windows-shared-directory).
- **Visualizzazione delle cartelle di lavoro pubblicate.** Chiedi agli utenti che hanno familiarità con il contenuto di visualizzare le cartelle di lavoro pubblicate per verificare che vengano visualizzate come previsto. Viste di test incorporate nelle pagine Web (ad esempio, nelle pagine di SharePoint). Fai particolare attenzione al modo in cui i caratteri possono differire tra Windows e Linux e al fatto che alcuni caratteri personalizzati potrebbero dover essere aggiunti al computer Linux o sostituiti da altri se non sono disponibili. I layout della dashboard possono essere diversi a causa delle differenze nei tipi di carattere.
- **Processi server**. Accedi a Tableau Server come amministratore del server e apri la pagina Stato server per verificare che tutti i servizi e i processi siano in esecuzione come previsto. Fai attenzione alle modifiche intenzionali dovute ai cambiamenti nella versione 10.5. Per maggiori informazioni, consulta [Motore dati di Tableau Server](https://help.tableau.com/current/server-linux/it-it/data_engine2_intro.htm).
- **Pubblicazione di cartelle di lavoro e origini dati**. Chiedi agli utenti di pubblicare cartelle di lavoro e origini dati da Tableau Desktop per essere sicuri che i processi vengano eseguiti come ti aspetti. Potresti dover installare i driver per supportare le connessioni dell’origine dati utilizzate. Vedi [Driver del database](https://help.tableau.com/current/server-linux/it-it/dbdriver.htm).
- **Aggiornamenti di sottoscrizioni ed estrazioni**. Esegui manualmente alcuni aggiornamenti delle estrazioni per confermare che siano stati completati con successo. Esegui alcuni aggiornamenti di estrazioni chiave programmate per confermare che sono completi come previsto.
- **Autorizzazioni**. Conferma che le autorizzazioni siano ancora impostate come previsto per gli utenti e i contenuti.
- **Utilità a riga di comando e API**. Se applicabile, testa le utilità a riga di comando (tsm e tabcmd) e l’accesso programmatico tramite API.

## Fase 5: installare Tableau Server su Linux nell’ambiente di produzione e ripristinare il backup di Windows

Dopo aver completato i test e aver identificato le aree che richiedono ulteriori modifiche da parte tua o di avvertire gli utenti, puoi installare Tableau Server su Linux nel tuo ambiente di produzione e ripristinare il backup di Windows. A tale scopo, esegui la stessa procedura descritta in precedenza.