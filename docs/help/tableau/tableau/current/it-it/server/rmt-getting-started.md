---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: afc5a750ba40eae027a8c1df9f1cc09489fed0ffcf69f560952e7f1f4fee3992
title: Introduzione a Resource Monitoring Tool
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/rmt-getting-started.md
canonical_url: https://help.tableau.com/current/server/it-it/rmt-getting-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 947888264589676debd4cbb39e8697b2e171168d9ff2c9aee354679fef8a49ec
description: Get started with the Tableau Resource Monitoring Tool, including prerequisites.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Introduzione a Tableau Resource Monitoring Tool

In questo articolo troverai un’introduzione a Tableau Resource Monitoring Tool. L’articolo contiene collegamenti ad altri articoli sulle informazioni necessarie prima dell’installazione di Resource Monitoring Tool, collegamenti all’upgrade e altre risorse utili.

Nel tentativo di allinearci con i nostri valori aziendali di uguaglianza, abbiamo modificato la terminologia non inclusiva, quando possibile. Poiché la modifica dei termini in determinati punti può causare problemi per il funzionamento del prodotto, verrà mantenuta la terminologia esistente. Potrai quindi continuare a vedere i termini nei comandi e nelle opzioni dell’interfaccia a riga di comando, nelle cartelle di installazione, nei file di configurazione e in altri casi. Per maggiori informazioni, consulta [Informazioni sulla Guida di Tableau](https://help.tableau.com/current/tableau/it-it/about-tableau-help.htm).

## Prima di installare

### Compatibilità del prodotto con Tableau Server

È possibile installare Resource Monitoring Tool per monitorare le versioni supportate di Tableau Server.

Nella tabella seguente è riportata la compatibilità delle versioni tra Resource Monitoring Tool (RMT) e Tableau Server:

<table style="width: 90%; margin-left: 0; margin-right: auto;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Versione di RMT</th><th>Supporto sistema operativo</th><th>Versione di <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span></th></tr></thead><tbody><tr><td>2026.2.x</td><td>Windows, Linux</td><td>2024.2.x, 2024.3.x, 2025.1.x, 2025.2.x, 2025.3.x, 2026.1.x, 2026.2.x</td></tr><tr><td>2026.1.x</td><td>Windows, Linux</td><td>2024.1.x, 2024.2.x, 2024.3.x, 2025.1.x, 2025.2.x, 2025.3.x, 2026.1.x</td></tr><tr><td>2025.3.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x, 2024.2.x, 2025.1.x, 2025.3.x</p></td></tr><tr><td>2025.1.x, 2025.2.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x, 2024.2.x, 2025.1.x</p></td></tr><tr><td>2024.2.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x, 2024.2.x</p></td></tr><tr><td>2023.3.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x</p></td></tr><tr><td>2023.1.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x</p></td></tr><tr><td>2022.3.x</td><td>Windows, Linux</td><td><p>2022.3.x</p></td></tr></tbody></table>

### Compatibilità di server Resource Monitoring Tool (server RMT) e agente

In genere, è consigliabile installare la stessa versione del server RMT e dell’agente per essere certi che siano compatibili. Se si dispone di agenti che utilizzano versioni non compatibili con la versione del server RMT, viene registrato un evento imprevisto critico. Per maggiori informazioni, consulta [Eventi imprevisti relativi agli agenti](https://help.tableau.com/current/server/it-it/rmt-incidents-agents-unlicensed.htm).

### Concetti e termini

Acquisisci familiarità con i concetti e i termini utilizzati negli argomenti su Resource Monitoring Tool. Per maggiori informazioni, consulta [Concetti](https://help.tableau.com/current/server/it-it/rmt-concepts.htm).

### Architettura di installazione

Resource Monitoring Tool include due componenti principali: il server Resource Monitoring Tool (server RMT) e l’agente. Il server RMT deve essere installato in un computer autonomo e l’agente viene installato in ogni nodo del cluster Tableau Server. Per maggiori informazioni sull’architettura di installazione, consulta [Installare lo Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/it-it/rmt-admin-installation.htm).

Una panoramica generale della configurazione di Resource Monitoring Tool. In questo diagramma viene illustrato un cluster di Tableau Server con tre nodi.

![Diagramma che illustra le relazioni tra un server master e i cluster di server Tableau sia per la produzione che per lo sviluppo e i test.](/tableau/current/it-it/server/it-it/Img/rmt-setup-architecture.png)

### Requisiti hardware minimi e consigliati per Resource Monitoring Tool

Resource Monitoring Tool gestisce interamente l’elaborazione, l’aggregazione, l’archiviazione e l’interfaccia Web per i dati di monitoraggio raccolti dall’installazione di Tableau Server. Per l’utilizzo di produzione, il computer su cui stai effettuando l’installazione di Resource Monitoring Tool deve soddisfare o superare i requisiti hardware minimi consigliati. Per ulteriori dettagli, consulta [Requisiti hardware minimi e consigliati per Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/it-it/rmt-min-hardware-req.htm).

### Elenco di controllo preinstallazione per Resource Monitoring Tool

Prima dell’installazione di Resource Monitoring Tool, esamina queste azioni e completa tutti i passaggi necessari: [Elenco di controllo preinstallazione - Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/it-it/rmt-install-checklist.htm)

## Upgrade di Resource Monitoring Tool

Per le istruzioni su come eseguire l’aggiornamento di Resource Monitoring Tool, consulta [Upgrade di Resource Monitoring Tool](https://help.tableau.com/current/server/it-it/rmt-admin-upgrade.htm).

## Risoluzione dei problemi

Prima di contattare l’assistenza tecnica, assicurati di controllare [Risolvere i problemi di Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/it-it/rmt-faq.htm) per trovare risposte alle domande più comuni.

## Altri articoli in questa sezione