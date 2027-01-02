---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4e1a19b63da6d3bbf8d8ea946fdaaed043b81e5880e445b5f8daf939c841ca18
title: Topologia di Tableau Server su Microsoft Azure
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/ts_azure_topology.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/ts_azure_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1f93e87d12ced0a440eb8e63deb18a9a78cc3da11840d7ff1424679d5444211b
description: Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato
---
[Passa al contenuto principale](#main-content)

# Topologia di Tableau Server su Microsoft Azure

## Questo è un contenuto archiviato

Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato.

Per i contenuti più recenti sulla distribuzione di Tableau Server, consulta la sezione [Implementare](https://help.tableau.com/current/server/it-it/install.htm) della Guida di Tableau Server.

Per i clienti che vi hanno accesso, è consigliabile Tableau Cloud. Per ulteriori dettagli, consulta:

- [Guida alla migrazione manuale a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm)
- [Versione di prova di Tableau Cloud per l’amministratore](https://help.tableau.com/current/server-linux/it-it/install.htm)
- [Tableau Cloud: Introduzione per l’amministratore](https://www.tableau.com/it-it/learn/get-started/online-admin)

## Introduzione

Quando distribuisci Tableau Server su Microsoft Azure, puoi scegliere il livello e la profondità dell’integrazione tra Tableau Desktop e Tableau Server nelle macchine virtuali Microsoft Azure. Puoi utilizzare Tableau Desktop e la sua capacità di estrarre dati dalle tue origini dati come ponte tra i dati e Tableau Server. In base alle tue esigenze, o se in Microsoft Azure sono già presenti molti dati, puoi sfruttare l’intera gamma di servizi di Microsoft Azure insieme a Tableau Server. Il diagramma seguente mostra l’integrazione dell’origine dati con Tableau Desktop e Tableau Server.

![Un diagramma del processo di trasformazione dei dati, dai dati non elaborati all’accesso utente tramite Tableau Desktop e una macchina virtuale basata sul cloud.](/tableau/next/it-it/server/it-it/Img/tableau_cloud_topology.png)

Nel diagramma seguente tutti i dati sono ospitati su Microsoft Azure. Puoi analizzare dati strutturati e non strutturati gestiti in modo sicuro e scalabile. Puoi utilizzare i dati che si trovano solo su Microsoft Azure, i dati non gestiti al di fuori di Microsoft Azure o entrambi. Questa flessibilità aumenta notevolmente la capacità della tua organizzazione di supportare i movimenti verso il cloud dai dati locali, poiché entrambi i tipi di dati sono supportati allo stesso modo.

![Un diagramma che illustra il processo di raccolta, archiviazione, analisi e visualizzazione dei dati con i dati di Azure.](/tableau/next/it-it/server/it-it/Img/tableau_azure_data_sources.png)