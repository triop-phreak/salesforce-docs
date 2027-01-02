---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eec90199e88411f2bd0b92136cc4cd08aea8b0fd4992a9dbc9b51356126d0375
title: Attività in background per estrazioni
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/adminview_backgrnd.md
canonical_url: https://help.tableau.com/current/server/it-it/adminview_backgrnd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 15a4f5ab37ebe9c336d0ed1a714a8f5550dd743f3c93a9782254dc3440c55d51
description: Use the Background Tasks for Extracts admin view to monitor extract refresh task status and errors.
---
[Passa al contenuto principale](#main-content)

# Attività in background per estrazioni

La vista Attività in background per estrazioni visualizza le attività specifiche di estrazione che vengono eseguite sul server.

![Il grafico delle serie temporali mostra il numero di estrazioni eseguite sul server negli ultimi sette giorni, mentre il grafico a barre illustra il conteggio giornaliero delle estrazioni riuscite e non riuscite.](/tableau/current/it-it/server/it-it/Img/adminview_extract.png)

## Comprendere la vista

Per comprendere meglio questa vista amministrativa pre-strutturata, prendi nota di quanto segue:

- La tabella, "Quali estratti sono stati eseguiti su questo server", elenca gli estratti eseguiti nel periodo di tempo specificato nella Timeline.
- Puoi fare clic su Positivo o Errore per filtrare la tabella in base allo stato.
- Puoi anche fare clic su un’attività specifica per aggiornare il grafico "Quanto tempo ha richiesto l’estrazione" per l’attività selezionata.
- La tabella "Quanti estratti hanno uno stato positivo o di errore" aggiorna lo stato dell’attività (positivo o di errore), ma il conteggio degli estratti con risultato positivo o di errore non cambia.

### Stato

Le attività possono avere uno stato positivo o di errore.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Icona</th><th>Descrizione</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server/it-it/Img/icon_adminview_error.png" alt="Icona di errore nella vista amministratore."></td><td><b>Errore</b>: il server non è stato in grado di completare l’attività.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server/it-it/Img/icon_adminview_success.png" alt="Icona di risultato positivo nella vista amministratore."></td><td><b>Positivo</b>: il server ha completato l’attività.</td></tr></tbody></table>

### Vedere i dettagli di un’attività

Per i dettagli sull’attività, utilizza il mouse per passare sull’icona di risultato positivo o di errore.

![Informazioni sullo stato dell'estrazione.](/tableau/current/it-it/server/it-it/Img/adminview_extract_details.png)