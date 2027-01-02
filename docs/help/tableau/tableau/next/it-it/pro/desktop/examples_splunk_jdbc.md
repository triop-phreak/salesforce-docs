---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d6880275576b57af3cf44707b9e40ac87319d6333526af9e30460b6279f95821
title: Splunk JDBC
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/pro/desktop/examples_splunk_jdbc.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/it-it/examples_splunk_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 218cb8ae7a31cd82adf7493a4f7c7085b07164c477641b0cc0b4491302190130
description: Connect Tableau to Splunk data using the JDBC connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Passa al contenuto principale](#main-content)

# Splunk JDBC

**Nota:** al posto di questo connettore, ti consigliamo di utilizzare il [connettore Splunk JDBC disponibile su Tableau Exchange](https://exchange.tableau.com/products/931 "Collegamento alle informazioni sul connettore Splunk JDBC su Tableau Exchange").Segui le istruzioni nella pagina di Exchange per connetterti utilizzando il connettore Splunk JDBC.

Questo articolo descrive come connettere Tableau a dati Splunk e configurare un’origine dati utilizzando il connettore Splunk JDBC.

## Prima di iniziare

Prima di iniziare, raccogli queste informazioni di connessione:

- URL del server, incluso il nome del database, se sono presenti più database
- Nome utente e password
- Token di accesso
- HTTPEventCollectorToken

### Driver necessario

Questo connettore richiede un driver per comunicare con il database. Se il driver non è installato sul computer, Tableau visualizza un messaggio nella finestra di dialogo di connessione con un link alla pagina di [download dei driver](https://www.tableau.com/it-it/support/drivers) dove si trovano i link del driver e le istruzioni di installazione.

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e, in Connetti, seleziona Splunk JDBC.Per un elenco completo delle connessioni dati, seleziona Altro in A un server.Quindi procedi come segue:
    
    1. Immetti l’URL del server.Dovresti utilizzare HTTPS per connetterti ai dati di Splunk.
    2. Immetti il nome utente e la password.
    3. Seleziona Accedi
        
        Se Tableau non riesce a effettuare la connessione, verifica che le tue credenziali siano corrette. Se ancora non riesci a connetterti, significa che il tuo computer ha problemi a localizzare il server. Per ulteriore assistenza, contatta l’amministratore di rete o l’amministratore del database.
2. Nella pagina dell’origine dati, esegui le seguenti operazioni:
    
    1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
    2. In Ricerca salvata, immetti un nome di ricerca salvata nella casella di testo oppure seleziona una ricerca salvata dall’elenco, quindi trascinala nella casella nella parte superiore della pagina dell’origine dati.
    3. Seleziona la scheda foglio per avviare l’analisi.

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/v0.0/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/v0.0/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.