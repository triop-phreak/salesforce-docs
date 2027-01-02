---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: de661e733241473897ef863e38fbee40732a2b8abc0470614c524ac022399be3
title: Monitorare le prestazioni di Tableau Server con Tableau Resource Monitoring Tool
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/rmt-charts.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/rmt-charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b1c0b9af84de40d10238ee0bb1b3d6fbf857c2ba83f5af6a609620e255c7aea3
description: Monitor Tableau Server performance using prebuilt and custom RMT charts.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Monitorare le prestazioni di Tableau Server con Tableau Resource Monitoring Tool

Tableau Resource Monitoring Tool semplifica il rilevamento e la risoluzione dei problemi di integrità e prestazioni all’interno degli ambienti Tableau Server. Un’istanza di Resource Monitoring Tool può fornire una singola interfaccia unificata per consentire agli amministratori di monitorare più sistemi Tableau Server.

Resource Monitoring Tool è costituito da due componenti:

- L’agente, che raccoglie dati sull’utilizzo delle risorse e la registrazione delle prestazioni delle interazioni su Tableau Server.
- Il server RMT, che aggrega e visualizza questi dati sulle prestazioni sotto forma di grafici in un’interfaccia Web.

Resource Monitoring Tool potrebbe non essere in grado di fornire informazioni per i processi di Tableau Server esterni:

- Repository esterno: lo stato del processo non è monitorato e non è incluso nei grafici
- Archivio file esterno: lo stato del processo non è monitorato e le informazioni sulla dimensione del file di estrazione non vengono registrate. L’estrazione non riuscita e il tempo necessario per il completamento sono comunque disponibili.
- Gateway esterno: lo stato del processo non è monitorato e non è incluso nei grafici.

## Grafici predefiniti

L’interfaccia Web del server RMT dispone di dashboard e grafici integrati che possono essere utilizzati per identificare i colli di bottiglia e i problemi delle prestazioni. Questi grafici e metriche integrati sono disponibili nelle pagine **Prestazioni**, **Attività** e **Contenuto**. Puoi anche impostare avvisi (denominati **eventi imprevisti**) per segnalare valori anomali o comportamenti insoliti in base a soglie configurate da te.

Ecco un elenco completo delle funzionalità offerte da Resource Monitoring Tool per semplificare il monitoraggio di Tableau Server:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Funzionalità</th><th>Componente</th><th>Dove trovarlo sul server RMT</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/current/server-linux/it-it/rmt-incidents-index-incidents.htm">Configurazione di eventi imprevisti/avvisi</a></td><td><ul><li>Risorse hardware a livello di nodo e processo di Tableau Server.</li><li>Tempi di caricamento delle viste.</li><li>Tempi delle query.</li><li>Eventi di disattivazione di nodi di Tableau Server.</li></ul></td><td><p><b>Amministrazione</b> -&gt; <b>Ambienti</b> -&gt; <b>Modifica ambiente</b> -&gt; schede <b>Eventi imprevisti</b> o <b>Notifiche</b>.</p><ul><li><p>Utilizza la scheda <b>Eventi imprevisti</b> per configurare le soglie per gli eventi imprevisti.</p></li><li>Utilizza la scheda <b>Notifiche</b> per configurare quando e come desideri ricevere le notifiche.</li></ul></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/it-it/rmt-performance-charts.htm">Risorse hardware</a></td><td><ul><li>CPU</li><li>Memoria</li><li>Disco</li><li>Rete</li></ul></td><td><p>Per una panoramica generale, passa a <b>Prestazioni</b> -&gt; <b>Seleziona ambiente</b> -&gt; <b>Ambiente</b></p><p>Per informazioni più dettagliate, passa a <b>Prestazioni</b> -&gt; <b>Seleziona ambiente</b> -&gt; <b>Server</b></p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/it-it/rmt-performance-charts.htm">Utilizzo di Tableau Server</a></td><td><ul><li>Utenti simultanei</li><li>Tempi di caricamento delle viste aggregati sul server</li><li>Attività in background<ul><li>Durata, stato ed errori dettagliati per le attività non riuscite.</li><li>Frammenti di log per le attività non riuscite.</li></ul></li><li>Dettagli delle query<ul><li>Durata, stato e testo della query per le query di lunga durata o costose.</li></ul></li><li>Informazioni di log per:<ul><li>Tempi di caricamento di singole viste.</li><li>Informazioni sulla sessione VizQL.</li><li>Durata degli eventi durante il caricamento delle viste.</li><li>Testo della query, tempo di caricamento e numero di righe restituite</li><li>Attività in background e tempi di esecuzione.</li></ul></li></ul></td><td><p>La maggior parte di queste informazioni è disponibile nella scheda <b>Ambiente</b> della dashboard Prestazioni.</p><p><b>Prestazioni</b> -&gt; <b>Seleziona ambiente</b> -&gt; <b>Ambiente</b></p><p>Per visualizzare i dettagli della query, passa a <b>Attività</b> -&gt; <b>Query sui dati</b> e seleziona una query per maggiori informazioni.</p><p>Per visualizzare le informazioni del log, passa a <b>Attività</b> ed effettua una selezione dall’elenco per visualizzare maggiori dettagli.</p></td></tr></tbody></table>

## Grafici personalizzati

Puoi anche scaricare i dati utilizzati per creare i grafici predefiniti ed esplorarli ulteriormente in Tableau. Per maggiori informazioni, consulta [Esplorare i dati di monitoraggio tramite i file delle origini dati di Tableau](https://help.tableau.com/current/server-linux/it-it/rmt-tds-files.htm).

## Chi può farlo

Qualsiasi utente di Resource Monitoring Tool può visualizzare i grafici.

## Altri articoli in questa sezione