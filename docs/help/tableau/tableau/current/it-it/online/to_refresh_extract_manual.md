---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9927a1a12d93e9daf68b7f9e078e48500d30451ad51470a8cb4150a4bba34f68
title: Avviare manualmente un’attività di aggiornamento
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/to_refresh_extract_manual.md
canonical_url: https://help.tableau.com/current/online/it-it/to_refresh_extract_manual.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f300ea93c7912f30dea2f662bf34c09ed2d301340b877e38aa3c417ca0ee89c2
description: Manually start an extract refresh task on Tableau Cloud or Bridge.
---
[Passa al contenuto principale](#main-content)

# Avviare manualmente un’attività di aggiornamento

È possibile aggiornare le estrazioni di dati ospitati con la maggior parte dei provider di dati cloud direttamente in Tableau Cloud. È possibile eseguire un aggiornamento da Tableau Bridge per le origini dati impostate.

Se un’origine dati prevede aggiornamenti pianificati, l’esecuzione di un aggiornamento manuale non influisce sulla pianificazione.

## Eseguire un aggiornamento su Tableau Cloud

1. Accedi al sito Tableau Cloud su cui è stata pubblicata l’origine dati.
2. Nella pagina Origini dati, seleziona l’icona Altre azioni (…) accanto all’origine dati che desideri aggiornare e quindi seleziona Aggiorna estrazioni ora dal menu.
    
    ![](/tableau/current/it-it/online/it-it/Img/data_source_refresh_manual_221x707.png)
3. In Aggiorna estrazioni ora, fai clic su Aggiornamento incrementale o su Aggiornamento completo.
    
    ![](/tableau/current/it-it/online/it-it/Img/data_source_refresh_now_617x132.png)

Aggiornamento incrementale

Questa opzione recupera e aggiunge all’estrazione solo i nuovi dati, riducendo il tempo di download.

Aggiornamento completo

Questa opzione ricostruisce da zero l’intera estrazione dati, operazione che può richiedere più tempo e risultare costosa per il database.

**Nota:** per le origini dati che hanno aggiornamenti pianificati, gli amministratori del sito possono avviare un aggiornamento anche dal menu Azioni della pagina Attività > Aggiornamenti estrazioni.

## Eseguire un aggiornamento nel client Tableau Bridge

Apri Tableau Bridge dalla barra delle applicazioni di Windows e seleziona l’icona Esegui ora (![](/tableau/current/it-it/online/it-it/Img/to_sync_runnow_icon.png)) per l’origine dati.