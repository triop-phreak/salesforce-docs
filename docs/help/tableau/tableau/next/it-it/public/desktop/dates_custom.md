---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f692dd6e8d8ec6eac14751acb784bcc3200550ae17872ccbe8fb2e8c5ce0a320
title: Date personalizzate
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/public/desktop/dates_custom.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/it-it/dates_custom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 24d498d30036bd26777f8f3b19077fa4c85a791c03346ff60ce7081f7ac7e2a0
description: Create custom dates using DATEPART or DATETRUNC to work at a specific date level.
products:
  - Tableau Desktop
  - Tableau Public
---
[Passa al contenuto principale](#main-content)

# Date personalizzate

Le date personalizzate sono utili se utilizzi sempre una data a un livello specifico oppure se desideri creare calcoli che si basano su una data in partizioni o troncata.

Puoi creare una data personalizzata nel riquadro Dati o scrivendo un calcolo con le funzioni `DATEPART` o `DATETRUNC`.

1. Fai clic con il pulsante destro del mouse (Ctrl+clic su Mac) sul campo data nel riquadro Dati e seleziona Crea > Crea data personalizzata.
2. Dall’elenco Dettagli seleziona il livello desiderato.
3. Specifica se desideri che la data personalizzata sia distinta (Parti data) o continua (Valore della data).
    
    ![Interfaccia per la creazione di un filtro date personalizzato con opzioni di dettaglio per trimestri.](/tableau/next/it-it/public/desktop/it-it/Img/customdate1.png)
4. Facoltativo: inserisci un nome personalizzato per il campo.
5. Al termine, fai clic su OK.

Le date personalizzate create in questo modo vengono visualizzate come nuovi campi nel riquadro Dati.

## Esempio - Formato delle intestazioni colonna come Mese, Giorno, Anno

Questo esempio utilizza l’origine dati di Esempio - Supermercato.

1. Trascina \[Data ordine\] su Colonne.
2. Trascina Vendite su Righe.
3. Fai clic con il pulsante destro del mouse su \[Data ordine\] nello spazio Colonne e seleziona Altro > Personalizza.
4. Nella finestra di dialogo Personalizza data, seleziona Mese/Giorno/Anno dall’elenco a discesa Dettaglio.

La vista presenta ora le intestazioni di colonna nel formato corretto:

![Un grafico a linee della tendenza delle vendite dal 4 gennaio 2011 al 2 febbraio 2011.](/tableau/next/it-it/public/desktop/it-it/Img/month_day_year.png)