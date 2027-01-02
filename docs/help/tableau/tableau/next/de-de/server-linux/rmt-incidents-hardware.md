---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f3d947aef48b229cbe1390565547f9d50485a24151a6fe7443c0d5a7cc374ebe
title: Hardware
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/rmt-incidents-hardware.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/rmt-incidents-hardware.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e2dbdd4e86cc228a3d50b5569770c34115609c1cac799ea3ea72e1cedb5623ef
description: Configure hardware incidents to monitor server CPU, memory, and disk in RMT.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Hardware-Vorfälle

_Hardware_ Vorfälle überwachen den Server selbst. Diese können verwendet werden, um Serverprobleme zu identifizieren, die die Leistung von Tableau Server beeinträchtigen können.

Sie können Schwellenwerte für die folgenden Probleme festlegen:

- CPU-Auslastung
- Verfügbarer Arbeitsspeicher
- Arbeitsspeicherauslastung
- Freier Festplattenspeicher

Die folgenden Vorfälle werden standardmäßig konfiguriert, wenn Sie eine neue Tableau Resource Monitoring Tool\-Instanz installieren:

- Wenn der verfügbare Speicherplatz für mindestens 10 Minuten unter 10 GB fällt, wird ein Warnvorfall protokolliert. Fällt der verfügbare Festplattenplatz für mindestens 10 Minuten unter 5 GB, wird ein kritischer Vorfall protokolliert.
- Wenn der verfügbare Arbeitsspeicher über 10 Minuten unter 8 GB fällt, wird ein Warnvorfall protokolliert.
- Wenn die CPU-Auslastung für den gesamten Server 5 Minuten lang 80 % oder mehr beträgt, wird ein Warnvorfall protokolliert.

**Hinweis:** Arbeitsspeicherbezogene Vorfälle werden in binäre Vielfache von Bytes konfiguriert.

Sie können Schwellenwerte über die RMT-Server-Weboberfläche oder durch Aktualisieren der Konfigurationsdatei `config.json` konfigurieren.

Wählen Sie zum Festlegen der Schwellenwerte für Hardwarevorfälle **Konfiguration** unter dem Menü **Admin** aus, und navigieren Sie zur Registerkarte **Vorfälle**.

Legen Sie für **CPU-Auslastung** Folgendes fest:

Wählen Sie zum Festlegen der Schwellenwerte für Hardwarevorfälle **Konfiguration** unter dem Menü **Admin** aus, und navigieren Sie zur Registerkarte **Vorfälle**.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Schlüssel</th><th>Erforderlich?</th><th>Beschreibung</th></tr></thead><tbody><tr><td><b>Schweregrad</b></td><td>Erforderlich</td><td><p>Siehe <a href="https://help.tableau.com/v0.0/server-linux/de-de/rmt-incidents-index-incidents.htm#incident-severity-levels">Schweregrad des Ereignisses</a>.</p></td></tr><tr><td><b>Prozess</b></td><td>Erforderlich</td><td>Der Schwellenwert gilt entsprechend der Angabe für die gesamte Tableau Server-Instanz oder für einen einzelnen Prozess.</td></tr><tr><td><b>Startschwellenwert</b></td><td>Erforderlich</td><td>Erst wenn die CPU-Auslastung den angegebenen Wert übersteigt, wird ein Vorfall erstellt und überwacht. Legen Sie den Prozentsatz und die Dauer für diesen Schwellenwert fest.</td></tr><tr><td><b>Endschwellenwert</b></td><td>Optional</td><td>Erst wenn die CPU-Auslastung den angegebenen Wert wieder unterschreitet, gilt der Vorfall als behoben.</td></tr></tbody></table>

