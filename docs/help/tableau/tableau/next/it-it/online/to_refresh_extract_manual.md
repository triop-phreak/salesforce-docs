---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3317161cb6f97bbdb603c0ca9e43b8c60ae435d1daf9e2c0ce830757145702c1
title: Avviare manualmente un’attività di aggiornamento
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/online/to_refresh_extract_manual.md
canonical_url: https://help.tableau.com/v0.0/online/it-it/to_refresh_extract_manual.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4170a92d93d20ff6b2c014312187dc67cd527159536fc3313f3ae5c908ca66af
description: Manually start an extract refresh task on Tableau Cloud or Bridge.
---
[Passa al contenuto principale](#main-content)

# Avviare manualmente un’attività di aggiornamento

È possibile aggiornare le estrazioni di dati ospitati con la maggior parte dei provider di dati cloud direttamente in Tableau Cloud. È possibile eseguire un aggiornamento da Tableau Bridge per le origini dati impostate.

Se un’origine dati prevede aggiornamenti pianificati, l’esecuzione di un aggiornamento manuale non influisce sulla pianificazione.

## Eseguire un aggiornamento su Tableau Cloud

1. Accedi al sito Tableau Cloud su cui è stata pubblicata l’origine dati.
2. Nella pagina Origini dati, seleziona l’icona Altre azioni (…) accanto all’origine dati che desideri aggiornare e quindi seleziona Aggiorna estrazioni ora dal menu.
    
    ![](/tableau/next/it-it/online/it-it/Img/data_source_refresh_manual_221x707.png)
3. In Aggiorna estrazioni ora, fai clic su Aggiornamento incrementale o su Aggiornamento completo.
    
    ![](/tableau/next/it-it/online/it-it/Img/data_source_refresh_now_617x132.png)

Aggiornamento incrementale

Questa opzione recupera e aggiunge all’estrazione solo i nuovi dati, riducendo il tempo di download.

Aggiornamento completo

Questa opzione ricostruisce da zero l’intera estrazione dati, operazione che può richiedere più tempo e risultare costosa per il database.

**Nota:** per le origini dati che hanno aggiornamenti pianificati, gli amministratori del sito possono avviare un aggiornamento anche dal menu Azioni della pagina Attività > Aggiornamenti estrazioni.

## Eseguire un aggiornamento nel client Tableau Bridge

Apri Tableau Bridge dalla barra delle applicazioni di Windows e seleziona l’icona Esegui ora (![](/tableau/next/it-it/online/it-it/Img/to_sync_runnow_icon.png)) per l’origine dati.