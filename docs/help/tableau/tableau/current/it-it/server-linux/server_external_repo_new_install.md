---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a702eef3b70101704b71f1c6569471254756358596e26b50a38454d3100527af
title: Installare Tableau Server con un repository PostgreSQL esterno
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server_external_repo_new_install.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server_external_repo_new_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b5854b9b6e09e2a4b5473d5508286e73d7e3c371ca23b02a66efc885ed97ffc9
description: Install Tableau Server with an external PostgreSQL repository.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Installare Tableau Server con un repository PostgreSQL esterno

In questa sezione viene descritto come installare e configurare Tableau Server per l’uso di un servizio esterno per il repository di Tableau Server.

## Prima dell’installazione

- Advanced Management deve essere attivato su Tableau Server.Per maggiori informazioni su Advanced Management, consulta [Informazioni su Tableau Advanced Management su Tableau Server](https://help.tableau.com/current/server-linux/it-it/itm_intro.htm).
- L’ambiente Tableau Server deve essere uno dei servizi seguenti:
    
    - Servizi cloud pubblici:
        - Servizi cloud AWS.Per maggiori informazioni sull’installazione di Tableau Server su AWS, consulta [Installare Tableau Server su Amazon Web Services](https://help.tableau.com/current/server-linux/it-it/ts_aws_welcome.htm).
        - Servizi cloud Azure.Per maggiori informazioni sull’installazione di Tableau Server su Azure, consulta [Installare Tableau Server su Microsoft Azure](https://help.tableau.com/current/server/it-it/ts_azure_welcome.htm).
        - Servizi Google Cloud.Per maggiori informazioni sull’installazione di Tableau Server su Google Cloud, consulta [Installare Tableau Server per il sistema sanitario su Google Cloud Platform](https://help.tableau.com/current/server/it-it/ts_gcp_welcome.htm).
    - Locale: Tableau Server in esecuzione su hardware posizionato nella tua organizzazione o azienda, anziché su un cloud pubblico.
- Devi disporre di un’istanza del database PostgreSQL installata e pronta.Sarà anche necessario l’endpoint dell’istanza del database PostgreSQL.
    
    - Tableau Server su **AWS**
        - Per un’opzione server completamente gestita utilizzando Amazon RDS, segui le indicazioni dettagliate in [Creare un’istanza database PostgreSQL su AWS Relational Database Service (RDS)](https://help.tableau.com/current/server-linux/it-it/server_external_repo_configure_RDS.htm) .
        - Per un’opzione server gestita autonomamente: utilizza AWS EC2 e [Creare un database PostgreSQL come installazione autonoma](https://help.tableau.com/current/server-linux/it-it/server_external_repo_configure_standalone.htm).
    - Tableau Server su **Azure**:
        - Per un’opzione server completamente gestita utilizzando Database di Azure, consulta [Creare un’istanza PostgreSQL del database di Azure in Azure](https://help.tableau.com/current/server-linux/it-it/server_external_repo_configure_Azure.htm).
        - Per un’opzione server gestita autonomamente, utilizza una macchina virtuale di Azure e [Creare un database PostgreSQL come installazione autonoma](https://help.tableau.com/current/server-linux/it-it/server_external_repo_configure_standalone.htm).
    - Tableau Server su **Google Cloud**:
        - Per un’opzione server completamente gestita utilizzando l’istanza PostgreSQL su Google Cloud, segui le indicazioni in [Creare un’istanza PostgreSQL su Google Cloud](https://help.tableau.com/current/server-linux/it-it/server_external_repo_configure_gcp.htm).
        - Per un’opzione server gestita autonomamente, utilizza una macchina virtuale di Google Cloud e [Creare un database PostgreSQL come installazione autonoma](https://help.tableau.com/current/server-linux/it-it/server_external_repo_configure_standalone.htm)
    - Se stai eseguendo l’installazione in locale, consulta [Creare un database PostgreSQL come installazione autonoma](https://help.tableau.com/current/server-linux/it-it/server_external_repo_configure_standalone.htm)
- Download del certificato SSL:
    
    Le connessioni sicure tra Tableau Server e il repository esterno **non** sono necessarie ma consigliate.
    
    Se desideri configurare le connessioni SSL per le comunicazioni tra Tableau Server e il repository esterno, procedi come segue:
    
    - Amazon RDS: consulta [Using SSL to Encrypt the Connection to a DB Instance](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html#PostgreSQL.Concepts.General.SSL).
    - Database di Azure per PostgreSQL: consulta [Configure TLS connectivity for Azure Database for PostgreSQL](https://docs.microsoft.com/en-us/azure/postgresql/concepts-ssl-connection-security).
    - Google Cloud Database: consulta [Configure SSL/TLS certificates](https://cloud.google.com/sql/docs/postgres/configure-ssl-instance#enforcing-ssl).
    - Database PostgreSQL autonomo: il certificato CA utilizzato per configurare SSL per il database deve essere copiato nel nodo iniziale di Tableau Server.Per maggiori informazioni sulla configurazione di SSL per il database PostgreSQL, consulta [Configurare SSL](https://help.tableau.com/current/server-linux/it-it/server_external_repo_configure_standalone.htm#configure-ssl).

## Installare e configurare Tableau Server

### Fase 1. Creare un file di configurazione

Crea un file json con le seguenti impostazioni di configurazione:

{
 "flavor":"<flavor name>",
 "masterUsername":"<admin user name>",
 "masterPassword":"<password>", 
 "host":"<instance host name>",
 "port":5432
}

- **flavor:** indica il tipo di servizio esterno che intendi utilizzare per il repository di Tableau Server.
    
    - Amazon RDS: utilizza "rds"
    - Database di Azure: utilizza "azure"
    - Google Cloud Database: utilizza "gcp"
    - Database PostgreSQL autonomo: utilizza "generic"
- **masterUsername:**
    
    - Amazon RDS: utilizza "rails" come nome utente.Si tratta dell’utente che hai specificato durante la creazione dell’istanza RDS.
        
        > [!IMPORTANT]
        > 
        > È necessario utilizzare "rails" per il parametro masterUsername.Questo è un requisito necessario affinché il repository esterno funzioni correttamente con Tableau Server.
    - Database di Azure, istanza PostgreSQL su Google Cloud o database PostgreSQL autonomo: scegli un nome utente che soddisfi i requisiti.È consigliabile utilizzare **postgres** come nome utente dell’amministratore.Se scegli di utilizzare un nome utente diverso, assicurati che non inizi con **pg** o **azure**.Il nome utente inoltre non può essere **rails**, **tblwgadmin**, **tableau**, **readonly** o **tbladminviews**.
- **masterPassword:** si tratta della password specificata al momento della creazione dell’istanza del database PostgreSQL.
- **host:** endpoint dell’istanza del database PostgreSQL.
- **port:** porta del database specificata al momento della creazione dell’istanza del database PostgreSQL.

### Fase 2. Installare Tableau Server e configurare il repository esterno

**Con l’interfaccia della riga di comando TSM:**

1. [Installare e inizializzare TSM](https://help.tableau.com/current/server-linux/it-it/setup.htm): segui le istruzioni fornite per "Utilizzare la CLI di TSM" in questa sezione e completa i passaggi 1-5 per eseguire il programma di installazione e installare TSM.
2. [Attivare e registrare Tableau Server](https://help.tableau.com/current/server-linux/it-it/activate.htm): fornisci la chiave di Tableau Server e la chiave di Advanced Management nel passaggio di attivazione.Dovrai eseguire il comando indicato di seguito due volte: la prima con il codice prodotto di Tableau Server, la seconda con il codice prodotto di Advanced Management:
    
    `tsm licenses activate -k <product key>`
3. [Configurare le impostazioni iniziali dei nodi](https://help.tableau.com/current/server-linux/it-it/config_general.htm): segui le istruzioni fornite per "Utilizzare la CLI di TSM" in questa sezione per configurare le impostazioni iniziali dei nodi.
    
    > [!IMPORTANT]
    > 
    > Importante!Non eseguire il passaggio **Inizializzare e avviare Tableau Server** durante la configurazione del nodo iniziale.Dopo aver completato gli altri passaggi dell’argomento [Configurare le impostazioni iniziali dei nodi](https://help.tableau.com/current/server-linux/it-it/config_general.htm), torna a questa pagina e segui le altre istruzioni.
4. Configura Tableau Server per l’uso del repository esterno con i seguenti comandi:

- Specifica le impostazioni del repository esterno utilizzando il file json creato nel passaggio precedente:
    
    `tsm topology external-services repository enable -f <filename>.json -c <ssl certificate file>`
    
    Il file json è il file creato nel primo passaggio e contenente le impostazioni di configurazione.
    
    **Nota:** il certificato SSL è necessario solo se utilizzi connessioni crittografate tra Tableau Server e il repository esterno.Se questo non è indispensabile per te, devi specificare l’opzione --no-ssl.In questo caso, il comando tsm sarà:  
    `tsm topology external-services repository enable -f <filename>.json --no-ssl`
- Applica le modifiche:
    
    `tsm pending-changes apply`

### Fase 3. Completare l’inizializzazione di tsm

Per inizializzare e avviare Tableau Server:

`tsm initialize --start-server --request-timeout 1800`

### Fase 4. Completare l’installazione

[Aggiungere un account Amministratore](https://help.tableau.com/current/server-linux/it-it/startup.htm) e completa l’installazione.

## Chi può farlo

Gli amministratori di Tableau Server possono installare e configurare Tableau Server.