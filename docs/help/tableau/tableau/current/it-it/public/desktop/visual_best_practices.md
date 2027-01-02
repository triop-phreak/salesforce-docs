---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 04d228234dd78bd9cfbd987224c108a2aec7be37801b3b3834a0e1779bdb7d36
title: Procedure consigliate visive
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/visual_best_practices.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/visual_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7add4439c20a58689bb8fa431c53659f73acc89ab02a9ad11c9af18307858296
description: Apply visual best practices for fonts, colors, and layout in Tableau.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Procedure consigliate visive

I caratteri, i colori, l’ombreggiatura, l’allineamento, i bordi e le linee della griglia sono parti importanti dell’analisi e della storia che racconti. I prodotti di Tableau sono stati progettati in modo da poter creare visualizzazioni accattivanti che utilizzano le best practice visive per impostazione predefinita e che ti consentono, se lo desideri, di non pensare a particolari quali caratteri o colori.

Se desideri procedere alla personalizzazione, puoi controllare l’aspetto di tutti gli elementi visualizzati in un foglio di lavoro. Questo articolo illustra i suggerimenti e le best practice visive consigliate da tenere presenti durante la personalizzazione: da un flusso di lavoro ideale a come sfruttare al massimo le informazioni.

## Formattare il contenuto da più grande a più piccolo

Quando modifichi l’aspetto del lavoro, utilizza un workflow da più grande a più piccolo. Inizia con i caratteri e i titoli a livello di cartella di lavoro, quindi passa al livello del foglio di lavoro. Salva la formattazione delle singole parti di una vista come ultima cosa. Una cartella di lavoro è il contenitore più grande possibile per le modifiche alla formattazione; apportare modifiche iniziando dal livello della cartella di lavoro ti consente di risparmiare tempo.

![Percorso di formattazione dalla barra degli strumenti di navigazione al menu della cartella di lavoro.](/tableau/current/it-it/public/desktop/it-it/Img/format_workbook1.png)

