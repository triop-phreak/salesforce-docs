---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 615f536ba52c2eb94d129d50f1ac7a4c1a6ba0514da6440b3d2d76f6458fddc8
title: Rotazione perfetta tramite pivot
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/pro/desktop/buildmanual_multidimensional_perfectpivot.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/it-it/buildmanual_multidimensional_perfectpivot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e47a1591360bbdda6aa5be6c8f8b5884d9459724bd376980bd42048805cb7f3c
description: Understand perfect pivoting to work with cube hierarchy levels across worksheet shelves.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Rotazione perfetta tramite pivot

**Nota:** le seguenti informazioni si applicano solo a determinate origini dati multidimensionali.

In Tableau, il principio di rotazione perfetta si riferisce alle gerarchie in questi modi:

- Utilizzando diversi livelli di dettaglio, compresi i livelli di esclusione (ad esempio, Paese e Città, ma non Stato).
- Utilizzando diversi livelli di dettaglio su diversi spazi di fogli di lavoro (ad esempio, Famiglia prodotti nello spazio Colonne e Reparto prodotti nel Colore).
- Utilizzando diversi livelli di dettaglio in disordine (ad esempio, Trimestre prima dell’anno).

Nella vista seguente, ad esempio, la gerarchia Mercato viene suddivisa per mostrare il livello Stato come Righe e il livello Regione come Colore.

![Un grafico che mostra i profitti per stato e prodotto, segmentati per mercato.](/tableau/next/it-it/pro/desktop/it-it/Img/pivot1.png)