---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f0694d9b599ca27d2c89af41d0b5e463a1ed5a01373caf310a862051508e15ee
title: Draining eines Bridge-Linux-Clients vor dem Herunterfahren
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/to_bridge_drain.md
canonical_url: https://help.tableau.com/current/online/de-de/to_bridge_drain.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 953ea0a6c3188573dae353fe85de14d7361b7c49b002140e0c47081a005f83f2
description: Understand the security design of Tableau Bridge.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Draining eines Bridge-Linux-Clients vor dem Herunterfahren

Wenn Sie Tableau Bridge unter Linux in Containern oder Clustern ausführen, verwenden Sie die Draining-Funktion, damit aktive Extraktaktualisierungen auslaufen können, bevor Sie den Client beenden.

Das Draining ist optional.Aktivieren Sie diese Funktion in der Bridge-Client-Konfiguration.Wenn Draining aktiviert ist, weist das saubere Beenden des Containers den Client an, aktuelle Arbeiten an Extrakten veröffentlichter Datenquellen abzuschließen und dann herunterzufahren. Dafür gibt es ein Zeitlimit, das Sie festlegen.Bei einem erzwungenen Stopp (z. B. `docker kill` oder gar `SIGKILL`) hätte ein laufender Prozess keine Zeit, ordnungsgemäß abgeschlossen zu werden („Draining“).Der Prozess wird sofort angehalten.

Wenn Draining aktiviert ist und Sie einen Befehl zum sauberen Beenden ausgeben, wechselt der Client in den Draining-Status und stellt unverzüglich die Annahme, Einreihung in die Warteschlange oder Planung neuer Aufgaben zur Extraktaktualisierung ein.Der Client verarbeitet weiterhin alle Extraktaktualisierungen veröffentlichter Datenquellen, die derzeit ausgeführt werden oder sich bereits in der Warteschlange befinden.Wenn alle laufenden und in der Warteschlange befindlichen Aktualisierungen vor dem Timeout abgeschlossen sind, wird der Bridge-Prozess unverzüglich beendet.Wird jedoch das Timeout zuerst erreicht, wartet Bridge nicht mehr und beendet alles.Die Aktualisierungen, die zu diesem Zeitpunkt noch ausgeführt wurden, werden nicht abgeschlossen, und Tableau Cloud zeigt sie als fehlgeschlagen an, sodass Sie sie erneut ausführen können.Um unvollständige Aktualisierungen beim Herunterfahren zu vermeiden, legen Sie das Zeitüberschreitungslimit so fest, dass es länger ist als Ihre längste typische Aktualisierung.

