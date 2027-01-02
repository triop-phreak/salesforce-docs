---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5ea6a3564575856b7fcc9a549c41271f924c2d3b256381f5962500ab6a138f79
title: Date e orari
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/pro/desktop/dates.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/it-it/dates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a30bc01384091c40954a566a0182460c9bbe1c211df483227bf2a8265f1305f7
description: Understand how Tableau handles dates and times in relational versus cube data sources.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Date e orari

La gestione delle date in Tableau varia a seconda che si utilizzi di un’origine dati relazionale o il cubo (multidimensionale). In questa sezione vengono illustrate le differenze.

## Date in origini dati relazionali

Per le origini dati relazionali, data e ora sono dimensioni e vengono identificate dall’icona data ![Icona valori data.](/tableau/next/it-it/pro/desktop/it-it/Img/symbol_date.png) oppure data/ora ![Valori di data e ora.](/tableau/next/it-it/pro/desktop/it-it/Img/symbol_datetime.png). Di seguito vengono indicate a titolo di esempio le dimensioni Data ordine e Data di spedizione di un’origine dati Excel.

![Riquadro Dati con due campi evidenziati nella tabella degli ordini: Data ordine e Data di spedizione.](/tableau/next/it-it/pro/desktop/it-it/Img/dates_2.png)

Quando inserisci una data relazionale in uno spazio, il nome del campo viene modificato automaticamente in base al livello di data predefinito. Tableau definisce il livello di data predefinito come livello in cui sono presenti più istanze. Ad esempio, se il campo data include più anni, il livello predefinito è anno. Tuttavia, se il campo data contiene dati solo per un anno ma include più mesi, il livello predefinito è mese.

Se non desideri che Tableau selezioni automaticamente un livello data e preferisci un campo continuo, fai clic con il pulsante destro del mouse (Ctrl+clic su Mac) sul campo nel riquadro Dati e seleziona Converti in continuo. La dimensione diventerà quindi verde nel riquadro Dati. Quando utilizzerai tale dimensione in una vista, sarà continua. Puoi tornare indietro selezionando Converti in distinto dal menu contestuale del campo nel riquadro Dati. Puoi inoltre convertire in continuo un campo nella vista mentre è su uno spazio selezionando Continuo nel rispettivo menu contestuale (visibile quando fai clic con il pulsante destro del mouse (Ctrl+clic su Mac) sul campo). Il campo sullo spazio diventa verde, ma il campo nel riquadro Dati è ancora distinto.

## Date in origini dati (multidimensionali) del cubo

In Tableau Desktop, le origini dati cubo (multidimensionali) sono supportate solo per Windows.

Per le origini dati cubo, le dimensioni delle date sono generalmente organizzate in gerarchie contenenti livelli quali anno, trimestre e mese. Per alcune origini dati multidimensionali è inoltre abilitata la funzionalità di Business Intelligence per le gerarchie temporali, che rende possibile esplorare i livelli di dati in diversi modi ad esempio Mese per trimestre, Fine settimana e così via. Questi livelli sono rappresentati come attributi della gerarchia. Le gerarchie e gli attributi vengono definiti quando il cubo viene creato e non puoi modificarli in Tableau. Ad esempio, di seguito è illustrata la dimensione Anno di un’origine dati Oracle Essbase.

![Menu Dimensioni con le opzioni Scenario, Mercato, Prodotto e Anno.](/tableau/next/it-it/pro/desktop/it-it/Img/dates_1.png)

Quando inserisci una data multidimensionale su uno spazio, il campo viene considerato come qualsiasi altra dimensione. Ad esempio, puoi eseguire il drill-down, il drill-up e così via.

## Altri articoli in questa sezione