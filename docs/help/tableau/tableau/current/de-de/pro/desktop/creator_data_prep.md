---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c36eabb643a6252d84266074e1ef01fed8d69490c72c07be59f9512e59ae4827
title: "Creators: Vorbereiten von Daten im Internet"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/creator_data_prep.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/creator_data_prep.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a971af849248e315eca6a481833a58b9820cf4d04d91db67a046da1e614989b
description: As a Creator, prepare data on the web using the Data Source page in Tableau Cloud or Server.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Vorbereiten von Daten im Internet

Nachdem Sie in Tableau Cloud oder Tableau Server eine Verbindung zu Daten hergestellt haben, können Sie auf der Seite "Datenquelle" die Datenquelle einrichten und Ihre Daten für die Analyse vorbereiten.Für die Erstellung einer Ansicht oder das Durchführen von Analysen in Tableau sowie für die Kommunikation der richtigen Informationen an die richtigen Personen ist es wichtig, dass die Daten passend für Tableau formatiert sind.

In diesem Artikel wird das Vorbereiten Ihrer Daten im Browser mit Tableau Cloud oder Tableau Server beschrieben.Obwohl Tableau viele der Funktionen zum Vorbereiten Ihrer Daten für die Analyse im Browser wie Tableau Desktop unterstützt, gibt es bestimmte Unterschiede zwischen den beiden Lösungen. Informationen dazu finden Sie unter [Webdokumenterstellung und Tableau Desktop – Funktionsvergleich](https://help.tableau.com/current/pro/desktop/de-de/server_desktop_web_edit_differences.htm).

**Hinweis zum Aktualisieren von Daten**: Wenn Sie eine Verbindung zu einer veröffentlichten **Flatfile** (Excel- oder Textdatei) herstellen, werden die Daten nicht aktualisiert. Dies ist auch dann der Fall, wenn sie geändert werden.Wenn sich Ihre Daten auf einem **lokalen Server** befinden und über Tableau Desktop im Internet veröffentlicht werden, erfolgt das Rendern als Extrakt, und sie werden nicht aktualisiert.Wenn Sie über Tableau Desktop veröffentlichte Daten im Internet auf dem neuesten Stand halten möchten, können Sie Tableau Bridge verwenden.Weitere Informationen zu diesen Anforderungen finden Sie unter [Daten auf dem aktuellen Stand halten](https://help.tableau.com/current/online/de-de/to_keep_data_fresh.htm) und [Verwenden von Bridge, um Daten auf dem neuesten Stand zu halten](https://help.tableau.com/current/pro/desktop/de-de/qs_refresh_local_data.htm).

## Tour durch die Seite "Datenquelle"

![Der Datenquellenbereich in Tableau Cloud.](/tableau/current/de-de/pro/desktop/de-de/Img/online_datasource.png)

Die Seite "Datenquelle" besteht aus vier Teilen: 

### A: Linker Bereich

Hier werden Details zu Ihrer Datenverbindung angezeigt.Für Excel-basierte Daten werden im linken Bereich z. B. der Name Ihrer Excel-Arbeitsmappe und in dieser Arbeitsmappe enthaltene Blätter angezeigt.Bei Datenbanken werden im linken Bereich der Server, die Datenbank oder das Schema sowie die Tabellen der Datenbank angezeigt.

### B: Verknüpfungsbereich

Bei einer Verbindung mit den meisten relationalen und dateibasierten Daten können Sie eine oder mehrere Tabellen in den Arbeitsbereich ziehen, um Tableau für die Analyse zu verknüpfen.

Im Arbeitsbereich können Sie auch Tabellen aus derselben Datenquelle oder aus mehreren Datenquellen verknüpfen.

### C: Datenraster

Im Datenraster können Sie Felder überprüfen oder umbenennen, Berechnungen erstellen, Änderungen in der Vorschau anzeigen usw.

### D: Metadatenraster

Wählen Sie die Schaltfläche für das Metadatenraster aus, um die Felder in Ihrer Datenquelle in Form von Zeilen anzuzeigen.Diese Ansicht ist hilfreich für das Verständnis der Struktur Ihrer Datenquelle.

## Einrichten von Datenquellen

Nachdem Sie eine Verbindung zu Ihren Daten hergestellt haben, können Sie auf der Seite "Datenquelle" die Datenquelle einrichten und Ihre Daten für die Analyse vorbereiten.Vor Beginn Ihrer Analyse können Sie viele optionale Konfigurationen vornehmen.Die Konfigurationen, die Sie auf der Seite "Datenquelle" vornehmen, erstellen die Datenquelle, die Tableau zur Interpretation und Interaktion mit Ihren Daten verwendet.

[Planen der Datenquelle](https://help.tableau.com/current/pro/desktop/de-de/datasource_plan.htm)

[Setzen Sie Ihre Daten in Beziehung](https://help.tableau.com/current/pro/desktop/de-de/relate_tables.htm)

[Herstellen einer Verbindung zu einer benutzerdefinierten SQL-Abfrage](https://help.tableau.com/current/pro/desktop/de-de/customsql.htm)

[Verknüpfen Ihrer Daten](https://help.tableau.com/current/pro/desktop/de-de/joining_tables.htm)

[Vereinigen von Daten](https://help.tableau.com/current/pro/desktop/de-de/union.htm)

[Konvertieren eines Felds in ein Datumsfeld](https://help.tableau.com/current/pro/desktop/de-de/data_dateparse.htm)

[Pivotieren von Daten von Spalten in Zeilen](https://help.tableau.com/current/pro/desktop/de-de/pivot.htm)

[Bereinigen von Daten aus Excel, CSV, PDF und Google Tabellen mit dem Data Interpreter](https://help.tableau.com/current/pro/desktop/de-de/data_interpreter.htm)

### Felder im Datenraster bearbeiten und sortieren

Im Datenraster können Sie Änderungen an Ihren Feldern vornehmen.Sie können Felder umbenennen, sie gruppieren, Aliasse erstellen, berechnete Felder erstellen, Datentypen ändern und Konvertierungen in eine Kennzahl durchführen.

[Grundlegendes zu Feldtypermittlungs- und Benennungsverbesserungen](https://help.tableau.com/current/pro/desktop/de-de/data_clean_adm.htm)

[Erste Schritte zu Berechnungen in Tableau](https://help.tableau.com/current/pro/desktop/de-de/calculations_calculatedfields_create.htm)

[Konvertieren eines Felds in ein Datumsfeld](https://help.tableau.com/current/pro/desktop/de-de/data_dateparse.htm)

[Datentypen](https://help.tableau.com/current/pro/desktop/de-de/datafields_typesandroles_datatypes.htm)

[Feldtypen: Dimensionen und Kennzahlen, blau und grün](https://help.tableau.com/current/pro/desktop/de-de/datafields_typesandroles.htm)

## Verwalten von Datenquellen

[Bearbeiten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/howto_connect.htm)

[Aktualisieren von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/refreshing_data.htm)

[Ersetzen von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/connect_basic_replace.htm)

[Schließen von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/close_connection.htm)

[Speichern von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/export_connection.htm)

[Ausführen von initialen SQL-Befehlen](https://help.tableau.com/current/pro/desktop/de-de/connect_basic_initialsql.htm)