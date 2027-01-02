---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb9bb95fdc803c0fd6a8bdba687fefdf9934ae9d785112f254b1681128c34679
title: Erfassen von Daten mit Windows-Leistungsüberwachung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/perf_collect_perfmon.md
canonical_url: https://help.tableau.com/current/server/de-de/perf_collect_perfmon.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 910ecca3e764ccbd905c8f14ea6eca7c40e79bd941d6dc05fe58f002c3d2668b
description: Collect server performance data using Windows Performance Monitor (PerfMon).
---
[Zum Hauptinhalt springen](#main-content)

# Erfassen von Daten mit Windows-Leistungsüberwachung

Mit der Windows-Leistungsüberwachung (PerfMon), die sich im Lieferumfang von Windows Server befindet, können Sie die Ressourcenverwendung und Serverprozesse überwachen. Verwenden Sie PerfMon, um detaillierte Leistungsinformationen zu sammeln, einschließlich der Angabe, wie häufig die CPU bzw. wie viel Speicherplatz verwendet wird, und Informationen zu jedem Tableau Server-Prozess u. v. m.

Weitere Informationen über die Funktionsweise der einzelnen Tableau Server-Prozesse finden Sie unter [Tableau Server-Prozesse](https://help.tableau.com/current/server/de-de/processes.htm).

**Haftungsausschluss**: Diese Angaben verweisen auf ein Produkt eines Drittanbieters. Dieses Beispiel bedeutet keine Bevorzugung dieses Produkts gegenüber den Produkten anderer Anbieter.

Vor der Verwendung von PerfMon richten Sie einen Datensammlersatz ein, d. h. die Art und Weise, wie PerfMon gesammelte Daten speichert. Zum Erfassen von Informationen über Tableau Server-Prozesse mit PerfMon muss Tableau Server ausgeführt werden, wenn Sie den Datensammlersatz erstellen. Die in PerfMon erfassten Daten werden oft als Leistungsindikatoren bezeichnet.

## Erfassen von Daten mit der Windows-Leistungsüberwachung

### Schritt 1: Erstellen eines neuen Datensammlersatzes

1. Klicken Sie auf das Windows-Startmenü, und suchen Sie nach "Leistung"..
2. Klicken Sie mit der rechten Maustaste auf **Leistungsüberwachung**, und klicken Sie dann auf **Als Administrator ausführen**.
3. Klicken Sie im linken Bereich auf die Option **Datensammlungssätze**.
4. Klicken Sie im rechten Bereich mit der rechten Maustaste auf **Benutzerdefiniert**. Klicken Sie auf Neu und dann auf die Option **Datensammlungssatz**.
5. Geben Sie im Assistenten zum Erstellen eines neuen Sammlungssatzes einen Namen für den Datensammlungssatz ein. Zum Beispiel können Sie **Tableau Server-Leistung** eingeben.
6. Wählen Sie die Option **Manuell erstellen (erweitert)** aus, und klicken Sie dann auf **Weiter**.
7. Wählen Sie unter **Datenprotokolle erstellen** die Option **Leistungsindikator** aus, und klicken Sie dann auf **Weiter**.

### Schritt 2: Auswählen von Leistungsindikatoren

1. Legen Sie das Beispielintervall auf 30 Sekunden fest.
2. Klicken Sie auf **Hinzufügen**.
3. Wählen Sie den Computer aus, für den Sie Leistungsdaten aufzeichnen möchten.
    
    Wenn Sie Tableau Server auf einem einzelnen Computer ausführen, wählen Sie die Option **<Lokaler Computer>** aus. Wenn Sie Tableau Server auf mehreren Computern ausführen, müssen Sie einige dieser Schritte wiederholen, um Daten zu jedem Computer zu erhalten.
4. Wählen Sie die Leistungsindikatoren aus der Liste aus.
    
    In der folgenden Tabelle sind einige von uns zur Nachverfolgung der Tableau Server-Leistung empfohlene Leistungsindikatoren aufgeführt.
    
    <table class="simple-table"><colgroup><col class="col-20pc"><col class="col-20pc"><col></colgroup><thead><tr><th>Kategorie</th><th>Leistungsindikatoren</th><th>Hinweise</th></tr></thead><tbody><tr><td><p>Logischer Datenträger</p></td><td><p>Aktuelle Warteschlangenlänge</p><p>Bytes gelesen/s</p><p>Bytes geschrieben/s</p></td><td><p>Die Anzahl der ausstehenden Schreibanforderungen und die Anzahl der gelesenen und auf die Serverfestplatte geschriebenen Bytes. Wählen Sie diese Indikatoren für den Datenträger, auf dem Sie Tableau Server (wird in PerfMon als <em>Instanz</em> bezeichnet) installiert haben.</p></td></tr><tr><td>Arbeitsspeicher</td><td><p>% Zugesicherte verwendete Bytes</p><p>Verfügbare MB</p></td><td>Der verwendete virtuelle Speicher in Prozent und der verfügbare Speicherplatz in MB</td></tr><tr><td>Prozessorinformationen</td><td><p>% Prozessorzeit</p><p>% Prozessorauslastung</p></td><td>Die Zeit, die der Prozessor aktiv ist, in Prozent und die vom Prozessor in Anspruch genommene Verarbeitungskapazität in Prozent</td></tr><tr><td><p>Prozess</p></td><td><p>% Prozessorzeit</p><p>Private Bytes</p></td><td><p>Die durch einen bestimmten Prozess in Anspruch genommene Prozessorkapazität in Prozent und die für den Prozess reservierte Menge an Arbeitsspeicher. Wählen Sie diese zwei Indikatoren für die folgenden Prozesse (werden in PerfMon als <i>Instanzen</i> bezeichnet) aus:</p><ul><li><code>run-backgrounder</code> (Backgrounder)</li><li><code>run-dataserver</code> (Datenserver)</li><li><code>redis-server</code> (Cache-Server)</li><li><code>hyperd</code> (Daten-Engine)</li><li><code>run-vizqlserver</code> (VizQL Server)</li></ul></td></tr></tbody></table>
    
    So wählen Sie die jeweiligen Leistungsindikatoren aus:
    
    1. Doppelklicken Sie, um eine Kategorie in der Dropdown-Liste auszuwählen.
    2. Wählen Sie den zu verwendenden Leistungsindikator aus.
    3. Wählen Sie unter Instanzen des gewählten Objekts ggf. den Prozess (oder die Instanz) aus, zu dem (bzw. der) Sie Informationen sammeln möchten.
        
        ![Ein Dialog, in dem die verfügbaren und hinzugefügten Zähler aufgelistet werden.](/tableau/current/de-de/server/de-de/Img/everybody_perfmon_add_counters.png)
    4. Klicken Sie auf **Hinzufügen**.
    5. Wenn Sie Tableau Server auf mehreren Computern ausführen, kehren Sie zu Schritt 3 zurück, wählen Sie einen anderen Computer aus und wiederholen Sie die vorherigen Schritte.
        
        **Wichtig:** Je nach Konfiguration der Serverprozesse auf den Computern müssen Sie möglicherweise nur eine Teilgruppe der für jeden Computer aufgeführten Prozesse überwachen. So hat sich beispielsweise in der Praxis bewährt, die Prozesse der Hintergrundprozesskomponente auf einem separaten Computer auszuführen. Infolgedessen würden Sie auf diesem Computer nur die Prozesse der Hintergrundprozesskomponente überwachen.
    6. Klicken Sie auf **OK** und dann auf **Weiter**.

### Schritt 3: Speichern des Datensammlungssatzes

1. Navigieren Sie zum Verzeichnis, in dem Sie die Daten speichern möchten, und klicken Sie dann auf **Weiter**.
    
    **Wichtig:** Sie müssen die Daten an einem Ort speichern, auf den Tableau zugreifen kann. Vielleicht möchten Sie die Daten auf einem Netzwerklaufwerk speichern. Ist noch kein Netzwerklaufwerk zugeordnet, klicken Sie mit der rechten Maustaste auf **Dieser PC**, und wählen Sie die Option **Netzwerkadresse hinzufügen** aus.
2. Klicken Sie auf **Fertigstellen**.
3. Wählen Sie im linken Bereich des Hauptfensters **Leistungsmonitor** auf den von Ihnen erstellten Datensammlungssatz.
4. Klicken Sie im rechten Bereich mit der rechten Maustaste auf den Leistungsindikator **DataCollector01**, und klicken Sie dann auf **Eigenschaften**.
5. Wählen Sie **Durch Kommas getrennte Liste** als Protokollformat aus, und klicken Sie dann auf **OK**.

### Schritt 4: Ausführen des Datensammlungssatzes

Klicken Sie im linken Bereich mit der rechten Maustaste auf den Namen des von Ihnen erstellten Datensammlungssatzes, und klicken Sie auf **Start**. Die Windows-Leistungsüberwachung beginnt mit der Überwachung Ihres Servers und speichert Informationen am von Ihnen angegebenen Speicherort.

### Schritt 5: Fernzugriff für mehrere Computer zulassen

Damit PerfMon Daten von anderen Computern sammelt, müssen Sie sicherstellen, dass die anderen Computer erreichbar sind. Das bedeutet, dass sie sich im selben Netzwerk befinden müssen und keine Firewall-Regeln aktiv sein dürfen, die einen Zugriff verhindern. Die von Ihnen einzurichtenden Firewall-Regeln sind je nach Windows-Version verschieden. Setzen Sie sich daher mit Ihrem Netzwerkadministrator in Verbindung, um entsprechende Informationen zu erhalten. Darüber hinaus müssen Sie sicherstellen, dass das Konto "Als Benutzer ausführen" die Berechtigung zum Sammeln von Daten auf entfernten Computern hat. Standardmäßig führt PerfMon den Datensammlungssatz als SYSTEM-Benutzer aus. Führen Sie die folgenden Schritte aus, um das Konto "Als Benutzer ausführen" zu ändern:

1. Öffnen Sie im linken Bereich von PerfMon den Knoten Datensammlungssätze und dann den Knoten **Benutzerdefiniert**.
2. Klicken Sie mit der rechten Maustaste auf den Namen des Datensammlungssatzes, und klicken Sie dann auf Eigenschaften.
3. Klicken Sie im Bereich **Ausführen als** der Registerkarte **Allgemein** auf die Schaltfläche **Ändern**, und legen Sie ein anderes Konto fest.