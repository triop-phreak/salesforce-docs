---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9bd07007600996c01a7a6b53d73aa35ae892917a4ecbba972af3194bfd70138e
title: Informazioni su Resource Monitoring Tool
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/rmt-intro.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/rmt-intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 668a68fcc091daae7b01b493d19af432d89e818458f62d2312ac2e537d362882
description: Overview of the Tableau Resource Monitoring Tool for monitoring server health.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Informazioni su Tableau Resource Monitoring Tool

Questo documento offre una panoramica di Tableau Resource Monitoring Tool.

## Che cos’è Resource Monitoring Tool?

Resource Monitoring Tool è uno strumento che puoi utilizzare per monitorare l’integrità e le prestazioni di Tableau Server. Raccoglie i dati da Tableau Server per offrire un’analisi completa della sua integrità. Utilizzando questo strumento, puoi identificare la causa di tempi di caricamento lenti, errori di estrazione e altri problemi critici. Per utilizzare Resource Monitoring Tool, è necessario che Advanced Management sia abilitato sul server. Per maggiori informazioni su Advanced Management, consulta [Informazioni su Tableau Advanced Management su Tableau Server](https://help.tableau.com/v0.0/server/it-it/itm_intro.htm)

Resource Monitoring Tool include due componenti principali: il server Resource Monitoring Tool (server RMT) e l’agente.

- Il server RMT è l’area in cui i dati di Tableau Server vengono raccolti e forniti tramite un’interfaccia Web. Qui è anche possibile configurare, monitorare e analizzare l’integrità e le prestazioni di Tableau Server.
- Un agente viene eseguito su ogni nodo del cluster di Tableau per monitorarne le prestazioni e l’attività. Nel diagramma seguente viene illustrata l’interazione tra un nodo Tableau Server e il server RMT.

![Diagramma che illustra il flusso di dati da un server master a un nodo.](/tableau/next/it-it/server/it-it/Img/rmt-data-flow.png)

## Altri articoli in questa sezione