---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5a4b167b190d62a3bd976d6ceb291220491b52985a0d1a5dc499bf2a8f4efdfa
title: Erstellen einer Datenquelle oder Hinzufügen einer neuen Verbindung mit Daten aus der Zwischenablage
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/clipboard_datasource.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/clipboard_datasource.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 330c01bfab304a2d2b79ebb55aa0ad0b4b0fabd0ac4afc5f6351e96e19b5bd26
description: Copy and paste data directly into Tableau to create a data source for quick analysis.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen einer Datenquelle oder Hinzufügen einer neuen Verbindung mit Daten aus der Zwischenablage

Es kann vorkommen, dass Sie Daten von einer externen Quelle einbeziehen möchten, um einige schnelle Analysen durchzuführen. Anstatt eine komplette Datenquelle zu erstellen und dann in Tableau eine Verbindung zu ihr herzustellen, können Sie die Daten kopieren und direkt in Ihre Arbeitsmappe einfügen. Tableau erstellt automatisch eine Datenquelle, mit deren Analyse Sie beginnen können.

Wenn Sie Daten auf der Seite "Datenquelle" einfügen, erstellt Tableau eine neue Verbindung in der vorhanden Datenquelle.

Wenn Sie Daten auf dem Blatt hinzufügen, erstellt Tableau eine neue Datenquelle, mit deren Analyse Sie beginnen können. Wenn Sie die Daten als Datenquelle einfügen, wird die Datenquelle als Textdatei in Ihrem Tableau-Repository gespeichert, sobald Sie die Arbeitsmappe speichern.

Sie können Daten aus einer Vielzahl von Büroanwendungen kopieren und einfügen, z. B. aus Microsoft Excel und Word. Außerdem können Sie HTML-Tabellen auf Webseiten kopieren und einfügen. Tabellen, die mit Kommas oder Tabulatoren als Trennzeichen kopiert werden, können in Tableau eingefügt werden.

Hinweis: Nicht alle Anwendungen nutzen diese Formate zum Kopieren.

1. Wählen Sie die gewünschten Daten aus, und kopieren Sie diese in die Zwischenablage.
2. Öffnen Sie Tableau Desktop, und gehen Sie wie folgt vor:
    
    1. Klicken Sie auf der Datenquellenseite auf Daten > Daten als Verbindung einfügen oder Daten als Datenquelle einfügen.
        
        ![Das Dropdown-Menü „Daten“ zeigt die Menüoptionen „Daten als Verbindung einfügen“ und „Daten als Datenquelle einfügen“.](/tableau/current/de-de/pro/desktop/de-de/Img/clipboard_datasource_datasourcepage.png)
    2. Wählen Sie im Blatt die Optionen Daten > Einfügen, um die Daten als Datenquelle einzufügen.
        
        ![Das Dropdown-Menü „Daten“ zeigt die Menüoption „Einfügen“.](/tableau/current/de-de/pro/desktop/de-de/Img/clipboard_datasource2.png)
3. Wählen Sie Datei > Speichern aus, um die Datenquelle zu speichern.
    
    Wenn Sie die Arbeitsmappe speichern, wird die Datenquelle abhängig von der von Ihnen gewählten Methode zu einem Bestandteil der vorhandenen Datenquelle oder Ihrem Repository hinzugefügt. Wenn Sie die Daten als Datenquelle einfügen, wird die Datenquelle mit der Arbeitsmappe gespeichert, sobald Sie die Arbeitsmappe als Arbeitsmappenpaket (.twbx) speichern.
    
    ![Das Symbol und Dialogfeld „Zwischenablagedaten gespeichert“.](/tableau/current/de-de/pro/desktop/de-de/Img/clipboard_datasource6.png)