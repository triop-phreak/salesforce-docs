---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eff228ed6d5376ca2208ffc5cd379878ea2954d964a770b016a43b863e300128
title: Creare un grafico a torta
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/buildexamples_pie.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/buildexamples_pie.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 606489fc30ee632ea44ec1a847295df5cb02ecc5e9a21442ca524963e2f12b48
description: Build a pie chart to show proportions of a whole using a small number of slices.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Creare un grafico a torta

Usa i grafici a torta per mostrare le proporzioni di un intero. La procedura consigliata prevede l’utilizzo solo di grafici a torta con un numero limitato di sezioni.

Gli elementi fondamentali per la creazione di un grafico a torta sono i seguenti:

- **Tipo di indicatore**: Torta
- **Colore**: Dimensione.
    - Ogni elemento della dimensione è rappresentato come fetta o spicchio della torta. Prova a utilizzare una dimensione con non più di 5 valori univoci.
- **Angolo**: Misura. La proprietà **Angolo** appare nella scheda Indicatori quando il tipo di indicatore è impostato su Torta.

Per creare una vista di grafico a torta che mostra il modo in cui le diverse categorie di prodotti contribuiscono al profitto totale, procedi nel seguente modo:

1. Connettiti all’origine dati Esempio - Supermercato. Se necessario, puoi scaricarla dalla [pagina dei dati di esempio di Tableau Public](https://public.tableau.com/app/learn/sample-data).
2. Trascina la misura Profitto su Colonne e la dimensione Categoria su Righe.

Tableau aggrega la misura Vendite come somma. Per impostazione predefinita, Tableau visualizza un grafico a barre.

![Grafico a barre del profitto per categoria](/tableau/current/it-it/pro/desktop/it-it/Img/pie_1_10.0.png)5. Fai clic su Mostra sulla barra degli strumenti, quindi seleziona il tipo di grafico a torta. I grafici a torta richiedono almeno una dimensione e una o due misure. I campi aggregati, come Rapporto profitto, non contribuiscono a tali requisiti.

![Menu Mostra con più tipi di grafici](/tableau/current/it-it/pro/desktop/it-it/Img/pie_2.png)

Dopo aver fatto clic sull’icona della torta in Mostra succedono tre cose:

- Il tipo di indicatore cambia in **Torta**.
- La misura **Quantità** inserita nello spazio **Colonne**, che è stato aggregato come SUM, viene spostata nelle proprietà **Dimensione** e **Angolo** nella scheda Indicatori.
- La dimensione **Categoria** inserita nello spazio **Righe** viene spostata nella proprietà **Colore** nella scheda Indicatori.

![Grafico a torta](/tableau/current/it-it/pro/desktop/it-it/Img/pie_3_10.0.png)

Il risultato è una torta piuttosto piccola. Per ingrandire il grafico:

1. Apri il menu Adatta nella barra degli strumenti, quindi seleziona Vista completa.
2. Fai clic sulla proprietà **Dimensione** sulla scheda Indicatori e trascina il dispositivo di scorrimento finché la dimensione del grafico a torta non è quella desiderata.

12. Puoi aggiungere etichette trascinando la dimensione Categoria dal riquadro Dati su Etichetta nella scheda Indicatori.

![Grafico a torta con etichette per la sottocategoria](/tableau/current/it-it/pro/desktop/it-it/Img/pie_4.png)

**Nota:** i grafici a torta possono essere utilizzati anche come tipo di indicatore in una vista. Per maggiori informazioni, vedi [Indicatore a torta](https://help.tableau.com/current/pro/desktop/it-it/viewparts_marks_marktypes.htm#PieMark).