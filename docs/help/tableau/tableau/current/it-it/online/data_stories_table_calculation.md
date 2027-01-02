---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2ab329688164c0f14a11fa692c37f30e4bbc9a19416496b8e0a4456746dc31ff
title: Usare un Calcolo tabella in una Storia basata sui dati di Tableau
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/data_stories_table_calculation.md
canonical_url: https://help.tableau.com/current/online/it-it/data_stories_table_calculation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c0b3b316cd84c85b33cf18bccac9d4ba2de68eb3b072d995c12de41dcaedae4d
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
      
    ![Il menu che si apre quando fai clic con il pulsante destro del mouse su un campo nella scheda Indicatori. Viene selezionato Calcolo rapido della tabella.](/tableau/current/it-it/online/it-it/Img/data_stories_quick_tablecalc.png)

1. Dopo aver creato il calcolo della tabella, trascinalo su Misure nel riquadro Dati e rinominalo.  
      
    ![Animazione del trascinamento del calcolo dallo spazio al riquadro Dati.](/tableau/current/it-it/online/it-it/Img/data_stories_tablecalc_1.gif)

1. Trascina la tua misura originale (ad es. Vendite) nello spazio Righe, quindi trascina il nuovo calcolo (ad es. Somma delle vendite) nella descrizione comando. La tua visualizzazione potrebbe rimanere la stessa, ma ora hai accesso alla nuova misura.  
      
    ![Animazione del trascinamento della misura sullo spazio.](/tableau/current/it-it/online/it-it/Img/data_stories_tablecalc_2.gif)

1. Vai alla dashboard e trascina l’oggetto Storia basata sui dati nella dashboard. Entrambe le misure vengono visualizzate durante la creazione della tua storia.