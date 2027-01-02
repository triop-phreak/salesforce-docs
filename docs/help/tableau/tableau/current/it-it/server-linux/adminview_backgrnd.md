---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 775d9e1e70376262d707508d9ff832bf43471ca2dae8e953c0a22324ccd08371
title: Attività in background per estrazioni
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/adminview_backgrnd.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/adminview_backgrnd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eccde30ea0ba6c9b7e11ef45ef956636980579999e2249d2d066c265adcfe67a
description: Use the Background Tasks for Extracts admin view to monitor extract refresh task status and errors.
---
[Passa al contenuto principale](#main-content)

# Attività in background per estrazioni

La vista Attività in background per estrazioni visualizza le attività specifiche di estrazione che vengono eseguite sul server.

![Il grafico delle serie temporali mostra il numero di estrazioni eseguite sul server negli ultimi sette giorni, mentre il grafico a barre illustra il conteggio giornaliero delle estrazioni riuscite e non riuscite.](/tableau/current/it-it/server-linux/it-it/Img/adminview_extract.png)

## Comprendere la vista

Per comprendere meglio questa vista amministrativa pre-strutturata, prendi nota di quanto segue:

- La tabella, "Quali estratti sono stati eseguiti su questo server", elenca gli estratti eseguiti nel periodo di tempo specificato nella Timeline.
- Puoi fare clic su Positivo o Errore per filtrare la tabella in base allo stato.
- Puoi anche fare clic su un’attività specifica per aggiornare il grafico "Quanto tempo ha richiesto l’estrazione" per l’attività selezionata.
- La tabella "Quanti estratti hanno uno stato positivo o di errore" aggiorna lo stato dell’attività (positivo o di errore), ma il conteggio degli estratti con risultato positivo o di errore non cambia.

### Stato

Le attività possono avere uno stato positivo o di errore.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Icona</th><th>Descrizione</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server-linux/it-it/Img/icon_adminview_error.png" alt="Icona di errore nella vista amministratore."></td><td><b>Errore</b>: il server non è stato in grado di completare l’attività.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server-linux/it-it/Img/icon_adminview_success.png" alt="Icona di risultato positivo nella vista amministratore."></td><td><b>Positivo</b>: il server ha completato l’attività.</td></tr></tbody></table>

### Vedere i dettagli di un’attività

Per i dettagli sull’attività, utilizza il mouse per passare sull’icona di risultato positivo o di errore.

![Informazioni sullo stato dell'estrazione.](/tableau/current/it-it/server-linux/it-it/Img/adminview_extract_details.png)