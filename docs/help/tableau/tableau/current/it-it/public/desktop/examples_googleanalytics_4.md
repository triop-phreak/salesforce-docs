---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0b1beda4d1ab9346a14373bc5467b80fb0be42de349b6abb27fed6c7e97181bb
title: Google Analytics 4
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/examples_googleanalytics_4.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/examples_googleanalytics_4.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f9691c739c62d68a1cc72c22923ac0ec679cf3d4aabdc4933e05ba57d894313d
description: Connect Tableau to Google Analytics 4 and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Google Analytics 4

**Nota:** Tableau aderisce all’[Informativa sui dati per gli utenti dei servizi API di Google](https://developers.google.com/terms/api-services-user-data-policy) e ai Requisiti di utilizzo limitato durante l’utilizzo o il trasferimento di informazioni dalle API di Google ad altre app.

Questo articolo descrive come connettere Tableau a Google Analytics 4 e impostare l’origine dati.

## Prima di iniziare

Prima di iniziare, raccogli queste informazioni di connessione:

- Indirizzo e-mail e password di Google Analytics

## Raccomandazione

### Configurare un client OAuth personalizzato per utilizzare i criteri IT dell’azienda.

Puoi controllare completamente la tua configurazione OAuth in base ai criteri IT desiderati con un client OAuth personalizzato. L’opzione per l’utilizzo di un client OAuth personalizzato evita di essere vincolati ai cicli di rilascio di Tableau e alla pianificazione della rotazione del client OAuth di Tableau. Per informazioni su come configurare un client OAuth personalizzato, consulta [Configurare OAuth personalizzato per un sito](https://help.tableau.com/current/server/it-it/config_oauth_google.htm#custom).

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e, in **Connetti**, seleziona **Google Analytics 4** dall’elenco **Connettori aggiuntivi**.
2. Seleziona **Installa e riavvia Tableau** per installare il connettore.
3. Dopo il riavvio di Tableau, in **Connetti**, seleziona **Google Analytics 4** dall’elenco dei connettori installati.
4. Accedi con l’indirizzo e-mail e la password di Google.
5. Seleziona la casella di autorizzazione per consentire a Tableau di visualizzare e scaricare i dati di Google Analytics.
6. Segui i passaggi nella finestra di dialogo di Google Analytics 4 per completare la connessione.

1. Seleziona un **account** e una **proprietà**.
2. In **Intervallo di date** seleziona un intervallo di date predefinito o date specifiche.

L’intervallo di date può essere composto da date di inizio e di fine fisse, relativo a una data di inizio fissa o relativo alla data di aggiornamento (ovvero, alla data corrente in cui la connessione viene creata o aggiornata).

4. Aggiungi dimensioni e metriche (misure).
    
    **Nota:** alcune dimensioni e misure non possono essere utilizzate insieme. Per maggiori informazioni, consulta [Dimensions & Metrics Reference Guide](https://ga-dev-tools.google/ga4/dimensions-metrics-explorer/) nel sito Web degli sviluppatori di Google.
5. Controlla gli attributi della connessione e seleziona **Connetti**.

1. (Facoltativo) Nella pagina **Origine dati** seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau.
    
    Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
2. Seleziona la scheda Foglio per avviare l’analisi. Dopo aver selezionato la scheda foglio, Tableau importa i dati creando un’estrazione.

**Nota:** Tableau supporta solo estrazioni per Google Analytics 4. Puoi aggiornare i dati aggiornando l’estrazione. Per maggiori informazioni, consulta [Estrarre i dati](https://help.tableau.com/current/pro/desktop/it-it/extracting_data.htm).

## Risolvere i problemi di Google Analytics 4

### Tipi di report

Il connettore Google Analytics 4 utilizza le funzionalità di base per la generazione di report dell’API dei dati di Google Analytics. I report su coorti, pivot, in tempo reale e di canalizzazione non sono attualmente supportati.

## Quote

L’utilizzo del connettore Google Analytics 4 è soggetto alle quote dell’API dei dati di Google Analytics nella categoria di quota Core. Ulteriori dettagli sono disponibili nella [Guida all’API dei dati di Google Analytics](https://developers.google.com/analytics/devguides/reporting/data/v1/quotas).

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/public/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/public/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.

[5 suggerimenti per ottenere di più da Google Analytics](https://www.tableau.com/it-it/learn/whitepapers/5-tips-get-more-google-analytics) - Leggi il whitepaper di Tableau (registrazione o accesso richiesto).