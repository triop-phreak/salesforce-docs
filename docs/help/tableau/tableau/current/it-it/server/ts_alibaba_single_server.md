---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c66ad48979a5a435d1d9d9a567e06a00e1a6afec68cb69498b65949cfdb0cff7
title: Distribuzione autonoma di una singola istanza di Tableau Server su Alibaba Cloud
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/ts_alibaba_single_server.md
canonical_url: https://help.tableau.com/current/server/it-it/ts_alibaba_single_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c2c9ff72618860337c7ec15142e43d4f76844cd1bf3e47ced77f1caa2e54c80e
description: Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato
---
[Passa al contenuto principale](#main-content)

# Distribuzione autonoma di una singola istanza di Tableau Server su Alibaba Cloud

## Questo è un contenuto archiviato

Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato.

Per i contenuti più recenti sulla distribuzione di Tableau Server, consulta la sezione [Implementare](https://help.tableau.com/current/server/it-it/install.htm) della Guida di Tableau Server.

Per i clienti che vi hanno accesso, è consigliabile Tableau Cloud. Per ulteriori dettagli, consulta:

- [Guida alla migrazione manuale a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm)
- [Versione di prova di Tableau Cloud per l’amministratore](https://help.tableau.com/current/server-linux/it-it/install.htm)
- [Tableau Cloud: Introduzione per l’amministratore](https://www.tableau.com/it-it/learn/get-started/online-admin)

## Introduzione

Puoi installare ed eseguire Tableau Server su un’istanza di Alibaba Cloud Elastic Compute Service (ECS). Esegui le seguenti attività per installare e configurare Tableau Server su un’istanza di ECS.

## Fase 1: configurare un VPC

Crea un cloud privato virtuale in cui lanciare l’istanza ECS e installare Tableau Server. Crea anche uno switch virtuale (VSwitch) per facilitare le comunicazioni tra le istanze ECS.

1. Accedi ad [Alibaba Cloud Console](https://account.alibabacloud.com/login/login.htm) (https://account.alibabacloud.com/login/login.htm).
2. Nella dashboard di Alibaba Cloud, alla voce **Networking**, fai clic su **Virtual Private Cloud**.
3. Nell’elenco a discesa delle aree, seleziona l’area in cui si desideri creare le risorse.
4. Nella console **VPC**, fai clic su **Create VPC** (Crea VPC).
5. Nella pagina **Create VPC**, esegui le operazioni indicate di seguito:
    
    1. **Name:** immetti un nome (fino a 128 caratteri) per il tuo VPC.
    2. **IPv4 CIDR Block:** scegli un intervallo CIDR di indirizzi IPv4 privati.
        
        **Note:** il blocco CIDR di indirizzi IPv4 non può essere modificato dopo la creazione del VPC.
    3. **Description:** immetti una descrizione (fino a 256 caratteri) per descrivere il tuo VPC.
6. In VSwitch, specifica quanto segue:
    
    1. **Name:** immetti un nome (fino a 128 caratteri) per lo switch virtuale (VSwitch).
    2. **Zone:** seleziona una zona di disponibilità.
    3. **IPv4 CIDR Block:** scegli un intervallo CIDR di indirizzi IPV4 privati.
    4. **Description:** immetti una descrizione (fino a 256 caratteri) per descrivere il tuo VSwitch.
7. Al termine, controlla i valori selezionati e fai clic su **OK**.

## Fase 2: creare un gruppo di sicurezza

Crea un gruppo di sicurezza da utilizzare con l’istanza ECS. Il gruppo di sicurezza è un firewall virtuale che concede o nega l’accesso da Internet alla tua istanza ECS.

1. Nella dashboard di Alibaba Cloud, alla voce **Products & Services**, fai clic su **Elastic Compute Service**.
2. Nella pagina **Elastic Compute Service**, alla voce Network & Security, fai clic su **Security Groups.**
3. Nella pagina Security Groups, fai clic su Create Security Group.
4. Nella pagina **Create Security Group**, esegui le operazioni indicate di seguito:
    
    1. **Template:** seleziona Web Server Windows.
    2. **Security Group Name**: immetti un nome (fino a 128 caratteri) per il tuo gruppo di sicurezza.
    3. **Description:** immetti una descrizione (fino a 256 caratteri) per descrivere il tuo gruppo di sicurezza.
    4. **Network Type:** seleziona VPC.
    5. **VPC:** seleziona il VPC creato in precedenza.
    6. **Tag:** immetti una coppia chiave/valore per assegnare un tag al gruppo di sicurezza per facilitare le procedure di ricerca/filtraggio in un secondo momento.
5. Fai clic su **OK**. Successivamente, nella finestra di dialogo Notes, fai clic su Create Rules Now.
6. Per ognuna delle porte elencate nella scheda Ingress, fai clic su Modify, quindi, nel campo Authorization Objects, modifica l’intervallo di indirizzi IP per farlo corrispondere alla tua rete, in modo da consentire la connessione alla tua istanza ECS solo al traffico della tua rete.

## Fase 3: configura un’istanza di ECS

Crea un’istanza di ECS in cui installare Tableau Server.

1. Nella dashboard di Alibaba Cloud, alla voce **Products & Services**, fai clic su **Elastic Compute Service**.
2. Nella pagina **Elastic Compute Service**, fai clic su **Instances**.
3. Nella pagina **Instances**, fai clic su Create Instance.
4. Nella pagina Elastic Compute Service (ECS), fai clic su Custom.
5. In Billing Method, fai clic su Subscription.
6. In Region, seleziona l’area e la zona di disponibilità hai creato il VPC.
7. In Instance Type, seleziona Current Generation, quindi X86-Architecture. Infine, nell’elenco delle istanze, seleziona ecs.g5.4xlarge.
    
    **Nota:** alcuni tipi di istanza potrebbero non essere disponibili in tutte le aree.
8. In Image, seleziona Public Image e, nell’elenco dei sistemi operativi, seleziona Windows Server e una delle versioni supportate, ad esempio, 2012 R2 Data Center Edition 64bit English Edition.
9. In Storage, alla voce System Disk, seleziona SSD Cloud Disk, quindi imposta la dimensione a 50 GiB.
10. In Data Disk, fai clic su Add Disk, seleziona SSD Cloud Disk, quindi imposta la dimensione a 100 GiB.
11. In Duration, scegli il periodo di tempo per il quale desideri noleggiare l’istanza, quindi fai clic su Next: Networking.
12. In Network, seleziona il VPC e il VSwitch creati in precedenza.
13. In Security Group, seleziona il gruppo di sicurezza creato in precedenza.
14. Fai clic su Next: System Configurations e specifica la password dell’amministratore e il nome dell’istanza.
15. Fai clic su Next: Grouping, specifica eventuali tag o set di distribuzione, quindi fai clic su Next: Preview.
16. Controlla le selezioni e le Condizioni di servizio in Terms of Service, quindi fai clic su **Create Order.**

## Fase 4: connettiti all’istanza di ECS

Dopo aver creato l’istanza di ECS, devi effettuare il collegamento e configurarla per l’installazione di Tableau Server. Per maggiori informazioni su come effettuare la connessione a un’istanza ECS, consulta [Connect to instances](https://www.alibabacloud.com/help/doc-detail/71529.htm) sul sito Web di Alibaba.

1. Nella dashboard di Alibaba Cloud, alla voce **Products & Services**, fai clic su **Elastic Compute Service**.
2. Nella pagina **Elastic Compute Service**, fai clic su **Instances**.
3. Nell’elenco delle istanze, seleziona la tua istanza, e fai clic su **Connect**.
4. Se ti viene chiesto, immetti la password del VNC.
5. Immetti il nome e la password di accesso di Microsoft Windows, quindi premi Enter.

## Fase 5: installa Tableau Server nell’istanza di ECS

L’installazione di Tableau Server in un’istanza di ECS è simile all’installazione su qualsiasi altro server.

1. Copia il programma di installazione di Tableau Server nella macchina virtuale in uno dei seguenti modi:
    
    - **Scaricare direttamente il programma di installazione**. Una volta effettuato l’accesso alla macchina virtuale, apri un browser, vai alla pagina di [download di Tableau Server](http://www.tableau.com/it-it/products/server/download) e scarica la versione a 64 bit di Tableau Server.
        
        **Nota:** la configurazione di sicurezza avanzata predefinita di Windows Server prevede che Internet Explorer sia sempre impostato su Alto per l’area Internet e non può essere modificato per quell’area. Pertanto, quando accedi a siti pubblici utilizzando Internet Explorer, devi aggiungere tali siti all’elenco dei siti attendibili.
    - **Copiare il programma di installazione sulla VM**. Se hai già una copia del programma di installazione di Tableau Server sul computer, copiala nella VM. Crea una cartella sulla VM in cui inserire il programma di installazione. Dal computer, carica il file di installazione di Tableau Server (ad esempio, TableauServer-64bit-10.5.exe) nell’istanza.
2. Esegui il programma di installazione di Tableau Server sulla macchina virtuale per avviare il processo di installazione del server. Il processo di installazione funziona come su qualsiasi altro server. Per maggiori informazioni, consulta [Installare e configurare Tableau Server](https://help.tableau.com/current/server/it-it/install_config_top.htm).

## 6: Accedere a Tableau Server da un browser remoto

Verifica che gli utenti possano accedere all’istanza ECS di Alibaba Cloud in cui è installato Tableau Server.

1. Nella console Elastic Compute Services, fai clic su **Instances**, seleziona l’istanza nell’elenco, quindi trova l’indirizzo IP esterno.
2. Su un altro computer (non sull’istanza), apri un browser.
3. Nel browser, digita l’indirizzo IP esterno di Tableau Server installato nell’istanza. Ad esempio, `http://13.64.47.61`.
4. Accedi utilizzando le credenziali dell’amministratore creato alla fine del processo di installazione. Dopo aver effettuato l’accesso, viene visualizzata la pagina Contenuto di Tableau Server.

## Fase 7: pubblica i dati su Tableau Server nell’istanza di ECS

Dopo aver configurato Tableau Server in un’istanza di ECS, gli utenti dell’organizzazione potranno pubblicare cartelle di lavoro e origini dati sul server. Il processo funziona analogamente all’installazione in locale di Tableau Server, tranne che per il fatto che gli utenti devono accedere al server in esecuzione nell’istanza di ECS.

Prima di consentire agli utenti di pubblicare, assicurarsi che ogni utente sia stato creato con il ruolo di Publisher del sito in Tableau Server e che gli utenti abbiano i permessi di Publisher. Per maggiori informazioni, consulta [Aggiungere utenti a Tableau Server](https://help.tableau.com/current/server/it-it/users_add.htm).

Per pubblicare cartelle di lavoro e origini dati in Tableau Server, gli utenti devono accedere al server con l’indirizzo IP del server cloud utilizzando le credenziali assegnate. Per maggiori informazioni, consulta [Come pubblicare cartelle di lavoro in un’istanza di Tableau Server](https://help.tableau.com/current/pro/desktop/it-it/help.htm).

## 8: Gestire le licenze di Tableau Server

Non devi gestire la tua licenza di Tableau Server se arresti l’istanza di ECS dalla console di Alibaba Cloud o dall’istanza stessa. Quando [interrompi un’istanza](https://www.alibabacloud.com/help/doc-detail/25441.htm) utilizzando la console di ECS, potrebbero comunque essere applicati dei costi aggiuntivi.

L’eliminazione di un’istanza dealloca tutte le relative risorse, compresa l’archiviazione esterna. Se non ne hai più bisogno, puoi cancellare la tua istanza. Disattiva sempre la licenza di Tableau Server prima di arrestare ed eliminare l’istanza.

Prima di eliminare l’istanza, procedi come segue:

1. Accedi alla tua istanza.
2. Crea un backup di Tableau Server, quindi copia il file `.tsbak` in un’altra posizione, ad esempio [Alibaba Cloud Object Storage Service](https://www.alibabacloud.com/help/doc-detail/31817.htm), che sarà accessibile quando l’istanza non sarà più disponibile. Per maggiori informazioni, consulta [Eseguire un backup completo e ripristinare Tableau Server](https://help.tableau.com/current/server/it-it/backup_restore.htm).
3. Usa il comando [tsm licenses deactivate](https://help.tableau.com/current/server-linux/it-it/cli_licenses_tsm.htm#TSMDeactivate) per disattivare il codice prodotto di Tableau Server. Ora puoi spegnere ed eliminare la tua VM.