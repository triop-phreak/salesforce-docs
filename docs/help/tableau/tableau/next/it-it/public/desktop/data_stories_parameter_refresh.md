---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f521b1f1b4e030f32bafb376a4bb6f21b3f6e17421b24978a8354942bca36a2d
title: Aggiorna i parametri in una Storia basata sui dati di Tableau
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/public/desktop/data_stories_parameter_refresh.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/it-it/data_stories_parameter_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 01aa9725a0275bca1b7e40de6baec155974023b2c1b7721c950c4521413edf1d
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Aggiorna i parametri in una Storia basata sui dati di Tableau

**Modifiche importanti della funzionalità Storie basate sui dati di Tableau**

La funzionalità Storie basate sui dati di Tableau è stata ritirata in Tableau Desktop, Tableau Cloud e Tableau Server nel gennaio 2025 (2025.1). Con i progressi nelle tecnologie di elaborazione del linguaggio naturale, stiamo sviluppando un’interfaccia migliorata che renderà più semplice porre domande sui dati e rimanere aggiornato sulle modifiche. Per maggiori informazioni, consulta [Come Tableau Pulse basato su Tableau AI sta ridefinendo l’esperienza dei dati](https://www.tableau.com/it-it/blog/tableau-pulse-and-tableau-ai).

Se hai aggiunto un parametro alla dashboard e stai utilizzando le Storie basate sui dati, noterai che facendo clic sul parametro si aggiorna la visualizzazione, ma non la storia. Ciò accade perché il parametro non aggiorna i dati sottostanti come fa un filtro.

Per aggiornare la tua Storia basata sui dati di Tableau con i dati dei parametri, aggiungi un pulsante "aggiorna" alla dashboard che aggiorna la tua storia per allinearla al tuo parametro.

1. Creare un nuovo foglio nella cartella di lavoro.
2. Crea un Campo calcolato nel nuovo foglio con le seguenti informazioni:

> > Nome: Aggiorna
> > 
> > Contenuti: "aggiorna"

![Un campo calcolato denominato "Aggiorna" e contenente la parola "aggiorna".](/tableau/next/it-it/public/desktop/it-it/Img/data_stories_parameter_calcfield.png)

1. Fai clic su OK, quindi trascina il nuovo campo calcolato (Aggiorna) sul nuovo foglio.
2. Fai clic con il pulsante destro sul campo e poi fai clic su Mostra intestazione per nascondere l’intestazione.

![Il menu aperto per Aggiorna con "Mostra intestazione" selezionato.](/tableau/next/it-it/public/desktop/it-it/Img/data_stories_parameter_showheader.png)

1. Scegli una forma per il tuo pulsante.

![Il menu aperto per il Segna con quadrato selezionato.](/tableau/next/it-it/public/desktop/it-it/Img/data_stories_parameter_shape.png)

1. Torna alla dashboard e trascina il foglio contenente il pulsante di aggiornamento sulla dashboard accanto al parametro.
2. Passa il mouse sopra il pulsante, seleziona Altre opzioni e fai clic su Titolo per nascondere il titolo.
3. Passa il mouse sopra il pulsante e fai clic su Usa come filtro.

![L’oggetto viene selezionato, si fa clic sull’icona del filtro e si seleziona "Usa come filtro".](/tableau/next/it-it/public/desktop/it-it/Img/data_stories_parameter_refreshfilter.png)

1. Regola il tuo parametro e quindi fai clic sul nuovo pulsante di aggiornamento. Il pulsante aggiorna la tua storia per allinearla al parametro.