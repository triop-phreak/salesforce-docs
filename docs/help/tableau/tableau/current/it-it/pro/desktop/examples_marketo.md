---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 25a028a09b27de727536cee17e51c626a80ea5645b12c995139b30514b8c7118
title: Marketo
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_marketo.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_marketo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d2d6673299c5b57a5693bdcf54334acfc381849b3f7b7ff3286c0f66ba2aec3c
description: Connect Tableau to Marketo and set up the data source.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Marketo

Questo articolo descrive come connettere Tableau a Marketo e impostare l’origine dati.

**Nota:** questo connettore sostituisce il connettore Marketo deprecato documentato di seguito in [Marketo (deprecato)](#Marketo_deprecated).

## Prima di iniziare

Prima di iniziare, raccogli queste informazioni di connessione:

- URL dell’endpoint REST
- ID client
- Segreto client

### Driver necessario

Questo connettore richiede un driver per comunicare con il database. Se il driver non è installato sul computer, Tableau visualizza un messaggio nella finestra di dialogo di connessione con un link alla pagina di [download dei driver](https://www.tableau.com/it-it/support/drivers) dove si trovano i link del driver e le istruzioni di installazione.

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e, in Connetti, seleziona Marketo. Per un elenco completo delle connessioni dati, seleziona Altro in A un server. Quindi procedi come segue:
    1. Immetti l’URL dell’endpoint REST.
    2. Immetti l’ID e il segreto client OAuth.
    3. Scegli se utilizzare l’API di estrazione in blocco.
    4. Seleziona Accedi.
        
        **Nota**: se Tableau non riesce a effettuare la connessione, verifica che le credenziali siano corrette. Se non riesci comunque a connetterti, contatta l’amministratore del database o della rete.
2. Nella pagina dell’origine dati completa le seguenti operazioni:
    1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
    2. Dall’elenco a discesa Database seleziona un database.
    3. In Tabella, seleziona una tabella o utilizza il campo di ricerca per cercare una tabella per nome.
    4. Trascina la tabella sul canvas, quindi seleziona la scheda foglio per avviare l’analisi.

Marketo (deprecato)

> [!WARNING]
> 
> **Avviso:** il connettore Marketo verrà ritirato il 1° luglio 2026. Il connettore è stato deprecato con la versione 2023.1. Puoi utilizzare il connettore finché non viene ritirato. Una volta ritirato, il connettore viene rimosso dall’interfaccia utente di Tableau e qualsiasi origine dati che lo utilizza non funzionerà più come previsto.

**Importante:** in questo argomento viene descritto un connettore deprecato che verrà ritirato in una delle prossime versioni. Una volta ritirato questo connettore deprecato, questa documentazione verrà rimossa.

## Prima di iniziare

Prima di iniziare, raccogli queste informazioni di connessione:

- Endpoint servizio personalizzato
- ID client
- Segreto client

Per informazioni dettagliate su come creare le informazioni di servizio personalizzate necessarie per la connessione, consulta l’argomento relativo ai [servizi personalizzati](http://developers.marketo.com/documentation/rest/custom-service/) nel sito Web di Marketo.

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e, in Connetti, seleziona Marketo. Per un elenco completo delle connessioni dati, seleziona Altro in A un server. Quindi procedi come segue:
    1. Immetti l’endpoint servizio personalizzato, l’ID client e il Segreto client.
    2. Seleziona Accedi.
    3. Per Tipo filtro, seleziona Intervallo di date relativo o Intervallo di date fisso, quindi seleziona o specifica l’intervallo.
    4. Seleziona Connetti per autorizzare la condivisione sicura dei dati da parte di Marketo con Tableau Desktop.  
        
        Se Tableau non riesce a effettuare la connessione, verifica che le tue credenziali siano corrette. Se ancora non riesci a connetterti, significa che il tuo computer ha problemi a localizzare il server. Contatta l’amministratore di rete o l’amministratore Marketo.
2. Nella pagina dell’origine dati, esegui le seguenti operazioni:
    1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
    2. In Tabella, seleziona una tabella e trascinala nella parte superiore del canvas.
    3. Seleziona la scheda foglio per avviare l’analisi.  
        
        Dopo aver selezionato la scheda foglio, Tableau importa i dati creando un’estrazione. Nota che Tableau Desktop supporta solo estrazioni per Marketo. Puoi aggiornare i dati aggiornando l’estrazione. Per maggiori informazioni, consulta [Estrarre i dati](https://help.tableau.com/current/pro/desktop/it-it/extracting_data.htm).
        
        La creazione di estrazioni può richiedere più o meno tempo a seconda della quantità di dati inclusi.

### L’API BULK recupera i dati per alcune tabelle

Tableau utilizza l’API BULK per recuperare i dati per le tabelle **Tutte le attività**, **Lead** e **Lead per elenco - <nome elenco>**, riducendo così il numero di chiamate API. Per maggiori informazioni, consulta la documentazione relativa alle [estrazioni di massa](https://developers.marketo.com/rest-api/bulk-extract/) sul sito web di Marketo.

Puoi utilizzare le tabelle di utilizzo giornaliero e settimanale delle API per monitorare l’utilizzo delle API.

## Utilizzare gli acceleratori

Puoi utilizzare un acceleratore per creare rapidamente progettazioni di dashboard informative realizzate appositamente per le principali metriche di business su Tableau Desktop e Tableau Cloud. Per ulteriori informazioni, consulta [Utilizzare gli acceleratori per visualizzare rapidamente i dati](https://help.tableau.com/current/pro/desktop/it-it/accelerators.htm).

## Le selezioni dell’intervallo date possono influire sulle prestazioni

Quando si esegue un’analisi si vuole sempre raccogliere il maggior numero possibile di dati, ma il recupero dei record da Marketo può richiedere molto tempo. Tableau non rileva la quantità di dati inclusi in un determinato intervallo date fino a quando non li recupera. Per questo motivo, dovresti prima limitare l’intervallo date, per poi espanderlo dopo aver valutato le prestazioni.

Per darti un’idea approssimativa del tempo necessario per il recupero dei dati da Marketo, sono stati eseguiti test con una connessione ad alta velocità. Questa tabella mostra quanto tempo ha richiesto recuperare un dato numero di record nell’ambiente di test.

<table cellspacing="0" class="TableStyle-Basic-Border" style="width: 100%;border-left-style: solid;border-left-width: 1px;border-right-style: solid;border-right-width: 1px;border-top-style: solid;border-top-width: 1px;border-bottom-style: solid;border-bottom-width: 1px;border-collapse: separate;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Numero di record</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tempo di recupero</p></th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>1.000</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>4,5 secondi</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>10.000</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>45 secondi</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>100.000</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>8 minuti</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>1.000.000</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>75 minuti</p></td></tr></tbody></table>

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.