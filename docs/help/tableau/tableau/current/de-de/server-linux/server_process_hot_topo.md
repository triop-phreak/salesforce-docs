---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 60d0a792014e22836ffc1aef57f140af4cca94b400c6e69deeee280f0dc3ac80
title: Änderungen der dynamischen Topologie von Tableau Server
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_process_hot_topo.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_process_hot_topo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: de6620313b8b2890a79c792e3b574ba0b34bcf55e727e494a9685564e8908cf8
description: Understand Tableau Server dynamic topology changes without restarting.
---
[Zum Hauptinhalt springen](#main-content)

# Änderungen der dynamischen Topologie von Tableau Server

Mit der Einführung von TSM ermöglicht es Tableau Server außerdem, bestimmte Topologieänderungen oder Updates ohne Neustart des Servers vorzunehmen. Diese werden als dynamische Topologieänderungen bezeichnet und sind mit den Hintergrundprozesskomponenten und VizQL-Prozessen möglich.

Sie können die Anzahl der Hintergrundprozesskomponenten- oder VizQL-Server-Instanzen auf einem Knoten erhöhen oder verringern, ohne dass ein Neustart von Tableau Server erforderlich ist, wenn auf dem Knoten bereits mindestens eine Instanz des Prozesses ausgeführt wird. Sie müssen nur die Anzahl der Instanzen von Hintergrundprozesskomponenten oder dem VizQL Server ändern. Wenn Sie auch einen anderen Prozess hinzufügen oder entfernen oder wenn Sie die erste Instanz der Hintergrundprozesskomponente oder des VizQL-Servers zu einem Knoten hinzufügen oder die letzte Instanz von einem der beiden von dem Knoten entfernen, erfordert Tableau Server einen Neustart.

### Dynamische Konfigurationsänderungen

Seit Version 2020.2.0 von Tableau Server können bestimmte Konfigurationsänderungen auch dynamisch über Konfigurationsschlüssel vorgenommen werden. Sie können dynamische Topologieänderungen vornehmen, während Sie gleichzeitig dynamische Konfigurationsänderungen durchführen, ohne Tableau Server neu starten zu müssen. Weitere Informationen zu dynamischen Konfigurationsänderungen finden Sie unter "[Tableau Server-Versionshinweise](https://help.tableau.com/current/server-linux/de-de/whatsnew_server.htm#dynamic-config-20-2) in Neuigkeiten und Änderungen für 2020.2)".

## Beispielszenarien

Um besser zu verstehen, warum dies sinnvoll ist, können Sie folgende Beispiele berücksichtigen:

- Hintergrundprozesskomponenten – am Ende eines Quartals verwendet Ihr Vertriebsteam Tableau Server, um ihre Zahlen zu verfolgen. Dashboards, die von Extrakten abhängen, zeigen an, wie die Verkäufer sich machen. Jede Verzögerung bei Extraktaktualisierungen bedeutet, dass Ihr Team nicht die aktuellsten Nummern sieht. Sie können jedem Knoten, der bereits mindestens eine Hintergrundprozesskomponente oder einen VizQL Server aufweist, zusätzliche Hintergrundprozesskomponenten hinzufügen und den Durchsatz von Extraktaktualisierungen erhöhen. So können Sie die Nummern auf dem neuesten Stand halten, wenn Ihr Team das Quartal erreicht hat. Später, nach dem Quartalsabschluss, können Sie die Instanzen an Hintergrundprozesskomponenten erneut reduzieren, um Tableau Server auf die ursprüngliche Konfiguration zurückzusetzen.
- VizQL Server – wenn Tableau Server nicht mit den Aktualisierungen der Ansichten Schritt halten kann, können Sie schnell zusätzliche VizQL Server-Instanzen zu einem beliebigen Knoten hinzufügen, der bereits mindestens eine Instanz vom VizQL Server oder Hintergrundprozesskomponenten konfiguriert hat. Im oben genannten Beispiel können Sie VizQL Server vorübergehend entfernen, um zusätzliche Hintergrundprozesskomponenten aufzunehmen, und diese dann erneut hinzufügen, bevor die Benutzer morgens eintreffen.

### Dynamische Topologieänderungen vornehmen

Dynamische Topologieänderungen können über die TSM Web UI oder über die Befehlszeile vorgenommen werden. Um die Web-Benutzeroberfläche zu verwenden, melden Sie sich bei TSM mit einem Browser an, und aktualisieren Sie auf der Registerkarte "Konfiguration" die Anzahl der Instanzen der Hintergrundprozesskomponenten oder VizQL Server für den Knoten, den Sie aktualisieren. Weitere Details finden Sie unter [Konfigurieren von Knoten](https://help.tableau.com/current/server-linux/de-de/config_nodes.htm). Um die Änderungen mithilfe der TSM CLI vorzunehmen, führen Sie an der Eingabeaufforderung den Befehl "tsm Topology" aus. Weitere Informationen finden Sie unter [Ändern der Anzahl von Prozessen auf einem Knoten](https://help.tableau.com/current/server-linux/de-de/config_nodes.htm#ChangeProcessCount).

### Auswirkungen der dynamischen Topologieänderungen

Wenn Sie dynamische Topologieänderungen vornehmen und die vorhandenen Instanzen von VizQL Server oder Hintergrundprozesskomponenten entfernen, werden die Instanzen sofort entfernt. Beachten Sie die folgenden potenziellen Auswirkungen auf die Benutzer und aktuell ausgeführte Aufträge:

- Hintergrundprozesskomponenten – alle aktuell ausgeführten Aufträge werden beendet. Die normale Neustart-Logik von Tableau Server startet diese Aufträge mit einer anderen Hintergrundprozesskomponenten-Instanz neu.
- VizQL Server – alle aktuell aktiven Sitzungen werden beendet. Möglicherweise wird eine Fehlermeldung angezeigt. Beim Aktualisieren des Browsers sollte der Fehler gelöscht werden.

### Bewährte Methoden

Tableau empfiehlt, alle dynamischen Topologieänderungen zu testen, die Sie planen, bevor sie in der Produktionsumgebung implementiert werden. Dadurch können Sie die potenziellen Auswirkungen auf Ihre Benutzer und geplante Aktualisierungen und Abonnements umfassend verstehen und die Vorteile der dynamischen Topologie optimal nutzen.

### Automatisieren der dynamischen Topologieänderungen

Dynamische Topologieänderungen können automatisiert werden. Wenn z. B. die meisten Aktualisierungen nachts geplant sind und der Server über zusätzliche Kapazität verfügt, da Benutzer nicht angemeldet sind, können Sie ein Skript oder ein anderes automatisiertes Tool verwenden, um Hintergrundprozesskomponenten hinzuzufügen, wenn sie effizient genutzt werden können, und sie dann vor Beginn des Arbeitstags entfernen.

Um den Status von Prozessen automatisch abzurufen, verwenden Sie den Befehl `[tsm status](https://help.tableau.com/current/server-linux/de-de/cli_status_tsm.htm) -v`, und analysieren Sie die Ausgabe im Skript. Alternativ können Sie die TSM REST API verwenden, um den Server-Status einzusehen. Die API ist derzeit in Alpha. Weitere Informationen finden Sie unter [Server-Status einsehen](https://help.tableau.com/v0.0/api/tsm_api/en-us/docs/tsm-reference.htm#status).

Ein Beispielskript zum Festlegen von vier Instanzen von Hintergrundprozesskomponenten auf node2 könnte folgendermaßen aussehen:

echo Adding/Removing Processes
tsm topology set-process -pr backgrounder -n node2 -c 4
tsm pending-changes apply
echo Done!

## Zusätzliche Informationen

[Tableau Server-Prozesse](https://help.tableau.com/current/server-linux/de-de/processes.htm)