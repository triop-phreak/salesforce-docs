---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ad7badd815977ea887e1b49bfa5c3f12329e45d38be273ae353da47a658e6b9f
title: "Configurare le impostazioni delle Storie basate sui dati di Tableau: Visualizza"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/data_stories_display.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/data_stories_display.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2375570288d628f749967e6d61573f48091f4f0bb696143e292bc7ad96cc41a5
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Configurare le impostazioni delle Storie basate sui dati di Tableau: Visualizza

**Modifiche importanti della funzionalità Storie basate sui dati di Tableau**

La funzionalità Storie basate sui dati di Tableau è stata ritirata in Tableau Desktop, Tableau Cloud e Tableau Server nel gennaio 2025 (2025.1). Con i progressi nelle tecnologie di elaborazione del linguaggio naturale, stiamo sviluppando un’interfaccia migliorata che renderà più semplice porre domande sui dati e rimanere aggiornato sulle modifiche. Per maggiori informazioni, consulta [Come Tableau Pulse basato su Tableau AI sta ridefinendo l’esperienza dei dati](https://www.tableau.com/it-it/blog/tableau-pulse-and-tableau-ai).

Puoi configurare la modalità di visualizzazione del testo nella tua Storia basata sui dati di Tableau, come il colore e la dimensione dei caratteri. Puoi anche scegliere se la tua storia utilizza elenchi puntati o paragrafi.

## Configurare la visualizzazione per la tua storia

1. [Aggiungere una storia basata sui dati a una dashboard](https://help.tableau.com/current/public/desktop/it-it/data_stories_create.htm).
2. Dalla dashboard, fai clic sull’icona Impostazioni nell’angolo in alto a sinistra dell’oggetto Storia basata sui dati.
3. Nella finestra di dialogo Storia basata sui dati fai clic sulla scheda Visualizzazione.
4. Scegli se vuoi che la struttura della tua storia sia a Punti elenco o a Paragrafi .
5. Scegli la Dimensione dei caratteri.
6. Scegli i colori per rappresentare i cambiamenti positivi e negativi (disponibili per le storie continue).
7. Scegli se utilizzare l’Ordinamento dinamico.
8. Scegli se utilizzare una Vista condensata.
9. Fai clic su Salva.

## Comprendere quando utilizzare le impostazioni di visualizzazione della storia

Per usare il colore, la tua storia deve essere continua. Quando si utilizza il colore, è possibile scegliere fra i colori della tavolozza per rappresentare i cambiamenti positivi e quelli negativi. Affinché la tua storia sappia se un cambiamento è positivo o negativo, devi assegnare un significato ai valori più grandi nella scheda Caratteristiche. Per maggiori informazioni, consulta [Configurare le impostazioni della Storia basata sui dati di Tableau. Caratteristiche](https://help.tableau.com/current/public/desktop/it-it/data_stories_characteristics.htm). Dopo aver configurato la visualizzazione, gli stili e i colori vengono applicati alla storia in base alle soglie per l’analisi della linea di tendenza o del segmento.

Se attivi l’Ordinamento dinamico, le informazioni dettagliate per le misure in una storia vengono ordinate dinamicamente dal valore medio migliore a quello peggiore. Se hai già un ordine che desideri mantenere, disattiva l’Ordinamento dinamico.

Se attivi la Vista condensata, lo spazio aggiuntivo viene rimosso dalla tua storia. Ciò è utile se non si dispone di molto spazio aggiuntivo nella dashboard o quando sono presenti più oggetti Storia basata sui dati in una dashboard.