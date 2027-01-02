---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9b157c60a1089051b80ed3e392038c97f9588de83ee0a8ffc81d5f605c98ca2f
title: Eseguire l’upgrade di Tableau Server con repository esterno per una nuova versione principale di PostgreSQL
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server_external_repo_upgrade_postgres.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server_external_repo_upgrade_postgres.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d37da761a9ef0e39acf78e845c0045bef5737c813e2bc2bc2532f8262b779046
description: Upgrade Tableau Server with an external repository for a new major PostgreSQL version.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Eseguire l’upgrade di Tableau Server con repository esterno per una nuova versione principale di PostgreSQL

**Importante:** a partire dalla versione 2026.3, Tableau Server installa servizi che richiedono l’estensione pgvector nel database PostgreSQL (repository).Questa viene già installata a partire da Tableau Server versione 2026.2, ma se utilizzi un repository esterno, potrebbe essere necessario installare e configurare l’estensione pgvector separatamente.Per dettagli, consulta [Informazioni su Tableau Server e l’estensione pgvector in PostgreSQL](https://help.tableau.com/current/server-linux/it-it/server_repository_pgvector.htm).

Quando viene apportata una modifica al requisito per la versione principale di PostgreSQL per Tableau Server, è necessario seguire alcune istruzioni specifiche per assicurarsi che l’upgrade di Tableau Server abbia esito positivo. Ad esempio, Tableau Server 2020.4 richiede che il repository utilizzi PostgreSQL versione 12. Si tratta di una modifica della versione principale di PostgreSQL rispetto alla versione 9.x utilizzata nelle versioni di Tableau Server precedenti alla 2020.4. Pertanto, se esegui l’upgrade da una versione precedente di Tableau Server alla versione 2020.4 o successiva, dovrai eseguire le procedure descritte nelle sezioni seguenti per completare l’upgrade.

Questo argomento inoltre include informazioni sulla compatibilità del prodotto tra PostgreSQL e Tableau Server.

## Prima di effettuare l’upgrade

Non puoi eseguire un upgrade sul posto per aggiornare la versione di PostgreSQL sull’istanza del database PostgreSQL esistente in Amazon RDS o nel database di Azure per PostgreSQL. È invece necessario creare una nuova istanza e puntare Tableau Server alla nuova istanza durante l’upgrade. Utilizza le informazioni seguenti per creare una nuova istanza e preparare l’upgrade:

1. Crea una nuova istanza del database PostgreSQL:
    1. [Creare un’istanza database PostgreSQL su AWS Relational Database Service (RDS)](https://help.tableau.com/current/server-linux/it-it/server_external_repo_configure_RDS.htm)
    2. [Creare un’istanza PostgreSQL del database di Azure in Azure](https://help.tableau.com/current/server-linux/it-it/server_external_repo_configure_Azure.htm)
    3. [Creare un’istanza PostgreSQL su Google Cloud](https://help.tableau.com/current/server-linux/it-it/server_external_repo_configure_gcp.htm)
    4. [Creare un database PostgreSQL come installazione autonoma](https://help.tableau.com/current/server-linux/it-it/server_external_repo_configure_standalone.htm)
2. Le connessioni SSL **non** sono necessarie ma consigliate. Se desideri configurare le connessioni SSL per le comunicazioni tra Tableau Server e il repository esterno, procedi come segue:
    - **Amazon RDS:** consulta [Using SSL to Encrypt the Connection to a DB Instance](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html#PostgreSQL.Concepts.General.SSL).
    - **Database di Azure:** consulta [Configure TLS connectivity for Azure Database for PostgreSQL](https://docs.microsoft.com/en-us/azure/postgresql/concepts-ssl-connection-security).
    - **Istanza Google Cloud:** consulta [Configuring SSL/TLS certificates](https://www.google.com/url?q=https://cloud.google.com/sql/docs/postgres/configure-ssl-instance&sa=D&source=docs&ust=1635271250769000&usg=AOvVaw3YRZJ0JQdXSkhNjdOxhuww)
    - **Istanza autonoma di PostgreSQL:** consulta [Configurare SSL](https://help.tableau.com/current/server-linux/it-it/server_external_repo_configure_standalone.htm#configure-ssl).
3. Crea un file di configurazione per la nuova istanza creata nella fase 1.
    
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
        
        - **Amazon RDS:** utilizza "rails" come nome utente. Si tratta dell’utente che hai specificato durante la creazione dell’istanza RDS.
            
            > [!IMPORTANT]
            > 
            > È necessario utilizzare "rails" per il parametro masterUsername. Questo è un requisito necessario affinché il repository esterno funzioni correttamente con Tableau Server.
        - **Database di Azure, istanza di Google Cloud o istanza autonoma di PostgreSQL:** scegli un nome utente che soddisfi i requisiti. È consigliabile utilizzare **postgres** come nome utente dell’amministratore. Se scegli di utilizzare un nome utente diverso, assicurati che non inizi con **pg** o **azure**. Il nome utente inoltre non può essere **rails**, **tblwgadmin**, **tableau**, **readonly** o **tbladminviews**.
    - **masterPassword:** si tratta della password specificata al momento della creazione dell’istanza del database PostgreSQL.
    - **host:** endpoint dell’istanza del database PostgreSQL.
    - **port:** porta del database specificata al momento della creazione dell’istanza del database PostgreSQL. La porta predefinita per PostgreSQL è 5432.

## Upgrade di Tableau Server

**Nota:** se utilizzi il repository esterno di Tableau Server, devi eseguire l’upgrade di Tableau Server utilizzando l’opzione della riga di comando.

Di seguito è descritta la procedura generale per specificare i parametri del repository esterno durante l’esecuzione dello script di upgrade.

Per una descrizione completa del processo di upgrade di Tableau Server, consulta [Upgrade dalle versioni precedenti](https://help.tableau.com/current/server-linux/it-it/sug_plan.htm)

1. In Tableau Server, apri un prompt dei comandi come amministratore.
    
    **Nota:** è necessario aprire una nuova finestra di comando perché il programma di installazione aggiorna il percorso per la nuova installazione.
2. Passa alla cartella degli script per la nuova installazione.
    
    Per impostazione predefinita:
    
    `/opt/tableau/tableau_server/packages/scripts.<version_code>/`
3. Esegui lo script di upgrade e specifica il file di configurazione e il certificato SSL:
    
    `upgrade-tsm --external-repository-config-file=<json config file> --external-repository-cert-file=<SSL certificate file>`

## Compatibilità dei prodotti

Nella tabella seguente è elencata la versione di PostgreSQL supportata con Tableau Server. Utilizza questa tabella per determinare la versione di PostgreSQL da installare per il repository esterno.

  
**Supporto di Amazon RDS:** un repository esterno che utilizza Amazon RDS è supportato con Tableau Server versione 2019.3 e successive.  
**Supporto di Database di Azure:** un repository esterno con un’istanza di Database di Azure è supportato con Tableau Server versione 2020.4 e successive.

**Supporto di Google Cloud:** un repository esterno che utilizza un’istanza di Google Cloud SQL è supportato con Tableau Server versione 2021.4 e successive.  
**Supporto di un’istanza autonoma di PostgreSQL:** il repository esterno che utilizza un’installazione autonoma del database PostgreSQL è supportato con Tableau Server versione 2021.2 e successive.

Supporto di Google Cloud Platform: il repository esterno che utilizza un’istanza PostgreSQL su Google Cloud Platform è supportato con Tableau Server versione 2021.4 e successive.

**Nota:** la versione che offre la massima compatibilità per qualsiasi versione di Tableau Server è quella principale minima o qualsiasi aggiornamento secondario.Ad esempio, se la versione minima compatibile di PostgreSQL è 17.7, la versione massima compatibile è 17.x dove <x> è uguale o superiore a 7.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Versioni di Tableau Server</th><th>Versioni minime compatibili con PostgreSQL</th></tr><tr><td><p>2022.3.0 - 2022.3.7</p><p>2023.1.0 - 2023.1.4</p></td><td>13.7</td></tr><tr><td>2022.1.17 - 2022.1.19<p>2022.3.8 - 2022.3.19</p><p>2023.1.5 - 2023.1.15</p><p>2023.3.0 - 2023.3.8</p></td><td>13.11</td></tr><tr><td>2022.3.20 - 2022.3.x<p>2023.1.16 - 2023.1.x</p><p>2023.3.9 - 2023.3.x</p></td><td>13.14</td></tr><tr><td>2024.0 - 2024.2.8</td><td>15.6</td></tr><tr><td>2024.2.9 - 2024.2.13<p>2025.1.0 - 2025.1.6</p></td><td>15.10</td></tr><tr><td>2024.2.14 - 2024.2.16<p>2025.1.7 - 2025.1.9</p></td><td>15.13</td></tr><tr><td><p>2024.2.17</p><p>2025.1.10</p><p>2025.3 - 2025.3.5</p></td><td>15.14</td></tr><tr><td>2025.3.6</td><td>15.16</td></tr><tr><td><p>2026.2.x - 2026.3.x</p></td><td>17.7</td></tr></tbody></table>

Compatibilità delle versioni legacy

La tabella seguente include due colonne:

1. La versione di PostgreSQL fornita con Tableau Server, ovvero la versione installata con Tableau Server per i repository locali.
2. Tutte le versioni di PostgreSQL supportate per il repository esterno.

**Note:**  
\- Per le versioni PostgreSQL precedenti alla versione 10, le prime due cifre indicano la versione principale e la versione secondaria è rappresentata dall’ultima cifra. Ad esempio, nella versione 9.4.1, 9.4 indica la versione principale e .1 indica la versione secondaria.  
\- Per PostgreSQL versione 10 o successive, la prima cifra indica la versione principale e la versione secondaria è rappresentata dall’ultima cifra. Ad esempio, nella versione 11.1, 11 è la versione principale e .1 è la versione secondaria.  
\- Una versione di PostgreSQL con la stessa versione principale e una versione secondaria maggiore della versione di PostgreSQL fornita con Tableau Server è sempre accettabile per l’utilizzo con il repository esterno, insieme a tutte le versioni precedenti esplicitamente consentite.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr style="height: 35px;"><td>Versione di Tableau Server</td><td>Versione di PostgreSQL (fornita con Tableau Server)</td><td>Versioni di PostgreSQL alternative supportate per il repository esterno</td></tr><tr><td>2019.3 - 2019.3.3</td><td>9.6.11</td><td><p>9.6.x, dove x è maggiore di 11</p></td></tr><tr><td>2019.3.4 - 2019.3.10</td><td>9.6.15</td><td>9.6.x, dove x è maggiore di 15</td></tr><tr><td>2019.3.11 - 2019.3.14</td><td>9.6.17</td><td>9.6.15 o 9.6.x, dove x maggiore di 17</td></tr><tr><td>2019.4 - 2019.4.1</td><td>9.6.14</td><td>9.6.x, dove x è maggiore di 14</td></tr><tr><td>2019.4.2 - 2019.4.6</td><td>9.6.15</td><td>9.6.x, dove x è maggiore di 15</td></tr><tr><td>2019.4.7 - 2019.4.13</td><td>9.6.17</td><td>9.6.15 o 9.6.x, dove x è maggiore di 17</td></tr><tr><td>2020.1 - 2020.1.6</td><td>9.6.15</td><td>9.6.x, dove x è maggiore di 15</td></tr><tr><td>2020.1.7 - 2020.3.2</td><td>9.6.17</td><td>9.6.15 o 9.6.x, dove x è maggiore di 17</td></tr><tr><td>2020.4 - 2021.4</td><td>12.8</td><td><p>12.8 o 12.x, dove x è maggiore di 8</p></td></tr><tr><td>2022.1 e successive.</td><td>13.3</td><td>13.3 o 13.x, dove x è maggiore di 3</td></tr></tbody></table>

## Chi può farlo

Gli amministratori di Tableau Server possono eseguire l’upgrade e configurare Tableau Server.