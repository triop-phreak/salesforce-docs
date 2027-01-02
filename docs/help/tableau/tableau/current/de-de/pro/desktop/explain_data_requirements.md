---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 009c81948e00f74382efa31772c8e134d80074149ee4e9a8ac5e806b7fb0f251
title: Anforderungen und Überlegungen zu Verwendung von "Erklär die Daten"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/explain_data_requirements.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/explain_data_requirements.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b43291a8bf2053b90b8928346603dce02c4b8f9a8a64234191c85356af8b6353
description: Understand requirements and considerations for getting good results from Explain Data.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Anforderungen und Überlegungen zu Verwendung von "Erklär die Daten"

"Erklär die Daten" steht Autoren in Tableau Desktop immer zur Verfügung.

Für Tableau Cloud und Tableau Server: Wenn "Erklär die Daten" für eine Site aktiviert ist, können Creator und Explorer mit den entsprechenden Berechtigungen "Erklär die Daten" beim Bearbeiten einer Arbeitsmappe ausführen. Alle Benutzer mit den entsprechenden Berechtigungen können "Erklär die Daten" im Anzeigemodus in veröffentlichten Arbeitsmappen ausführen. Weitere Informationen finden Sie unter [Steuern des Zugriffs auf "Erklär die Daten"](https://help.tableau.com/current/pro/desktop/de-de/explain_data_control_access.htm).

## Was macht eine Visualisierung zu einem guten Kandidaten für "Erkläre die Daten"?

"Erläre die Daten" funktioniert am besten bei Visualisierungen, die eine tiefere Untersuchung und Analyse erfordern, und nicht bei deskriptiven Visualisierungen im Stil von Infografiken, die zusammengefasste Daten kommunizieren.

- Daten auf Zeilenebene sind für "Erkläre die Daten" erforderlich, um Modelle Ihrer Daten zu erstellen und Erklärungen zu generieren. Visualisierungen mit zugrunde liegenden Daten auf Zeilenebene, bei denen Beziehungen in nicht visualisierten Feldern vorhanden sein können, sind gute Kandidaten für die Ausführung von "Erklär die Daten".
- Visualisierungen, die auf voraggregierten Daten ohne Zugriff auf Daten auf Zeilenebene basieren, sind für die von "Erklär die Daten" durchgeführte statistische Analyse nicht ideal.

## Welche Daten am besten für "Erkläre die Daten" funktionieren

Wenn Sie "Erklär die Daten" in einem Arbeitsblatt verwenden, sollten Sie beachten, dass "Erklär die Daten" für folgende Optionen funktioniert:

- **Nur einzelne Markierungen**: "Erklär die Daten" analysiert einzelne Markierungen. Die Analyse von Mehrfachmarkierungen wird nicht unterstützt.
- **Aggregierte Daten** - Die Ansicht muss eine oder mehrere Kennzahlen enthalten, die über SUM, AVG, COUNT oder COUNTD aggregiert werden. Mindestens eine Dimension muss ebenfalls in der Ansicht vorhanden sein.
- **Nur einzelne Datenquellen**: Die Daten müssen aus einer einzelnen, primären Datenquelle stammen. "Erklär die Daten" funktioniert nicht mit verschmolzenen oder Cube-Datenquellen.

Beachten Sie beim Vorbereiten einer Datenquelle für eine Arbeitsmappe die folgenden Überlegungen, wenn Sie vorhaben "Erklär die Daten" während der Analyse zu verwenden.

- Verwenden Sie eine Datenquelle mit zugrunde liegenden Daten, die ausreichend breit ist. Ein idealer Datensatz hat mindestens 10-20 Spalten zusätzlich zu einem (oder mehreren) zu erklärenden aggregierten Maß.
- Geben Sie Spalten (Feldern) Namen, die leicht verständlich sind.
- Beseitigen Sie redundante Spalten und Artefakte der Datenvorbereitung. Weitere Informationen finden Sie unter [Ändern der für die statistische Analyse verwendeten Felder](https://help.tableau.com/current/pro/desktop/de-de/explain_data_lm_status.htm#IncludeExcludeFields).
- Verwerfen Sie keine nicht visualisierten Spalten in der Datenquelle. "Erklär die Daten" berücksichtigt Felder in den zugrunde liegenden Daten, wenn eine Markierung analysiert wird.
- Niedrige Kardinalitätsdimensionen funktionieren besser. Die Erklärung einer kategorialen Dimension ist leichter zu interpretieren, wenn ihre Kardinalität nicht zu hoch ist (< 20 Kategorien). Größen mit mehr als 500 eindeutigen Werten werden bei der Analyse nicht berücksichtigt.
- Fassen Sie Daten grundsätzlich nicht vorab zusammen. Wenn die Datenquelle jedoch umfangreich ist, sollten Sie erwägen, die Daten vorab auf eine angemessene Detailebene zu aggregieren.
- Verwenden Sie Extrakte über Live-Datenquellen. Extrakte laufen schneller als Live-Datenquellen. Bei Live-Datenquellen kann der Prozess der Erstellung von Erklärungen viele Abfragen erzeugen (etwa eine Abfrage pro Erklärung des Kandidaten), was dazu führen kann, dass die Erstellung von Erklärungen länger dauert.

## Situationen, in denen "Erklär die Daten" nicht verfügbar ist

Manchmal ist Explain Data für eine ausgewählte Markierung nicht verfügbar. Dies ist abhängig von den Eigenschaften der Datenquelle oder der Ansicht. Wenn "Erklär die Daten" die ausgewählte Markierung nicht analysieren kann, sind das Symbol "Erklär die Daten" und der Befehl "Kontextmenü" nicht verfügbar.

<table class="table--stripes"><colgroup><col style="width: 40%;"><col style="width: 60%;"></colgroup><tbody><tr><td>"Erklär die Daten" kann nicht in Ansichten ausgeführt werden, die Folgendes verwenden:</td><td><ul><li>Zuordnen von Koordinatenfiltern</li><li>Gemischte Datenquellen</li><li>Datenquellen mit Parametern</li><li>Datenquellen, die keine COUNTD- oder COUNT(DISTINCT ...)-Syntax unterstützen, wie Access.</li><li>Filter für aggregierte Messungen</li><li>Analyseobjekte (alle im <a href="https://help.tableau.com/current/pro/desktop/de-de/environ_workspace_analytics_pane.htm" target="_blank">Analysebereich</a> aufgeführten Elemente)<br></li><li>Disaggregierte Kennzahlen<br></li></ul></td></tr><tr><td><p>"Erklär die Daten" kann nicht ausgeführt werden, wenn Sie diese Option auswählen:</p></td><td><ul><li>Mehrfache Markierungen</li><li>Achsen</li><li>Legende</li><li>Gesamtsumme</li><li>Trendlinie oder Referenzlinie</li><li>Eine Markierung in einer Ansicht, die sehr wenige Markierungen enthält</li></ul></td></tr><tr><td>"Erklär die Daten" kann nicht ausgeführt werden, wenn die Kennzahl zur Erklärung verwendet werden soll:</td><td><ul><li>Wird nicht über SUM, AVG, COUNT, COUNTD aggregiert</li><li>Ist eine Tabellenberechnung</li><li>Wird in Kennzahlwerten verwendet</li></ul></td></tr><tr><td><p>Explain Data kann keine Erklärungen für eine Dimension liefern, wenn es sich um folgendes handelt:</p></td><td><ul><li>Ein berechnetes Feld</li><li>Ein Parameter</li><li>Kennzahlnamen und Kennzahlwerte</li><li>Ein Feld mit mehr als 500 eindeutigen Werten. Größen mit mehr als 500 eindeutigen Werten werden bei der Analyse nicht berücksichtigt.</li></ul></td></tr></tbody></table>