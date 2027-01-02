---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 94015b25c0ba847e0c87deee27169f4f69e5a825d04544ec43293abfba0d73d5
title: Connessione Teradata OLAP
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_teradata_olap.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_teradata_olap.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eade0a089bc7fa00ed50d6b8acf65a0973dadf6a6228c5a85e3cf746124aab83
description: Establish a Teradata OLAP connection in Tableau and set up the data source.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Teradata OLAP Connector

Questo articolo descrive come stabilire una connessione Teradata OLAP.

## Prima di iniziare

Prima di iniziare, raccogli queste informazioni di connessione:

- Nome connessione
- Nome utente e password

Utilizza questo connettore con Tableau Desktop su un computer Windows.

Quando ti connetti ai dati Teradata OLAP, seleziona da un elenco di connessioni, ciascuna rappresentante un nome origine dati (DSN) di sistema. Se esiste un DSN di sistema corrispondente, apparirà la connessione nell’elenco a discesa. Puoi sfruttare l’utilità Windows ODBC Data Source Administrator per creare un DSN di sistema oppure contattare il tuo amministratore.

### Driver necessario

Questo connettore richiede un driver per comunicare con il database. Se il driver non è installato sul computer, Tableau visualizza un messaggio nella finestra di dialogo di connessione con un link alla pagina di [download dei driver](https://www.tableau.com/it-it/support/drivers) dove si trovano i link del driver e le istruzioni di installazione.

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e, in Connetti, seleziona Teradata OLAP Connector. Per un elenco completo delle connessioni dati, seleziona Altro in A un server. Quindi procedi come segue:
    
    1. Seleziona una connessione dall’elenco a discesa.
    2. Immetti il nome utente e la password per accedere al server.
        
        Se Tableau non riesce a effettuare la connessione, verifica che le tue credenziali siano corrette. Se ancora non riesci a connetterti, significa che il tuo computer ha problemi a localizzare il server. Per ulteriore assistenza, contatta l’amministratore di rete o l’amministratore del database.
    3. Seleziona Accedi.
2. Nella pagina dell’origine dati, esegui le seguenti operazioni:
    
    1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
    2. Cerca o seleziona un catalogo.
    3. Cerca o seleziona un cubo dal catalogo.
    4. Seleziona la scheda foglio per avviare l’analisi.

## Lavorare con i dati Teradata OLAP

Gli insiemi denominati di un’origine dati Teradata OLAP sono visualizzati nell’area Insiemi del riquadro Dati in Tableau. Puoi interagire con questi insiemi denominati nello stesso modo in cui interagisci con altri insiemi personalizzati in Tableau. Per maggiori informazioni, consulta [Creare insiemi](https://help.tableau.com/current/pro/desktop/it-it/sortgroup_sets_create.htm). Puoi visualizzare i dati sottostanti per le origini dati Teradata OLAP, purché l’amministratore del database abbia abilitato la funzione. Per maggiori informazioni, consulta [Visualizzare i dati sottostanti](https://help.tableau.com/current/pro/desktop/it-it/inspectdata_viewdata.htm).

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.