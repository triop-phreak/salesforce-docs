---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d81758c4a35bd6841517f0a306598c2104b52949accbef3c32c687eecd023c08
title: Date personalizzate
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/dates_custom.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/dates_custom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 70ed763ec25882e7325305fb7d33187a65ef37a34b0eb64248c8914eeed08e40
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
    
    ![Interfaccia per la creazione di un filtro date personalizzato con opzioni di dettaglio per trimestri.](/tableau/current/it-it/public/desktop/it-it/Img/customdate1.png)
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

![Un grafico a linee della tendenza delle vendite dal 4 gennaio 2011 al 2 febbraio 2011.](/tableau/current/it-it/public/desktop/it-it/Img/month_day_year.png)