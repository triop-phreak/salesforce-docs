---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b3391aead6300fe069314bdd81fe27e71b71a5d3a193f9b4bc2f97678e4fdca
title: Felsöka WMI-frågor
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/rmt-troubleshoot-wmi-query-issues.md
canonical_url: https://help.tableau.com/current/server/sv-se/rmt-troubleshoot-wmi-query-issues.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8b9285c8bb840a628d7fee3c6ceb8c607223c3e64732ed057ababb06345d6d1d
description: Troubleshoot WMI query issues caused by corrupt performance counters in RMT.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Felsöka WMI-frågor

Om en prestandaräknare blir korrupta kommer du att få problem i Resource Monitoring Tool agenten. Problemet kommer att rapporteras i bakgrundsprocessorns loggfil och se ut som i följande exempel:

```
{  ...  
"Level":  "Error",  ...  
"RenderedMessage":  "Error getting network adapters",  
"Exception":  "System.Management.ManagementException: * Invalid query  *  
       at System.Management.ManagementException.ThrowWithExtendedInfo(ManagementStatus errorCode) ..."  
...  }
```

Det kan bero på att vissa prestandaräknare saknas på servern. För att kontrollera detta, kör `perfmon.exe` och sök efter varningsmeddelanden.

Om `perfmon.exe` bekräftar att prestandaräknare saknas kan du försöka fixa det genom att bygga om alla räknare. Se nedan.

**Bygga om alla prestandaräknare:**

För att bygga om alla prestandaräknare skriver du in följande kommandon via en administrativ kommandotolk. Tryck på ENTER efter varje kommando.

```
cd c:\windows\system32
lodctr /R
cd c:\windows\sysWOW64
lodctr /R
```

Synkronisera sedan om räknarna med WMI (Windows Management Instrumentation):

```
WINMGMT.EXE /RESYNCPERF
```

Avsluta med att stoppa och starta om tjänsten Prestanda-loggar och varningar.

## Vem kan göra detta?

Du måste vara en administratör på datorn och vara en Resource Monitoring Tool\-administratör för att kunna felsöka WMI-frågor.