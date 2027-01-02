---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 86d7bc2f9f3c06df4e5777a833924fd21fb16667f288cab6aa8a509a2692c0fc
title: Problembehandlung bei Serverprozessen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/service_status_troubleshoot.md
canonical_url: https://help.tableau.com/current/server/de-de/service_status_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bf785cbc4fc4d91a5546bd600b612eb2bf85c7788f4bb012006d01a8e58cb3f4
description: Troubleshoot Tableau Server process status issues.
---
[Zum Hauptinhalt springen](#main-content)

# Problembehandlung bei Serverprozessen

**Hinweis**: Die Informationen in diesem Artikel beziehen sich auf die Tableau Server-Statusseite. Informationen zur Tableau Server-Statusseite und zur TSM-Statusseite finden Sie unter [Anzeigen des Status eines Serverprozesses](https://help.tableau.com/current/server/de-de/service_viewstatus.htm).

Wenn Tableau Server ordnungsgemäß funktioniert, werden die Prozesse als Aktiv, Beschäftigt oder Passiv (Repository) angezeigt. Wenn zusätzliche Informationen vorliegen, wird eine Meldung unter dem Statussymbol angezeigt:

![Die Datei ist zum Entfernen bereit.](/tableau/current/de-de/server/de-de/Img/status_filestore_ready.png)

Mögliche Statusindikatoren sind:

![Sechs verschiedene Statusmarkierungen: aktiv, beschäftigt, passiv, nicht lizenziert, inaktiv und Status nicht verfügbar.](/tableau/current/de-de/server/de-de/Img/status2.png)

Wenn mehrere Nachrichten der Art ![Symbol „Status down“.](/tableau/current/de-de/server/de-de/Img/icon_status_down.png)**Status: Down** angezeigt werden, stellen Sie sicher, dass das Kennwort für das Dienstkonto „Ausführen als“ nicht abgelaufen ist. Wenn das Kennwort abgelaufen ist, müssen Sie es in Tableau Server aktualisieren – siehe [Aktualisieren des Kennworts für das Konto "Als Dienst ausführen"](https://help.tableau.com/current/server/de-de/runas_acct.htm#Updating). Berechtigungsänderungen im Zusammenhang mit dem Dienstkonto "Ausführen als" können auch mehrere Dienstfehler verursachen, siehe [Prüfen der Ordnerberechtigungen](https://help.tableau.com/current/server/de-de/runas_confirm_read_ex.htm).

**Hinweis:** Tableau Server ist auf Selbstkorrektur ausgelegt. Wenn ein Dienst oder Prozess nicht mehr reagiert oder ausfällt, versucht Tableau Server, ihn neu zu starten. Dies kann 15 bis 30 Minuten dauern. Aus diesem Grund kann eine sofortige Reaktion auf Dienst- oder Prozessalarme kontraproduktiv sein, insbesondere in einer Installation mit redundanten Diensten, die Anfragen während eines Neustarts verarbeiten können.

Die folgenden Abschnitte enthalten Empfehlungen zur Fehlerbehebung bei Statusmeldungen, die Ihnen möglicherweise angezeigt werden.

## Clustercontroller

Diese Nachricht wird nur angezeigt, wenn Sie über mehr als zwei Knoten verfügen.

![Symbol „Status down“.](/tableau/current/de-de/server/de-de/Img/icon_status_down.png) **Status: Außer Betrieb**; **Meldung: "Knoten heruntergestuft"**

Mindestens eine der folgenden Aussagen trifft zu:

- Das Repository auf dem Knoten ist angehalten.
- Der Knoten kann auf das Failover im Cluster nicht antworten.
- Wenn Tableau Server für Hochverfügbarkeit konfiguriert ist und es sich hierbei um das aktive Repository handelt, wird das Failover zum zweiten Repository vorgenommen.
- Es ist kein Status für das Repository oder den Dateispeicher auf diesem Knoten verfügbar.

Es ist keine Aktion erforderlich, es sei denn, der Clustercontroller fällt regelmäßig oder längere Zeit aus.

Wenn dies der Fall ist, führen Sie die folgenden Aktionen aus, um das Problem zu beheben:

1. Überprüfen Sie den Datenträgerspeicher. Wenn der Festplattenplatz begrenzt ist, speichern Sie die Protokolldateien (verwenden Sie [`tsm maintenance ziplogs`](https://help.tableau.com/current/server/de-de/cli_maintenance_tsm.htm#tsm4ziplogs)), falls Sie sie für den Support benötigen. Entfernen Sie dann die nicht erforderlichen Dateien
2. Starten Sie Tableau Server neu.
3. Wenn der Clustercontroller weiterhin als heruntergefahren angezeigt wird, speichern Sie die Protokolldateien ([`tsm maintenance ziplogs`](https://help.tableau.com/current/server/de-de/cli_maintenance_tsm.htm#tsm4ziplogs)), und wenden Sie sich an den Support.

## Dateispeicher

Der Dateispeicherstatus berücksichtigt nur den Status des Dateispeichers, als die Seite geladen wurde.

Ein aktiver Status (![Symbol für aktiven Erfolg.](/tableau/current/de-de/server/de-de/Img/icon_status_active.png)) ohne Meldung signalisiert, dass beim Laden der Seite keine Extrakte synchronisiert wurden. Es ist möglich, dass der sich wiederholende Auftrag "catch-all"ausgeführt wird und Extrakte synchronisiert werden.

![Status-Besetzt-Symbol.](/tableau/current/de-de/server/de-de/Img/icon_status_busy.png) **Status: Ausgelastet**; **Meldung: „Synchronisierung läuft“**

"Synchronisierung läuft" signalisiert in der Regel, dass Extrakte beim Laden der Seite über File Store-Knoten hinweg synchronisiert wurden.

Die Meldung "Synchronisierung läuft" wird jedoch auch nach der Installation (sowohl bei einem als auch bei mehreren Knoten) wiedergegeben. Nach Initialisierung von Tableau sollte der Status innerhalb von 15 oder 20 Minuten verschwinden.

![Symbol „Status down“.](/tableau/current/de-de/server/de-de/Img/icon_status_down.png) **Status: Außer Betrieb**; **"Datenextrakte nicht verfügbar"**

Bei einer Installation mit einem Knoten signalisiert: "Datenextrakte nicht verfügbar", dass vorhandene Extrakte möglicherweise verfügbar sind, jedoch Fehler beim Veröffentlichen/Aktualisieren auftreten. Bei Installationen mit mehreren Knoten signalisiert diese Meldung eine fehlerhafte Extraktsynchronisierung für diesen Knoten.

Es ist keine Aktion nötig, es sei denn, der Dateispeicher fällt regelmäßig oder für längere Zeit aus.

Wenn dies der Fall ist, führen Sie die folgenden Aktionen aus, um das Problem zu beheben:

1. Überprüfen Sie den Datenträgerspeicher. Wenn der Festplattenplatz begrenzt ist, speichern Sie die Protokolldateien (verwenden Sie [`tsm maintenance ziplogs`](https://help.tableau.com/current/server/de-de/cli_maintenance_tsm.htm#tsm4ziplogs)), falls Sie sie für den Support benötigen. Entfernen Sie dann die nicht erforderlichen Dateien
2. Starten Sie Tableau Server neu.
3. Wenn der File Store weiterhin als heruntergefahren angezeigt wird, speichern Sie die Protokolldateien ([`tsm maintenance ziplogs`](https://help.tableau.com/current/server/de-de/cli_maintenance_tsm.htm#tsm4ziplogs)) und wenden Sie sich an den Support.

![Status-Besetzt-Symbol.](/tableau/current/de-de/server/de-de/Img/icon_status_busy.png) **Status: Ausgelastet**; **"Außerbetriebsetzung läuft"**

Diese Meldung signalisiert, dass dieser File Store schreibgeschützt ist und dass spezifische Dateien auf diesem Knoten für andere File Store-Knoten repliziert werden.

Um diesen Knoten zu entfernen, warten Sie, bis sich die Statusmeldung ändert zu "Zum Entfernen vorbereitet".

![Symbol für aktiven Erfolg.](/tableau/current/de-de/server/de-de/Img/icon_status_active.png) **Status: Aktiv**; **"Zum Entfernen vorbereitet"**

Diese Meldung signalisiert, dass der File Store schreibgeschützt ist.

Sie können den Cluster sicher unterbrechen ([`tsm stop`](https://help.tableau.com/current/server/de-de/cli_stop_tsm.htm#stop)) und Dateispeicherprozesse oder den gesamten Knoten entfernen.

![Symbol für aktiven Erfolg.](/tableau/current/de-de/server/de-de/Img/icon_status_active.png) **Status: Aktiv**; **"Fehler bei Außerbetriebsetzung"**

Diese Meldung signalisiert, dass der File Store schreibgeschützt ist und dass mindestens bei einer spezifischen Datei Fehler beim Replizieren für einen anderen File Store-Knoten aufgetreten sind.

Problembehebung bei fehlerhafter Außerbetriebsetzung:

1. Führen Sie erneut den Befehl [`tsm topology filestore decommission`](https://help.tableau.com/current/server/de-de/cli_topology_tsm.htm#TSMDecommission) aus.
2. Prüfen Sie den Datenträgerspeicherplatz auf anderen File Store-Knoten. Die Deaktivierung ist fehlerhaft, wenn der andere File Store-Knoten nicht über genügend Speicherplatz verfügt, um alle Extrakte zu speichern.
3. Prüfen Sie die Datei `tsm.log` auf dem ursprünglichen Knoten und auf zusätzlichen Knoten auf Fehler.
4. Halten Sie Tableau Server ([`tsm stop`](https://help.tableau.com/current/server/de-de/cli_stop_tsm.htm#stop)) an, und versuchen Sie dann, den Befehl [`tsm topology filestore decommission`](https://help.tableau.com/current/server/de-de/cli_topology_tsm.htm#TSMDecommission) erneut auszuführen.
5. Versetzen Sie den File Store-Knoten wieder in den Lese-/Schreibmodus ([`tsm topology filestore recommission`](https://help.tableau.com/current/server/de-de/cli_topology_tsm.htm#topology-recommission)), erfassen Sie die Protokolle und wenden Sie sich anschließend an den Support.
6. Mit dem Support: Kopieren Sie das Verzeichnis `extracts` von diesem File Store-Knoten und führen Sie es mit demselben Verzeichnis auf einem anderen File Store-Knoten zusammen.

## Indizierungs- und Suchserver

![Symbol für den passiven Status.](/tableau/current/de-de/server/de-de/Img/icon_status_passive.png)**Status: Passiv**; **Meldung: n/a**

In Umgebungen mit mehreren Knoten zeigt ein passiver Status an, dass der Knoten wie beabsichtigt funktioniert, aber dem Cluster nicht beitreten und Datenverkehr empfangen kann.

So versetzen Sie den Indizierungs- und Suchserverprozess in den aktiven Status:

1. Verwenden Sie den Befehl [tsm topology set-process](https://help.tableau.com/current/server/de-de/cli_topology_tsm.htm#TSMSetProcess), um passive Indizierungs- und Suchserverprozesse von den Knoten zu entfernen.
    
    tsm topology set-process -n <Node> -pr indexandsearchserver -c 0
2. Wenden Sie die Änderungen an ([tsm pending-changes apply](https://help.tableau.com/current/server/de-de/cli_pending-changes.htm#pending-changes-apply)).
3. Neu starten von Tableau Server ([tsm restart](https://help.tableau.com/current/server/de-de/cli_restart_tsm.htm#restart)).
4. Verwenden Sie den Befehl [tsm topology set-process](https://help.tableau.com/current/server/de-de/cli_topology_tsm.htm#TSMSetProcess), um den Indizierungs- und Suchserverprozess einzeln zu Knoten hinzuzufügen.
    
    tsm topology set-process -n <Node> -pr indexandsearchserver -c 1
5. Wenden Sie die Änderungen an ([tsm pending-changes apply](https://help.tableau.com/current/server/de-de/cli_pending-changes.htm#pending-changes-apply) --ignore-warnings).
6. Neu starten von Tableau Server ([tsm restart](https://help.tableau.com/current/server/de-de/cli_restart_tsm.htm#restart)).
7. Verwenden Sie den Befehl [tsm status](https://help.tableau.com/current/server/de-de/cli_status_tsm.htm), um den Status von `indexandsearchserver` auf betroffenen Knoten zu überprüfen.

## Repository

![Status-Besetzt-Symbol.](/tableau/current/de-de/server/de-de/Img/icon_status_busy.png)**Status: Ausgelastet**; **Meldung: "Einrichtung läuft"**

Der Benutzer "Einrichtung läuft"signalisiert einen oder mehrere der folgenden Zustände:

- Das passive Repository wird mit dem aktiven Repository synchronisiert.
- Das Repository kann das Failover nicht verarbeiten.
- Das Repository ist möglicherweise mehr als zwei Minuten hinter das aktive Repository zurückgefallen und wird erneut eingerichtet (dies ist schneller, als auf eine Synchronisierung zu warten).
- Es ist ein Failover erfolgt, und dieses vorher aktive Repository stellt eine erneute Verbindung mit dem Cluster her.

Warten Sie, bis sich die Statusmeldung des Repositorys zu "Passiv" ändert..

Wenn diese Meldung nicht angezeigt wird oder wenn sie eine lange Zeit in Anspruch nimmt:

1. Prüfen Sie den Datenträgerspeicher, und geben Sie ggf. Speicherplatz frei.
2. Prüfen Sie die Clustercontrollerprotokolle auf Fehler.
3. Starten Sie den Knoten neu.

![Status-Besetzt-Symbol.](/tableau/current/de-de/server/de-de/Img/icon_status_busy.png)**Status: Ausgelastet**; **Meldung: „Synchronisierung läuft“**

Das Repository wird synchronisiert, beispielsweise nach einem Failover.

![Symbol „Status down“.](/tableau/current/de-de/server/de-de/Img/icon_status_down.png)**Status: Außer Betrieb**; **Meldung: n/a**

Wenn das Repository als Status "Außer Betrieb" ohne weitere Meldung anzeigt, befindet sich das Repository in einem der folgenden Zustände:

- Wenn die Installation für Hochverfügbarkeit konfiguriert ist, erfolgte das Failover des Repositorys.
- Prozesse werden nach dem Failover mit aktualisierten Datenbankverbindungskonfigurationen neu gestartet.
- Wenn kein anderes aktives Repository verfügbar ist, fällt Tableau Server aus.

Führen Sie diese Aktionen der Reihe nach durch, bis das Problem durch einen der Schritte behoben wird:

1. Warten Sie mehrere Minuten auf den Neustartversuch des Clustercontrollers.
2. Starten Sie Tableau Server ([`tsm restart`](https://help.tableau.com/current/server/de-de/cli_restart_tsm.htm#restart)) neu.
3. Überprüfen Sie den Datenträgerspeicher. Wenn der Festplattenplatz begrenzt ist, speichern Sie die Protokolldateien (verwenden Sie [`tsm maintenance ziplogs`](https://help.tableau.com/current/server/de-de/cli_maintenance_tsm.htm#tsm4ziplogs)), falls Sie sie für den Support benötigen. Entfernen Sie dann die nicht erforderlichen Dateien
4. Starten Sie Tableau Server neu.
5. Wenn das Repository weiterhin als heruntergefahren angezeigt wird, speichern Sie die Protokolldateien ([`tsm maintenance ziplogs`](https://help.tableau.com/current/server/de-de/cli_maintenance_tsm.htm#tsm4ziplogs)), und wenden Sie sich an den Support.

![Symbol für den passiven Status.](/tableau/current/de-de/server/de-de/Img/icon_status_passive.png)**Status: Passiv**; **Meldung: n/a**

Ein passiver Status ohne weitere Meldung signalisiert, dass der Knoten wie vorgesehen funktioniert und bei Bedarf bereit für einen Failover ist.

## VizQL Server

![Symbol „Status nicht lizenziert“.](/tableau/current/de-de/server/de-de/Img/icon_status_unlicensed.png)**Status: Nicht lizenziert**; **Meldung: n/a**

Informationen zum nicht lizenzierten Status für einen VizQL-Serverprozess finden Sie unter [Verarbeiten eines unlizenzierten Serverprozesses](https://help.tableau.com/current/server/de-de/trouble_svc_unlicensed.htm).