---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c44d875aa7cadcd933f8e0a5e0291939cdf359253eb49b9026788ade226ce9ef
title: Driver del database
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/dbdriver.md
canonical_url: https://help.tableau.com/current/server/it-it/dbdriver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f2da633e84f4930f7ff71efd02b27c5b8271088ca2142bca750a13b801000d5e
description: Install database drivers required for Tableau Server connectors, including in multi-node setups.
---
[Passa al contenuto principale](#main-content)

# Driver del database

I connettori di Tableau richiedono un driver per comunicare con il database. Prima di connetterti alle origini dati da Tableau Server, devi installare i rispettivi driver. È possibile trovare collegamenti e istruzioni di installazione dei driver per tutti i connettori supportati alla [pagina di download dei driver](https://www.tableau.com/it-it/support/drivers).

**Importante:** A partire dalla versione 2023.1.0, se desideri utilizzare le [viste amministrative](https://help.tableau.com/current/server/it-it/adminview.htm) integrate, è necessario installare il driver PostgreSQL. Puoi trovarlo nella [pagina di download dei driver](https://www.tableau.com/it-it/support/drivers).

## Installazione dei driver in un server multi-nodo

Devi installare i driver per le origini dati nel nodo iniziale di un cluster di Tableau Server. Se installi Tableau Server su più nodi, devi installare i driver anche in ogni nodo che esegua uno dei processi seguenti:

- Server applicazioni (Vizportal)
- Gestione componenti in background
- Data Server
- VizQL Server

## Arrestare Tableau Server prima di aggiornare i driver

Quando aggiorni un driver, ti consigliamo di arrestare Tableau Server prima di installare la nuova versione del driver e disinstallare quella precedente. Questa operazione potrebbe non essere necessaria per tutti i driver, ma l’arresto del server garantisce che tutte le connessioni utilizzino il driver aggiornato senza conflitti.