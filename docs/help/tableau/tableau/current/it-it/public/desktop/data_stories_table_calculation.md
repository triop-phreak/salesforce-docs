---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 337d7f78361735c4e7adedc2775db7c8bef448c5b7f14fffeb19b60c59e143f5
title: Usare un Calcolo tabella in una Storia basata sui dati di Tableau
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/data_stories_table_calculation.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/data_stories_table_calculation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e7367123240967fa81e02cb10ca78388e0bea4de02db5d84fc51dd15f8f093fb
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Usare un Calcolo tabella in una Storia basata sui dati di Tableau

**Modifiche importanti della funzionalità Storie basate sui dati di Tableau**

La funzionalità Storie basate sui dati di Tableau è stata ritirata in Tableau Desktop, Tableau Cloud e Tableau Server nel gennaio 2025 (2025.1). Con i progressi nelle tecnologie di elaborazione del linguaggio naturale, stiamo sviluppando un’interfaccia migliorata che renderà più semplice porre domande sui dati e rimanere aggiornato sulle modifiche. Per maggiori informazioni, consulta [Come Tableau Pulse basato su Tableau AI sta ridefinendo l’esperienza dei dati](https://www.tableau.com/it-it/blog/tableau-pulse-and-tableau-ai).

Puoi utilizzare un calcolo tabella come misura in una Storia basata sui dati di Tableau oltre alla misura utilizzata per creare il calcolo tabella.

1. Dalla scheda Indicatori, fai clic sul lato destro del campo per aprire un menu, quindi fai clic su Calcolo rapido della tabella.  
      
    ![Il menu che si apre quando fai clic con il pulsante destro del mouse su un campo nella scheda Indicatori. Viene selezionato Calcolo rapido della tabella.](/tableau/current/it-it/public/desktop/it-it/Img/data_stories_quick_tablecalc.png)

1. Dopo aver creato il calcolo della tabella, trascinalo su Misure nel riquadro Dati e rinominalo.  
      
    ![Animazione del trascinamento del calcolo dallo spazio al riquadro Dati.](/tableau/current/it-it/public/desktop/it-it/Img/data_stories_tablecalc_1.gif)

1. Trascina la tua misura originale (ad es. Vendite) nello spazio Righe, quindi trascina il nuovo calcolo (ad es. Somma delle vendite) nella descrizione comando. La tua visualizzazione potrebbe rimanere la stessa, ma ora hai accesso alla nuova misura.  
      
    ![Animazione del trascinamento della misura sullo spazio.](/tableau/current/it-it/public/desktop/it-it/Img/data_stories_tablecalc_2.gif)

1. Vai alla dashboard e trascina l’oggetto Storia basata sui dati nella dashboard. Entrambe le misure vengono visualizzate durante la creazione della tua storia.