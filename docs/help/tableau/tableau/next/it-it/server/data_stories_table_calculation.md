---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e2eae6cf68e67e0357594fac9e6079319d5af02a5e5bb1b8d5a94ecff6275707
title: Usare un Calcolo tabella in una Storia basata sui dati di Tableau
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/data_stories_table_calculation.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/data_stories_table_calculation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 727ec0bc715d885808b246460d35de7879f11d7ba973f19e63cd35c885df3ce8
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
      
    ![Il menu che si apre quando fai clic con il pulsante destro del mouse su un campo nella scheda Indicatori. Viene selezionato Calcolo rapido della tabella.](/tableau/next/it-it/server/it-it/Img/data_stories_quick_tablecalc.png)

1. Dopo aver creato il calcolo della tabella, trascinalo su Misure nel riquadro Dati e rinominalo.  
      
    ![Animazione del trascinamento del calcolo dallo spazio al riquadro Dati.](/tableau/next/it-it/server/it-it/Img/data_stories_tablecalc_1.gif)

1. Trascina la tua misura originale (ad es. Vendite) nello spazio Righe, quindi trascina il nuovo calcolo (ad es. Somma delle vendite) nella descrizione comando. La tua visualizzazione potrebbe rimanere la stessa, ma ora hai accesso alla nuova misura.  
      
    ![Animazione del trascinamento della misura sullo spazio.](/tableau/next/it-it/server/it-it/Img/data_stories_tablecalc_2.gif)

1. Vai alla dashboard e trascina l’oggetto Storia basata sui dati nella dashboard. Entrambe le misure vengono visualizzate durante la creazione della tua storia.