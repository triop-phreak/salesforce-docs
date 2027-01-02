---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c6d6185502916c9e7fced1af865833839195d91d4e7ba23285799d4d5e1adc75
title: Problemen met WMI-query's oplossen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/rmt-troubleshoot-wmi-query-issues.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/rmt-troubleshoot-wmi-query-issues.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 92937dc74b0d4f3d7d99f34504f8722e8bc189c3a0e7eb56bb14051a23bf820e
description: Troubleshoot WMI query issues caused by corrupt performance counters in RMT.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Problemen met WMI-query's oplossen

Als prestatiemeters beschadigd raken, zult u problemen zien in de Resource Monitoring Tool\-agent. Het probleem wordt gemeld in het Backgrounder-logboekbestand en ziet er ongeveer zo uit:

```
{  ...  
"Level":  "Error",  ...  
"RenderedMessage":  "Error getting network adapters",  
"Exception":  "System.Management.ManagementException: * Invalid query  *  
       at System.Management.ManagementException.ThrowWithExtendedInfo(ManagementStatus errorCode) ..."  
...  }
```

Dit kan komen doordat er prestatietellers ontbreken op de server. Om dit te controleren, voert u het volgende uit: `perfmon.exe`. Controleer of er waarschuwingsberichten zijn.

Als `perfmon.exe` bevestigt dat de prestatietellers ontbreken, kunt u proberen dit te verhelpen door de standen van alle tellers opnieuw op te bouwen. Zie hieronder.

**Alle prestatietellers opnieuw opbouwen:**

Om alle prestatietellers opnieuw op te bouwen, typt u de volgende opdrachten bij een opdrachtprompt voor beheer. Druk na elke opdracht op ENTER.

```
cd c:\windows\system32
lodctr /R
cd c:\windows\sysWOW64
lodctr /R
```

Synchroniseer vervolgens de tellers opnieuw met Windows Management Instrumentation (WMI):

```
WINMGMT.EXE /RESYNCPERF
```

Stop ten slotte de service Prestatielogboeken en waarschuwingen en start deze opnieuw.

## Wie kan dit doen?

Om problemen met WMI-query's op te lossen, moet beheerder op de computer zijn en ook een Resource Monitoring Tool\-beheerder.