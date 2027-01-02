---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 89d385214bfdbe7cdc4311a1330cbcd27f88764b1f878e0cb684cfe973367bba
title: Installa Tableau Server su un cluster a due nodi
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/config_2node.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/config_2node.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aff21ee98ba053e74704207e28925546ce18aba91a0a20add824fad5ee4c421b
description: Install Tableau Server on a two-node cluster to spread work across machines for performance.
---
[Passa al contenuto principale](#main-content)

# Installa Tableau Server su un cluster a due nodi

Puoi installare i processi del server su uno o su entrambi i nodi durante l’installazione di Tableau Server su un cluster a due nodi. Un cluster a due nodi può migliorare le prestazioni di Tableau Server, in quanto il lavoro viene distribuito tra più macchine.

Informazioni sui cluster a due nodi:

- Un cluster a due nodi non fornisce failover o supporto per la disponibilità elevata.
- Non puoi installare più di un’istanza della repository su un cluster a due nodi e la repository deve essere sul nodo iniziale.

Se necessiti di failover o della disponibilità elevata oppure desideri una seconda istanza della repository, devi installare Tableau Server su un cluster di almeno tre computer. Su un cluster che include almeno tre nodi, puoi configurare due istanze della repository che offrono la funzionalità di failover al cluster.