---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aef6e340685cb371af1ce9637516d44a5f3c052d2ee9d2f575d75d557bf77556
title: Migliori pratiche per l’aggiornamento del computer di Tableau Server
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/upgrade_best_practices_server.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/upgrade_best_practices_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a7b0c1fe39bbd3eecb5532754bf69ef1287e002064b8c1b7fd09888f4838a111
description: Best practices for minor version upgrades and patches on Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Migliori pratiche per l’aggiornamento del computer di Tableau Server

In questo argomento vengono illustrate le fasi per eseguire patch o upgrade di versione secondari su un computer che esegue Tableau Server.

**Importante:** gli upgrade della versione principale del sistema operativo o del kernel del sistema Linux (ad esempio: da Windows 2019 a Windows 2022) devono essere effettuati utilizzando le linee guida Blue/Green. **Non eseguire un upgrade della versione principale direttamente su un computer su cui è già in esecuzione Tableau Server.** Anche se si seguono le fasi indicate di seguito, Tableau Server sarà in uno stato instabile se si avvia.  
  
**Se esegui l’upgrade della versione principale del sistema operativo direttamente su un computer che esegue Tableau Server, l’installazione di Tableau Server non sarà più supportata.**  
  
Per dettagli sugli upgrade Blue/Green, consulta [Utilizzo di un approccio Blue/Green per l’upgrade di Tableau Server](https://help.tableau.com/v0.0/server/it-it/server-upgrade-blue-green.htm).

Per eseguire un aggiornamento di versione secondaria o una patch del sistema operativo o del kernel Linux di un computer che esegue Tableau Server:

1. Utilizza TSM per arrestare Tableau Server:
    
    Al prompt dei comandi, digita: `tsm stop` e attendi che tutti i servizi siano completamente arrestati.
2. Arresta i servizi amministrativi TSM eseguendo lo script `stop-administrative-services` per impostazione predefinita:
    
    `C:\Program Files\Tableau\Tableau Server\packages\scripts.<Build number>\stop-administrative-services.cmd`
3. Applica le patch al sistema operativo secondo le istruzioni del team IT o del fornitore del sistema operativo per tutti i nodi del cluster.
4. Se la patch richiede il riavvio del sistema operativo, assicurati che tutti gli host nel cluster di Tableau Server completino il riavvio prima di riavviare Tableau Server.
5. Avvia Tableau Server con TSM:
    
    al prompt dei comandi, digita: `tsm start` e attendi che tutti i servizi siano completamente avviati.