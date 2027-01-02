---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d4aacf27f81e59f99783ad2ecfc5ab82a8d22c9dfebb498caca63321e0c32016
title: Tipi di dati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/datafields_typesandroles_datatypes.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/datafields_typesandroles_datatypes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e05167c6f668c3923bc273c5aa2e10908b2fb844364a5d040ab6bd3ff78783ad
description: Understand and change field data types like integer, date, and string in Tableau.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Tipi di dati

Tutti i campi di un’origine dati hanno un tipo di dati. Il tipo di dati rispecchia il tipo di informazioni archiviate nel campo, ad esempio numeri interi (410), date (23/01/2025) e stringhe (“Belgio”). Il tipo di dati di un campo è identificato nel riquadro **Dati** da una delle icone riportate di seguito.

## Icone del tipo di dati in Tableau

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');border-left-style: solid;border-left-width: 1px;border-left-color: #000000;border-right-style: solid;border-right-width: 1px;border-right-color: #000000;border-top-style: solid;border-top-width: 1px;border-top-color: #000000;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: auto;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: auto;"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Icona</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Tipo di dati</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/it-it/Img/symbol_text.png" style="text-align: center;" alt="Valori testo oppure stringa."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valori testo (stringa)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/it-it/Img/symbol_date.png" style="text-align: center;" alt="Icona valori data."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valori data</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/it-it/Img/symbol_datetime.png" alt="Valori di tempo e data."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valori di tempo e data</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/it-it/Img/symbol_number.png" style="text-align: center;" alt="Valori numerici."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valori numerici (interi o decimali)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/it-it/Img/symbol_bool.png" style="text-align: center;" alt="Icona del valore booleano true."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valori booleani (solo relazionali)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/it-it/Img/geoicon.png" style="text-align: center;" alt="Icona del globo che indica l’applicazione del ruolo geografico al campo."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valori geografici (utilizzati con le mappe)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/it-it/Img/symbol_imagerole.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ruolo immagini (utilizzato con URL di collegamento immagini)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/it-it/Img/Schema_Viewer_Group_Cluster_Discrete_25x20.png" style="width: 25;height: 20;" alt="Icona cluster del gruppo Viewer schema."></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Gruppo cluster (utilizzato con <a href="https://help.tableau.com/current/public/desktop/it-it/clustering.htm" target="_blank" class="xref">Trovare cluster nei dati</a>)</td></tr></tbody></table>

Puoi modificare il tipo di dati per un campo nella pagina **Origine dati** o nel riquadro **Dati**.

## Modificare il tipo di dati di un campo nella pagina Origine dati

A volte Tableau interpreta erroneamente il tipo di dati di un campo. Ad esempio, Tableau potrebbe interpretare un campo che contiene date come un tipo di dati con numeri interi, piuttosto che come un tipo di dati con data.

Puoi modificare il tipo di dati per un campo che fa parte dell’origine dati originale (invece di un campo calcolato creato in Tableau) nella pagina **Origine dati**.

1. Fai clic sull’icona del tipo di dati per il campo (come mostrato nella tabella precedente).
2. Scegli un nuovo tipo di dati dall’elenco a discesa:
    
    ![Elenco a discesa dei tipi di dati con opzioni Stringa e Predefinito selezionate.](/tableau/current/it-it/public/desktop/it-it/Img/datatype0.png)

**Suggerimento**: modifica i tipi di dati prima di creare un’estrazione. In caso contrario, i dati potrebbero non essere precisi. Se, ad esempio, un campo in virgola mobile nell’origine dati originale viene interpretato come numero intero da Tableau e crei l’estrazione prima di modificare il tipo di dati del campo, la precisione del campo in virgola mobile risultante in Tableau sarà parzialmente troncata.

