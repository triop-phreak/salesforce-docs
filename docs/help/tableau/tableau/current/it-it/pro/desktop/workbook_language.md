---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a8518c2b6237da20b1d5c1bb4650f759e047d8226b34c862ddd5be57e90f88bf
title: Lingua e impostazioni locali
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/workbook_language.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/workbook_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 38a0a8ffd0a48b09068c23c8a8f89e126d05fd676a0659f859253751e37a692f
description: Set the language and locale for Tableau Desktop and workbooks.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Lingua e impostazioni locali

Tableau Desktop è localizzato in diverse lingue.

Quando esegui Tableau per la prima volta, l’applicazione rileva la località del computer e, se supportata, viene utilizzata la lingua appropriata.In caso di utilizzo di una lingua non supportata, per impostazione predefinita l’applicazione viene mostrata in lingua inglese.

## Impostare una lingua

Puoi configurare Tableau per mostrare l’interfaccia utente (menu, messaggi e così via) scegliendo Guida > Scegli la lingua dal menu superiore.Dopo aver modificato questa impostazione, devi riavviare l’applicazione per rendere effettive le modifiche.Non devi modificare questa impostazione per ogni cartella di lavoro.

![Menu della Guida per scegliere l'impostazione della lingua.](/tableau/current/it-it/pro/desktop/it-it/Img/desktop_help_language_menu.png)

## Scegliere le impostazioni locali

Per configurare la formattazione di data e numeri, scegli File > Cartella di lavoro locale.Per impostazione predefinita, le impostazioni locali sono impostate su Automatico, il che significa che la località corrisponde alle impostazioni locali quando viene aperta la cartella di lavoro.Può risultare utile se stai creando una cartella di lavoro che verrà visualizzata in molte lingue diverse e se desideri che le date e i numeri vengano aggiornati di conseguenza.Quando selezioni impostazioni locali specifiche, la cartella di lavoro non viene modificata indipendentemente da chi la apre.

Tableau verifica ciò che segue per determinare le impostazioni locali della cartella di lavoro:

1. Impostazioni locali della cartella di lavoro (impostazione esplicita)
2. Impostazioni locali di Windows o di Mac
3. Lingua di Tableau

Se nessuna delle precedenti è stata impostata, le impostazioni locali della cartella di lavoro sono quelle della lingua inglese.

## Ordinamento del giorno della settimana

Devi impostare le impostazioni locali della cartella di lavoro in modo che Tableau possa ordinare i giorni della settimana nell’ordine cronologico corretto.In caso contrario, Tableau visualizza i nomi dei giorni in ordine alfabetico.Se le impostazioni locali sono appropriate, puoi ordinare i giorni della settimana manualmente.Consulta [Ordinare i dati in una visualizzazione](https://help.tableau.com/current/pro/desktop/it-it/sortgroup_sorting_computed_howto.htm).