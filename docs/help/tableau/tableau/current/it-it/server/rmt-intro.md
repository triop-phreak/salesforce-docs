---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f7ed04579c5e24f11b1296e94fc8dd6146a1e8308712babef6ba6a9e5222a152
title: Informazioni su Resource Monitoring Tool
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/rmt-intro.md
canonical_url: https://help.tableau.com/current/server/it-it/rmt-intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 35ea3e6d14c7ac7f4d8e66c714e5e8d909aaf926f5c5882c47f178f006cf1bab
description: Overview of the Tableau Resource Monitoring Tool for monitoring server health.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Informazioni su Tableau Resource Monitoring Tool

Questo documento offre una panoramica di Tableau Resource Monitoring Tool.

## Che cos’è Resource Monitoring Tool?

Resource Monitoring Tool è uno strumento che puoi utilizzare per monitorare l’integrità e le prestazioni di Tableau Server. Raccoglie i dati da Tableau Server per offrire un’analisi completa della sua integrità. Utilizzando questo strumento, puoi identificare la causa di tempi di caricamento lenti, errori di estrazione e altri problemi critici. Per utilizzare Resource Monitoring Tool, è necessario che Advanced Management sia abilitato sul server. Per maggiori informazioni su Advanced Management, consulta [Informazioni su Tableau Advanced Management su Tableau Server](https://help.tableau.com/current/server/it-it/itm_intro.htm)

Resource Monitoring Tool include due componenti principali: il server Resource Monitoring Tool (server RMT) e l’agente.

- Il server RMT è l’area in cui i dati di Tableau Server vengono raccolti e forniti tramite un’interfaccia Web. Qui è anche possibile configurare, monitorare e analizzare l’integrità e le prestazioni di Tableau Server.
- Un agente viene eseguito su ogni nodo del cluster di Tableau per monitorarne le prestazioni e l’attività. Nel diagramma seguente viene illustrata l’interazione tra un nodo Tableau Server e il server RMT.

![Diagramma che illustra il flusso di dati da un server master a un nodo.](/tableau/current/it-it/server/it-it/Img/rmt-data-flow.png)

## Altri articoli in questa sezione