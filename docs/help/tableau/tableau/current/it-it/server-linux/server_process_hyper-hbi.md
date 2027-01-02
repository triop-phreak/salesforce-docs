---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 735f7b9aa61b79fcef564822930deddf4cd54e6419fa625814df7ddb6e428c9f
title: Servizio Hyper HBI
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server_process_hyper-hbi.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server_process_hyper-hbi.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bfb6b4f554d70474f60caa7c34e69f600c3a7af6fce0f35c03d348bc2e20df1c
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[Passa al contenuto principale](#main-content)

# Servizio Hyper HBI

Il servizio Hyper HBI supporta l’esecuzione di query in linguaggio naturale Waii.Avvia un processo Hyper dedicato che esegue il codice SQL generato dall’intelligenza artificiale prodotto dal servizio Waii e chiama HBI (servizio VizQL Data) tramite le UDF di Arrow Flight.È diverso dal processo Hyper standard che gestisce le query di estrazione.

Il servizio Hyper HBI è disponibile se hai una licenza Server+ e la funzionalità Waii è abilitata.Non è disponibile quando la modalità FIPS è abilitata, perché il servizio Waii non è compatibile con FIPS.

**Importante:** questo servizio richiede una configurazione specifica di PostgreSQL (il repository) e non può essere installato o abilitato se tale elemento non è presente.Per maggiori informazioni, consulta [Informazioni su Tableau Server e l’estensione pgvector in PostgreSQL](https://help.tableau.com/current/server-linux/it-it/server_repository_pgvector.htm).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> HyperHBI Service (<code>hyperhbi</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Stato</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lo stato del processo  Hyper HBI Service è visibile nella pagina Stato e dalla riga di comando di TSM utilizzando il comando <code>tsm status -v</code>.Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/service_viewstatus.htm" class="xref">Visualizzazione dello stato del processo del server</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registrazione</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">I log generati dal processo  Tableau Statistical Service si trovano in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>hyperhbi</code>.I file di log presentano il prefisso hyperhbi_0.Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/logs_loc.htm" class="xref">Log di Tableau Server e percorsi dei file di log</a>.</td></tr></tbody></table>

## Impatto in caso di errore del servizio Hyper HBI

Se il servizio Hyper HBI non funziona, il gestore dei servizi TSM lo riavvia automaticamente dopo 300 secondi.Quando Hyper HBI è inattivo, non è possibile eseguire query Waii.Le query Hyper e di estrazione standard non sono interessate perché utilizzano un processo diverso.

## Topologia e configurazione

- Per impostazione predefinita, Hyper HBI viene installato sul nodo iniziale.
- Hyper HBI è limitato a una singola istanza in un’installazione di Tableau Server e al momento non può essere impostato per la disponibilità elevata.
- Ti consigliamo di eseguire il servizio Waii e il servizio VizQL Data sullo stesso nodo di Hyper HBI, in linea con la topologia a nodo singolo predefinita.
- Nessun vincolo di topologia impedisce a un servizio di condividere un nodo con Hyper HBI.
- Hyper HBI è associato secondo una relazione uno-a-uno al servizio Waii e TSM consente al massimo un’istanza.Quando la funzionalità Waii è abilitata (impostazione predefinita) e il server dispone di una licenza Server+, TSM richiede un’istanza.La licenza la aggiunge automaticamente alla topologia.In seguito all’aggiunta di un’istanza di Hyper HBI, devi applicare la modifica alla configurazione e ciò comporta il riavvio del server e l’avvio del servizio Hyper HBI.Una volta ottenuta la licenza, puoi spostare Hyper HBI su un nodo diverso, ma non puoi rimuoverlo completamente dall’installazione server.

## Disponibilità elevata

L’istanza predefinita di Hyper HBI è singola e viene eseguita sul nodo iniziale.Hyper HBI è limitato a una singola istanza, quindi al momento non può essere configurato per la disponibilità elevata.

Nei cluster multi-nodo, ti consigliamo di spostare Hyper HBI, il servizio Waii e HBI dal nodo iniziale su un nodo dedicato per isolare il carico dell’intelligenza artificiale.

Poiché viene eseguito un solo processo Hyper HBI, il suo arresto anomalo interrompe l’esecuzione delle query Waii fino al riavvio.Le richieste non vengono reindirizzate a un’altra istanza.Le altre funzioni server non sono interessate.

## Suggerimenti sulle prestazioni e sulla scalabilità

Hyper HBI può comportare un utilizzo intensivo della CPU e della RAM.Ti consigliamo di monitorare Tableau Server e adattare la distribuzione in base alle esigenze, isolando Hyper HBI in un nodo separato o aggiungendo risorse server.

Poiché puoi utilizzare una sola istanza di Hyper HBI, non puoi aggiungere altre istanze per utilizzare la scalabilità tra i nodi.