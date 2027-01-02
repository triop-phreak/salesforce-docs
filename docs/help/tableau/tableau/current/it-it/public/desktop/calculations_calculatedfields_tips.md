---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cd1cb5f22c38f22374c6f484e1f3ff812b1d11b2ce32826458a27e3c2b37c619
title: Suggerimenti per l’utilizzo dei campi calcolati in Tableau
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/calculations_calculatedfields_tips.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/calculations_calculatedfields_tips.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c40e5ba3f0f367e5ba68613b26d509a96ec586dba24310bfaae61a73d42a0dbd
description: Tips for working efficiently in the Tableau calculation editor, including drag-and-drop and auto-complete.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Suggerimenti per l’utilizzo dei campi calcolati in Tableau

Per facilitare la creazione e la modifica di campi calcolati in Tableau, questo articolo elenca diversi suggerimenti per lavorare nell’editor di calcolo.

**Nota**: le immagini riportate in questo argomento si riferiscono a una versione precedente dell’interfaccia utente. Nel riquadro **Dati** non vengono visualizzate più dimensioni e misure.

## Trascinare e rilasciare i campi nell’editor di calcolo

Quando crei campi nell’editor di calcolo, puoi trascinare i campi esistenti dal riquadro Dati nell’editor in qualsiasi momento.

![Creare un campo calcolato in Tableau.](/tableau/current/it-it/public/desktop/it-it/Img/calcs_tips1.gif)

## Trascinare e rilasciare le formule dall’editor di calcolo al riquadro Dati

Quando digiti un calcolo nell’editor di calcolo, puoi evidenziare tutta o parte della formula e trascinarla nel riquadro Dati per creare un nuovo campo calcolato. Puoi quindi rinominare il campo digitando un nome. Per maggiori informazioni,consulta [Calcoli ad hoc](https://help.tableau.com/current/public/desktop/it-it/calculations_calculatedfields_adhoc.htm).

![Creare un campo calcolato in Tableau.](/tableau/current/it-it/public/desktop/it-it/Img/calcs_tips2.gif)

## Utilizzare il riferimento alle funzioni nell’editor di calcolo

Quando digiti un calcolo nell’editor di calcolo, puoi usare il riferimento alle funzioni per sfogliare tutte le funzioni disponibili in Tableau.

**Per aprire il riferimento alle funzioni:**

Nell’editor di calcolo, fai clic sull’icona a forma di triangolo nella parte destra dell’editor.

![Crea un campo calcolato con gli operatori in Tableau.](/tableau/current/it-it/public/desktop/it-it/Img/calcs_tips7.gif)

Per aggiungere una funzione dal riferimento a una formula:

Fai doppio clic su una funzione nel riferimento alla funzione.

![Crea un campo calcolato con gli operatori in Tableau.](/tableau/current/it-it/public/desktop/it-it/Img/calcs_tips3.gif)

## Usufruisci del completamento automatico per le formule

Quando digiti una formula nell’editor di calcolo, Tableau suggerisce alcune opzioni per completare gli elementi della formula. Tableau suggerisce funzioni, campi nell’origine dati, parametri, set e collocazioni che iniziano con o contengono la stringa digitata. L’elenco dei suggerimenti si aggiorna man mano che digiti.

Per aggiungere una voce dal completamento automatico a una formula:

Premi Invio sulla tastiera per selezionare il suggerimento evidenziato. Puoi utilizzare le frecce su e giù sulla tastiera per spostarti tra le voci dell’elenco di completamento automatico.

![Crea un campo calcolato con gli operatori in Tableau.](/tableau/current/it-it/public/desktop/it-it/Img/calcs_tips4.gif)

## Trascinare i calcoli tabella nell’editor di calcolo per modificarli

Quando crei un calcolo tabella, puoi trascinarlo nell’editor di calcolo per rivedere o apportare modifiche alla formula.

**Per modificare un calcolo tabella nell’editor di calcolo:**

1. Nel menu **Analisi** seleziona **Crea campo calcolato**.
2. Nel foglio di lavoro, trascina il calcolo tabella nell’editor di calcolo.
3. Al termine, fai clic su OK.

![Creare un campo calcolato in Tableau.](/tableau/current/it-it/public/desktop/it-it/Img/calcs_tips5.gif)

## Ridimensionare il testo nell’editor di calcolo

Puoi regolare le dimensioni del testo nell’editor di calcolo durante la creazione o la modifica dei calcoli.

**Per aumentare le dimensioni del testo nell’editor di calcolo:**

Premi i tasti `CTRL` e `+` della tastiera (`Command +` su Mac)

**Per ridurre le dimensioni del testo nell’editor di calcolo:**

Premi i tasti `CTRL` e `-` della tastiera (`Command -` su Mac).

**Nota**: la dimensione del testo rimane invariata fino alla chiusura dell’editor. Alla successiva apertura dell’editor, il testo presenta la dimensione predefinita.

## Visualizzare i fogli che utilizzano un campo calcolato

Quando modifichi un campo calcolato, puoi fare clic su **Fogli interessati** per vedere quali altri fogli utilizzano il campo. Questi fogli verranno inoltre aggiornati quando apporti modifiche.

![Calcolo del segno di profitto visualizzato con un avviso che indica che le modifiche al calcolo potrebbero modificare i fogli 2 e 4.](/tableau/current/it-it/public/desktop/it-it/Img/calcs_tips6.png)

## Formattare numeri e date

> [!TIP]
> 
> **Suggerimento**: a volte non servono calcoli, ma solo un po’ di formattazione.

A volte un numero o un valore di data è corretto, ma non viene visualizzato come vorresti. Ad esempio, una data viene visualizzata come 02/02/2027 anziché come 2Feb27. Non è necessario un calcolo di data per risolvere il problema. Invece, puoi [formattare la data](https://help.tableau.com/current/pro/desktop/it-it/dates_custom_date_formats.htm) in modo che abbia la presentazione visiva desiderata.  

Analogamente, i risultati della funzione `ROUND()` talvolta possono possono essere visualizzati in modo anomalo a causa dei dettagli dell’origine dati. Per controllare la modalità di visualizzazione dei risultati, [imposta il formato numerico](https://help.tableau.com/current/pro/desktop/it-it/formatting_specific_numbers.htm) in modo da specificare il numero di posizioni decimali.