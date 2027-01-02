---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e75204a1f41e1113bf9616201aaec63c7110f903578eb37badbb30c86390f291
title: Funzioni analitiche supportate per Chiedilo ai dati (Ask Data)
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/ask_data_phrases.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/ask_data_phrases.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d2967650b86be84fc3dc79ceca9f26ea30ca8b8180bf090521d1b34ce8f29e18
description: Importanti modifiche relative a Chiedilo ai dati e Metriche
products:
  - Tableau Server
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Funzioni analitiche supportate per Chiedilo ai dati (Ask Data)

**Importanti modifiche relative a Chiedilo ai dati e Metriche**

Le funzionalità Chiedilo ai dati e Metriche di Tableau sono state ritirate in Tableau Cloud di febbraio 2024 e Tableau Server versione 2024.2. Con i progressi nelle tecnologie di elaborazione del linguaggio naturale, stiamo sviluppando un’interfaccia migliorata che renderà più semplice porre domande sui dati e rimanere aggiornato sulle modifiche. Per maggiori informazioni, consulta [Come Tableau AI e Tableau Pulse stanno ridefinendo l’esperienza dei dati](https://www.tableau.com/it-it/blog/tableau-pulse-and-tableau-gpt).

Chiedilo ai dati (Ask Data) supporta le funzioni analitiche principali di Tableau, tra cui le aggregazioni, il raggruppamento, la classificazione e il filtraggio numerico e categorico.

**Nota:** Chiedilo ai dati (Ask Data) richiede frasi analitiche in inglese, ma funziona benissimo con dati non in inglese. Ad esempio, puoi chiedere "quanti pedidos in cui fruta è manzanas" se disponi di dati in spagnolo sugli ordini di frutta per un negozio di alimentari.

### Aggregazioni

Mentre utilizzi Chiedilo ai dati (Ask Data), le frasi di aggregazione di esempio includono "Sum of Sales" (Somma delle vendite), "Average Profit" (Profitto medio) o "Count of Customers" (Conteggio dei clienti). Inoltre, puoi utilizzare sinonimi comuni per questi termini, ad esempio "mean" per la media o "cnt" per il conteggio.

- Sum (Somma)
- Average (Media)
- Median (Valore mediano)
- Count (Conteggio)
- Distinct count (Conteggio distinto)
- Minimum (Minimo)
- Maximum (Massimo)

### Raggruppamento

Il raggruppamento delle frasi include la parola "by" (per), ad esempio "by Region" (per Regione) e "by Sales" (per Vendite).

Questa espressione equivale a posizionare una dimensione o a una misura non aggregata sullo spazio Righe o Colonne durante la creazione di una vista Tableau standard.

### Ordinamento

Esempi di frasi di classificazione includono "sort Products in ascending order by sum of Profit" (ordina Prodotti in ordine crescente per somma di Profitto) oppure "sort Customer Name in alphabetical order" (ordina Nome cliente in ordine alfabetico). Inoltre, puoi utilizzare sinonimi quali "from smallest" (dal più piccolo) per l’ordine crescente e "from largest" (dal più grande) per l’ordine decrescente.

- Ascending (Crescente)
- Descending (Decrescente)
- Alphabetical (Alfabetico)

### Filtri numerici

Chiedilo ai dati (Ask Data) consente di filtrare i dati fino all’intervallo numerico al quale sei interessato e quindi di [perfezionare l’intervallo desiderato](https://help.tableau.com/current/pro/desktop/it-it/ask_data.htm#Customize_fields). Esempi di frasi includono "sum of Sales at least $2,000" (somma di Vendite di almeno 2.000 $) o "prices between $10 and $20" (prezzi tra 10 $ e 20 $).

- At least (Almeno)
- At most (Al massimo)
- Between (Tra)

### Limiti numerici (valori più alti o più bassi)

Puoi visualizzare rapidamente i valori superiori e inferiori di un campo con frasi come "top 10 cars sold last year" (10 auto migliori vendute l’anno scorso) o "bottom Region by average Profit" (peggior Regione per Profitto medio).

- Top (Più alto)
- Bottom (Più basso)

Chiedilo ai dati (Ask Data) supporta anche termini comuni che gli utenti tendono a utilizzare con i loro dati, ad esempio "low" (basso), "high" (alto), "lowest" (più basso) e "highest" (più alto). Con i campi basati sulla valuta, puoi utilizzare i sinonimi per questi termini, ad esempio "cheap" (economico) per basso ed "expensive" (costoso) per alto. Ad esempio, "show me the cheapest houses in Ballard" (visualizza le case più economiche a Ballard).

### Filtri categorici per i valori di testo

I filtri categorici consentono di restringere i dati fino ai valori di testo specifici a cui sei interessato. Di seguito sono riportati alcuni esempi di ogni tipo di filtro:

- Is: State is "Ohio" (lo Stato è "Ohio")
- Is not: State is not "Ohio" (lo Stato non è "Ohio")
- Starts with: State starts with "O" (lo Stato inizia con "O")
- Ends with: State ends with "O" (lo Stato termina con "O")
- Contains: State contains "O" (lo Stato contiene "O")
- Does not contain: State does not contain "hi" (lo Stato non contiene "hi")

### Filtraggio per tempo

Chiedilo ai dati (Ask Data) supporta il filtraggio per tempo con frasi come "Sales in the last 10 years" (Vendite negli ultimi 10 anni) o "Profit between 2012 and 2014" (Profitto tra il 2012 e il 2014). Inoltre, puoi utilizzare sinonimi delle frasi seguenti, ad esempio "starts in" (inizia in) al posto di "starting at" (inizia a).

- In (seguito dalla data specifica)
- Previous (Precedente)
- Last (Ultimo)
- Following (Seguente)
- Next (Successivo)
- Between (Tra)
- Starting at (Inizia a)
- Ending at (Termina a)

**Suggerimento:** puoi anche [confrontare le differenze nel tempo](https://help.tableau.com/current/pro/desktop/it-it/ask_data.htm#Compare) con i calcoli tabella.