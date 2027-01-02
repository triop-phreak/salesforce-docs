---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c159f1d595921edf0b7f81fcf97b2f096826facd87c25a4fc0ddedc68bbcd28
title: Lingua e impostazioni locali
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/public/desktop/workbook_language.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/it-it/workbook_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 092a0f5af1134290b9328e19acf35fe66afb71d6a2c4a9fc49966c0e9be18d6a
description: Set the language and locale for Tableau Desktop and workbooks.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Lingua e impostazioni locali

Per configurare la formattazione di data e numeri, scegli File > Cartella di lavoro locale.Per impostazione predefinita, le impostazioni locali sono impostate su Automatico, il che significa che la località corrisponde alle impostazioni locali quando viene aperta la cartella di lavoro.Può risultare utile se stai creando una cartella di lavoro che verrà visualizzata in molte lingue diverse e se desideri che le date e i numeri vengano aggiornati di conseguenza.Quando selezioni impostazioni locali specifiche, la cartella di lavoro non viene modificata indipendentemente da chi la apre.

Tableau verifica ciò che segue per determinare le impostazioni locali della cartella di lavoro:

1. Impostazioni locali della cartella di lavoro (impostazione esplicita)
2. Impostazioni locali di Windows o di Mac
3. Lingua di Tableau

Se nessuna delle precedenti è stata impostata, le impostazioni locali della cartella di lavoro sono quelle della lingua inglese.

## Ordinamento del giorno della settimana

Devi impostare le impostazioni locali della cartella di lavoro in modo che Tableau possa ordinare i giorni della settimana nell’ordine cronologico corretto.In caso contrario, Tableau visualizza i nomi dei giorni in ordine alfabetico.Se le impostazioni locali sono appropriate, puoi ordinare i giorni della settimana manualmente.Consulta [Ordinare i dati in una visualizzazione](https://help.tableau.com/v0.0/public/desktop/it-it/sortgroup_sorting_computed_howto.htm).