---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d290fa834b7c02954cf09b4ae3b72a84e7ba0eb16148ceafb385cb012252ec5e
title: Tableau Server nella topologia di Google Cloud Platform
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/ts_gcp_topology.md
canonical_url: https://help.tableau.com/current/server/it-it/ts_gcp_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f0c51d2a55018905db49b8172ad38b9ce46f1ac7564866943db2e267eead06a3
description: Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato
---
[Passa al contenuto principale](#main-content)

# Tableau Server nella topologia di Google Cloud Platform

## Questo è un contenuto archiviato

Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato.

Per i contenuti più recenti sulla distribuzione di Tableau Server, consulta la sezione [Implementare](https://help.tableau.com/current/server/it-it/install.htm) della Guida di Tableau Server.

Per i clienti che vi hanno accesso, è consigliabile Tableau Cloud. Per ulteriori dettagli, consulta:

- [Guida alla migrazione manuale a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm)
- [Versione di prova di Tableau Cloud per l’amministratore](https://help.tableau.com/current/server-linux/it-it/install.htm)
- [Tableau Cloud: Introduzione per l’amministratore](https://www.tableau.com/it-it/learn/get-started/online-admin)

## Introduzione

Quando distribuisci Tableau Server su Google Cloud Platform, puoi scegliere il livello e la profondità dell’integrazione tra Tableau Desktop e Tableau Server nelle macchine virtuali Google Compute Engine (GCE). Puoi utilizzare Tableau Desktop e la sua capacità di estrarre dati dalle origini dati come ponte tra i dati e Tableau Server. In base alle tue esigenze, o se in Google Cloud Platform sono già presenti molti dati, puoi sfruttare l’intera gamma di servizi di Google Cloud Platform insieme a Tableau Server. Il diagramma seguente mostra l’integrazione dell’origine dati con Tableau Desktop e Tableau Server.

![Un diagramma del processo di trasformazione dei dati, dai dati non elaborati all’accesso utente tramite Tableau Desktop e una macchina virtuale basata sul cloud.](/tableau/current/it-it/server/it-it/Img/tableau_cloud_topology.png)

Nel diagramma seguente tutti i dati sono ospitati su Google Cloud Platform. Puoi analizzare dati strutturati e non strutturati gestiti in modo sicuro e scalabile. Puoi utilizzare i dati che si trovano solo su Google Cloud Platform, i dati non gestiti al di fuori di Google Cloud Platform o entrambi. Questa flessibilità aumenta notevolmente la capacità della tua organizzazione di supportare i movimenti verso il cloud dai dati locali, poiché entrambi i tipi di dati sono supportati allo stesso modo.

![Un diagramma che illustra il processo di raccolta, archiviazione, analisi e visualizzazione dei dati con i dati di Google](/tableau/current/it-it/server/it-it/Img/tableau_google_data_sources.png)