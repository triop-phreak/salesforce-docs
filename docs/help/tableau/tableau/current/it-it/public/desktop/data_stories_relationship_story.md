---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1194eb10be019858d1b42e8d9cd10695399c6efb33012404990de183bbd7c28a
title: Crea relazioni di misura personalizzate nella tua storia basata sui dati di Tableau
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/data_stories_relationship_story.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/data_stories_relationship_story.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 55223b0b77d2b38d906bcf31ca0266803f62d6f1b33350b6bd1d2897839da851
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Crea relazioni di misura personalizzate nella tua storia basata sui dati di Tableau

**Modifiche importanti della funzionalità Storie basate sui dati di Tableau**

La funzionalità Storie basate sui dati di Tableau è stata ritirata in Tableau Desktop, Tableau Cloud e Tableau Server nel gennaio 2025 (2025.1). Con i progressi nelle tecnologie di elaborazione del linguaggio naturale, stiamo sviluppando un’interfaccia migliorata che renderà più semplice porre domande sui dati e rimanere aggiornato sulle modifiche. Per maggiori informazioni, consulta [Come Tableau Pulse basato su Tableau AI sta ridefinendo l’esperienza dei dati](https://www.tableau.com/it-it/blog/tableau-pulse-and-tableau-ai).

Nella tua Storia basata sui dati di Tableau puoi creare una relazione per vedere il confronto tra i dati e un altro insieme di dati. Per costruire una storia basata su una relazione, devi avere almeno due misure e una dimensione. I dati che desideri confrontare sono spesso raggruppati in una colonna di dati denominata "Anno" o "Mese", con valori come "2022" o "Marzo".

Puoi [creare un campo calcolato semplice](https://help.tableau.com/current/pro/desktop/it-it/calculations_calculatedfields_formulas.htm) per separare "2022" da "2021" (o marzo da febbraio), in modo da poter confrontare i due periodi di tempo in una storia basata su una relazione.  
  

1. Inizia dal foglio che desideri utilizzare nella tua Storia basata sui dati.
2. Fai clic su Analisi e seleziona Crea un campo calcolato .
3. Crea un campo calcolato come "Periodo corrente".  
      
    ![Un campo calcolato con la didascalia: If DATETRUNC ('year', \[Anno\])= {MAX(DATETRUNC('year', \[Anno\]))} THEN \[Numero di record\] END](Img/data_stories_calcfield_current.png)

> [!TIP]
> 
> **Suggerimento:** segui la struttura del campo calcolato mostrato qui, ma sostituisci i tuoi nomi di dimensioni o misure (testo arancione).  

1. Crea un campo calcolato come "Periodo precedente".  
      
    ![Un campo calcolato con la didascalia: If DATETRUNC ('year', \[Anno\])= DATEADD('year', -1, {MAX(DATETRUNC('year', \[Anno\]))}) THEN \[Numero di record\] END](Img/data_stories_calcfield_previous.png)

1. Trascina le nuove misure sull’indicatore di dettaglio .
2. Dalla dashboard, fai clic sulla storia e aggiungi le due nuove misure nella tua storia basata sui dati .  
      
    ![Finestra di dialogo Storia basata sui dati aperta nella scheda Campo con le dimensioni e le misure disponibili.](/tableau/current/it-it/public/desktop/it-it/Img/data_stories_calcfield_addnew.png)

1. Dalla dashboard, fai clic sull’icona Impostazioni nell’angolo in alto a sinistra dell’oggetto Storia basata sui dati.
2. Nella finestra di dialogo Storia basata sui dati fai clic sulla scheda Relazioni.
3. Crea una storia basata sulla relazione con le due misure personalizzate.  
      
    ![La finestra di dialogo delle impostazioni di Storia basata sui dati si apre sulla scheda Relazioni. È selezionata la casella Periodo corrente/più recente rispetto a periodo precedente. Le relative misure sono SUM(Periodo precedente) e SUM(Periodo corrente).](/tableau/current/it-it/public/desktop/it-it/Img/data_stories_set_relationship.png)

1. Fai clic su Salva.

La tua storia ora scrive frasi che confrontano le misure personalizzate.