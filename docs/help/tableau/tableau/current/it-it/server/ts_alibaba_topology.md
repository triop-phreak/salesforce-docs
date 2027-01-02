---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7b68f7648cdcc8430bb8a95d97b4a5ec1ec7e94f8b9a6a22f71e64afb931c47b
title: Topologia di Tableau Server in Alibaba Cloud
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/ts_alibaba_topology.md
canonical_url: https://help.tableau.com/current/server/it-it/ts_alibaba_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1b26690188d9b71a3d49ab536a3f584e6c79a5a5aae5055c6b1e90b73783d471
description: Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato
---
[Passa al contenuto principale](#main-content)

# Topologia di Tableau Server in Alibaba Cloud

## Questo è un contenuto archiviato

Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato.

Per i contenuti più recenti sulla distribuzione di Tableau Server, consulta la sezione [Implementare](https://help.tableau.com/current/server/it-it/install.htm) della Guida di Tableau Server.

Per i clienti che vi hanno accesso, è consigliabile Tableau Cloud. Per ulteriori dettagli, consulta:

- [Guida alla migrazione manuale a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm)
- [Versione di prova di Tableau Cloud per l’amministratore](https://help.tableau.com/current/server-linux/it-it/install.htm)
- [Tableau Cloud: Introduzione per l’amministratore](https://www.tableau.com/it-it/learn/get-started/online-admin)

## Introduzione

Quando distribuisci Tableau Server su Alibaba Cloud, puoi scegliere il livello e la profondità dell’integrazione tra Tableau Desktop e Tableau Server nell’istanza Alibaba Cloud Elastic Compute Service (ECS). Puoi utilizzare Tableau Desktop e la sua capacità di estrarre dati dalle origini dati come ponte tra i dati e Tableau Server. In base alle tue esigenze o se in Alibaba Cloud sono già presenti molti dati, puoi scegliere di sfruttare l’intera gamma di servizi di Alibaba Cloud insieme a Tableau Server. Il diagramma seguente mostra l’integrazione dell’origine dati con Tableau Desktop e Tableau Server.

![Un diagramma del processo di trasformazione dei dati, dai dati non elaborati all’accesso utente tramite Tableau Desktop e una macchina virtuale basata sul cloud.](/tableau/current/it-it/server/it-it/Img/tableau_cloud_topology.png)

Nel diagramma seguente tutti i dati sono ospitati in Alibaba Cloud. Puoi analizzare dati strutturati e non strutturati gestiti in modo sicuro e scalabile. Puoi utilizzare i dati che si trovano solo su Alibaba Cloud, i dati non gestiti al di fuori di Alibaba Cloud o entrambi. Questa flessibilità aumenta notevolmente la capacità della tua organizzazione di supportare i movimenti verso il cloud dai dati locali, poiché entrambi i tipi di dati sono supportati allo stesso modo.

![Un diagramma che illustra il processo di raccolta, archiviazione, analisi e visualizzazione dei dati con i dati di Alibaba Cloud.](/tableau/current/it-it/server/it-it/Img/tableau_alibaba_data_sources.png)