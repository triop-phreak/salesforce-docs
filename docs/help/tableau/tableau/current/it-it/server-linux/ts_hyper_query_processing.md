---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ba3a42a68949b8d42c961e16ea42bd0ff569592f1e8492d15c1a97f117000810
title: Hyper Query Processing (Beta)
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/ts_hyper_query_processing.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/ts_hyper_query_processing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7e75e43861a0cf0229c748ea7a555e090ed5ca6241bcbcda412eaaa6159bf0f0
description: Understand and enable Hyper Query Processing (Beta) for the CDP connector.
---
[Passa al contenuto principale](#main-content)

# Hyper Query Processing (Beta)

**Nota:** poiché Hyper Query Processing è una versione beta, il nome può cambiare prima del rilascio generale.

Il connettore CDP (Customer Data Platform) è ora alimentato dal Motore d Elaborazione delle Query Hyper. Supporta l’analisi interattiva con un’elaborazione rapida delle query sui dati e semplifica l’esperienza di connessione ai dati per un’esplorazione più rapida dei dati. Il Motore di Elaborazione delle Query Hyper velocizza i tempi delle query quando si eseguono delle query sui dati della piattaforma dati dei clienti da Tableau con le connessioni live e le estrazioni di dati di Tableau.

> [!IMPORTANT]
> 
> **Funzione beta:** la funzione beta del Motore di Elaborazione delle Query Hyper offre funzioni aggiuntive senza alcun costo. Puoi scegliere di provare questo servizio a tua esclusiva discrezione. Qualsiasi utilizzo del Servizio Beta è soggetto alle Condizioni dei Servizi Beta applicabili forniti in [Accordi e Termini](https://www.salesforce.com/company/legal/agreements/).

## Abilitare l’elaborazione Hyper delle query in Tableau Server

Completa le fasi seguenti per abilitare l’elaborazione delle query Hyper.

1\. Connettiti a Salesforce CDP.

2\. Segui le indicazioni sullo schermo per installare il driver hyper jdbc.

`-Salesforce-cdp-hyper-beta-1.15.0.jar` oppure scarica il file .jar da [qui](https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases).

3\. Sposta il file scaricato in uno dei seguenti percorsi di directory a seconda del tuo sistema.

Windows: `C:\Program Files\Tableau\Drivers`

macOS: `/Users/[user]/Library/Tableau/Drivers`

4\. Dopo aver spostato il driver nel percorso corretto, riconnettiti. Il connettore Customer Data Platform è pronto per l’uso in Tableau Server.

**Nota:** il supporto all’elaborazione Hyper delle query è una versione beta. È disponibile per Tableau Server. Tableau Desktop e Tableau Online saranno supportati a partire da dicembre 2022. Queste date sono soggette a modifiche.

### Vedi anche

- Guida di Tableau: [Connettere Tableau Server a Customer Data Platform](https://help.tableau.com/current/server-linux/it-it/config_oauth_sfdc_cdp.htm)
- Guida di Salesforce: [Connessione di Tableau in Data Cloud](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=it)
- Guida di Salesforce: [Abilitazione di Data Cloud in Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_tableau_connector.htm&type=5&language=en_US)
- Guida di Salesforce: [Utilizzo dei dati di Data Cloud in Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=it)