---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e00eccabaf5ff54bda3fe0433d182adda8cabb4beb8b64726d659888f389a959
title: Creare un campo calcolato semplice
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/calculations_calculatedfields_formulas.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/calculations_calculatedfields_formulas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d6022f7614492023d44e7093378a8d2dfdc374ee0cd4a9dad4ca364011d599ca
description: Create a simple calculated field, such as Profit Ratio, using a formula from existing fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Creare un campo calcolato semplice

A volte l’origine dati non contiene un campo (o una colonna) necessario per l’analisi. Ad esempio, l’origine dati potrebbe contenere campi con valori per le Vendite e il Profitto, ma non per il Rapporto dei profitti. In questo caso, puoi creare un campo calcolato per il Rapporto dei profitti utilizzando i dati dei campi Vendite e Profitto.

Questo argomento mostra come creare un semplice campo calcolato utilizzando un esempio.

## Fase 1: crea il campo calcolato

1. In un foglio di lavoro in Tableau, seleziona Analisi > Crea campo calcolato.
2. Nell’editor di calcolo che si apre, attribuisci un nome al campo calcolato. In questo esempio il campo calcolato si chiama **Rapporto profitti/fatturato**.

## Fase 2: immetti una formula

1. Nell’editor di calcolo immetti la seguente formula:
    
    SUM(\[Profit\])/SUM(\[Sales\])
    
    Le formule utilizzano una combinazione di funzioni, campi e operatori. Per saperne di più sulla creazione di formule in Tableau, consulta [Scrittura dei calcoli in Tableau](https://help.tableau.com/current/public/desktop/it-it/functions_operators.htm) e [Funzioni in Tableau](https://help.tableau.com/current/public/desktop/it-it/functions.htm).
2. Al termine, fai clic su **OK**. Il nuovo campo calcolato viene aggiunto al riquadro Dati. L’icona del tipo di dati è preceduta dal segno = per indicare che si tratta di un campo calcolato.

Ora sei pronto a utilizzare il campo calcolato nella vista.

## Controlla il tuo lavoro! Guarda come creare un campo calcolato semplice in azione:

## Vedi anche

[Introduzione ai calcoli in Tableau](https://help.tableau.com/current/public/desktop/it-it/calculations_calculatedfields_create.htm)

[Scrittura dei calcoli in Tableau](https://help.tableau.com/current/public/desktop/it-it/functions_operators.htm)

[Funzioni in Tableau](https://help.tableau.com/current/public/desktop/it-it/functions.htm)

[Creare Espressioni Level of Detail in Tableau](https://help.tableau.com/current/public/desktop/it-it/calculations_calculatedfields_lod.htm)

[Trasformare i valori con i calcoli tabella](https://help.tableau.com/current/public/desktop/it-it/calculations_tablecalculations.htm)