---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 05a34c9782dedeb5a135fb4ca286bc8594a9bd8b5424bf9bb8e90235cfe9a3ed
title: Azioni
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/actions.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/actions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d89fdeca1848cc7a1cd65cb550e5bbfb837ecae47952dfa70500c975fa5417ad
description: Add interactivity with filter, highlight, URL, parameter, and set actions that respond to user selections.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Azioni

Aggiungi contesto e interattività ai dati utilizzando le azioni. Gli utenti interagiscono con le visualizzazioni selezionando gli indicatori, passandovi sopra con il mouse oppure facendo clic su un menu delle informazioni. Le azioni configurate possono rispondere con la navigazione e le modifiche alla vista.

Ad esempio, in una dashboard che mostra le vendite di case per quartiere, le azioni possono mostrare le informazioni pertinenti per un quartiere selezionato. Quando si seleziona un quartiere in una sola vista, è possibile evidenziare una mappa, filtrare un elenco di case e aprire una pagina Web con i dati del censimento pertinenti. Per informazioni ed esempi correlati, consulta[Una guida approssimativa alle azioni della dashboard](https://public.tableau.com/en-us/s/blog/2015/06/rough-guide-dashboard-actions) sul blog pubblico di Tableau.

## Tipi di azione

Esistono diversi tipi di azioni, ciascuna con uno scopo diverso:

- **Filtra**. Utilizza i dati di una vista per filtrare i dati in un’altra.
- **Evidenzia**: Richiama l’attenzione sugli indicatori di interesse indebolendo tutti gli altri.
- **Vai all’URL**. Crea collegamenti ipertestuali a risorse esterne, come una pagina Web o un file.
- **Vai al foglio**. Semplifica la navigazione su altri fogli di lavoro, dashboard o storie nella stessa cartella di lavoro.
- **Modifica parametro**. Consenti agli utenti di modificare i valori del parametro tramite l’interazione diretta con gli indicatori in una vista.
- **Modifica valori di un insieme**. Consenti agli utenti di modificare i valori in un insieme tramite l’interazione diretta con gli indicatori in una vista.

## Ordine delle operazioni

Le azioni vengono eseguite da Tableau in un ordine specifico:

1. Parametro
2. Insieme
3. Filtro
4. Vai al foglio
5. Evidenzia
6. Vai all’URL

All'interno di ogni tipologia, le azioni vengono eseguite in ordine alfabetico. Ovvero, se ci sono due azioni di filtro, l’azione _“Questo è un filtro”_ viene eseguita prima di _“Un’azione di filtro”_.

## Altri articoli in questa sezione