Per maggiori informazioni, consulta [Formattare a livello di cartella di lavoro](https://help.tableau.com/current/public/desktop/it-it/formatting_workbook.htm), [Formattare a livello di foglio di lavoro](https://help.tableau.com/current/public/desktop/it-it/formatting_worksheet.htm) e [Formattare testo e numeri](https://help.tableau.com/current/public/desktop/it-it/formatting_specific.htm).

## Modificare il colore per un motivo specifico

Se desideri modificare i colori utilizzati dalla visualizzazione, Tableau ti semplifica la vita: è sufficiente fare clic sulla scheda Colore, quindi su Modifica colori. Supponi, ad esempio, di voler evidenziare una chiave di ricerca. Puoi utilizzare colori neutri con un unico colore brillante per mettere in evidenza gli elementi a cui vuoi che i tuoi utenti prestino attenzione. Se desideri integrare il marchio della tua azienda, puoi creare una palette personalizzata. Per i passaggi, consulta [Creare tavolozze personalizzate](https://help.tableau.com/current/public/desktop/it-it/formatting_create_custom_colors.htm).

Quando modifichi i colori, tieni presente le seguenti procedure consigliate.

#### Campi distinti e tavolozze categoriche

I campi distinti sono quelli in cui i valori del campo sono univoci. Un esempio è costituito dai nomi dei clienti. Tableau associa automaticamente i campi distinti alle tavolozze _categoriche_, che contengono colori progettati per essere distinti tra loro integrandosi però uniformemente all’interno della visualizzazione.

![La finestra Modifica colori consente di selezionare gli elementi dati e di applicare una tavolozza. È selezionato il colore viola.](/tableau/current/it-it/public/desktop/it-it/Img/color4.png)

#### Modificare i colori per singoli campi

Dopo aver selezionato una tavolozza categoriale, puoi modificare manualmente i colori associati a campi specifici.

1. Nella finestra di dialogo Modifica colori, fai doppio clic (CTRL+clic su Mac) su uno qualsiasi dei campi nel riquadro Seleziona elemento dati.
2. Verrà aperta la tavolozza per il tuo sistema operativo, che ti consente di definire un nuovo colore per l’elemento selezionato.

#### Campi continui e tavolozze quantitative

Con i campi continui, i valori del campo fanno parte di un insieme (ad esempio, le vendite nel tempo). Tableau associa automaticamente questi campi con tavolozze _quantitative_, dove i colori si trovano lungo un continuum o una gamma. Se i valori del campo sono positivi, utilizza una singola gamma di colori:

![L’elemento della legenda Somma delle vendite mostra una gamma di colori blu che va dal blu chiaro, nella fascia bassa, a partire da 545 $, al blu scuro, nella fascia alta, fino a 105.643 $.](/tableau/current/it-it/public/desktop/it-it/Img/color5.png)

Se sono presenti valori positivi e negativi, scegli una gamma di due colori:

![Modifica i colori per la finestra Misura profitto con una tavolozza automatica selezionata.](/tableau/current/it-it/public/desktop/it-it/Img/color6.png)

## Limitare i colori

Il colore utilizzato correttamente può migliorare l’analisi. Troppi colori possono creare un sovraccarico visivo per gli utenti e ostacolare l’analisi. Nella vista riportata di seguito, le barre impilate rappresentano gli abbonamenti per il telefono cellulare e la linea di tendenza rappresenta l’utilizzo di Internet nel tempo. Nella prima immagine, gli anni si trovano nello spazio Colori. Osserva com’è difficile distinguere la linea di tendenza tra tutti i colori e com’è semplice riconoscere la linea di tendenza nella seconda immagine, dove sono presenti solo due colori.

![La dashboard contiene troppi valori per i colori.](/tableau/current/it-it/public/desktop/it-it/Img/dashboard_best_practice2.gif)  
Fai clic sull’immagine per riprodurla.

## Usare font che ottimizzano la leggibilità online  

I caratteri tipografici di Tableau sono stati progettati per essere adattati alle visualizzazioni dei dati e sono ottimizzati per la leggibilità con dimensioni ridotte. Vengono utilizzati dalle visualizzazioni di Tableau per impostazione predefinita.

![Menu che mostra i diversi caratteri disponibili per la selezione nel menu Carattere, con la famiglia di caratteri di Tableau evidenziata.](/tableau/current/it-it/public/desktop/it-it/Img/format_font_best_practices.png)

Se devi utilizzare un carattere diverso, scegline uno che soddisfi la leggibilità online, ad esempio:

- Arial
- Trebuchet MS
- Verdana
- Times New Roman
- Lucida sans

## Rinforzare la storia con le informazioni  

Gli utenti che osservano la tua dashboard utilizzeranno il proprio mouse intuitivamente per esplorare gli indicatori, facendo apparire le informazioni. Per impostazione predefinita, le informazioni vengono visualizzate per la maggior parte delle viste e rappresentano un ottimo metodo per rafforzare la storia basata sui dati. Puoi personalizzare le informazioni facendo clic su Foglio di lavoro > Informazioni.

Ad esempio, ecco le informazioni per una vista nella pagina di visualizzazione di un sito Web:

![Informazioni su un grafico a linee.](/tableau/current/it-it/public/desktop/it-it/Img/tooltip_best_practice1.jpg)

Ecco un esempio di come le informazioni precedenti possono essere riscritte e formattate per evidenziare cosa è importante per gli utenti che osservano questa vista:

![Informazioni su un grafico a linee.](/tableau/current/it-it/public/desktop/it-it/Img/tooltip_best_practice2.jpg)

Puoi anche riscrivere le informazioni per raccontare una mini storia. Ecco ad esempio le informazioni relative al numero di impianti di trivellazione petrolifera in Italia.

![Informazioni su un grafico a linee.](/tableau/current/it-it/public/desktop/it-it/Img/tooltip_best_practice3.jpg)

Nel seguente esempio, le informazioni vengono riscritte come una frase e gli elementi chiave vengono formattati in grassetto per attirare l’attenzione dell’utente.

![Informazioni su un grafico a linee.](/tableau/current/it-it/public/desktop/it-it/Img/tooltip_best_practice4.jpg)

## Valutare gli assi

Per impostazione predefinita, una scala assi in Tableau si regolerà automaticamente, in base ai dati della tua visualizzazione. Il filtro e altre azioni possono modificare l’intervallo dell’asse. Se tenti di creare un confronto specifico tra due viste, la modifica degli assi può rendere difficile l’analisi per gli utenti. In tal caso, puoi impostare gli assi su un intervallo fisso specifico. Per i passaggi da eseguire a questo scopo, consulta [Esempi: utilizzare intervalli di assi diversi (uniforme, indipendente, fisso)](https://help.tableau.com/current/public/desktop/it-it/formatting_editaxes.htm#Examples).

Se lavori con dati ad ampia gamma, è possibile che un asse fisso non sia l’ideale. In tal caso, aggiungi linee della griglia alla tua visualizzazione. Le linee della griglia possono aiutare gli utenti a orientarsi quando l’asse si regola automaticamente. Per maggiori informazioni, consulta [Formattare le linee](https://help.tableau.com/current/public/desktop/it-it/formatting_worksheet.htm#Format_lines_).