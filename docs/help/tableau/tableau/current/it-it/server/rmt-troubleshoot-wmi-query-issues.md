---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5f02501a2fd224732eb98e25eb67344bd73ee973df7e1aec5b53e228232eabe2
title: Risolvere i problemi con le query WMI
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/rmt-troubleshoot-wmi-query-issues.md
canonical_url: https://help.tableau.com/current/server/it-it/rmt-troubleshoot-wmi-query-issues.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9ee1394e8d980988f6ebb5357110835d74929a8882009601b0815061b9c041a6
description: Troubleshoot WMI query issues caused by corrupt performance counters in RMT.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Risolvere i problemi con le query WMI

Se i contatori delle prestazioni sono danneggiati, visualizzerai i problemi nell’agente Resource Monitoring Tool. Il problema verrà riportato nel file di log di selezione background e sarà simile all’esempio seguente:

```
{  ...  
"Level":  "Error",  ...  
"RenderedMessage":  "Error getting network adapters",  
"Exception":  "System.Management.ManagementException: * Invalid query  *  
       at System.Management.ManagementException.ThrowWithExtendedInfo(ManagementStatus errorCode) ..."  
...  }
```

Questo può essere dovuto alla mancanza di alcuni contatori delle prestazioni sul server. Per svolgere una verifica, esegui `perfmon.exe` e controlla la presenza di eventuali messaggi di avviso.

Se `perfmon.exe` conferma la mancanza dei contatori delle prestazioni, puoi provare a risolvere il problema ricompilando tutti i contatori. Vedi sotto.

**Ricompilazione di tutti i contatori delle prestazioni:**

Per ricompilare tutti i contatori delle prestazioni, digita quanto segue in un prompt dei comandi aperto come amministratore. Premi INVIO dopo ogni comando.

```
cd c:\windows\system32
lodctr /R
cd c:\windows\sysWOW64
lodctr /R
```

Quindi, sincronizza nuovamente i contatori con Strumentazione gestione Windows (WMI):

```
WINMGMT.EXE /RESYNCPERF
```

Infine, arresta e riavvia il servizio Log e avvisi sulle prestazioni.

## Chi può farlo

Per risolvere i problemi delle query WMI, è necessario essere un amministratore del computer e un amministratore di Resource Monitoring Tool.