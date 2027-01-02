---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 72b6fc42cfe745f651bcc2474895e81b68b0db9bffff81d098179ee46410a82b
title: Rotazione perfetta tramite pivot
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/buildmanual_multidimensional_perfectpivot.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/buildmanual_multidimensional_perfectpivot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ade0cb99025dd342798269c71a4b3f400904999f42e247a18a75477b543745f3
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

![Un grafico che mostra i profitti per stato e prodotto, segmentati per mercato.](/tableau/current/it-it/pro/desktop/it-it/Img/pivot1.png)