---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 312f9304b529af787c4c6b0c1d6b5dfc58793bb04f60c2457c971967b6b2f61b
title: Microsoft Fabric
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_ms_fabric.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_ms_fabric.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dfe51e7906e237978a36f71d5d5e2be6213213722d0b62c35d656fa4a07196ec
description: Connect Tableau to Microsoft Fabric using the Azure SQL Database connector or Power BI.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Microsoft Fabric

Questo articolo descrive come connettere Tableau a Microsoft Fabric.

## Effettuare la connessione tramite un endpoint SQL Warehouse o Lakehouse di Microsoft Fabric (scelta consigliata)

Tableau può connettersi in modo nativo all’endpoint Microsoft Fabric Warehouse o Lakehouse SQL utilizzando il connettore Tableau [Database SQL di Azure](https://help.tableau.com/current/pro/desktop/it-it/examples_azure_sql_database.htm). Questa è la configurazione consigliata in quanto offre l’esperienza utente più affidabile e performante.

**Nota:** per informazioni sulla connessione ai modelli semantici di Power BI, consulta [Effettuare la connessione a Power BI](#make_cx_powerBI) di seguito.

### Prima di iniziare

Prima di connetterti a Microsoft Fabric, verifica di disporre di quanto segue:

- Un account Entra ID valido con le autorizzazioni per configurare l’autenticazione utente. Per maggiori informazioni, consulta [Configurare Azure AD per OAuth e l’autenticazione moderna](https://help.tableau.com/current/server/it-it/config_oauth_azure_ad.htm) nella Guida di Tableau Server.
    
    - **Nota:** l’autenticazione SQL [non è supportata](https://learn.microsoft.com/en-us/fabric/data-warehouse/connectivity#considerations-and-limitations) per gli endpoint SQL di Microsoft Fabric.
- Una funzionalità Microsoft Fabric con le [autorizzazioni necessarie](https://learn.microsoft.com/en-us/fabric/data-warehouse/share-warehouse-manage-permissions#manage-permissions) per accedere all’area di lavoro di Fabric e condividere gli insiemi di dati pertinenti.
- Un’area di lavoro di Microsoft Fabric con un endpoint SQL Lakehouse o Warehouse.
- Assicurati di aver [concesso l’accesso](https://learn.microsoft.com/en-us/fabric/data-warehouse/share-warehouse-manage-permissions) all’endpoint SQL.
- [Driver di Database SQL di Azure](https://www.tableau.com/it-it/support/drivers "collegamento alla pagina di download del driver") di Tableau installato e documentazione di [Database SQL di Azure](https://help.tableau.com/current/pro/desktop/it-it/examples_azure_sql_database.htm) già letta.

### Effettuare la connessione a Microsoft Fabric

1. Avvia Tableau e in **Connetti** seleziona **Database SQL di Azure**.
2. Nella scheda Generale della finestra di dialogo di connessione immetti quanto segue:
    1. Server: copia la [stringa di connessione SQL](https://learn.microsoft.com/en-us/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string) dall’endpoint SQL di Fabric.
    2. **Database (facoltativo):** nome del warehouse Fabric.
    3. Scegli il metodo di autenticazione:  
        Per maggiori informazioni, consulta [Metodo di autenticazione](https://help.tableau.com/current/pro/desktop/it-it/examples_azure_sql_database.htm#azure-auth-method).
    4. Fai clic su Accedi

Tableau visualizzerà le tabelle disponibili. Puoi iniziare l’analisi proprio come faresti con qualsiasi connessione basata su SQL.

## Effettuare la connessione a Power BI

Puoi anche connettere Tableau a un modello semantico di Power BI utilizzando il connettore [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/it-it/examples_msas.htm) esistente di Tableau. Tuttavia, questo connettore non è consigliato per scenari di produzione e non è supportato da Tableau.

**Nota:** i modelli semantici di Power BI, precedentemente noti come insiemi di dati di Power BI, sono basati su modelli tabulari di SQL Server Analysis Services (SSAS) ed espongono la connettività tramite un endpoint XMLA. A causa della natura proprietaria dei modelli tabulari di SSAS e dell’incompatibilità del protocollo XMLA con SQL, sono previste limitazioni, pertanto sconsigliamo questo approccio.

### Prima di iniziare

Prima di connetterti ai modelli semantici di Fabric, assicurati di disporre di quanto segue:

- Un account Entra ID valido con le autorizzazioni per configurare l’autenticazione utente. Per maggiori informazioni, consulta [Configurare Azure AD per OAuth e l’autenticazione moderna](https://help.tableau.com/current/server/it-it/config_oauth_azure_ad.htm) nella Guida di Tableau Server.
- Un account Entra ID valido con le autorizzazioni per configurare l’autenticazione utente. Per maggiori informazioni, consulta [Configurare Azure AD per OAuth](https://learn.microsoft.com/en-us/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string) nella Guida di Tableau Server.
- Una licenza di Microsoft Power BI Pro con contenuto pubblicato in una funzionalità di Microsoft Fabric.
- [Endpoint XMLA](https://learn.microsoft.com/en-us/power-bi/enterprise/service-premium-connect-tools#enable-xmla-read-write) configurato nell’area di lavoro di Fabric.
- Driver richiesto già scaricato. Consulta [questa pagina](https://learn.microsoft.com/en-us/analysis-services/client-libraries?view=asallproducts-allversions) per la libreria client Microsoft, mentre per informazioni dettagliate sulla configurazione dei connettori, consulta [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/it-it/examples_msas.htm).

### Per connettersi a Power BI:

1. Copia l’URL dalla stringa di connessione dell’endpoint XMLA dell’area di lavoro di Fabric.
2. Apri Tableau Desktop.
3. Nel riquadro Connetti seleziona il connettore **Microsoft Analysis Services**.
4. Immetti quanto segue:
    
    1. Server: copia la [stringa di connessione SQL](https://learn.microsoft.com/en-us/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string) dall’endpoint SQL di Fabric.
    2. Autenticazione: seleziona il tuo metodo di autenticazione.  
        **Nota:** Tableau supporta solo l’autenticazione Windows e nome utente/password.
5. Seleziona il database (insieme di dati) e i cubi.
    
    **Nota:** potresti riscontrare problemi di risoluzione degli schemi e varie limitazioni delle funzionalità. Questi sono dovuti a problemi di compatibilità tra Tableau e il motore del modello semantico di Power BI. Per maggiori informazioni, consulta [Origini dati cubo](https://help.tableau.com/current/pro/desktop/it-it/cubes.htm).

## Informazioni correlate

- [Database SQL di Azure](https://help.tableau.com/current/pro/desktop/it-it/examples_azure_sql_database.htm)
- [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/it-it/examples_msas.htm)
- [Connettività del warehouse in Microsoft Fabric](https://learn.microsoft.com/en-us/fabric/data-warehouse/connectivity) (Microsoft)
- [Endpoint XMLA in Power BI](https://learn.microsoft.com/en-us/power-bi/connect-data/service-xmla-endpoint-connect-ssms) (Microsoft)

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.