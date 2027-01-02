---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5b17087541693396a9b799655e6e850640b37bb4f752093b669475adb9860830
title: Eseguire la migrazione di Tableau Server da un computer locale a una macchina virtuale nel cloud
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/migrate_on-prem_to_cloud.md
canonical_url: https://help.tableau.com/current/server/it-it/migrate_on-prem_to_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5259c50e589309b800d0427ac53abfe5e44195c35a012581fc9a796418366b6b
description: Migrate Tableau Server from an on-premises computer to a VM in the cloud.
---
[Passa al contenuto principale](#main-content)

# Eseguire la migrazione di Tableau Server da un computer locale a una macchina virtuale nel cloud

È possibile eseguire la migrazione di Tableau Server da un computer nel data center a una macchina virtuale (VM) nel cloud. Come parte di questa migrazione, è necessario spostare vari dati di Tableau Server e impostazioni di configurazione dal computer locale a una macchina virtuale nel cloud dove è installato Tableau Server.

**Nota:** questa operazione include i passaggi che potrebbe essere necessario eseguire utilizzando la riga di comando TSM. Per utilizzare all’interfaccia della riga di comando TSM, è necessario che l’amministratore acceda alla riga di comando su uno dei nodi dell’installazione e che le credenziali di amministratore TSM eseguano i comandi TSM.

### Prerequisiti

Prima di eseguire la migrazione di Tableau Server da un computer locale a una macchina virtuale nel cloud, verifica i seguenti prerequisiti:

- Avere un account e un ambiente impostato sul proprio provider di servizi cloud. Per maggiori informazioni, consulta:
    - [Installare Tableau Server su Amazon Web Services](https://help.tableau.com/current/server/it-it/ts_aws_welcome.htm)
    - [Installare Tableau Server su Google Cloud Platform](https://help.tableau.com/current/server/it-it/ts_gcp_welcome.htm)
    - [Installare Tableau Server su Microsoft Azure](https://help.tableau.com/current/server/it-it/ts_azure_welcome.htm)
    - [Installare Tableau Server su Alibaba Cloud](https://help.tableau.com/current/server/it-it/ts_alibaba_welcome.htm)
- Per preparare la migrazione, consulta [Preparazione per l’upgrade](https://help.tableau.com/current/server/it-it/server-upgrade-prepare.htm) e [Backup dei dati di Tableau Server](https://help.tableau.com/current/server/it-it/db_backup.htm).

### Per eseguire la migrazione di Tableau Server nel cloud

1. Assicurati che non siano presenti attività in background in esecuzione, come l’aggiornamento di estrazioni, la pubblicazione della cartella di lavoro, ecc. Quando Tableau Server è inattivo, nota qualsiasi tipo di connessione all’origine dati in uso in modo da poter installare i driver appropriati sul nuovo Tableau Server nella macchina virtuale nel cloud.
2. Arresta Tableau Server. Nel prompt dei comandi, digita:
    
    [`tsm stop`](https://help.tableau.com/current/server/it-it/cli_stop_tsm.htm)
3. Dopo aver arrestato Tableau Server, esegui un backup completo, seguendo la procedura descritta in [Preparazione per l’upgrade](https://help.tableau.com/current/server/it-it/server-upgrade-prepare.htm) e [Backup dei dati di Tableau Server](https://help.tableau.com/current/server/it-it/db_backup.htm). Il backup è ciò che utilizzerai per ripristinare i tuoi dati di Tableau Server. Utilizzerai questo backup per ripristinare i tuoi dati Tableau Server sulla macchina virtuale nel cloud.
4. Sposta il backup dal server e conservalo in modo sicuro. Ad esempio, è possibile memorizzare il backup su un archiviazione cloud come Amazon S3, Google Drive, ecc.
5. Se utilizzi SSL sul server locale, fai una copia della cartella SSL. Assicurati di annotare tutte le regole di sicurezza, ad esempio, regole firewall, porte, ecc. per evitare problemi di comunicazione tra i diversi elementi della tua infrastruttura e il nuovo Tableau Server sulla macchina virtuale nel cloud.
6. Rimuovi eventuali voci DNS utilizzando l’indirizzo IP del Tableau Server locale, in modo da poterle riassegnare al Tableau Server sulla macchina virtuale nel cloud.
7. Avvia una macchina virtuale nel cloud che soddisfi le raccomandazioni Tableau Server.
8. Installa Tableau Server sulla macchina virtuale nel cloud. Per maggiori informazioni, consulta:
    - [Installare Tableau Server su Amazon Web Services](https://help.tableau.com/current/server/it-it/ts_aws_welcome.htm)
    - [Installare Tableau Server su Google Cloud Platform](https://help.tableau.com/current/server/it-it/ts_gcp_welcome.htm)
    - [Installare Tableau Server su Microsoft Azure](https://help.tableau.com/current/server/it-it/ts_azure_welcome.htm)
    - [Installare Tableau Server su Alibaba Cloud](https://help.tableau.com/current/server/it-it/ts_alibaba_welcome.htm)
9. Al termine dell’installazione, copia qualsiasi file SSL su Tableau Server sulla macchina virtuale nel cloud e ripristina il backup sul nuovo server.
10. Configura Tableau Server sulla macchina virtuale nel cloud e installa tutto il materiale SSH e relativo alle porte.
    
    **Nota:** se modifichi l’indirizzo IP/porta del database, potrebbe essere necessario aggiornare tutte le informazioni di connessione.
11. Copia il file di backup _.tsbak_ nella posizione specificata dalla variabile `basefilepath.backuprestore`. Per impostazione predefinita, è: `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\backups\`.
    
    **Nota:** puoi modificare il percorso del file di backup. Per maggiori informazioni, consulta [Percorsi dei file di tsm](https://help.tableau.com/current/server/it-it/cli_default_filepaths_tsm.htm).
12. Successivamente, arresta Tableau Server. Nel prompt dei comandi, digita:
    
    [`tsm stop`](https://help.tableau.com/current/server/it-it/cli_stop_tsm.htm)
13. Ripristina i dati di produzione senza informazioni di configurazione per la nuova installazione di Tableau Server. Nel prompt dei comandi, digita:
    
    `[tsm maintenance restore](https://help.tableau.com/current/server/it-it/cli_maintenance_tsm.htm#tsm3) -f <filename>`
    
    dove `<filename>` è il nome del file _.tsbak_ che hai copiato nel passaggio 11.
    
    Per maggiori informazioni sul ripristino dei dati di Tableau Server, consulta [Eseguire il ripristino da un backup](https://help.tableau.com/current/server/it-it/db_restore.htm).
14. Avvia il server. Nel prompt dei comandi, digita:
    
    [`tsm start`](https://help.tableau.com/current/server/it-it/cli_start_tsm.htm)
15. **Solo per installazioni distribuite**: installa Tableau Server sulla nuova macchina virtuale che intendi aggiungere al nuovo cluster di Tableau Server nel cloud. Per maggiori informazioni, consulta:
    - [Installare e configurare nodi aggiuntivi](https://help.tableau.com/current/server/it-it/install_additional_nodes.htm)
    - [Distribuire autonomamente Tableau Server su AWS in un ambiente distribuito](https://help.tableau.com/current/server/it-it/ts_aws_multiple_server.htm)
    - [Distribuzione autonoma di Tableau Server su Google Cloud Platform in un ambiente distribuito](https://help.tableau.com/current/server/it-it/ts_gcp_multiple_server.htm)
    - [Distribuzione autonoma di Tableau Server su Microsoft Azure in un ambiente distribuito](https://help.tableau.com/current/server/it-it/ts_azure_multiple_server.htm)
    - [Distribuzione autonoma di Tableau Server su Alibaba Cloud in un ambiente distribuito](https://help.tableau.com/current/server/it-it/ts_alibaba_multiple_server.htm)
16. Metti alla prova Tableau Server sulla macchina virtuale nel cloud per assicurarti che funzioni come previsto. Se Tableau Server funziona correttamente nel cloud, puoi disattivare il tuo codice prodotto di Tableau Server locale e utilizzare lo stesso codice per attivare Tableau Server nella VM nel cloud.
    
    **Nota**: se non disponi di una connessione Internet, ti verrà chiesto di creare un file di attivazione offline per completare il processo di disattivazione. Per maggiori informazioni, consulta [Disattivazione offline di Tableau Server](https://help.tableau.com/current/server/it-it/deactivate_off.htm).
17. Lo stesso codice prodotto di Tableau Server può essere attivato tre volte: una volta per un ambiente di produzione, una volta per un ambiente di prova e una volta per un ambiente QA. Dopo aver testato la nuova installazione di Tableau Server e confermato che si è pronti per la produzione, è necessario disattivare la versione di produzione precedente di Tableau Server, quindi è necessario disinstallarla. Per disattivare una versione precedenti, vedi[Disattivazione delle licenze tsm](https://help.tableau.com/current/server/it-it/cli_licenses_tsm.htm#TSMDeactivate).
    
    **Nota**: se non disponi di una connessione Internet, ti verrà chiesto di creare un file di attivazione offline per completare il processo di disattivazione. La procedura è disponibile in [Disattivazione offline di Tableau Server](https://help.tableau.com/current/server/it-it/deactivate_off.htm).