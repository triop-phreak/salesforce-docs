---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 741f156613bfd2af391a82eed8d658029ca0c1d21faf8c25f0b5a2fc9bf43a0d
title: Visualizzare lo stato processo come XML
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/service_status_xml.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/service_status_xml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2b01a862e932f0c74aea54fb08bbd5995c52d9e4765126c705401d941c7cb652
description: Get Tableau Server process status as machine-readable XML.
---
[Passa al contenuto principale](#main-content)

# Visualizzare lo stato processo come XML

Per ottenere una versione leggibile dal computer dello stato processo del server, vale a dire una versione dello stato formattato in XML, utilizza il seguente URL:

http://my\_tableau\_server/admin/systeminfo.xml

È necessario che tu abbia effettuato l’accesso a Tableau Server per visualizzare lo stato del processo leggibile dal computer o aver [abilitato l’accesso remoto](https://help.tableau.com/current/server-linux/it-it/service_remote.htm).

Il server restituisce una relazione sullo stato simile alla seguente:

<systeminfo xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <machines>
    <machine name="my\_tableau\_server">
    <repository worker="my\_tableau\_server:8060" status="Active" preferred="false"/>
    <dataengine worker="my\_tableau\_server:27042" status="Active"/>
    <applicationserver worker="my\_tableau\_server:8600" status="Active"/>
    <apiserver worker="my\_tableau\_server:8000" status="Active"/>
    <vizqlserver worker="my\_tableau\_server:9100" status="Active"/>
    <dataserver worker="my\_tableau\_server:9700" status="Active"/>
    <backgrounder worker="my\_tableau\_server:8250" status="Active"/>
    <gateway worker="my\_tableau\_server:80" status="Active"/>
    <searchandbrowse worker="my\_tableau\_server:11000" status="Active"/>
    <cacheserver worker="my\_tableau\_server:6379" status="Active"/>
    <filestore worker="my\_tableau\_server:9345" status="Active" pendingTransfers="0" failedTransfers="0" syncTimestamp="2015-02-27T20:30:48.564Z"/>
    <clustercontroller worker="my\_tableau\_server:12012" status="Active"/>
    <coordination worker="my\_tableau\_server:12000" status="Active"/>
    </machine>
  </machines>
  <service status="Active"/>
</systeminfo>

## Valori di stato nel codice XML

- <process> worker : il nome del nodo che esegue il processo e la porta che il processo sta utilizzando.
- status:: lo stato del processo sul nodo. Valori consentiti: `Active`, `Passive`, `Unlicensed`, `Busy`, `Down`, `ReadOnly`, `ActiveSyncing`, `StatusNotAvailable`, `StatusNotAvailableSyncing`, `NotAvailable`, `DecommisionedReadOnly`, `DecomisioningReadOnly` e `DecommissionFailedReadOnly`
- pendingTransfers: un conteggio della cartella di lavoro o dell’origini dati estrae il nodo per poter essere completamente sincronizzato. Questi rappresentano gli elementi che sono stati pubblicati in questo nodo di questo archivio file e gli elementi che sono stati pubblicati in altri nodi di archiviazione file e devono essere copiati in questo nodo.
- failedTransfers: conteggio delle cartelle di lavoro o delle origini dati che non sono state trasferite con successo a questo nodo di tale archivio file durante l’ultimo processo automatizzato. Il processo automatizzato si svolge normalmente ogni 15-30 minuti circa, ma può richiedere più tempo quando trasferisci un gran numero di estrazioni o di estrazioni di grandi dimensioni.
    
    I trasferimenti non riusciti non indicano necessariamente un problema con Tableau Server. Il processo automatizzato ricorrente trasferirà in genere i file non riusciti durante la sincronizzazione precedente. I motivi per i trasferimenti di file non riusciti sono indicati nei log.
- syncTimestamp: ora in UTC dell’ultimo processo automatizzato che ha eseguito e sincronizzato i file.