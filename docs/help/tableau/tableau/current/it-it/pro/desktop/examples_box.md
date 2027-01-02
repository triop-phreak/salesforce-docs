---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6c9cc1f307735c207659857c23f4423fb5815ecb4d8c4729e779acce5a1974dc
title: Box
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_box.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_box.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7cf358bb1ecd455fd3153f544ed4395664e0ef722a5e3856248269698de3393f
description: Connect Tableau to Box data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
  - Tableau Prep
---
[Passa al contenuto principale](#main-content)

# Box

Questo articolo descrive come connettere Tableau ai dati Box e impostare l’origine dati.

## Prima di iniziare

Prima di iniziare, recupera l’indirizzo e-mail e la password per l’account Box.

## Effettuare la connessione e impostare l’origine dati

1. Nella pagina iniziale, in Connetti, fai clic su Box. Per un elenco completo delle connessioni, seleziona Altro in A un server. Se la scheda Tableau si apre nel browser predefinito, procedi come segue:
    
    1. Immetti l’indirizzo e-mail e la password, quindi fai clic su Autorizza.
    2. Fai clic su Concedi accesso a Box.
    3. Chiudi la finestra del browser quando ti viene richiesto.
    4. Cerca o seleziona il file a cui connetterti, quindi seleziona Connetti.
        
        **Nota:** questo connettore potrebbe non supportare tutti i tipi di file. I tipi di file non supportati sono disattivati.
2. Nella pagina dell’origine dati, esegui le seguenti operazioni:
    
    1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
    2. Fai clic sulla scheda foglio per avviare l’analisi.

## Pulisci i dati con lo Interprete dei dati

Se Tableau rileva la possibilità di ottimizzare l’origine dati per l’analisi, ti richiede l’utilizzo dello Interprete dei dati. Lo Interprete dei dati è in grado di rilevare sottotabelle utilizzabili e rimuovere la formattazione univoca che, in un secondo momento, potrebbe causare problemi all’analisi. Per maggiori informazioni, consulta [Pulire dati importati da Excel, CSV, PDF e Fogli Google con Interprete dei dati](https://help.tableau.com/current/pro/desktop/it-it/data_interpreter.htm).

## Aggiungere Tableau al tuo account Box

Puoi abilitare ufficialmente Tableau come app approvata per il tuo account Box. Per informazioni sull’abilitazione di questa funzione, consulta [Introducing Box App Center](https://support.box.com/hc/en-us/articles/360043692634-Introducing-Box-App-Center "Collegamento esterno") sul sito Web di Box.

## Limitazioni e problemi noti

Il connettore Box limita la connessione a un singolo file di Excel, JSON o di testo.

### Problemi noti

- Se fai ripetutamente clic su Concedi accesso a Box durante la fase di autenticazione, si verificherà un errore.
- I nomi di file lunghi determinano il disallineamento della colonna.
- La finestra del file non viene ridimensionata.
- Quando utilizzi il Web authoring o la pubblicazione sul Web, non è possibile utilizzare più account di Box nella stessa cartella di lavoro. In Desktop puoi possedere più account di Box.
- In Internet Explorer 11 ed Edge non è possibile accedere a un server utilizzando una connessione non protetta (http). Utilizza una connessione protetta (https) o cambia browser.

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.