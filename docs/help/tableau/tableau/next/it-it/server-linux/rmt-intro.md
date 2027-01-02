---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e02478e6a3dac1b722de7095a93b77cb25485a2a2d3a1c0282016d9b533ef3a4
title: Informazioni su Resource Monitoring Tool
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/rmt-intro.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/rmt-intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7251acde9f75208bbfbd3917fed35c4ed406045f37e61a57103cc235c0cf53c9
description: Overview of the Tableau Resource Monitoring Tool for monitoring server health.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Informazioni su Tableau Resource Monitoring Tool

Questo documento offre una panoramica di Tableau Resource Monitoring Tool.

## Che cos’è Resource Monitoring Tool?

Resource Monitoring Tool è uno strumento che puoi utilizzare per monitorare l’integrità e le prestazioni di Tableau Server. Raccoglie i dati da Tableau Server per offrire un’analisi completa della sua integrità. Utilizzando questo strumento, puoi identificare la causa di tempi di caricamento lenti, errori di estrazione e altri problemi critici. Per utilizzare Resource Monitoring Tool, è necessario che Advanced Management sia abilitato sul server. Per maggiori informazioni su Advanced Management, consulta [Informazioni su Tableau Advanced Management su Tableau Server](https://help.tableau.com/v0.0/server-linux/it-it/itm_intro.htm)

Resource Monitoring Tool include due componenti principali: il server Resource Monitoring Tool (server RMT) e l’agente.

- Il server RMT è l’area in cui i dati di Tableau Server vengono raccolti e forniti tramite un’interfaccia Web. Qui è anche possibile configurare, monitorare e analizzare l’integrità e le prestazioni di Tableau Server.
- Un agente viene eseguito su ogni nodo del cluster di Tableau per monitorarne le prestazioni e l’attività. Nel diagramma seguente viene illustrata l’interazione tra un nodo Tableau Server e il server RMT.

![Diagramma che illustra la trasmissione di metriche relative ad hardware, utilizzo e prestazioni, nonché i nomi intuitivi e le strutture dati corrispondenti da un server master a un nodo.](/tableau/next/it-it/server-linux/it-it/Img/rmt-data-flows-linux.png)

## Altri articoli in questa sezione