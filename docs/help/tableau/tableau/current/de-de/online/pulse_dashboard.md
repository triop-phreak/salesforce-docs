---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 76f1871bda1b052adde9c5c42e524e56c68c1e8433314ee34ff6dd5105614341
title: Arbeiten mit Tableau Pulse-Metriken und -Dashboards
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/pulse_dashboard.md
canonical_url: https://help.tableau.com/current/online/de-de/pulse_dashboard.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 478f7f39f00d9fc8a6909948d6fb0c2dc1c5edfe074680fa5418c8f615007c30
description: Add Tableau Pulse metrics to dashboards and see recommended metrics to create from a dashboard.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Arbeiten mit Tableau Pulse-Metriken und -Dashboards

Laden Sie Tableau Pulse-Metriken mit dem Pulse-Dashboard-Objekt in Dashboards und erstellen Sie empfohlene Metriken basierend auf den in einem Dashboard verwendeten Daten.

## Hinzufügen von Metriken zu einem Dashboard

Um Metriken neben anderen Inhalten in einem Dashboard anzuzeigen, fügen Sie das Pulse Metric-Objekt hinzu. Die zum Hinzufügen zu einem Dashboard verfügbaren Metriken sind genau diejenigen, die eine Verbindung zu denselben veröffentlichten Datenquellen herstellen, die von der Arbeitsmappe verwendet werden. Weitere Informationen zu Dashboard-Objekten finden Sie unter [Hinzufügen von Dashboard-Objekten und Festlegen der zugehörigen Optionen](https://help.tableau.com/current/pro/desktop/de-de/dashboards_create.htm#add-dashboard-objects-and-set-their-options).

1. Ziehen Sie auf einem Dashboard das Objekt Pulsmetrik aus dem Abschnitt „Objekte“ zum Dashboard.
2. Wählen Sie eine Metrikdefinition aus, um die Liste der auf dieser Definition basierenden Metriken anzuzeigen. Wenn keine Metrikdefinitionen angezeigt werden, erstellen Sie eine in Tableau Pulse.
3. Wählen Sie eine Metrik aus.
4. Wählen Sie für die Anzeige der Metrik, ob die vollständige Karte oder eine kompakte Karte angezeigt werden soll.
5. Um die Metrik wie die Karten auf der Tableau Pulse-Startseite zu gestalten, aktivieren Sie Tableau Pulse-Stil verwenden. Der Tableau Pulse-Stil fügt abgerundete Ecken und einen erhöhten Rand hinzu. Ohne diese Stiloption ähneln die Metriken auf einem Dashboard anderen rahmenlosen Dashboard-Objekten.
6. Damit die Metrik gefiltert wird, wenn Benutzer Dashboard-Filter auswählen, aktivieren Sie Auf Filterauswahl reagieren (Respond to filter selection). Informationen dazu, welche Filter für Pulse-Metriken gelten, finden Sie unter [Wie sich Dashboard-Filter auf Pulse-Metriken auswirken](#filters).
7. Um die Metrikkarte mit der Seite „Erkundung der Erkenntnisse“ in Tableau Pulse zu verknüpfen, aktivieren Sie Mit Tableau Pulse verknüpfen. Dieser Link wird in einer neuen Registerkarte geöffnet.
8. Wählen Sie Zum Dashboard hinzufügen.

Nachdem Sie ein Pulse Metric-Objekt hinzugefügt haben, können Sie die Metrik ändern oder die Einstellungen anpassen, indem Sie Konfigurieren aus dem Kontextmenü des Objekts wählen.

![Kontextmenü des Dashboard-Objekts](/tableau/current/de-de/online/de-de/Img/pulse_dashboard_object_configure.png)

### Wie sich Dashboard-Filter auf Pulse-Metriken auswirken

Damit eine Pulse-Metrik auf einen Dashboard-Filter reagieren kann, muss der Filter bestimmte Bedingungen erfüllen.

- Der Filter stammt aus derselben Datenquelle, mit der die Metrikdefinition verbunden ist.
- Der Filter ist ein anpassbarer Metrikfilter in der Metrikdefinition.
- Der Filter ist eine Dimension. Zeit- und Kennzahlfilter in einem Dashboard filtern keine Pulse-Metriken.
- Die Anwendung des Filters erfolgt durch einen exponierten Filter (siehe [Anzeigen von interaktiven Filtern in der Ansicht](https://help.tableau.com/current/pro/desktop/de-de/filtering.htm#ShowFilter)) oder durch Auswahl von „Nur beibehalten“ oder „Ausschließen“ für eine Markierung oder Kopfzeile (siehe [Festlegen, ob Datenpunkte in der Ansicht beibehalten oder ausgeschlossen](https://help.tableau.com/current/pro/desktop/de-de/filtering.htm#SelectData) werden sollen). Filteraktionen, die Informationen zwischen Blättern austauschen (siehe [Filteraktionen](https://help.tableau.com/current/pro/desktop/de-de/actions_filter.htm)), filtern keine Pulse-Metriken.

Wenn in einem Dashboard mehrere Filter für dieselbe Dimension vorhanden sind, reagieren Pulse-Metriken auf die Kombination von Filtern, die auf diesen Regeln basieren.

- Wenn beide Filtersätze entweder Werte einschließen oder ausschließen, gilt der kombinierte Satz der ausgewählten Werte für die Metrik. Wenn also Filter 1 die Werte A und B enthält und Filter 2 die Werte B und C, dann gelten für die Metrik die Filter für A, B und C.
- Wenn Filter 1 einen Satz von Werten enthält und Filter 2 denselben Satz von Werten ausschließt, haben sich die Filter auf und es werden keine Filter auf die Metrik angewendet.
- Wenn Filter 1 Werte einschließt und Filter 2 Werte ausschließt und die Werte nicht identisch sind, gelten für die Metrik diejenigen Werte, die sich nicht aufheben. Wenn also Filter 1 A, B und C einschließt und Filter 2 A und B ausschließt, ist C der einzige eingeschlossene Wert.
- Wenn alle Werte für Filter 1 entweder zum Ein- oder Ausschließen ausgewählt sind, wird dies wie kein Filter gehandhabt. Daher gilt für die Metrik nur Filter 2, bei dem Auswahlen getroffen wurden.

## Ansehen der empfohlenen Metriken für ein Dashboard

Um beim Erstellen einer Metrikdefinition einen Vorsprung zu haben, können Sie eine aus der Liste der empfohlenen Metriken erstellen, die für Dashboards angezeigt werden.

1. Wählen Sie beim Anzeigen des Dashboards, aus dem Sie eine Metrikdefinition erstellen möchten, die Schaltfläche Datenhandbuch in der Symbolleiste aus.
2. Wählen Sie im Dashboard die Visualisierung mit den Daten aus, die Sie verwenden möchten.
    
    Das Datenhandbuch zeigt empfohlene Metriken für diese Visualisierung. Je nachdem, wie gut die Daten in der Visualisierung den Anforderungen einer Metrik entsprechen, werden Ihnen möglicherweise keine empfohlenen Metriken angezeigt. Wenn das Datenhandbuch keine vollständige Metrik empfehlen kann, zeigt es möglicherweise empfohlene Kennzahlen oder Dimensionen oder die primäre Datenquelle an, mit der Sie eine Verbindung herstellen können.  
      
    ![Der Bereich „Datenhandbuch“ mit empfohlenen Metriken](/tableau/current/de-de/online/de-de/Img/pulse_data_guide_bootstrapping.png)
3. Wählen Sie eine Empfehlung aus, um sie in Tableau Pulse zu konfigurieren.
4. Die Empfehlung ist im Tableau Pulse-Definitionsbereich vorab ausgefüllt. Informationen zum Einrichtung Ihrer Definition finden Sie unter [Konfigurieren der Kerndefinition](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#create).