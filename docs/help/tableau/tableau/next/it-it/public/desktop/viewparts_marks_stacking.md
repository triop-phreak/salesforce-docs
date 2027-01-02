---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b99c3bc81741170ce619611d04e916929dbe4d6e054338ca8f0531a60a702357
title: Indicatori a pila
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/public/desktop/viewparts_marks_stacking.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/it-it/viewparts_marks_stacking.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 869cd100edfab6b442f8bcec64eb452ee860e27d087db92e516f6ae077f640b0
description: Understand how marks are stacked along a numeric axis.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Indicatori a pila

Impilare gli indicatori è importante quando la vista dei dati include assi numerici. Ciò significa che almeno una misura è stata posizionata negli spazi Righe o Colonne. Se gli indicatori sono impilati, vengono disegnati cumulativamente lungo un asse. Se gli indicatori non sono impilati, vengono disegnati in modo indipendente lungo un asse. Possono quindi sovrapporsi.

Impilare gli indicatori è particolarmente utile per i grafici a barre, per questo motivo Tableau impila automaticamente le barre. Potresti scoprire che impilare gli indicatori è utile per altri indicatori, le linee, ad esempio.

Puoi controllare se gli indicatori sono impilati o sovrapposti in una determinata vista selezionando la voce di menu Analisi > Indicatori a pila.

Puoi consentire a Tableau di selezionare automaticamente se gli indicatori sono impilati o puoi specificare On o Off. L’impostazione predefinita è Automatico. Quando sei in modalità automatica, il menu Indicatori a pila mostra se i gli indicatori impilati sono attivi o meno.

Se selezioni On o Off nel menu Indicatori a pila passi in modalità manuale. La selezione rimane in qualsiasi modifica apportata alla vista.

Gli esempi seguenti illustrano gli indicatori di impilamento.

## Esempio: impilamento delle barre

Considera le barre impilate visualizzate sotto. Sono state create posizionando una dimensione nello spazio Colonne, inserendo una misura nello spazio Righe e codificando per colore i dati in base a una dimensione (cioè, rilasciando una dimensione su Colore nella scheda Indicatori).

![Grafico a barre impilate del profitto per segmento di clienti e modalità di spedizione.](/tableau/next/it-it/public/desktop/it-it/Img/stackmarks_4.png)

## Esempio: impilamento delle righe

Considera le righe impilate visualizzate sotto. Sono state create posizionando una dimensione della data nello spazio Colonne, inserendo una misura nello spazio Righe e codificando per colore i dati in base a una dimensione (cioè, rilasciando una dimensione su Colore nella scheda Indicatori). Poiché il tipo di indicatore è la linea, gli indicatori non vengono automaticamente impilati. Al contrario, vengono disegnati indipendentemente dall’asse orizzontale.

![Grafico a linee del profitto per segmento di clienti.](/tableau/next/it-it/public/desktop/it-it/Img/stackmarks_2.png)