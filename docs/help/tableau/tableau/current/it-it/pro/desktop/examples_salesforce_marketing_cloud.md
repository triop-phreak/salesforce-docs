---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 76239594ef5c42461e22c6c248b1122a2dd6e3ed096fdfaf76b1bd35187f0403
title: Salesforce Marketing Cloud
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_salesforce_marketing_cloud.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_salesforce_marketing_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c95ad35c94b9997919594858580a424b50636deddc15a4da0ac8336b2f44d56b
description: Connect Tableau to Salesforce Marketing Cloud and configure the instance for API connections.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Salesforce Marketing Cloud

Questo articolo descrive come connettere Tableau al connettore Salesforce Marketing Cloud. Per iniziare, devi installare il connettore e configurare l’istanza per accettare le connessioni API (interfaccia di programmazione delle applicazioni). Il connettore di Marketing Cloud necessita di un plug-in (file .taco) e di un driver.

**Nota:** l’autenticazione a più fattori (MFA) non è supportata.

## Driver necessario

Verifica che il driver sia installato nel computer. Se il driver non è installato nel computer, Tableau visualizza un messaggio nella finestra di dialogo di connessione con un link alla pagina di [download dei driver](https://www.tableau.com/it-it/support/drivers?_ga=2.20630968.1085652253.1659977445-2116059056.1644518172) dove si trovano i link del driver e le istruzioni di installazione.

## Soluzione alternativa per MFA

Se si verificano problemi nell’utilizzo di MFA con Salesforce Marketing Cloud: Devi prima abilitare MFA per l’accesso all’interfaccia utente Web, quindi seguire i passaggi in Tableau Exchange. Per ottenere le istruzioni, consulta:

[Salesforce Marketing Cloud](https://extensiongallery.tableau.com/products/695)

### Installare il connettore

Completa le seguenti fasi per installare il connettore in Tableau.

1. In Tableau, nel riquadro **Connetti**, individua la sezione **A un server**.
2. Seleziona Altro e nell’elenco delle connessioni seleziona **Salesforce Marketing Cloud**. Se necessario, lascia che Tableau installi il connettore e riavvii.
3. Nella finestra di dialogo visualizzata immetti le seguenti informazioni:
    1. In Utente, immetti il nome dell’utente API Marketing Cloud.
    2. In Password, immetti la password associata all’account utente API in Marketing Cloud.
    3. In Sottodominio, immetti il sottodominio elencato come parte dell’URI di base SOAP nel riepilogo della configurazione di Marketing Cloud (ad esempio, `https://<<SubDomain>>.soap.marketingcloudapis.com/`).
4. Fai clic su Accedi per completare la connessione.

## Configurare l’istanza di Marketing Cloud

Il connettore di Marketing Cloud deve configurare e assegnare i privilegi appropriati a un’integrazione API. Dopo la configurazione, la tua istanza ha un valore Sottodominio che può essere immesso nella finestra di dialogo del connettore di Tableau.

Utilizza la [documentazione](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/your-subdomain-tenant-specific-endpoints.html "Collegamento alla documentazione sul sottodominio di Salesforce Marketing Cloud") di Salesforce Marketing Cloud per identificare il sottodominio.

**Nota:** solo gli amministratori di Marketing Cloud possono configurare un sottodominio.

## Aggiornare i dati

Tableau supporta solo le connessioni di estrazione dati per il connettore di Marketing Cloud. Puoi aggiornare i dati aggiornando l’estrazione. Per maggiori informazioni, consulta [Aggiornare le estrazioni](https://help.tableau.com/current/pro/desktop/it-it/extracting_refresh.htm). Per informazioni sulle pianificazioni degli aggiornamenti, consulta [Pianificare gli aggiornamenti delle estrazioni durante la pubblicazione di una cartella di lavoro](https://help.tableau.com/current/pro/desktop/it-it/publish_workbooks_schedules.htm).

#### Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.
- Guida di Salesforce: [Connessione di Tableau in Data Cloud](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=it)
- Guida di Salesforce: [Abilitazione di Data Cloud in Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_tableau_connector.htm&type=5&language=en_US)
- Guida di Salesforce: [Utilizzo dei dati di Data Cloud in Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=it)