Allgemeine Informationen zum Verwalten von Bridge-Clients und -Pools finden Sie unter [Verwalten von Pools](https://help.tableau.com/current/online/de-de/to_bridge_manage.htm).Informationen zu Problemen bei Clients finden Sie unter [Fehlerbehebung bei Problemen mit dem Tableau Bridge-Client](https://help.tableau.com/current/online/de-de/to_bridge_troubleshoot.htm).

## Voraussetzungen

Für das Draining eines Bridge-Linux-Clients ist Folgendes erforderlich:

- Ausführung des Bridge Linux-Clients auf dem Computer oder in einem Container-Image
- Schreibzugriff auf die JSON-Konfigurationsdatei des Clients (`TabBridgeClientConfiguration.txt`, die sich im Konfigurationsordner des Clients befindet)
- Anhalten des Containers oder Pods über Ihre Container-Laufzeit oder Ihren Orchestrator (z. B. `docker stop`, `podman stop` oder Löschen bzw. Herunterskalieren eines Kubernetes-Pods)
- Festlegen eines Container-Stopp-Timeouts („Kulanzzeitraum“), der das von Ihnen konfigurierte Zeitlimit für das Draining überschreitet.Es wird empfohlen, das Draining-Zeitlimit um einige Minuten zu überschreiten, um unterbrochene Aktualisierungen zu verhindern.Wenn die Kulanzfrist kürzer als `drainingTimeOutInSeconds` ist, stoppt die Laufzeit den Container zwangsweise, bevor das Draining abgeschlossen ist, und alle laufenden Aktualisierungen werden abgebrochen.

## Auslaufenlassen des Clients

### Schritt 1: Aktivieren von Draining und Festlegen eines Zeitlimits

1. Öffnen Sie die Konfigurationsdatei des Bridge-Linux-Clients (`TabBridgeClientConfiguration.txt`) für Ihre Bereitstellung.
2. Fügen Sie ein `drainingSettings`\-Objekt hinzu, oder bearbeiten Sie eins.
    
    - Legen Sie `enableDraining` auf `true` fest.
    - Legen Sie `drainingTimeOutInSeconds` auf die maximale Anzahl von Sekunden fest, die der Client für das Draining aufwenden darf, bevor er beendet wird.Zulässige Werte sind 60 bis 14.400 (1 Minute bis 4 Stunden).Werte unter 60 Sekunden werden automatisch auf 60 Sekunden angepasst.Werte über 14.400 Sekunden (4 Stunden) werden automatisch auf 14.400 Sekunden angepasst.Wenn solch eine Anpassung erfolgt, wird eine Warnung protokolliert.
3. Speichern Sie die Datei.
4. Starten Sie den Bridge-Client neu oder stellen Sie ihn erneut bereit.

Beispiel

`{   "drainingSettings": {   "enableDraining": true,   "drainingTimeOutInSeconds": 1800   }   }`

Standardwert, wenn die Funktion nicht konfiguriert wird:

<table class="table--plain"><colgroup><col style="width: 391px;"><col></colgroup><tbody><tr><th style="font-weight: bold;">Einstellung</th><th style="font-weight: bold;">Standard</th></tr><tr><td><code>enableDraining</code></td><td>False (Draining deaktiviert)</td></tr><tr><td><code>drainingTimeOutInSeconds</code></td><td>1.800 (30&nbsp;Minuten)</td></tr></tbody></table>

### Schritt 2: Stoppen des Clients, damit das Draining beginnt

Das Draining beginnt, wenn der Bridge-Prozess ein `SIGTERM`\- oder `SIGINT`\-Signal empfängt.Befehle wie `docker stop`, `podman stop` und das Löschen eines Kubernetes-Pods senden `SIGTERM` für Sie.Wenn Sie Bridge direkt auf einem Host anstatt in einem Container ausführen, senden Sie `SIGTERM` direkt an den Bridge-Prozess, um ein Draining auszulösen.

**Hinweis:** Erzwungene Beendigungen (z. B. `docker kill`, `kill -9` oder das Festlegen einer Kulanzfrist von `0`) senden ein `SIGKILL`\-Signal.`SIGKILL` kann von der Anwendung nicht verarbeitet werden, wodurch das Draining umgangen wird und laufende Extraktaktualisierungen sofort abgebrochen werden.

Die standardmäßigen Kulanzfristen des Orchestrators sind kurz, daher müssen Sie diese explizit verlängern, damit sie den Wert Ihrer `drainingTimeOutInSeconds` überschreiten.Es wird empfohlen, den Wert um einige Minuten zu erhöhen, um ein ordnungsgemäßes Beenden nach Abschluss des letzten Auftrags zu ermöglichen:

- **Docker** oder **Podman**: Übergeben Sie das Flag `--time <seconds>` (Standardwert ist 10 Sekunden).
- **Kubernetes**: Legen Sie `terminationGracePeriodSeconds` in der Pod-Spezifikation fest (Standardwert ist 30 Sekunden).

### Schritt 3: Überprüfen der Draining-Ausführung

Verwenden Sie eine der folgenden Methoden, um zu überprüfen, ob das Draining erfolgreich war:

- **Client-Protokolle**: Überprüfen Sie die Protokollausgabe von `TabBridgeClientConfiguration.txt` auf die folgenden Einträge:
    
    - `enableDraining=true; beginning graceful drain`: Bestätigt, dass das Draining gestartet wurde.Wenn Sie stattdessen `enableDraining=false` sehen, wurde die Einstellung nicht angewendet, und Bridge wurde sofort angehalten, ohne dass ein Draining erfolgt ist.
    - `BridgeDrainMetrics: outcome=natural`: Gibt an, dass alle Aufträge vor Ablauf des Timeouts abgeschlossen wurden und der Prozess sauber beendet wurde.
    - `BridgeDrainMetrics: outcome=wait_elapsed`: Gibt an, dass das Zeitlimit erreicht wurde, bevor alle Aufträge abgeschlossen wurden.Alle zu diesem Zeitpunkt noch laufenden Aktualisierungen wurden nicht abgeschlossen.
    
    Überprüfen Sie auch, ob es protokollierte Warnungen zu automatischen Anpassungen von Zeitlimits gibt, falls Ihr per `drainingTimeOutInSeconds` konfiguriertes Zeitlimit außerhalb des zulässigen Bereichs lag.
- **Bridge-Status**: Überprüfen Sie die Seite „Aufträge“ oder die Bridge-Extrakte in Tableau Cloud, um sicherzustellen, dass laufende Aufträge abgeschlossen wurden, bevor der Client heruntergefahren wurde.Aufträge, die vor dem Beenden nicht abgeschlossen wurden, werden als fehlgeschlagen angezeigt und können manuell erneut ausgeführt werden.

Informationen zur Fehlerbehebung beim Draining finden Sie unter [Fehlerbehebung bei Draining-Problemen.](https://help.tableau.com/current/online/de-de/to_bridge_troubleshoot.htm#Troubleshooting_Draining_Issues)