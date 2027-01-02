---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dbd29cc1ef84f8b21d3c1ad5722a66affd9b6436cfd6e7cac1faf3cd6113a434
title: Probleme mit der WMI-Abfrage beheben
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/rmt-troubleshoot-wmi-query-issues.md
canonical_url: https://help.tableau.com/current/server/de-de/rmt-troubleshoot-wmi-query-issues.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5be01c5d3b4bcecec2b38216a35a737a0d75bcbca5b15191be98516e50223bd7
description: Troubleshoot WMI query issues caused by corrupt performance counters in RMT.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Probleme mit der WMI-Abfrage beheben

Wenn Leistungsindikatoren beschädigt werden, werden Probleme im Resource Monitoring Tool Agenten angezeigt. Das Problem wird in der Protokolldatei der Hintergrundprozesskomponente gemeldet und ähnelt dem folgenden Beispiel:

```
{  ...  
"Level":  "Error",  ...  
"RenderedMessage":  "Error getting network adapters",  
"Exception":  "System.Management.ManagementException: * Invalid query  *  
       at System.Management.ManagementException.ThrowWithExtendedInfo(ManagementStatus errorCode) ..."  
...  }
```

Dies kann daran liegen, dass einige Leistungsindikatoren auf dem Server fehlen. Um dies zu überprüfen, führen Sie `perfmon.exe` aus und suchen Sie nach Warnmeldungen.

Wenn `perfmon.exe` bestätigt, dass die Leistungsindikatoren fehlen, können Sie versuchen, dies zu beheben, indem Sie alle Indikatoren neu aufbauen. Siehe unten.

**Neuerstellung aller Leistungsindikatoren:**

Um alle Leistungsindikatoren neu zu erstellen, geben Sie die folgenden Befehle in einer administrativen Eingabeaufforderung ein. Drücken Sie nach jedem Befehl die EINGABETASTE.

```
cd c:\windows\system32
lodctr /R
cd c:\windows\sysWOW64
lodctr /R
```

Synchronisieren Sie als Nächstes die Leistungsindikatoren erneut mit Windows Management Instrumentation (WMI):

```
WINMGMT.EXE /RESYNCPERF
```

Beenden Sie abschließend den Dienst "Leistungsprotokolle und Warnungen" und starten Sie ihn erneut.

## Wer kann dies tun?

Sie müssen Administrator auf dem Computer und ein Resource Monitoring Tool\-Administrator sein, um WMI-Abfrageprobleme zu beheben.