Per informazioni sulla modifica dei tipi di dati nella pagina Origine dati, consulta [Pagina Origine dati](https://help.tableau.com/current/public/desktop/it-it/environment_datasource_page.htm).

## Modificare il tipo di dati di un campo nel riquadro Dati

Per modificare il tipo di dati di un campo nel riquadro Dati, fai clic sull’icona a sinistra del nome del campo, quindi scegli un nuovo tipo di dati dall’elenco a discesa.

![Un menu a discesa visualizza i tipi di dati per un campo, con il tipo Stringa selezionato.](/tableau/current/it-it/public/desktop/it-it/Img/datatype2.png)

## Modificare il tipo di dati di un campo nella vista

Per modificare il tipo di dati di un campo in una vista, fai clic con il pulsante destro del mouse (Ctrl+clic su Mac) sul campo nel riquadro Dati, seleziona Modifica tipo di dati e quindi seleziona il tipo di dati appropriato dall’elenco a discesa.

![Menu a discesa con l’opzione Modifica tipo di dati selezionata e le opzioni secondarie Stringa e Predefinito selezionate.](/tableau/current/it-it/public/desktop/it-it/Img/datatype1.png)

**Nota:** talvolta i dati del database sono più precisi di quanto Tableau riesca a modellare. Quando aggiungi questi valori alla vista, nell’angolo destro della barra di stato viene visualizzato un avviso di precisione. Consulta [Informazioni sulla barra di stato](https://help.tableau.com/current/public/desktop/it-it/environment_workspace.htm#StatusBar).

## Tipi di dati misti in dati da file

La maggior parte delle colonne in un file di Microsoft Excel, Microsoft Access o CSV (valore separato da virgole) contiene valori che sono tutti dello stesso tipo di dati (booleani, date, numeri o testo). Quando esegui la connessione al file, Tableau crea un campo nell’area appropriata del riquadro Dati per ogni colonna. Le date e i valori di testo sono le dimensioni e i numeri sono misurazioni.

I file a cui esegui la connessione potrebbero tuttavia includere colonne con un insieme di tipi di dati, ad esempio numeri e testo oppure numeri e date. Quando esegui la connessione al file, la colonna a valore misto viene mappata su un campo con un unico tipo di dati in Tableau. Pertanto, una colonna che contiene numeri e date può essere mappata come tipo di dati con numeri (rendendola una misurazione) o come tipo di dati con data (nel qual caso Tableau la tratta come dimensione).

Tableau determina come mappare colonne a valore misto in tipi di dati in base ai tipi di dati delle prime 10.000 righe di un’origine dati Excel e delle prime 1.024 righe di un’origine dati CSV. Ad esempio, se la maggior parte delle prime 10.000 righe sono valori di testo, l’intera colonna viene mappata in modo da utilizzare il tipo di dati con testo.

**Nota:** anche le celle vuote creano inoltre colonne a valore misto in quanto la loro formattazione è diversa da testo, date o numeri.

Quando Tableau determina un tipo di dati per ogni campo, se i valori in un campo non corrispondono a quel tipo di dati, Tableau gestisce il campo in uno dei diversi modi, a seconda del tipo di dati. Ad esempio, a volte Tableau popola i campi con valori NULL, come mostrato nella tabella seguente:

| Tipo di dati mappato | Trattamento di altri tipi di dati nel campo. |
| --- | --- |
| Testo | Le date e i numeri vengono considerati come testo. Non vengono creati valori NULL. |
| Date | Il testo è trattato come valore NULL. Un numero viene trattato come giorno in ordine numerico dal 1/1/1900. |
| Numeri | Il testo è trattato come valore NULL. Una data è considerata come il numero di giorni dal 1/1/1900. |
| Booleano | Testo, date e numeri sono trattati come NULL. |

Se l’utilizzo di campi basati su colonne a valore misto comporta difficoltà nell’analisi dei dati, puoi effettuare una delle seguenti operazioni:

- Formatta le celle vuote nell’origine dati sottostante in modo che corrispondano al tipo di dati della colonna.
- Crea una nuova colonna che non contenga i valori misti.