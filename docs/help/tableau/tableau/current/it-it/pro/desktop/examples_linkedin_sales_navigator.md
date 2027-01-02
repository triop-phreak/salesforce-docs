---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d7aa804f9e8ecb701c6ba7917d7a61e4013e334977a9ade8dba9bbf36e967a79
title: LinkedIn Sales Navigator (deprecato)
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_linkedin_sales_navigator.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_linkedin_sales_navigator.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 185cd2b0426afc15bf9170102f63768fd9fdfd3a0973adedb6528dacc4d7fdae
description: Connect Tableau to LinkedIn Sales Navigator and set up the data source (connector retiring).
products:
  - Tableau Desktop
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# LinkedIn Sales Navigator (deprecato)

In questo argomento viene descritto come connettere Tableau a LinkedIn Sales Navigator e impostare l’origine dati.

> [!WARNING]
> 
> **Avviso:** il connettore LinkedIn Sales Navigator verrà ritirato con la versione 2026.3 (autunno 2026). Il connettore è stato deprecato a partire dalla versione 2023.1. Puoi utilizzare il connettore finché non viene ritirato. Una volta ritirato, il connettore viene rimosso dall’interfaccia utente di Tableau e qualsiasi origine dati che utilizza il connettore non funzionerà più come previsto.

**Nota:** Microsoft ha posto limitazioni all’API per le vendite LinkedIn e questo ci impedisce di creare un connettore sostitutivo. Per maggiori informazioni, consulta la documentazione Microsoft.

## Prima di iniziare

Prima di iniziare, recupera l’indirizzo e-mail o il numero di telefono e la password per l’account LinkedIn Sales Navigator.

Sono necessari un piano Sales Navigator Enterprise e le autorizzazioni di amministratore o di reporting per Sales Navigator. Tieni presente che un utente di reporting non richiede una postazione di Sales Navigator in base al contratto.

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e, in Connetti, seleziona LinkedIn Sales Navigator. Per un elenco completo delle connessioni dati, seleziona Altro in A un server. Quindi procedi come segue:
    
    1. Seleziona Accedi per autenticarti in LinkedIn con il browser predefinito.
    2. Inserisci l’indirizzo e-mail o il numero di telefono e la password per l’account LinkedIn Sales Navigator.
    3. Seleziona Accedi.
    4. Chiudi la finestra del browser quando ti viene richiesto.
    5. Nella finestra di dialogo per la connessione a LinkedIn Sales Navigator seleziona quanto segue:
    
    - Contratti: personalizzato o tutto
    - Intervallo date: relativo o fisso
    
    7. Seleziona Connetti.
        
        Se Tableau non riesce a effettuare la connessione, verifica che le tue credenziali siano corrette. Se non riesci comunque a connetterti, il tuo computer ha problemi ad accedere a LinkedIn. Contatta l’amministratore di rete o l’amministratore del database.
2. Nella pagina dell’origine dati, esegui le seguenti operazioni:
    
    1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
    2. Seleziona una connessione standard o crea una connessione personalizzata.
        
        In Connessione standard puoi selezionare da un elenco di selezioni predefinite di tabelle e join che rappresentano scenari e casi d’uso comuni. In alternativa, in Tabella seleziona una tabella o cerca una tabella per nome.
    3. Trascina la tabella o la connessione standard sul canvas, quindi seleziona la scheda foglio per avviare l’analisi.

## Utilizzare gli acceleratori

Puoi utilizzare un acceleratore per creare rapidamente progettazioni di dashboard informative realizzate appositamente per le principali metriche di business su Tableau Desktop e Tableau Cloud. Per ulteriori informazioni, consulta [Utilizzare gli acceleratori per visualizzare rapidamente i dati](https://help.tableau.com/current/pro/desktop/it-it/accelerators.htm).

## Le selezioni dell’intervallo date possono influire sulle prestazioni

Quando esegui un’analisi, potresti voler raccogliere quanti più dati possibile. Tableau non rileva la quantità di dati inclusi in un determinato intervallo date fino a quando non li recupera. Per questo motivo, dovresti prima limitare l’intervallo date, per poi espanderlo dopo aver valutato le prestazioni.

## Aggiornare i dati di LinkedIn Sales Navigator

Dopo aver fatto clic sulla scheda foglio, Tableau importa i dati creando un’estrazione. Tableau Desktop supporta solo estrazioni per LinkedIn Sales Navigator. Tieni presente che l’estrazione iniziale può richiedere tempo.

Per aggiornare, seleziona Dati > \[nome origine dati\] > Estrazione > Aggiorna.