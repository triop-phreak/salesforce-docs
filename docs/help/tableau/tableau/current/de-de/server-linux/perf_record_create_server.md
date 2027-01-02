---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a8aabc32e8e49b325ca111c0a71687575a73a6a6ffd3f1f1a2dd6285659ad272
title: Erstellen einer Leistungsaufzeichnung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/perf_record_create_server.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/perf_record_create_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d3e88d1243e0826e21251d6c99501ba055181ae8a40e86c99822e7e9396ba731
description: Enable and create a performance recording for a view on Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen einer Leistungsaufzeichnung

Die Leistungsaufzeichnungsfunktion in Tableau zeichnet während der Interaktion mit einer Arbeitsmappe Leistungsinformationen über Schlüsselereignisse auf. Sie können dann Leistungsmetriken in einer Arbeitsmappe anzeigen, die Tableau erstellt, um verschiedene leistungsbeeinflussende Ereignisse zu analysieren und Fehler zu beheben:

- Ausführung von Abfragen
- Kompilierung von Abfragen
- Geocodierung
- Verbindung zu Datenquellen
- Layoutberechnung
- Extraktgenerierung
- Datenverschmelzung
- Server-Rendering (nur Tableau Server)

Der Tableau-Support fordert Sie möglicherweise auf, eine Leistungsarbeitsmappe zu erstellen, um mit Ihnen bei der Diagnose von Leistungsproblemen zusammenzuarbeiten.

Suchen Sie nach Tableau Server für Windows? Informationen finden Sie unter [Erstellen einer Leistungsaufzeichnung](https://help.tableau.com/current/server/de-de/perf_record_create_server.htm "Öffnet die Themenseite in einer neuen Browserregisterkarte.").

## Aktivieren der Leistungsaufzeichnung für eine Site

Standardmäßig ist die Leistungsaufzeichnung für eine Site nicht aktiviert. Ein Serveradministrator kann die Leistungsaufzeichnung sitebasiert aktivieren.

1. Navigieren Sie zur Site, für die Sie die Leistungsaufzeichnung aktivieren möchten.
2. Wählen Sie Einstellungen aus:
    
    ![Seite mit den Arbeitsmappen-Leistungsmetriken.](/tableau/current/de-de/server-linux/de-de/Img/server-workbook-perf-metrics-settings.png)
3. Wählen Sie unter „Arbeitsmappen-Leistungsmetriken“ die Option Arbeitsmappen-Leistungsmetriken aufzeichnen aus.
4. Wählen Sie Speichern aus.

## Starten einer Leistungsaufzeichnung für eine Ansicht

1. Öffnen Sie die Ansicht, für die Sie die Leistung aufzeichnen möchten.
    
    Wenn Sie eine Ansicht öffnen, fügt Tableau Server ":iid=<_n_\>" nach der URL. Dies ist eine Sitzungs-ID. Beispiel:
    
    http://10.32.139.22/#/views/Coffee\_Sales2013/USSalesMarginsByAreaCode?:iid=1
2. Geben Sie `:record_performance=yes&` am Ende der Ansichts-URL, direkt vor der Sitzungs-ID ein. Beispiel:
    
    http://10.32.139.22/#/views/Coffee\_Sales2013/USSalesMarginsByAreaCode?:record\_performance=yes&:iid=1
3. Wählen Sie in der Symbolleiste die Schaltfläche **Aktualisieren.**
4. Laden Sie die Ansicht.

## Anzeigen einer Leistungsaufzeichnung

Während einer Leistungsaufzeichnung wird in der Menüleiste ein neues Symbol angezeigt:

![](/tableau/current/de-de/server-linux/de-de/Img/server_perf_recording.png)

Verwenden Sie dieses Symbol, um eine Leistungsaufzeichnung anzuzeigen:

1. Klicken Sie auf das Symbol Leistungsaufzeichnungsdaten anzeigen, um eine Leistungsarbeitsmappe zu öffnen. Hierbei handelt es sich um eine minutengenaue Momentaufnahme der Leistungsdaten. Bei der weiteren Arbeit mit einer Ansicht können Sie weiterhin zusätzliche Momentaufnahmen machen, die Leistungsdaten sind kumulativ.
2. Wechseln Sie zu einer anderen Seite, oder entfernen Sie `:record_performance=yes` aus der URL, um die Aufzeichnung anzuhalten.

## Verwenden einer Leistungsaufzeichnung

Informationen zum Interpretieren einer Leistungsaufzeichnung finden Sie unter [Interpretieren einer Leistungsaufzeichnung](https://help.tableau.com/current/server-linux/de-de/perf_record_interpret_server.htm).