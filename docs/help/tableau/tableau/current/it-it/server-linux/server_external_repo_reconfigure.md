---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 371e6acd36519c8b0c2b7cd8082cf7d7c151afe9e1a7392e650ec8f369fc8962
title: Riconfigurare il repository di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server_external_repo_reconfigure.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server_external_repo_reconfigure.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dcca53faa424098ea33e6165723aa88db436d62839f76a5480680e23e078d235
description: Reconfigure the Tableau Server repository between local and external.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Riconfigurare il repository di Tableau Server

Tableau Server può essere configurato per utilizzare un repository locale o esterno. In questa sezione vengono descritti i passaggi necessari per riconfigurare il server Tableau esistente con una delle seguenti opzioni:

- Sposta un repository di Tableau Server locale in un repository esterno e configura Tableau Server per l’uso di un repository esterno.
- Sposta il repository di Tableau Server esterno nell’installazione locale di Tableau Server e configura quest’ultimo per l’uso del repository locale. Ciò significa che il repository di Tableau Server verrà installato sugli stessi computer in cui è installato Tableau Server.

**Nota:** Tableau Server deve essere arrestato prima di poter spostare in sicurezza il repository.

Per ulteriori informazioni su queste opzioni e sui repository esterni, consulta [Repository esterno di Tableau Server](https://help.tableau.com/current/server-linux/it-it/server_external_repo.htm).

## Spostare un repository locale in uno esterno

Tableau Server deve essere arrestato per eseguire la migrazione da un repository locale a un repository esterno.

Procedi come indicato di seguito per spostare il repository di Tableau Server da locale in esterno:

1. Attiva il codice prodotto di Advanced Management su Tableau Server se non è ancora stato attivato. È necessaria una licenza di Advanced Management per configurare Tableau Server con un repository esterno.
2. Configura l’istanza database PostgreSQL di Amazon da utilizzare come repository esterno.
    1. Amazon: [Creare un’istanza database PostgreSQL su AWS Relational Database Service (RDS)](https://help.tableau.com/current/server-linux/it-it/server_external_repo_configure_RDS.htm).
    2. Database di Azure: [Creare un’istanza PostgreSQL del database di Azure in Azure](https://help.tableau.com/current/server-linux/it-it/server_external_repo_configure_Azure.htm).
    3. Google Cloud Database: [Creare un’istanza PostgreSQL su Google Cloud](https://help.tableau.com/current/server-linux/it-it/server_external_repo_configure_gcp.htm)
    4. Istanza autonoma di PostgreSQL: [Creare un database PostgreSQL come installazione autonoma](https://help.tableau.com/current/server-linux/it-it/server_external_repo_configure_standalone.htm).
3. Crea un file json con le seguenti impostazioni di configurazione:
    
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
        
        - Amazon RDS: utilizza "rails" come nome utente. Si tratta dell’utente che hai specificato durante la creazione dell’istanza RDS.
            
            > [!IMPORTANT]
            > 
            > È necessario utilizzare "rails" per il parametro masterUsername. Questo è un requisito necessario affinché il repository esterno funzioni correttamente con Tableau Server.
        - **Database di Azure, istanza di Google Cloud e istanza autonoma di PostgreSQL:** scegli un nome utente che soddisfi i requisiti. È consigliabile utilizzare **postgres** come nome utente dell’amministratore. Se scegli di utilizzare un nome utente diverso, assicurati che non inizi con **pg** o **azure**. Il nome utente inoltre non può essere **rails**, **tblwgadmin**, **tableau**, **readonly** o **tbladminviews**. Quando scegli un nome utente diverso da “postgres”, dopo ogni ripristino di backup, all’utente di sistema “postgres” iniziale nel repository viene aggiunto il suffisso “\_bak”, ad esempio “postgres\_bak”.
    - **masterPassword:** si tratta della password specificata al momento della creazione dell’istanza del database PostgreSQL.
    - **host:** endpoint dell’istanza del database PostgreSQL.
    - **port:** porta del database specificata al momento della creazione dell’istanza del database PostgreSQL.
4. Per configurare Tableau Server per l’uso del repository esterno, esegui il seguente comando nell’interfaccia della riga di comando TSM:
    
    `tsm topology external-services repository enable -f file.json -c <ssl certificate file>.pem`
    
    **Nota:** il certificato SSL è necessario solo se utilizzi connessioni crittografate tra Tableau Server e il repository esterno. Se questo non è un requisito per te, devi specificare l’opzione `--no-ssl`. In questo caso, il comando tsm sarà:  
    `tsm topology external-services repository enable -f <filename>.json --no-ssl`  
    
    Il file json è il file creato nel primo passaggio e contenente le impostazioni di configurazione. Il file del certificato SSL può essere scaricato come descritto [qui](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html#PostgreSQL.Concepts.General.SSL).
    
    Eseguendo il comando precedente eseguirai la migrazione del repository locale alla nuova istanza del database PostgreSQL esterno.

## Spostare il repository esterno in locale

Tableau Server deve essere arrestato per eseguire la migrazione da un repository esterno a un repository locale.

Procedi come indicato di seguito per spostare il repository di Tableau Server dalla posizione esterna all’installazione locale:

1. Per spostare il repository in un nodo specifico, esegui il seguente comando dell’interfaccia della riga di comando TSM:
    
    `tsm topology external-services repository disable -n nodeN`
2. Se stai impostando HA per il tuo repository, installa il repository su un secondo nodo. Per ulteriori informazioni, vedi [Esempio: installare e configurare un cluster HA a tre nodi](https://help.tableau.com/current/server-linux/it-it/distrib_ha_install_3node.htm).
    
    **Nota:** per installare il repository su un secondo nodo, è necessario eseguire anzitutto il comando descritto nel passaggio precedente. Il primo passaggio consente di eseguire la migrazione del repository esterno al repository locale. In seguito è possibile installare il repository su un secondo nodo di Tableau Server.

## Chi può farlo

Gli amministratori di Tableau Server possono riconfigurare il repository esterno. Dovrai anche avere accesso per creare l’istanza del database PostgreSQL su Amazon o Azure.