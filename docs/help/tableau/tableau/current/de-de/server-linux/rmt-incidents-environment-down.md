---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fbe4e17c9dd312b00fcc3db2df9d62d13214c394553f0577ea8d1c027fd2a6f6
title: Environment Down
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/rmt-incidents-environment-down.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/rmt-incidents-environment-down.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 93643130e9264acc42c96dca96ee270ad14b03dcf2d644e806de6ff3d331e52f
description: Understand Environment Down incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Environment Down-Vorfälle

_Environment Down-Vorfälle_ werden als kritisch protokolliert, wenn wir feststellen, dass Ihr Tableau Server offline ist. Im Folgenden werden verschiedene Anwendungsfälle erläutert, in denen Tableau Server von Tableau Resource Monitoring Tool als offline betrachtet wird:

- Resource Monitoring Tool erhält keine Antwort von Tableau Server. Resource Monitoring Tool unternimmt drei weitere Versuche, bevor der Vorfall protokolliert wird.
- Wenn Resource Monitoring Tool feststellt, dass ein Prozess über alle Knoten hinweg heruntergefahren ist, wird ein Environment Down-Vorfall protokolliert.

Resource Monitoring Tool fragt alle 30 Sekunden (standardmäßig) die Seite `http://{TableauServerUrl}/admin/systeminfo.xml` von Tableau Server ab, um den Status zu überprüfen. Wenn das Abrufintervall von 30 Sekunden nicht ausreicht, erhöhen Sie das Intervall auf 60 Sekunden. Wenn der Status offline ist oder drei aufeinanderfolgende Abfrageintervalle lang nicht innerhalb des eingestellten Wertes antwortet, wird ein kritischer Vorfall erzeugt.

**Hinweis:**Das Abrufintervall kann nicht mit dem Befehl "rmtadmin set" festgelegt werden. Diese Einstellung kann nur durch Bearbeiten der Datei config.json geändert werden.

Ein Beispiel `config.json`\-Ausschnitt ist unten aufgeführt:

```
{  
  "background":  {  
   "run":true,
   "loglevel":"Information",
    "pollRates":  {  
      "processStatus":  30000  
      }  
    }  
}
```

| Schlüssel | Datentyp | Erforderlich? | Beschreibung |
| --- | --- | --- | --- |
| `processStatus` | Zahl | Optional | Die Zeit in Millisekunden, die zwischen dem Abrufen des Tableau Server-Status vergeht. |

## Wer kann dies tun?

Resource Monitoring Tool\-Administrator oder ein Resource Monitoring Tool\-Benutzer mit der Rolle **Server-/Umgebungsverwaltung**.