---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7d46caf7e6ee88cdcafbbc2f32407012ca10a6f4e6d9b2420f2e5f58b1f82407
title: Formattare a livello di cartella di lavoro
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/formatting_workbook.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/formatting_workbook.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ea0a38be0e334245da514535253f0376768a5a6a687f81ec492a7fafd8fa88e1
description: Format fonts, titles, and lines at the workbook level for consistency across views.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Formattare a livello di cartella di lavoro

Puoi modificare rapidamente l’aspetto di caratteri, titoli e linee in ogni vista di una cartella di lavoro specificando le impostazioni di formattazione a livello di cartella di lavoro, anziché a livello di foglio di lavoro.

Ad esempio, puoi utilizzare un carattere, una dimensione e un colore specifico in modo che tutte le viste siano conformi al marchio dell’azienda.Puoi inoltre rimuovere le linee della griglia dalle viste o renderle più evidenti aumentando le dimensioni o il colore dei pixel.

Puoi inoltre modificare il tema utilizzato dalla cartella di lavoro.I temi controllano elementi come il carattere predefinito, i colori e lo spessore della linea.Quando crei una nuova cartella di lavoro, quest’ultima utilizza automaticamente il tema Predefinito, che integra le best practice visive.

## Modificare le linee della cartella di lavoro  

Puoi modificare ogni tipo di linea per tutte le viste della cartella di lavoro oppure solo alcuni tipi di linee, ad esempio le linee di tendenza.Puoi inoltre disattivare determinati tipi di linee, incluse le linee della griglia.

Quando apporti modifiche alle impostazioni della riga della cartella di lavoro, appare un punto grigio accanto all’impostazione nel riquadro Formato della cartella di lavoro.È possibile ripristinare rapidamente le impostazioni predefinite tramite il pulsante Ripristina predefinite.

In Tableau, l’opacità della linea è collegata al colore della linea.Se imposti l’opacità di una linea a livello di cartella di lavoro, tutti i fogli di lavoro della cartella di lavoro riceveranno anche l’impostazione del colore della cartella di lavoro per tale linea.Se hai bisogno di modificare l’opacità di una linea e mantenere impostazioni di colore diverse per un tipo di linea, modifica l’opacità a livello di foglio di lavoro invece che a livello della cartella di lavoro.

1. Nel menu Formato, seleziona Cartella di lavoro.
2. Il riquadro Formato della cartella di lavoro sostituisce il riquadro Dati a sinistra e fornisce una serie di elenchi a discesa in cui puoi modificare tutte le impostazioni della linea di una cartella di lavoro.
    
    ![Opzioni di formattazione delle linee nella finestra di dialogo Formato della cartella di lavoro.](/tableau/current/it-it/public/desktop/it-it/Img/workbook_lines.png)

Per verificare che la modifica sia stata applicata a ogni vista della cartella di lavoro, puoi utilizzare le anteprime.Fai clic con il pulsante destro del mouse su un’anteprima e seleziona Aggiorna tutte le anteprime.

## Modificare il carattere della cartella di lavoro

Puoi modificare tutti i caratteri della cartella di lavoro oppure soltanto i caratteri in determinate aree, ad esempio i titoli dei fogli di lavoro.

1. Nel menu Formato, seleziona Cartella di lavoro.
2. Il riquadro Formato della cartella di lavoro sostituisce il riquadro Dati a sinistra e fornisce una serie di elenchi a discesa in cui puoi modificare tutte le impostazioni del carattere di una cartella di lavoro, nonché le impostazioni per i titoli dei fogli di lavoro, le storie e le dashboard.
    
    Nota: se stai modificando la cartella di lavoro online, il riquadro Formato della cartella di lavoro apparirà sulla destra.
    
    ![Finestra di dialogo Formato della cartella di lavoro.](/tableau/current/it-it/public/desktop/it-it/Img/wksht_7.png)
    
    Se hai apportato modifiche al carattere a livello di foglio di lavoro, ad esempio in una scheda di filtro o in un titolo del foglio di lavoro, la modifica del carattere a livello di cartella di lavoro sovrascriverà tali modifiche.

## Aggiornare o modificare il tema della cartella di lavoro (solo Tableau Desktop)

Se la cartella di lavoro è impostata su un tema diverso da Predefinito, la cartella manterrà tale tema quando passi da una versione di Tableau a un’altra, ma puoi facilmente modificare il tema in Predefinito.Al contrario, puoi modificare il tema della cartella di lavoro dal tema Predefinito a un tema diverso, precedente.

Se hai eseguito l’aggiornamento dalla versione 9.3 alla versione 10.x e il tema era impostato su Predefinito nella versione 9.3, nella versione 10.x si imposterà il tema Precedente.Dopo aver modificato il tema su Predefinito, verifica la cartella di lavoro per assicurarti che gli elementi siano opportunamente dimensionati.Potrebbe essere necessario apportare manualmente alcune modifiche.

1. Nel menu Formato, seleziona Tema cartella di lavoro.
2. Scegli un tema.
    
    ![Opzione per applicare il tema cartella di lavoro predefinito.](/tableau/current/it-it/public/desktop/it-it/Img/format_workbook3.png)
    
    Ogni tema è associato a una versione diversa di Tableau Desktop.
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><th style="text-align: left;">Questo tema della cartella di lavoro...</th><th style="text-align: left;">È associato a queste versioni di Tableau...</th></tr><tr><td>Smooth</td><td>Versione 10.x e successiva</td></tr><tr><td>Clean</td><td>Versioni 8.0.x – 9.3.x</td></tr><tr><td>Modern</td><td>Versioni 3.5 – 7.0.x</td></tr><tr><td>Classic</td><td>Versioni 1.0 – 3.2</td></tr></tbody></table>

## Ripristinare le impostazioni predefinite di una cartella di lavoro

Quando apporti modifiche alle impostazioni del carattere della cartella di lavoro, appare un punto grigio accanto all’impostazione nel riquadro Formato della cartella di lavoro.È possibile ripristinare rapidamente le impostazioni predefinite tramite il pulsante Ripristina predefinite.

1. Nel menu Formato, seleziona Cartella di lavoro.
2. Nel riquadro Formato della cartella di lavoro fai clic su Ripristina alle impostazioni predefinite.
    
    ![Finestra di dialogo Formato della cartella di lavoro con i titoli dei fogli di lavoro impostati su Verdana 15 punti.](/tableau/current/it-it/public/desktop/it-it/Img/formatting_reset_defaults.png)

## Altri articoli in questa sezione