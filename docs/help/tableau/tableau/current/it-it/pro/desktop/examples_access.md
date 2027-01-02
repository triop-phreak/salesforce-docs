---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b5afebb6f107f41e10025d141469a029e502d2c86cb1cd378a80b3b6f7b63b40
title: Microsoft Access
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_access.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f7eef311823fc0d418abea2e9b81b963fba95467c22700fac699815aaa3967fe
description: Connect Tableau to a Microsoft Access database file and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Passa al contenuto principale](#main-content)

# Microsoft Access

Questo articolo illustra come connettere Tableau a un file Microsoft Access (\*.mdb, \*.accdb) e impostare l’origine dati. Tableau supporta tutti i tipi di dati Access, tranne OLE Object e Hyperlink.

## Prima di iniziare

Prima di iniziare, raccogli queste informazioni di connessione:

- Nome file di Access.
- Se il file è protetto da password, è necessario immettere la password del database.
- Se il file contiene la sicurezza del gruppo di lavoro, è necessario disporre delle credenziali di sicurezza del gruppo di lavoro:
    
    - Nome file gruppo di lavoro
    - Utente
    - Password

Utilizza questo connettore con Tableau Desktop su un computer Windows.

### Driver necessario

Questo connettore richiede un driver per comunicare con il database. Se il driver non è installato sul computer, Tableau visualizza un messaggio nella finestra di dialogo di connessione con un link alla pagina di [download dei driver](https://www.tableau.com/it-it/support/drivers) dove si trovano i link del driver e le istruzioni di installazione.

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e in Connetti, seleziona Microsoft Access, scegli il file di Access a cui connetterti e quindi fai clic su Accedi.
    
    - Protetto da password - Se il file di accesso è protetto da password, seleziona Password database, quindi immetti la password.
    - Sicurezza gruppo di lavoro - Se il file di Access è protetto dalla sicurezza del gruppo di lavoro, seleziona Sicurezza del gruppo di lavoro e quindi immetti il nome File del gruppo di lavoro, Utente e Password nei campi di testo corrispondenti.
2. Nella pagina dell’origine dati, esegui le seguenti operazioni:
    
    1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi. Il nome predefinito viene generato automaticamente in base al nome del file.
    2. Trascina una tabella nel canvas. È possibile trascinare una tabella o una query.
    3. Seleziona la scheda foglio per avviare l’analisi.
        
        Utilizza una query SQL personalizzata per connetterti a una query specifica piuttosto che all’intera origine dati. Per maggiori informazioni, consulta [Connettersi a una query SQL personalizzata](https://help.tableau.com/current/pro/desktop/it-it/customsql.htm).

**Nota:** se il file di Access contiene colonne che superano i 254 caratteri di larghezza, Tableau non potrà utilizzare questi campi. Prima di effettuare la connessione a Tableau, rimuovi le colonne dalla tabella o modificale affinché rientrino in un massimo di 254 caratteri.

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.