Legen Sie für **Verfügbarer Arbeitsspeicher** Folgendes fest:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Schlüssel</th><th>Erforderlich?</th><th>Beschreibung</th></tr></thead><tbody><tr><td><b>Schweregrad</b></td><td>Erforderlich</td><td><p>Siehe <a href="https://help.tableau.com/v0.0/server-linux/de-de/rmt-incidents-index-incidents.htm#incident-severity-levels">Schweregrad des Ereignisses</a>.</p></td></tr><tr><td><b>Startschwellenwert</b></td><td>Erforderlich</td><td>Erst wenn der verfügbare Arbeitsspeicher den angegebenen Wert wieder unterschreitet, wird ein Vorfall erstellt und überwacht. Legen Sie den Prozentsatz und die Dauer für diesen Schwellenwert fest.</td></tr><tr><td><b>Endschwellenwert</b></td><td>Optional</td><td>Erst wenn der verfügbare Arbeitsspeicher den angegebenen Wert überschreitet, gilt ein Vorfall als behoben.</td></tr></tbody></table>

Legen Sie für **Arbeitsspeicherauslastung** Folgendes fest:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Schlüssel</th><th>Erforderlich?</th><th>Beschreibung</th></tr></thead><tbody><tr><td><b>Schweregrad</b></td><td>Erforderlich</td><td><p>Siehe <a href="https://help.tableau.com/v0.0/server-linux/de-de/rmt-incidents-index-incidents.htm#incident-severity-levels">Schweregrad des Ereignisses</a>.</p></td></tr><tr><td><b>Prozess</b></td><td>Erforderlich</td><td>Der Schwellenwert gilt entsprechend der Angabe für die gesamte Tableau Server-Instanz oder für einen einzelnen Prozess.</td></tr><tr><td><b>Startschwellenwert</b></td><td>Erforderlich</td><td>Die Arbeitsspeicherauslastung muss mit dem angegebenen Wert übereinstimmen, damit ein Vorfall erstellt und überwacht wird. Legen Sie den Prozentsatz und die Dauer für diesen Schwellenwert fest.</td></tr><tr><td><b>Endschwellenwert</b></td><td>Optional</td><td>Erst wenn die Arbeitsspeicherauslastung den angegebenen Wert unterschreitet, gilt ein Vorfall als behoben.</td></tr></tbody></table>

Legen Sie für **Freier Festplattenspeicher** Folgendes fest:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Schlüssel</th><th>Erforderlich?</th><th>Beschreibung</th></tr></thead><tbody><tr><td><b>Schweregrad</b></td><td>Erforderlich</td><td><p>Siehe <a href="https://help.tableau.com/v0.0/server-linux/de-de/rmt-incidents-index-incidents.htm#incident-severity-levels">Schweregrad des Ereignisses</a>.</p></td></tr><tr><td><b>Startschwellenwert</b></td><td>Erforderlich</td><td>Erst wenn der freie Festplattenspeicher den angegebenen Wert wieder unterschreitet, wird ein Vorfall erstellt und überwacht. Legen Sie den Prozentsatz und die Dauer für diesen Schwellenwert fest.</td></tr><tr><td><b>Endschwellenwert</b></td><td>Optional</td><td>Erst wenn der freie Festplattenspeicher den angegebenen Wert überschreitet, gilt ein Vorfall als behoben.</td></tr></tbody></table>

Legen Sie für **Länge der Datenträgerwarteschlange** Folgendes fest:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Schlüssel</th><th>Erforderlich?</th><th>Beschreibung</th></tr></thead><tbody><tr><td><b>Schweregrad</b></td><td>Erforderlich</td><td><p>Siehe <a href="https://help.tableau.com/v0.0/server-linux/de-de/rmt-incidents-index-incidents.htm#incident-severity-levels">Schweregrad des Ereignisses</a>.</p></td></tr><tr><td><b>Startschwellenwert</b></td><td>Erforderlich</td><td>Die Länge der Datenträgerwarteschlange muss mit dem angegebenen Wert übereinstimmen, damit ein Vorfall erstellt und überwacht wird. Legen Sie den Prozentsatz und die Dauer für diesen Schwellenwert fest.</td></tr><tr><td><b>Endschwellenwert</b></td><td>Optional</td><td>Erst wenn die Länge der Datenträgerwarteschlange den angegebenen Wert unterschreitet, gilt ein Vorfall als behoben.</td></tr></tbody></table>

Ein `config.json`\-Beispielausschnitt, der zwei Hardwarevorfälle definiert:

