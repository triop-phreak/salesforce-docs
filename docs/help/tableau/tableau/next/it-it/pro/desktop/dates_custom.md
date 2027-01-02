---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 178ab76a7a4bbb072a98c7cf318f831398f2ce9833cb203c511d65d657644a20
title: Date personalizzate
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/pro/desktop/dates_custom.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/it-it/dates_custom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1fa5f4738e73d0ed9bbd18cbb098c2159441f4ab54240698a934a8dcb3f55235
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
    
    ![Interfaccia per la creazione di un filtro date personalizzato con opzioni di dettaglio per trimestri.](/tableau/next/it-it/pro/desktop/it-it/Img/customdate1.png)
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

![Un grafico a linee della tendenza delle vendite dal 4 gennaio 2011 al 2 febbraio 2011.](/tableau/next/it-it/pro/desktop/it-it/Img/month_day_year.png)