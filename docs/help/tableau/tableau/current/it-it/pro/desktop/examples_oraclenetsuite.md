---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f78558bedbfb11eb83fa48d20f8ec47dfe0ff58ac362ef2ed2858057b0e2aeae
title: Oracle NetSuite
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_oraclenetsuite.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_oraclenetsuite.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8a82bdc528c3700ec69b8bcbecaae0b9bdcff326898db6edb70f34405f4af16b
description: Connect Tableau to Oracle NetSuite and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Oracle NetSuite

Questo articolo illustra come connettere Tableau a Oracle NetSuite e impostare l’origine dati.

## Prima di iniziare

Prima di iniziare, raccogli queste informazioni di connessione:

- ID account ambiente.
- Informazioni di autenticazione

### Driver necessario

Questo connettore richiede un driver per comunicare con il database. Se il driver non è installato sul computer, Tableau visualizza un messaggio nella finestra di dialogo di connessione con un link alla pagina di [download dei driver](https://www.tableau.com/it-it/support/drivers) dove si trovano i link del driver e le istruzioni di installazione.

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e in Connetti seleziona Oracle NetSuite. Per un elenco completo delle connessioni dati, seleziona Altro in A un server. Quindi procedi come segue:

1. Immetti l’ID dell’applicazione.
2. Immetti le informazioni di autenticazione.
3. Seleziona Accedi.
**Nota**: se Tableau non riesce a effettuare la connessione, verifica che le credenziali siano corrette. Se non riesci comunque a connetterti, contatta l’amministratore del database o della rete.

3. Nella pagina dell’origine dati completa le seguenti operazioni:

a. (Facoltativo) Seleziona il nome dell’origine dati nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati.

b. Dall’elenco a discesa Database seleziona un database.

c. In Tabella seleziona una tabella o utilizza il campo di ricerca per cercare una tabella per nome.

d. Trascina una tabella sul canvas, quindi seleziona la scheda foglio per avviare l’analisi.

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.