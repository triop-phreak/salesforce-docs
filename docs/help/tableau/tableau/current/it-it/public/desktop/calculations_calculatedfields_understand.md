---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 608f94a2a5d50800477e4cf4d36f4a69177053c10d3a38c87b29ed6f157b7065
title: Comprensione dei calcoli in Tableau
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/calculations_calculatedfields_understand.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/calculations_calculatedfields_understand.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a8d6e03802c46e5d4ea9afdbe497594b481241020d3efb64b55af54071307274
description: Understand why and when to use calculations to create new data in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Comprensione dei calcoli in Tableau

Questa serie introduce le nozioni fondamentali per la comprensione dei calcoli in Tableau. In questo argomento illustreremo perché e quando usare i calcoli.

## Perché utilizzare i calcoli

I calcoli ti consentono di creare nuovi dati da dati già esistenti nell’origine dati e di eseguire calcoli sui tuoi dati. In questo modo è possibile eseguire analisi complesse e aggiungere campi all’origine dati in modo autonomo e veloce.

## Quando usare i calcoli

Il primo ostacolo all’apprendimento dei calcoli in Tableau è riconoscere quando è effettivamente necessario usarne uno. Puoi utilizzare i calcoli per molte, molte ragioni. Alcuni esempi potrebbero includere:

- Segmentare i dati
- Convertire il tipo di dati di un campo, come la conversione di una stringa in una data.
- Aggregare i dati
- Filtrare i risultati
- Calcolare i rapporti

Alcuni scenari comuni potrebbero includere:

- I dati necessari per l’analisi non sono disponibili nell’origine dati.
    
    Ad esempio, se disponi di un campo delle vendite e dei profitti nella tua origine dati, ma desideri calcolare i costi, puoi _creare_ un campo Costo utilizzando una formula simile alla seguente.
    
    `[Sales] - [Profit]`
    
    ![Creare un campo Costo utilizzando una formula.](/tableau/current/it-it/public/desktop/it-it/Img/calcs_understand_when2.gif)
- Desideri trasformare i valori nella tua visualizzazione.
    
    Per esempio, potresti voler calcolare la differenza di profitto da un anno all’altro. Puoi usare un calcolo rapido tabella per mostrare la differenza di profitto nella visualizzazione.
    
    ![Creare un calcolo rapido tabella.](/tableau/current/it-it/public/desktop/it-it/Img/calcs_understand_when3.gif)
- Desideri suddividere rapidamente i dati.
    
    Per esempio, potresti voler colorare rapidamente i dati nella tua visualizzazione come redditizi o non redditizi. Puoi creare un campo calcolato utilizzando un calcolo simile al seguente e quindi aggiungerlo a Colore nella scheda Indicatori.
    
    `IF SUM([Profit]) > 0   THEN "Profitable"   ELSE "Nonprofitable"   END`
    
    ![Creare un campo calcolato in Tableau.](/tableau/current/it-it/public/desktop/it-it/Img/calcs_understand_when1.gif)

  

## Altri articoli in questa sezione