```
{  
 "monitoring":  {  
    "incidents":  {  
      "triggers":  [  
        {  
          "counter":  "DiskSpaceAvailableKB",  
          "severity":  "warning",  
          "threshold":  1048576  
        },  
        {  
          "counter":  "ProcessorTimePercent",  
          "severity":  "warning",  
          "threshold":  0.95,  
          "thresholdDuration":  300000,  
          "endThreshold":  0.90,  
          "endThresholdDuration":  5000  
        }  
      ]  
    }  
  }  
}
```

- Das Ereignis **DiskSpaceAvailableKB** löst eine Warnung aus, sobald der verfügbare Festplattenplatz unter 10 GB fällt.
- Das Ereignis **ProcessorTimePercent** löst eine Warnung aus, sobald der Prozessor über 5 Minuten lang zu mindestens 95 % ausgelastet ist. Der Vorfall gilt als behoben, sobald der Prozessor 5 Sekunden lang unter 90 % Auslastung liegt.

Die Standardeinstellungen entsprechen möglicherweise Ihren Anforderungen nicht; sie können abhängig von Ihrer Umgebung geändert werden. Zum Beispiel: In einer Umgebung mit dem Bezeichner "Staging-Umgebung", die eine Warnung auslöst, wenn der verfügbare Festplattenplatz unter 2 GB fällt, sieht die Konfiguration folgendermaßen aus:

```
{  
  "environments":  {  
    "staging-environment":  {  
     "monitoring":  {  
        "incidents":  {  
          "triggers":  [  
            {  
              "counter":  "DiskSpaceAvailableKB",  
              "severity":  "warning",  
              "threshold":  2097152  
            }  
          ]  
        }  
      }  
    }  
  }  
}
```

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><thead><tr><th>Schlüssel</th><th>Datentyp</th><th>Erforderlich?</th><th>Beschreibung</th></tr></thead><tbody><tr><td><code style="font-style: normal;">counter</code></td><td>Zeichenfolge</td><td>Erforderlich</td><td><p>Die Kennung für das zu überwachende Hardware-Ereignis. Verfügbare Optionen sind:</p><ul><li><code>ProcessorTimePercent</code></li><li><code>DiskSpaceAvailableKB</code></li><li><code>DiskQueueTotalLength</code></li><li><code>MemoryAvailableKB</code></li><li><code>MemoryCommittedKB</code></li></ul></td></tr><tr><td><code>severity</code></td><td>Zeichenfolge</td><td>Optional</td><td><p>Siehe <a href="https://help.tableau.com/v0.0/server-linux/de-de/rmt-incidents-index-incidents.htm#incident-severity-levels">Schweregrad des Ereignisses</a>. Standardwert: <code>Warning</code></p></td></tr><tr><td><code>threshold</code></td><td>Zahl</td><td>Erforderlich</td><td>Der Schwellenwert, der überschritten werden muss, bevor ein Ereignis überwacht wird.</td></tr><tr><td><code>thresholdDuration</code></td><td>Zahl</td><td>Optional</td><td>Die Zeit in Millisekunden, um die Situation zu überwachen, bevor ein Ereignis ausgelöst wird. Wenn nicht angegeben, wird ein Ereignis ausgelöst, sobald die <code>threshold</code> erreicht ist.</td></tr><tr><td><code>endThreshold</code></td><td>Zahl</td><td>Optional</td><td>Der Schwellenwert, der überschritten werden muss, bevor ein Vorfall als behoben gilt.</td></tr><tr><td>endThresholdDuration</td><td>Zahl</td><td>Optional</td><td>Die Zeit in Millisekunden, die nötig ist, um die Situation zu überwachen, bevor das Ereignis abgeschlossen wird. Wenn nicht angegeben, wird ein Vorfall behoben, sobald die <code>endThreshold</code> erreicht ist. Wenn <code>endThreshold</code> nicht definiert ist, dann wird <code>threshold</code> verwendet.</td></tr></tbody></table>

## Wer kann dies tun?

Resource Monitoring Tool\-Administrator oder ein Resource Monitoring Tool\-Benutzer mit der Rolle **Server-/Umgebungsverwaltung**.