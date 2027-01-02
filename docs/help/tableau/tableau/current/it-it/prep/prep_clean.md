---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9c429ec6b675785d96d7bba608acc30c90e18edbe7a30d831b0d442e1c8b26e0
title: Pulire e dare forma ai dati in Tableau Prep
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/prep/prep_clean.md
canonical_url: https://help.tableau.com/current/prep/it-it/prep_clean.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1858fbacc985fc092c96dca957af8b902326b8a5dd3869f95dcc0f2319ea2e20
description: Clean and shape data in Tableau Prep using cleaning operations including grouping, splitting, and field management.
---
[Passa al contenuto principale](#main-content)

# Pulire e dare forma ai dati

Tableau Prep offre varie operazioni di pulizia per pulire e modellare i dati.La pulizia dei dati sporchi facilita la combinazione e l’analisi dei dati o rende più facile per gli altri la comprensione dei dati durante la condivisone dell’insieme di dati.

Puoi anche pulire i tuoi dati usando una fase di pivot o uno script per applicare gli script R o Python al tuo flusso.Le fasi di script non sono supportate in Tableau Cloud.Per ulteriori informazioni, vedi [Trasformare dati tramite pivot](https://help.tableau.com/current/prep/it-it/prep_pivot.htm) o [Usare gli script R e Python nel flusso](https://help.tableau.com/current/prep/it-it/prep_scripts.htm).

## Informazioni sulle operazioni di pulizia

È possibile pulire i dati applicando operazioni di pulizia sui campi come filtraggio, aggiunta, rinomina, divisione, raggruppamento o rimozione.Puoi eseguire operazioni di pulizia nella maggior parte dei tipi di fasi nel flusso.Puoi anche effettuare le operazioni di pulizia nella griglia di dati in una fase di pulizia.

È possibile applicare operazioni di pulizia limitate nella fase di input, mentre non è possibile applicare operazioni di pulizia nella fase di output.Per ulteriori informazioni sull’applicazione delle operazioni di pulizia nella fase di input, vedi [Applicare operazioni di pulizia in una fase di input](https://help.tableau.com/current/prep/it-it/prep_configure_dastaset.htm#clean_input).

**Nota**: a partire dalla versione 2026.3, puoi eseguire una ricerca per parola chiave utilizzando la nuova opzione Cerca sulla barra degli strumenti per trovare rapidamente una fase, un campo, un calcolo o un altro elemento specifico nel flusso e passare a tale posizione per eseguire operazioni di pulizia.Per maggiori informazioni, consulta [Cercare nel flusso](https://help.tableau.com/current/prep/it-it/prep_explore.htm#search-your-flow).

### Operazioni di pulizia disponibili

La tabella seguente mostra quali operazioni di pulizia sono disponibili per ogni tipo di fase:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Input</b></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Pulizia</b></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Aggregazione</b></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Pivot</b></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Join</b></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Unificazione</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Nuove righe</span></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Output</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Filtro</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Raggruppamento dei valori</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pulizia</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Converti date</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Dividi valori</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Rinomina campo</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Rinomina campi (in blocco)</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Duplica campo</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mantieni solo il campo</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Rimuovi campo</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crea campo calcolato</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Modifica valore</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Cambia tipo di dati</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyA-Column1-Body1">&nbsp;</td></tr></tbody></table>

Quando apporti modifiche ai dati, nel riquadro Flusso appariranno annotazioni sulla fase corrispondente, oltre a una voce nel riquadro Modifiche per tenere traccia delle tue azioni.Se apporti modifiche alla fase di input, l’annotazione compare a sinistra della fase nel riquadro Flusso e nel profilo Input nell’elenco dei campi.

L’ordine di applicazione delle modifiche è importante.Le modifiche apportate nei tipi di fase Aggregazione, Pivot, Join e Unione vengono eseguite prima o dopo queste azioni di pulizia, a seconda di dove si trova il campo quando effettui la modifica.Il punto in cui hai apportato la modifica è mostrato nel riquadro Modifiche della fase.

L’esempio seguente mostra le modifiche apportate a diversi campi in una fase di join.La modifica viene eseguita prima dell’azione di join per dare i risultati corretti.

![Un esempio di Tableau Prep che mostra le modifiche apportate a diversi campi in una fase di join.La modifica viene eseguita prima dell’azione di join per dare i risultati corretti.](/tableau/current/it-it/prep/it-it/Img/prep_orderops.png)

### Ordine delle operazioni

La tabella seguente mostra dove viene eseguita l’azione di pulizia nei tipi di fase Aggregazione, Scambio, Join e Unione in base a dove il campo si trova nel passaggio.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col><col><col><col><col><col><col><col></colgroup><tbody><tr><th><b>Azione</b>/Tipo di fase:</th><th>Aggregazione</th><th>Aggregazione</th><th>Pivot</th><th>Pivot</th><th>Join</th><th>Join</th><th>Unificazione</th><th>Unificazione</th><th>Nuove righe</th></tr><tr><td><i>Posizione del campo:</i></td><td style="font-style: italic;">Campi raggruppati</td><td style="font-style: italic;">Campi aggregati</td><td style="font-style: italic;">Non in pivot</td><td style="font-style: italic;">Creati da pivot</td><td style="font-style: italic;">Incluso in una tabella*</td><td style="font-style: italic;">Incluso in entrambe le tabelle*</td><td style="font-style: italic;">Campi non corrispondenti</td><td style="font-style: italic;">Campi combinati</td><td style="font-style: italic;">Campo utilizzato per generare righe</td></tr><tr><td><span class="uicontrol">Filtro</span></td><td>Prima dell’aggregazione</td><td>Dopo l’aggregazione</td><td>Prima del pivot</td><td>Dopo il pivot</td><td>Prima del join</td><td>Dopo il join</td><td>Prima dell’unificazione</td><td>Dopo l’unificazione</td><td>Dopo le nuove righe</td></tr><tr><td><span class="uicontrol">Raggruppamento dei valori</span></td><td>Non disponibile</td><td>Non disponibile</td><td>Prima del pivot</td><td>Dopo il pivot</td><td>Prima del join</td><td>Dopo il join</td><td>Prima dell’unificazione</td><td>Dopo l’unificazione</td><td>Dopo le nuove righe</td></tr><tr><td><span class="uicontrol">Pulisci</span></td><td>Non disponibile</td><td>Non disponibile</td><td>Prima del pivot</td><td>Dopo il pivot</td><td>Prima del join</td><td>Dopo il join</td><td>Prima dell’unificazione</td><td>Dopo l’unificazione</td><td>Dopo le nuove righe</td></tr><tr><td><span class="uicontrol">Converti date</span></td><td>Prima dell’aggregazione</td><td>Dopo l’aggregazione</td><td>Prima del pivot</td><td>Dopo il pivot</td><td>Prima del join</td><td>Dopo il join</td><td>Prima dell’unificazione</td><td>Dopo l’unificazione</td><td>Dopo le nuove righe</td></tr><tr><td><span class="uicontrol">Dividi valori</span></td><td>Non disponibile</td><td>Non disponibile</td><td>Prima del pivot</td><td>Dopo il pivot</td><td>Prima del join</td><td>Dopo il join</td><td>Prima dell’unificazione</td><td>Dopo l’unificazione</td><td>Dopo le nuove righe</td></tr><tr><td><span class="uicontrol">Rinomina campo</span></td><td>Non disponibile</td><td>Non disponibile</td><td>Prima del pivot</td><td>Dopo il pivot</td><td>Prima del join</td><td>Dopo il join</td><td>Prima dell’unificazione</td><td>Dopo l’unificazione</td><td>Prima delle nuove righe</td></tr><tr><td><span class="uicontrol">Duplica campo</span></td><td>Non disponibile</td><td>Non disponibile</td><td>Prima del pivot</td><td>Dopo il pivot</td><td>Prima del join</td><td>Dopo il join</td><td>Prima dell’unificazione</td><td>Dopo l’unificazione</td><td>Dopo le nuove righe</td></tr><tr><td><span class="uicontrol">Mantieni solo il campo</span></td><td>Dopo l’aggregazione</td><td>Dopo l’aggregazione</td><td>Prima del pivot</td><td>Dopo il pivot</td><td>Prima del join</td><td>Dopo il join</td><td>Prima dell’unificazione</td><td>Dopo l’unificazione</td><td>Dopo le nuove righe</td></tr><tr><td><span class="uicontrol">Rimuovi campo</span></td><td>Rimuove dall’aggregazione</td><td>Rimuove dall’aggregazione</td><td>Prima del pivot</td><td>Dopo il pivot</td><td>Prima del join</td><td>Dopo il join</td><td>Prima dell’unificazione</td><td>Dopo l’unificazione</td><td>Dopo le nuove righe</td></tr><tr><td><span class="uicontrol">Crea campo calcolato</span></td><td>Non disponibile</td><td>Non disponibile</td><td>Prima del pivot</td><td>Dopo il pivot</td><td>Dopo il join</td><td>Dopo il join</td><td>Prima dell’unificazione</td><td>Dopo l’unificazione</td><td>Dopo le nuove righe</td></tr><tr><td><span class="uicontrol">Modifica valore</span></td><td>Non disponibile</td><td>Non disponibile</td><td>Prima del pivot</td><td>Dopo il pivot</td><td>Prima del join</td><td>Dopo il join</td><td>Prima dell’unificazione</td><td>Dopo l’unificazione</td><td>Dopo le nuove righe</td></tr><tr><td><span class="uicontrol">Cambia tipo di dati</span></td><td>Prima dell’aggregazione</td><td>Dopo l’aggregazione</td><td>Prima del pivot</td><td>Dopo il pivot</td><td>Prima del join</td><td>Prima del join</td><td>Prima dell’unificazione</td><td>Dopo l’unificazione</td><td>Prima delle nuove righe</td></tr></tbody></table>

**Nota:** in un join, se il campo è un campo calcolato creato utilizzando un campo di una tabella, la modifica viene applicata prima del join.Se il campo è stato creato con campi di entrambe le tabelle, la modifica viene applicata dopo il join.

## Applicare operazioni di pulizia

Per applicare le operazioni di pulizia ai campi, utilizza le opzioni della barra degli strumenti o fai clic su Altre opzioni![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png) sulla scheda del profilo del campo, griglia di dati o riquadro dei risultati per aprire il menu.

Nei tipi di fase Aggregazione, Pivot, Join , e Unificazione, il menu Altre opzioni![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png) è disponibile sulle schede del profilo nel riquadro dei risultati e nella corrispondente griglia di dati.Se esegui le stesse operazioni di pulizia o azioni più e più volte in tutto il flusso, è possibile copiare e incollare le fasi, le azioni o anche i campi.Per maggiori informazioni, consulta [Copiare fasi, azioni e campi](https://help.tableau.com/current/prep/it-it/prep_copy_reuse_steps.htm).

<table><colgroup><col style="width: 474px;"><col></colgroup><tbody><tr><th>Barra degli strumenti del riquadro di profilo</th><th>Menu a discesa</th></tr><tr><td><p><img src="https://help.tableau.com/current/prep/it-it/Img/prep_toolbar.png" alt="La barra degli strumenti di Tableau Prep."></p></td><td><p><img src="https://help.tableau.com/current/prep/it-it/Img/prep_title_case.png" alt=""></p></td></tr></tbody></table>

### Selezionare la vista

Puoi eseguire le operazioni di pulizia al di fuori del riquadro di profilo o dei risultati, nella griglia di dati o nella vista elenco.Utilizza la barra degli strumenti della vista ![Una barra di ricerca con le icone di un foglio di calcolo e di una ricerca.](/tableau/current/it-it/prep/it-it/Img/prep_view_toolbar.png) per modificare la vista, quindi fai clic su Altre opzioni![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png) in un campo per aprire il menu di pulizia.

- Mostra riquadro del profilo![Icona Mostra riquadro del profilo.](/tableau/current/it-it/prep/it-it/Img/prep_show_profile_pane.png): si tratta della vista predefinita.Seleziona questo pulsante per tornare al riquadro di profilo o al riquadro dei risultati.
    
    ![Sequenza di grafici a barre che mostrano i dettagli di ciascun ordine, come ID, data dell’ordine, regione in cui è stato spedito, ecc.](/tableau/current/it-it/prep/it-it/Img/prep_profile_pane_view.png)
- Mostra griglia di dati![Icona griglia dei dati.](/tableau/current/it-it/prep/it-it/Img/prep_show_datagrid.png): consente di comprimere il riquadro di profilo o dei risultati per espandere e mostrare solo la griglia di dati.Questa vista fornisce una visione più dettagliata dei dati e può essere utile quando devi lavorare con valori di campo specifici.Dopo aver selezionato questa opzione, lo stato della vista viene mantenuto in tutti i passaggi del flusso, ma puoi modificarlo in qualsiasi momento.
    
    **Nota:** non tutte le operazioni di pulizia sono disponibili nella griglia dei dati.Ad esempio, se desideri modificare un valore in linea, devi farlo nel riquadro Profilo.
    
    ![La griglia dei dati viene visualizzata solo in un flusso di Tableau Prep.](/tableau/current/it-it/prep/it-it/Img/prep_datagrid_view.png)
- Mostra vista elenco![Icona Elenco dei campi.](/tableau/current/it-it/prep/it-it/Img/prep_show_list.png) (Tableau Prep Buildersul Web): converte il riquadro del profilo o dei risultati in un elenco.Dopo aver selezionato questa opzione, lo stato della vista viene mantenuto in tutti i passaggi del flusso, ma puoi modificarlo in qualsiasi momento.
    
    In questa vista puoi:
    
    - Selezionare e rimuovere più righe utilizzando l’opzione X.
    - Selezionare e nascondere o mostrare più righe utilizzando l’opzione ![Icona a forma di occhio attraversata da una linea diagonale.](/tableau/current/it-it/prep/it-it/Img/prep_hide_fields_icon.png).
    - Rinominare i campi in blocco.
    - Utilizza il menu Altre opzioni![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png) per applicare le operazioni ai campi selezionati.
        
        Se assegni un ruolo dati al campo o selezioni Filtra, Raggruppa valori, Pulisci o Dividi valori, tornerai alla vista Profilo o Risultati per completare queste azioni.Tutte le altre opzioni possono essere eseguite dalla vista elenco.
        
        ![Opzioni di menu per pulire un campo nella Vista elenco.](/tableau/current/it-it/prep/it-it/Img/prep_list_view2.png)

### Sospendere gli aggiornamenti dei dati per migliorare le prestazioni

Durante le operazioni di pulizia dei dati, Tableau Prep applica le modifiche man mano che le effettui per visualizzare i risultati immediatamente.Per risparmiare tempo prezioso di elaborazione quando conosci le modifiche che devi apportare e non hai bisogno di un feedback immediato mentre apporti ogni modifica, puoi migliorare le prestazioni sospendendo gli aggiornamenti dei dati.

Quando sospendi gli aggiornamenti dei dati, puoi apportare tutte le modifiche contemporaneamente, quindi riprendere gli aggiornamenti per visualizzare i risultati.Puoi riprendere gli aggiornamenti dei dati e abilitare tutte le operazioni disponibili in qualsiasi momento.

Hai bisogno di aiuto per eseguire il debug di un flusso lento?Prova ad attivare Abilita registrazione query dal menu Guida\>Impostazioni e prestazioni.Per maggiori informazioni, consulta [Abilitare la registrazione delle query](https://help.tableau.com/current/prep/it-it/prep_troubleshoot.htm#enable-query-logging).

**Nota**: quando sospendi l’aggiornamento dei dati, tutte le operazioni che richiedono la visualizzazione dei valori vengono disabilitate.Ad esempio, se vuoi applicare un filtro ai valori selezionati, devi visualizzare i valori da escludere.

1. Nel menu superiore, fai clic su Sospendi aggiornamenti dati per sospendere gli aggiornamenti.
    
    ![Il pulsante Sospendi nella schermata Tableau Prep Builder.](/tableau/current/it-it/prep/it-it/Img/prep_pause_updates.png)
2. Tableau Prep converte il riquadro Profilo nella vista elenco.Nella vista elenco, utilizza il menu Altre opzioni![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png) per applicare le operazioni ai campi selezionati.Se l’operazione richiede di visualizzare i valori, viene disabilitata.Per abilitare l’operazione, devi riprendere gli aggiornamenti dei dati.
    
    Per maggiori informazioni sull’utilizzo della modalità vista elenco, consulta [Selezionare la vista](#select_view).
    
    ![Si apre il menu Altre opzioni (tre punti) e nel menu a comparsa viene visualizzato il pulsante Riprendi.](/tableau/current/it-it/prep/it-it/Img/prep_pause_updates2.png)
3. Per vedere i risultati delle modifiche o abilitare una funzionalità disabilitata, riprendi gli aggiornamenti dei dati.Fai clic sul pulsante Riprendi aggiornamenti dati, quindi fai clic sul pulsante Riprendi nella finestra di dialogo del menu o nel banner dei messaggi nella parte superiore del riquadro del flusso.
    
    **Nota**: Tableau Prep Builder ti offre un’opzione per riprendere gli aggiornamenti direttamente dal menu.Se esegui la modifica di flussi sul Web, devi riprendere gli aggiornamenti dal menu superiore.
    
    ![La schermata del flusso è sospesa.Il pulsante Riprendi è evidenziato nella parte superiore della pagina.](/tableau/current/it-it/prep/it-it/Img/prep_pause_resume_updates.png)

### Applicare operazioni di pulizia

Per applicare le operazioni di pulizia a un campo, procedi come segue:

1. Nel riquadro Profilo, nella griglia dei dati, nel riquadro dei risultati o nella vista elenco seleziona il campo da modificare.
2. Dalla barra degli strumenti o dal menu Altre opzioni![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png) per il campo, seleziona una delle seguenti opzioni:
    - Filtro o Valori di filtro: seleziona da una delle opzioni di filtro, fai clic con il pulsante destro del mouse o tenendo premuto il tasto Ctrl (macOS) su un valore di campo per mantenere o escludere valori.È inoltre possibile utilizzare il filtro Valori selezionati per selezionare e scegliere i valori da filtrare, valori inclusi non nel campione di flusso.Per ulteriori informazioni sulle opzioni di filtro, consulta [Filtrare i dati](https://help.tableau.com/current/prep/it-it/prep_filter.htm).
    - Raggruppa valori (Raggruppa e sostituisci nelle versioni precedenti): seleziona manualmente i valori o utilizza il raggruppamento automatico.Puoi anche selezionare più valori nella scheda Profilo e fare clic con il pulsante destro del mouse o Control-clic (MacOS) per raggruppare o separare i valori o modificare il valore del gruppo.Per maggiori informazioni sull’utilizzo di Raggruppa valori, consulta [Eseguire automaticamente il mapping di valori a un valore standard utilizzando la corrispondenza parziale](#fuzzy_match).
    - Pulisci: seleziona da un elenco di operazioni di pulizia rapida da applicare a tutti i valori del campo.
    - Converti date: per i campi assegnati a un tipo di dati Data o Data e ora, seleziona da un elenco di operazioni di pulizia rapida DATEPART per convertire i valori dei campi data in un valore intero che rappresenta l’anno, il trimestre, il mese, la settimana, il giorno o un valore di data e ora.Per convertire i valori dei campi data puoi anche scegliere tra due operazioni di pulizia rapida DATENAME, il giorno della settimana o il nome del mese.
        - Anno fiscale personalizzato: se l’anno fiscale non inizia a gennaio, puoi impostare un mese fiscale personalizzato per convertire la data utilizzando tale mese anziché il mese predefinito di gennaio.
        - Questa impostazione è in base al campo, pertanto se desideri applicare un anno fiscale personalizzato ad altri campi, ripeti lo stesso passaggio.
        - Per aprire la finestra di dialogo, dal menu Altre opzioni![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png) seleziona Converti date \> Anno fiscale personalizzato.
            
            ![Un menu per impostare un anno fiscale personalizzato in un campo, incluse le opzioni per la conversione della data, la selezione della data e la data di inizio.](/tableau/current/it-it/prep/it-it/Img/prep_custom_fiscal_year.png)
    - Dividi valori: dividi automaticamente i valori sulla base di un separatore comune o utilizza la suddivisione personalizzata per specificare come si desidera dividere i valori dei campi.La divisione automatica e la divisione personalizzata funzionano come in Tableau Desktop.Per ulteriori informazioni, consulta [Dividere un campo in campi multipli](https://help.tableau.com/current/pro/desktop/it-it/split.htm) nella Guida di Tableau Desktop e Web Authoring.
    - Rinomina campo: modifica il nome del campo.
    - Duplica campo: crea una copia del campo e dei valori.
    - Mantieni solo campo: mantieni solo il campo selezionato ed escludi tutti gli altri campi nella fase.
    - Crea campo calcolato: scrivi un calcolo personalizzato nell’editor di calcolo oppure utilizza l’editor di calcolo visivo per creare calcoli del livello di dettaglio, di classificazione e del numero di riga.Per maggiori informazioni, consulta [Creare calcoli Level of Detail, di classificazione e di sezione](https://help.tableau.com/current/prep/it-it/prep_calculations.htm).
    - Pubblica come ruolo dati: crea ruoli dati personalizzati da applicare ai campi per convalidare i valori dei campi durante la pulizia dei dati.Per maggiori informazioni su questa opzione, consulta [Creare ruoli dati personalizzati](https://help.tableau.com/current/prep/it-it/prep_validate_data.htm#custom_data_roles).
    - Nascondi campo: se hai dei campi che vuoi mantenere nel tuo flusso ma non devi pulirli, puoi nasconderli invece di rimuoverli.Per maggiori informazioni, consulta [Nascondere i campi](https://help.tableau.com/current/prep/it-it/prep_filter.htm#hide_fields).
    - Rimuovi: rimuovi il campo dal flusso.
3. Per modificare un valore, fai clic con il pulsante destro del mouse o tenendo premuto Ctrl (macOS) su uno o più valori e seleziona Modifica valore, quindi immetti un nuovo valore.Puoi anche selezionare Sostituisci con NULL per sostituire i valori con un valore NULL o fare doppio clic su un singolo campo per modificarlo direttamente.Per ulteriori informazioni sui valori del campo di modifica, vedi [Modificare i valori di campo](#editvalues).
4. Esamina i risultati di queste operazioni nel riquadro Profilo, nel riquadro di riepilogo o nella griglia di dati.

### Rinominare i campi in blocco

_Supportato in Tableau Prep Builder versione 2021.2.1 e successive.Supportato in Tableau Prep sul web in Tableau Server e Tableau Cloud versione 2021.2 e successive._

Utilizza l’opzione Rinomina campi per rinominare più campi in blocco.Cerca parti del nome di un campo per sostituirle o rimuoverle oppure aggiungi prefissi o suffissi a tutti i campi o a quelli selezionati nell’insieme di dati.

Puoi anche applicare automaticamente la stessa modifica a tutti i campi aggiunti in futuro che corrispondono ai criteri selezionando la casella di controllo Rinomina automaticamente i nuovi campi quando apporti le modifiche.

**Nota**: questa opzione è disponibile solo in una fase di pulizia.

1. In una fase di pulizia, dalla barra degli strumenti seleziona Rinomina campi.
    
    ![Pulsante Rinomina campi sulla barra degli strumenti.](/tableau/current/it-it/prep/it-it/Img/prep_rename_fields_toolbar.png)
    
    La vista viene convertita automaticamente nella vista elenco, che mostra tutti i campi nel flusso.Puoi utilizzare l’opzione Cerca nella barra degli strumenti per restringere i risultati.
    
    ![Opzione per sostituire il testo di ogni campo durante la ridenominazione dei campi.](/tableau/current/it-it/prep/it-it/Img/prep_rename_fields.png)
    
    Tutti i campi sono selezionati per impostazione predefinita.Deseleziona la casella di controllo in alto per cancellare la selezione per tutti i campi, in modo da selezionare manualmente solo i campi da modificare.
2. Nel riquadro Rinomina campi scegli una delle seguenti opzioni:
    - Sostituisci il testo: nel campo Trova testo trova il testo corrispondente utilizzando le opzioni di ricerca, quindi inserisci il testo sostitutivo nel campo Sostituisci con.Per trovare gli spazi vuoti, premi la barra spaziatrice nel campo Trova testo.
        
        **Nota**: la ridenominazione dei campi non può produrre nomi di campi vuoti o duplicati.
        
        ![Opzioni di ricerca per cercare testo che contiene, inizia e finisce con l'opzione specificata.](/tableau/current/it-it/prep/it-it/Img/prep_rename_fields_search_options.png)
    - Aggiungi prefisso: aggiunge testo all’inizio di tutti i nomi dei campi selezionati.
    - Aggiungi suffisso: aggiunge testo alla fine di tutti i nomi dei campi selezionati.
        
        Man mano che crei le voci, i risultati vengono visualizzati nel riquadro Vista elenco.
        
        ![Opzione per rinominare i campi aggiungendo un suffisso a ciascun campo.](/tableau/current/it-it/prep/it-it/Img/prep_rename_fields_suffix.png)
3. (facoltativo) Seleziona Rinomina automaticamente i nuovi campi per applicare automaticamente le stesse modifiche ai nuovi campi che corrispondono ai criteri di sostituzione quando i dati vengono aggiornati.
4. Fai clic su Rinomina per applicare le modifiche e chiudere il riquadro.Il pulsante Rinomina mostra il numero di campi interessati dalle modifiche.
    
    ![Pulsante Rinomina campi.](/tableau/current/it-it/prep/it-it/Img/prep_rename_fields_button.png)

## Visualizzare le modifiche

I diversi tipi di operazioni di pulizia sono rappresentati da icone sopra le fasi del flusso.Se a una fase vengono applicati più di quattro tipi di operazioni, comparirà un’icona dei tre puntini sopra di essa.Passa il puntatore del mouse su queste icone per visualizzare le annotazioni che mostrano le operazioni applicate e il loro ordine di esecuzione.

A partire da Tableau Prep Builder versione 2019.1.3 e successive e sul Web, puoi fare clic su un’annotazione dell’icona di modifica in un passaggio del riquadro di flusso o in una scheda del profilo nel riquadro Profilo o Risultati e il campo verrà evidenziato nel riquadro Modifiche e nel riquadro Profilo o Risultati.

<table style="width: 100%;"><colgroup><col style="width: 509px;"><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/prep/it-it/Img/prep_focus_annotations.png" alt="Un diagramma del flusso di dati che mostra il processo di pulizia delle date nella sorgente dati con calcoli."></td><td><img src="https://help.tableau.com/current/prep/it-it/Img/prep_focus_annotations1.png" alt="Una tabella di dati che illustra la correlazione tra i giorni di spedizione e l'anno di vendita degli articoli resi."></td></tr></tbody></table>

Puoi anche selezionare un passaggio e quindi espandere il riquadro Modifiche per visualizzare i dettagli di ogni modifica, modificare o rimuovere le modifiche, trascinare le modifiche su o giù per modificare l’ordine in cui sono applicate e aggiungere una descrizione per fornire contesto ad altri utenti.Per ulteriori informazioni sull’aggiunta di descrizioni alle modifiche, vedi [Aggiungere descrizioni alle fasi di flusso e alle azioni di pulizia](https://help.tableau.com/current/prep/it-it/prep_build_flow.htm#descriptions).

<table><colgroup><col style="width: 365px;"><col></colgroup><tbody><tr><th>Annotazione di pulizia</th><th>Riquadro delle modifiche</th></tr><tr><td><p><img src="https://help.tableau.com/current/prep/it-it/Img/prep_cleantooltip.png" alt="Una fase di pulizia in un flusso di Tableau Prep che mostra le informazioni sulle annotazioni con l'elenco delle azioni di pulizia applicate a quella fase."></p></td><td><img src="https://help.tableau.com/current/prep/it-it/Img/prep_changespane2.png" alt="Riquadro Modifiche con un elenco di tutte le modifiche apportate in una fase del flusso di Tableau Prep."></td></tr></tbody></table>

Quando si visualizzano le modifiche in una fase di aggregazione, pivot, join o unificazione, l’ordine di applicazione della modifica appare prima o dopo l’azione di rimodellamento.L’ordine di queste modifiche viene applicato dal sistema e non può essere cambiato.Puoi modificare e rimuovere la modifica.

![Elenco delle modifiche apportate da Tableau Prep.](/tableau/current/it-it/prep/it-it/Img/prep_orderops2.png)

## Unire i campi

Se hai campi che contengono gli stessi valori ma con nomi diversi, puoi unirli facilmente in un unico campo per combinarli trascinando un campo sopra l’altro.Quando unisci i campi, il campo finale diventa il campo primario e ne assume il nome.Il campo che unisci al campo finale viene rimosso.

**Esempio:**

<table><tbody><tr><td>Un’unificazione di input ha come risultato 3 campi con gli stessi valori</td><td>Unisci 3 campi in 1</td></tr><tr><td><img src="https://help.tableau.com/current/prep/it-it/Img/prep_merge_before2.png" alt="Tre grafici a barre orizzontali con “Dati incerti/assenti”."></td><td><img src="https://help.tableau.com/current/prep/it-it/Img/prep_merge_after.png" alt="Un grafico a barre orizzontale che indica “Dati incerti o assenti”."></td></tr></tbody></table>

Quando unisci i campi, Tableau Prep mantiene tutti i campi del campo finale e sostituisce i valori NULL in quel campo con i valori dei campi di origine che unisci con il campo finale.I campi di origine vengono rimossi.

**Esempio**

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Nome</td><td style="font-weight: bold;">Contatto_telefono</td><td style="font-weight: bold;">Telefono_ufficio</td><td style="font-weight: bold;">Telefono_cellulare</td><td style="font-weight: bold;">Telefono_casa</td></tr><tr><td style="font-weight: bold;">Bob</td><td>123-4567</td><td>123-4567</td><td>null</td><td>null</td></tr><tr><td style="font-weight: bold;">Sally</td><td>null</td><td>null</td><td>456-7890</td><td>789-0123</td></tr><tr><td style="font-weight: bold;">Fred</td><td>null</td><td>null</td><td>null</td><td>567-8901</td></tr><tr><td style="font-weight: bold;">Emma</td><td>null</td><td>234-5678</td><td>345-6789</td><td>null</td></tr></tbody></table>

Se unisci i campi **Telefono\_ufficio**, **Telefono\_cellulare** e **Telefono\_casa** con il campo **Contatto\_telefono**, gli altri campi vengono rimossi con i seguenti risultati:

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Nome</td><td style="font-weight: bold;">Contatto_telefono</td></tr><tr><td style="font-weight: bold;">Bob</td><td>123-4567</td></tr><tr><td style="font-weight: bold;">Sally</td><td>456-7890</td></tr><tr><td style="font-weight: bold;">Fred</td><td>567-8901</td></tr><tr><td style="font-weight: bold;">Emma</td><td>234-5678</td></tr></tbody></table>

Per unire i campi, esegui una di queste operazioni:

- Trascina un campo e rilascialo su un altro.Visualizzerai l’indicatore Rilascia per unire i campi.
- Seleziona più campi, fai clic con il pulsante destro del mouse all’interno della selezione per aprire il menu di contesto e fai clic su Unisci campi.
- Seleziona più campi, quindi fai clic su Unisci campi nella barra degli strumenti.

Per informazioni su come correggere campi senza corrispondenze come risultato di un’unificazione, consulta [Correggere i campi che non corrispondono](https://help.tableau.com/current/prep/it-it/prep_combine.htm#Fix_union).

## Applicare operazioni di pulizia tramite suggerimenti

A volte può essere difficile identificare quale operazione di pulizia è necessario utilizzare per risolvere i problemi dei dati.Tableau Prep è in grado di analizzare i dati e suggerire operazioni di pulizia che è possibile applicare automaticamente per risolvere rapidamente i problemi nei campi dati o identificare i problemi in modo da poterli correggere.Questa funzione è disponibile in tutti i tipi di passaggi, tranne in quelli di input, output e join.

**Nota:** in Tableau Prep Builder puoi disattivare questa funzionalità se non desideri utilizzarla.Dal menu in alto, vai su Guida > Impostazioni e prestazioni.Successivamente, fai clic su Abilita suggerimenti per rimuovere il segno di spunta accanto all’impostazione.

I tipi di suggerimenti includono:

- Ruoli dati
- Filtro
- Raggruppamento dei valori
- Trasforma colonne in righe
- Sostituisci valori con valori NULL
- Rimuovi campi
- Dividi (questa opzione funziona specificamente con i dati in file di testo di tipo a larghezza fissa.Per utilizzare il suggerimento di divisione con questo tipo di file, dopo la connessione all’origine dati, nella fase di input, nella scheda Impostazioni di testo, seleziona un carattere Separatore di campo che non venga utilizzato nei dati, in modo che i dati vengano caricati come un singolo campo).
- Elimina spazi

### Applicare i suggerimenti

1. Esegui una di queste operazioni:
    
    - Fai clic sull’icona della ![L'icona Suggerimenti di Tableau Prep.](/tableau/current/it-it/prep/it-it/Img/prep_suggestions_icon.png)lampadina nell’angolo in alto a destra della scheda del profilo.
    - Dalla barra degli strumenti, fai clic sulla freccia a discesa Suggerimenti per visualizzare tutti i suggerimenti per l’insieme di dati e seleziona un suggerimento dall’elenco.
    
    Questa opzione appare solo quando vengono identificate modifiche consigliate da Tableau Prep.
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/prep/it-it/Img/prep_suggestions1.png" alt="Suggerimenti in Tableau Prep."></td><td><img src="https://help.tableau.com/current/prep/it-it/Img/prep_recommendations_toolbar.png" alt="Elenco di suggerimenti per modificare il ruolo dati per regione, paese, città, stato e codice postale."></td></tr></tbody></table>
2. Per applicare il suggerimento, passa il puntatore del mouse sulla scheda dei suggerimenti, quindi fai clic su Applica.
    
    ![Finestra di dialogo dei suggerimenti di Tableau Prep con opzioni per applicare i suggerimenti.](/tableau/current/it-it/prep/it-it/Img/prep_suggestions3.png)
    
    - La modifica viene applicata automaticamente e appare una voce nel riquadro Modifiche.Per rimuovere la modifica, fai clic su Annulla nel menu in alto o passa il puntatore del mouse sopra la modifica nel riquadro Modifiche, quindi fai clic sulla X per rimuoverla.
    - Se si applica un suggerimento ai campi pivot, viene creata automaticamente una fase di pivot in cui è possibile eseguire ulteriori azioni pivot, come rinominare i campi scambiati o trasformare tramite pivot campi aggiuntivi.
3. Se Tableau Prep identifica ulteriori suggerimenti in seguito alla modifica, l’icona della lampadina rimane sulla scheda del profilo fino a quando non troverà altri suggerimenti.
    
    ![Suggerimenti di Tableau Prep per raggruppare e filtrare i valori.](/tableau/current/it-it/prep/it-it/Img/prep_suggestions4.png)

Ripeti le fasi precedenti per applicare eventuali modifiche aggiuntive o ignora le modifiche suggerite e utilizza altri strumenti di pulizia per risolvere i problemi dei dati.</p>

## Modificare i valori di campo

Più varianti dello stesso valore possono impedirti di riassumere accuratamente i dati.Correggi rapidamente e facilmente queste variazioni utilizzando le seguenti opzioni.

**Nota:** eventuali modifiche apportate ai valori devono essere compatibili con il tipo di dati del campo.

### Modificare un singolo valore

1. Nella scheda Profilo fai clic sul valore che desideri modificare, quindi immetti il nuovo valore.Accanto al valore, compare un’icona di gruppo ![Icona a forma di graffetta.](/tableau/current/it-it/prep/it-it/Img/prep_groupicon.png).
    
    In alternativa, fai clic con il tasto destro del mouse su un valore e fai clic su Modifica valore.La modifica viene registrata nel riquadro Modifiche sul lato sinistro dello schermo.
    
    ![Modifica inline di Tableau Prep.](/tableau/current/it-it/prep/it-it/Img/prep_inlineedit.png)
2. Visualizza i risultati nel riquadro Profilo e nella griglia dei dati.

### Modificare più valori

Sono disponibili diverse opzioni per modificare più valori contemporaneamente.Ad esempio, utilizza le operazioni di pulizia rapida per rimuovere la punteggiatura per tutti i valori di un campo, raggruppa manualmente i valori utilizzando la selezione multipla, raggruppali automaticamente utilizzando algoritmi di corrispondenza parziale in grado di trovare valori simili, o seleziona più valori e sostituiscili con un valore NULL.

**Nota:** quando esegui la mappatura di più valori su un singolo valore, il campo originale mostra accanto al valore un’icona di gruppo ![Icona a forma di graffetta.](/tableau/current/it-it/prep/it-it/Img/prep_groupicon.png) che evidenzia quali valori sono nello stesso gruppo.

#### Modificare più valori utilizzando le operazioni di pulizia rapida

Questa opzione si applica solo ai campi di testo.

1. Nel riquadro Profilo, nel riquadro Risultati o nella griglia di dati seleziona il campo che desideri modificare.
2. Fai clic su Altre opzioni![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png), seleziona Pulisci, quindi seleziona una delle seguenti opzioni:
    
    - Rendi maiuscolo: modifica tutti i valori in maiuscolo.
    - Rendi minuscolo: modifica tutti i valori in minuscolo.
    - Trasforma con iniziale maiuscola: modifica tutti i valori applicando l’iniziale maiuscola.
    - Rimuovi lettere: rimuovi tutte le lettere e lascia solo altri caratteri.
    - Rimuovi numeri: rimuovi tutti i numeri e lascia solo altri caratteri.
    - Rimuovi punteggiatura: rimuovi tutti i segni di punteggiatura.
    - Elimina spazi: rimuovi gli spazi iniziali e finali.
    - Rimuovi spazi in eccesso: rimuovi gli spazi iniziali e finali e sostituisci gli spazi in eccesso tra caratteri con uno spazio unico.
    - Rimuovi tutti gli spazi: rimuovi tutti gli spazi, compresi gli spazi iniziali e finali e qualsiasi spazio tra i caratteri.
    
    ![](/tableau/current/it-it/prep/it-it/Img/prep_title_case.png)
    
    Impila le operazioni per applicare più operazioni di pulizia ai campi.Ad esempio, seleziona prima Pulisci > Rimuovi numeri, quindi Pulisci > Rimuovi punteggiatura per rimuovere tutti i numeri e la punteggiatura dai valori del campo.
3. Per annullare le modifiche, fai clic sulla freccia Annulla nella parte superiore del riquadro Flusso o rimuovi la modifica dal relativo elenco.

#### Raggruppare e modificare più valori in sequenza

Utilizza questa opzione per selezionare manualmente più valori e raggrupparli in base a un valore standard nella scheda Profilo.Per utilizzare altri metodi per raggruppare i valori, consulta [Eseguire manualmente il mapping di più valori a un valore standard](#group_replace_manual) e [Eseguire automaticamente il mapping di valori a un valore standard utilizzando la corrispondenza parziale](#fuzzy_match).

1. Nella scheda Profilo, seleziona il campo che desideri modificare.
2. Premi Ctrl o Maiusc+clic oppure Command o Maiusc+clic (macOS) e seleziona i valori che desideri raggruppare.
3. Fai clic con il pulsante destro del mouse e seleziona Gruppo dal menu contestuale.Il valore nella selezione su cui fai clic con il tasto destro del mouse diventa il nome predefinito per il nuovo gruppo, ma puoi modificarlo in sequenza.
    
    ![Una colonna di varianti del nome “C Arnold” selezionate con l'azione “Raggruppa”](/tableau/current/it-it/prep/it-it/Img/prep_groupmulti_select.png)
4. Per modificare il nome del gruppo, seleziona il campo raggruppato e modifica il valore. In alternativa, fai clic con il tasto destro del mouse o usa Ctrl+click (Mac) sul campo raggruppato, quindi seleziona Modifica valore dal menu contestuale.
5. Per scomporre i valori dei campi raggruppati, fai clic con il tasto destro del mouse sul campo raggruppato e seleziona Scomponi dal menu contestuale.

#### Sostituire uno o più valori con NULL

Se desideri includere righe di dati nell’analisi escludendo alcuni valori di campo, puoi modificarli in un valore NULL.

1. Nella scheda Profilo , premi Ctrl o Maiusc+clic oppure Command o Maiusc+clic (su Mac) e seleziona i valori che desideri modificare.
2. Fai clic con il tasto destro del mouse o Ctrl+clic (Mac) e seleziona Sostituisci con NULL nel menu.I valori sono sostituiti da NULL e, accanto al valore, appare l’icona del gruppo ![Icona a forma di graffetta.](/tableau/current/it-it/prep/it-it/Img/prep_groupicon.png).
    
    ![Selezionare Sostituisci con NULL per sostituire i valori con un valore NULL.](/tableau/current/it-it/prep/it-it/Img/prep_replacenull2.png)

## Eseguire manualmente il mapping di più valori a un valore standard

Utilizza Raggruppa valori (Raggruppa e sostituisci nelle versioni precedenti) per mappare il valore di un campo da un valore all’altro o seleziona manualmente più valori per raggrupparli.Puoi anche aggiungere nuovi valori per impostare relazioni di mappatura per organizzare i dati.

Ad esempio, diciamo che hai tre valori in un campo: My Company, My Company Incorporated, e My Company Inc. Tutti questi valori rappresentano la stessa azienda, My Company.Utilizza Raggruppa valori per mappare i valori My Company Incorporated e My Company Inc. su My Company, in modo che tutti e tre i valori appaiano nel campo come My Company.

### Mappare più valori su un singolo campo selezionato

1. Nel riquadro Profilo o nel riquadro Risultati, seleziona il campo che desideri modificare.
2. Seleziona Altre opzioni![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png) e Raggruppa valori (Raggruppa e sostituisci nelle versioni precedenti) > Selezione manuale nel menu.
3. Nel riquadro sinistro dell’editor di Raggruppa valori, seleziona il valore del campo che desideri utilizzare come valore di raggruppamento.Questo valore ora appare in alto a destra.
4. Nella sezione inferiore del riquadro destro dell’editor di Raggruppa valori, seleziona i valori che desideri aggiungere al gruppo.
    
    ![Menu Raggruppa valori per ortografia con tre voci selezionate in “Nome prodotto”.](/tableau/current/it-it/prep/it-it/Img/prep_groupreplace4.png)
    
    Per rimuovere i valori dal gruppo, nella sezione superiore del riquadro di destra dell’editor di Raggruppa valori, deseleziona la casella di controllo accanto ai valori.

### Creare un gruppo selezionando più valori

1. Nel riquadro Profilo o nel riquadro Risultati, seleziona il campo che desideri modificare.
2. Seleziona Altre opzioni![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png) e Raggruppa valori (Raggruppa e sostituisci nelle versioni precedenti) > Selezione manuale nel menu.
3. Nel riquadro sinistro dell’editor di Raggruppa valori, seleziona più valori che desideri raggruppare.
4. Nel riquadro di destra dell’editor di Raggruppa valori, fai clic su Raggruppa valori.
    
    ![Menu Raggruppa valori per selezione manuale con più valori selezionati.](/tableau/current/it-it/prep/it-it/Img/prep_groupreplace8.png)
    
    Viene creato un nuovo gruppo utilizzando l’ultimo valore selezionato come nome del gruppo.Per modificare il nome del gruppo, seleziona il campo raggruppato e modifica il valore o fai clic con il tasto destro del mouse o usa Ctrl+clic (MacOS) sul campo raggruppato, quindi seleziona Modifica valore dal menu.
    
    ![Un menu Raggruppa e sostituisci e le relative opzioni per modificare il valore delle buste selezionate.](/tableau/current/it-it/prep/it-it/Img/prep_groupreplace9.png)
    
    ### Aggiungere e identificare valori che non sono nell’insieme di dati
    
    Se desideri mappare i valori del tuo insieme di dati a un nuovo valore che non esiste, aggiungilo utilizzando Raggruppa valori (Raggruppa e sostituisci nelle versioni precedenti).Per identificare facilmente i valori che non sono presenti nell’insieme di dati, questi sono contrassegnati con un punto rosso accanto al nome del valore nell’editor di Raggruppa valori.
    
    Nell’immagine qui sotto, ad esempio, Wyoming e Nevada non sono nell’insieme di dati.
    
    ![Editor Raggruppa valori in Tableau Prep con l'opzione per selezionare i valori da un elenco da aggiungere al gruppo.](/tableau/current/it-it/prep/it-it/Img/prep_outofsample1.png)
    
    I seguenti sono alcuni motivi per cui un valore potrebbe non essere presente nell’insieme di dati:
    
    - Hai appena aggiunto il nuovo valore manualmente.
    - Il valore non è più presente nei dati.
    - Il valore è presente nei dati, ma non nell’insieme di dati campionati.
    
    Per aggiungere un nuovo valore:
    
    1. Nel riquadro Profilo o nel riquadro Risultati, seleziona il campo che desideri modificare.
    2. Fai clic su Altre opzioni![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png) e seleziona Raggruppa valori (Raggruppa e sostituisci nelle versioni precedenti) > Selezione manuale nel menu di scelta rapida.
    3. Nel riquadro di sinistra dell’editor di Raggruppa valori, fai clic sull’icona del segno più ![Pulsante con il segno più.](/tableau/current/it-it/prep/it-it/Img/prep_addicon.png) per aggiungere un nuovo valore.
    4. Digita un nuovo valore nel campo e premi Invio per aggiungerlo.
        
        ![Editor Raggruppa valori in Tableau Prep che mostra un nuovo valore digitato nel campo valore.](/tableau/current/it-it/prep/it-it/Img/prep_OOSAdd.png)
    5. Nel riquadro di destra, seleziona i valori che desideri mappare sul nuovo valore.
        
        ![Editor Raggruppa valori in Tableau Prep che mostra i valori che non sono presenti nell'insieme di dati, contrassegnati con un punto rosso accanto ai nomi dei valori.](/tableau/current/it-it/prep/it-it/Img/prep_OOSMap.png)
    6. (Facoltativo) Per aggiungere nuovi valori aggiuntivi al valore mappato, fai clic sul pulsante con il segno più ![Pulsante con il segno più.](/tableau/current/it-it/prep/it-it/Img/prep_addicon.png) nel riquadro di destra nell’editor di Raggruppa valori.

## Eseguire automaticamente il mapping di valori a un valore standard utilizzando la corrispondenza parziale

Per cercare e raggruppare automaticamente valori simili, utilizza uno degli algoritmi di corrispondenza parziale.I valori dei campi sono raggruppati sotto il valore che appare più frequentemente.Rivedi i valori raggruppati e aggiungi o rimuovi i valori nel gruppo secondo le tue necessità.

Se utilizzi i ruoli dati per convalidare i valori del campo, è possibile utilizzare l’opzione Raggruppa valori (Raggruppa e sostituisci nelle versioni precedenti) per abbinare valori non validi con valori validi.Per maggiori informazioni, consulta [Raggruppare valori simili per ruolo dati](https://help.tableau.com/current/prep/it-it/prep_validate_data.htm#Group_datarole)

Scegli una delle seguenti opzioni per raggruppare i valori:

- Pronuncia: trova e raggruppa valori che si pronunciano in modo simile.Questa opzione utilizza l’algoritmo Metaphone 3, che indicizza le parole in base alla loro pronuncia ed è particolarmente adatto alle parole inglesi.Questo tipo di algoritmo è utilizzato da molti dei correttori ortografici più diffusi.Questa opzione non è disponibile per i ruoli dati.
- Caratteri comuni: trova e raggruppa i valori che hanno lettere o numeri in comune.Questa opzione utilizza l’algoritmo ngram fingerprint, il quale indicizza le parole in base ai loro caratteri unici dopo aver rimosso la punteggiatura, i duplicati e gli spazi bianchi.Questo algoritmo funziona con tutte le lingue supportate.Questa opzione non è disponibile per i ruoli dati.
    
    Ad esempio, questo algoritmo abbinerebbe nomi rappresentati sia come "John Smith" che "Smith, John" perché entrambi generano la chiave "hijmnost".Poiché questo algoritmo non considera la pronuncia, il valore "Tom Jhinois" avrebbe la stessa chiave "hijmnost" e sarebbe incluso nel gruppo.
- Ortografia: trova e raggruppa i valori di testo che sono scritti in modo simile.Questa opzione utilizza l’algoritmo della distanza di Levenshtein per calcolare una distanza di modifica tra due valori di testo utilizzando una soglia predefinita fissa.Quindi li raggruppa quando la distanza di modifica è inferiore al valore di soglia.Questo algoritmo funziona con tutte le lingue supportate.È disponibile per l'utilizzo dopo l'applicazione di un ruolo dati.In tal caso, i valori non validi corrispondono al valore più vicino a quello valido utilizzando la distanza di modifica.Se il valore standard non è incluso nell’esempio dell’insieme di dati, Tableau Prep lo aggiunge automaticamente e contrassegna il valore come non presente nell’insieme di dati originale.
- Pronuncia + ortografia: se assegni un ruolo dati ai tuoi campi, puoi utilizzare tale ruolo dati per associare e raggruppare i valori con il valore standard definito dal ruolo dati.Questa opzione quindi associa i valori non validi al valore valido più simile in base all’ortografia e alla pronuncia.Se il valore standard non è incluso nell’esempio dell’insieme di dati, Tableau Prep lo aggiunge automaticamente e contrassegna il valore come non presente nell’insieme di dati originale.Questa opzione è la più adatta per le parole inglesi.
    
    Per maggiori informazioni, consulta [Pulire e dare forma ai dati](#Group_datarole).Per saperne di più su questi algoritmi di corrispondenza fuzzy,Consulta [Automated Grouping in Tableau Prep Builder](https://www.tableau.com/it-it/blog/automated-grouping-tableau-prep-builder) (in inglese) su Tableau.com.

### Raggruppa valori simili utilizzando la corrispondenza fuzzy

1. Nel riquadro Profilo o nel riquadro Risultati, seleziona il campo che desideri modificare.
2. Fai clic su Altre opzioni![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png), seleziona Raggruppa valori, quindi seleziona una delle seguenti opzioni:
    
    - Pronuncia
    - Caratteri comuni
    - Ortografia
    
    ![Un menu a discesa visualizza Raggruppa valori in base alle scelte.](/tableau/current/it-it/prep/it-it/Img/prep_groupreplace7.png)
    
    Tableau Prep Builder trova e raggruppa i valori corrispondenti e li sostituisce con il valore che si verifica più frequentemente nel gruppo.
3. Rivedi i raggruppamenti e aggiungi o rimuovi manualmente i valori, oppure modificali secondo le tue necessità.Quindi, fai clic su Fatto.

![Menu Raggruppa valori per ortografia con tre voci selezionate in “Nome prodotto”.](/tableau/current/it-it/prep/it-it/Img/prep_groupreplace6.png)

### Regolare i risultati durante il raggruppamento dei valori dei campi

Se si raggruppano valori simili per Ortografia o Pronuncia, puoi modificare i risultati utilizzando il dispositivo di scorrimento nel campo per regolare il livello di complessità dei parametri di raggruppamento.

A seconda dell’impostazione del dispositivo di scorrimento, è possibile avere maggiore controllo sul numero di valori inclusi in un gruppo e sul numero di gruppi creati.Per impostazione predefinita, Tableau Prep rileva l’impostazione di raggruppamento ottimale e mostra il dispositivo di scorrimento in quella posizione.

Quando modifichi la soglia, Tableau Prep analizza un campione dei valori per determinare il nuovo raggruppamento.I gruppi generati dall’impostazione vengono salvati e registrati nel riquadro Modifiche, ma l’impostazione della soglia non viene salvata.Alla successiva apertura dell’editor Raggruppa valori, per cambiare una modifica esistente o apportare una nuova modifica, il dispositivo di scorrimento della soglia viene visualizzato nella posizione predefinita, permettendo di apportare modifiche in base all’insieme di dati corrente.

1. Nel riquadro Profilo o nel riquadro Risultati, seleziona il campo che desideri modificare.
2. Fai clic su Altre opzioni![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png), seleziona Raggruppa valori (Raggruppa e sostituisci nelle versioni precedenti), quindi seleziona una delle seguenti opzioni:
    
    - Pronuncia
    - Ortografia
    
    ![Uno strumento per le corrispondenze fuzzy raggruppa i nomi in base alla pronuncia.](/tableau/current/it-it/prep/it-it/Img/prep_fuzzy_slider1.png)
    
    Tableau Prep trova e raggruppa i valori che corrispondono e li sostituisce con il valore con maggiori occorrenze nel gruppo.
3. Nel riquadro sinistro dell’editor Raggruppa valori, trascina il dispositivo di scorrimento su uno dei 5 livelli di soglia per modificare i risultati.
    
    ![Finestra di dialogo Raggruppa per pronuncia con un elenco di nomi di città raggruppati.](/tableau/current/it-it/prep/it-it/Img/prep_fuzzy_slider2.png)
    
    Per impostare una soglia più rigida, sposta il cursore a sinistra.In questo modo si ottengono meno risultati e si creano meno gruppi.Per impostare una soglia più ampia, sposta il cursore verso destra.In questo modo si ottengono più risultati e si creano più gruppi.
4. Fai clic su Fine per salvare le modifiche.

## Altri articoli in questa sezione