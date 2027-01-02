---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4e45180821d7fdf81bd319c1af0bba48eebac2eb5b313120588873387ee3c18f
title: Langsame Abfragen
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/rmt-incidents-slow-query.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/rmt-incidents-slow-query.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c1e4459907adda47548d2c6086130a1e98343559177628af0d443f2f4513acfa
description: Understand and configure slow query incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Vorfälle mit langsamer Abfrage

Vorfälle mit_langsamer Abfrage_ werden ausgelöst, wenn eine Datenabfrage zu lange dauert. Standardmäßig löst ein Slow Query-Ereignis eine Warnung aus, wenn eine Datenabfrage mindestens 30 Sekunden dauert.

Sie können Schwellenwerte über die RMT-Server-Weboberfläche oder durch Aktualisieren der Konfigurationsdatei `config.json` konfigurieren.

Wählen Sie zum Festlegen der Schwellenwerte für Vorfälle mit langsamer Abfrage **Konfiguration** unter dem Menü **Admin** aus, und navigieren Sie zur Registerkarte **Vorfälle**.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Schlüssel</th><th>Erforderlich?</th><th>Beschreibung</th></tr></thead><tbody><tr><td><b>Schweregrad</b></td><td>Erforderlich</td><td><p>Siehe <a href="https://help.tableau.com/v0.0/server/de-de/rmt-incidents-index-incidents.htm#incident-severity-levels">Schweregrad des Ereignisses</a>.</p></td></tr><tr><td><b>Dauer</b></td><td>Erforderlich</td><td>Die Mindestdauer, für die eine Abfrage als langsam angesehen wird. Die Werte werden in Sekunden angegeben.</td></tr></tbody></table>

Ein Beispiel `config.json` Ausschnitt, der ein Slow Query Ereignis definiert:

```
{  
 "monitoring":  {  
    "incidents":  {  
      "triggers":  [  
        {  
          "counter":  "DataQueryDuration",  
          "severity":  "critical",  
          "threshold":  45000  
        }  
      ]  
    }  
  }  
}
```

Dieser Slow Query-Vorfall wird ausgelöst, wenn die Ausführung einer Datenabfrage mindestens 45 Sekunden dauert.

Ereignisse können pro Umgebung konfiguriert werden. Als Beispiel für eine Umgebung, deren Identifikator "Staging-Umgebung" war, die eine Warnung auslöst, wenn eine Datenabfrage länger als 30 Sekunden dauert, würde die Konfiguration so aussehen:

```
{  
  "environments":  {  
    "staging-environment":  {  
     "monitoring":  {  
       "incidents":  {  
          "triggers":  [  
            {  
              "counter":  "DataQueryDuration",  
              "severity":  "warning",  
              "threshold":  30000  
            }  
          ]  
        }  
      }  
    }  
  }  
}
```

| Schlüssel | Datentyp | Erforderlich? | Beschreibung |
| --- | --- | --- | --- |
| `counter` | Zeichenfolge | Erforderlich | Ereignisse mit langsamer Abfrage verwenden den Identifikator `DataQueryDuration`. |
| `severity` | Zeichenfolge | Optional | Siehe [Schweregrad des Ereignisses](https://help.tableau.com/v0.0/server/de-de/rmt-incidents-index-incidents.htm#incident-severity-levels). Standardwert: `Warning` |
| `threshold` | Zahl | Erforderlich | Die Mindestdauer, für die eine Abfrage als langsam angesehen wird. Die Werte sind in Millisekunden angegeben. |

## Wer kann dies tun?

Resource Monitoring Tool\-Administrator oder ein Resource Monitoring Tool\-Benutzer mit der Rolle **Server-/Umgebungsverwaltung**.