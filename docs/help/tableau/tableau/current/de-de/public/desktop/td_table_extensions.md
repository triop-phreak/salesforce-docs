---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: efc68548d3a93c41b7ea3284bce21759af4a188962ca25fb30d7ca29f96c4754
title: Tabellenerweiterungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/td_table_extensions.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/td_table_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db67fff3568d0bbd95f951a9e8b57a1863689b3bc5d60d09b3fdaf400bf15f4d
description: Create table extensions with analytics extension scripts in Tableau Desktop.
---
[Zum Hauptinhalt springen](#main-content)

# Tabellenerweiterungen

Tabellenerweiterungen ermöglichen es Ihnen, mit einem Analyse-Erweiterungen-Skript Datentabellen zu erstellen.Sie können ein benutzerdefiniertes TabPy- oder Rserve-Skript schreiben und optional ein oder mehrere Eingabetabellen hinzufügen.

**Hinweis:** Eine Tabellenerweiterung wird jedes Mal aktualisiert, wenn Sie eine Arbeitsmappe öffnen oder eine Datenquelle aktualisieren.

### Vorteile

Tabellenerweiterungen bieten neuen und erfahrenen Benutzern die folgenden Vorteile.

- Skripte oder erweiterte Funktionen können einfach in Tableau integriert werden
- Daten aus Tableau-Datenverbindungen können einfach als Eingabe in Skripte gezogen werden
- Ein Low-Code-Editor erleichtert das Hinzufügen von Code zu Datenquellen.
- Ermöglicht die Integration mit [Datenhandbuch](https://help.tableau.com/current/server/de-de/data_guide.htm) und [Erklär die Daten](https://help.tableau.com/current/server/de-de/explain_data_basics.htm)
- Ermöglicht die Integration mit TabPy, Rserve und anderen Analyse-Erweiterungen
- Ergebnisse können zur Erstellung von Dashboards oder Visualisierungen verwendet werden

## Voraussetzungen

Bevor Sie Tabellenerweiterungen verwenden können, müssen Sie die folgende Liste durchgehen.

- Öffnen Sie eine Datenquelle in Tableau Desktop oder in der Webdokumenterstellung.
- Konfigurieren einer Analytics-Erweiterung
    - Schritte zum Konfigurieren von Verbindungen zu Analyse-Erweiterungen finden Sie unter [Übergeben von Ausdrücken mit Analyse-Erweiterungen](https://help.tableau.com/current/pro/desktop/de-de/r_connection_manage.htm).

## Erstellen einer Tabellenerweiterung

Führen Sie die folgenden Schritte aus, um eine Tabellenerweiterung zu erstellen.

1. Öffnen Sie eine Arbeitsmappe.
2. Öffnen Sie eine Datenquelle oder erstellen Sie eine.
3. Wählen Sie unter **Verbindungen** die Option **Neue Tabellenerweiterung** aus.
4. Ziehen Sie das Blatt in das Datenmodell.
5. _(Optional)_ Ziehen Sie Tabellen aus der Datenverbindung in den Tabellenerweiterungsbereich, um sie als Eingabe in Ihrem Analyse-Erweiterungen-Skript oder -Funktion zu verwenden.
    
    Standardmäßig werden Daten von Tableau an die Analytics-Erweiterung übergeben und als `variable _arg1` definiert, eine wörterbuchähnliche Struktur, wie zum Beispiel: `{‘column_name’: [1,2,3], ‘column_name_2’: [3,4,5]`.
    
    - **Python-Eingabedaten:** Die Eingabedaten können wie folgt in einen Pandas-Datenrahmen konvertiert werden: `import pandas as pddf = (pd.DataFrame(_arg1))`
    - **Rserve-Eingabedaten:** Bei Verwendung von Rserve werden die Eingabedaten als `variable.arg1` definiert, und der Datentyp ist eine benannte Liste von Listen.
    - **Benutzerdefinierte SQL-Eingabedaten:** Für unterstützte relationale Datenquellen können Sie benutzerdefinierte SQL als Eingabe in eine Tabellenerweiterung verwenden.Wenn Parameter in der benutzerdefinierten SQL-Abfrage verwendet werden, bewirkt eine Änderung des Parameters, dass die Abfrage erneut ausgeführt und das Skript neu berechnet wird.Dadurch wird ein Pfad erstellt, durch den Parameter in einem Dashboard dynamisch aktualisiert und Werte gefiltert oder andernfalls an das Tabellenerweiterungsskript übergeben werden.
        
        Hinweis: Wenn ein Parameter in einer Tabellenerweiterung verwendet wird, kann dieser Parameter erst gelöscht werden, wenn er aus der Erweiterung entfernt wurde.Das Löschen eines Parameters, der in der Tabellenerweiterung aufgerufen wird, kann einen schwerwiegenden Fehler auslösen.
        
        ![relationale Datenquellen](/tableau/current/de-de/public/desktop/de-de/Img/table_ext_1.PNG)

1. Geben Sie unter **Skript** Ihr Skript oder Ihren Funktionsaufruf ein.Das Skript muss ein Wörterbuch oder eine Liste von Listen zurückgeben, z. B. ein JSON-Objekt.Ein Skript für RServe muss einen data.frame oder eine Liste benannter Listen zurückgeben.Ein Skript für Python muss ein Wörterbuch zurückgeben.
    - **Python-Beispiel:** Verwenden Sie den folgenden expliziten Rückgabebefehl: `return df.to_dict(orient='list')`
    
    **Hinweis:** Tabellenerweiterungen unterstützen das direkte Aufrufen von TabPy-Endpunkten nicht, wenn TABPY\_EVALUATE\_ENABLE in TabPy deaktiviert ist.
2. Wählen Sie **Übernehmen**, um das Skript auszuführen.
    
    ![Skriptdialog](/tableau/current/de-de/public/desktop/de-de/Img/table_ext_2.PNG)
3. _(Optional)_ Wenn Sie die Tabellenerweiterung mit einer anderen Tabelle im Datenmodell verknüpfen, definieren Sie die Beziehung zwischen mindestens einem Feld in jeder Tabelle.
4. Wählen Sie im Datenraster unter **Ausgabe****tabelle** die Option **Jetzt aktualisieren** aus. Die Ergebnisse werden auf der Registerkarte "Ausgabetabelle" angezeigt.
    
    ![Ausgegebene Tabelle mit Ergebnissen](/tableau/current/de-de/public/desktop/de-de/Img/table_ext_3.PNG)

**Hinweis:** Wenn Sie keine Beziehung zu einer Tabelle im Datenmodell definieren, ist die Registerkarte "Eingabetabelle" leer, und die Meldung "Datenvorschau nicht verfügbar" wird angezeigt.

1. _(Optional)_ Geben Sie im Feld **Name** einen eindeutigen Namen für Ihre neue Tabellenerweiterung ein.
2. Wechseln Sie zur Registerkarte **Blatt**, um mit der Untersuchung und Visualisierung der Daten zu beginnen.
3. Veröffentlichen Sie die Arbeitsmappe, um sie freizugeben.Für das Veröffentlichungsziel muss eine Analytics-Erweiterung vom entsprechenden Typ aktiviert und konfiguriert sein.

> [!TIP]
> 
> **Tipp für die Fehlerbehebung**: Wenn Ihre Tabellenerweiterung einen Fehler auslöst, stellen Sie zunächst sicher, dass der gesamte Code und die Formatierung korrekt sind.Versuchen Sie es dann mit der kreisförmigen Schaltfläche „Datenquelle aktualisieren“ in der Symbolleiste oder klicken Sie erneut auf „Übernehmen“.

### **Vergleichen von Erweiterungstypen**

Auch wenn nicht alle folgenden Produkte miteinander zusammenhängen, haben Tabellenerweiterungen und Analyse-Erweiterungen einige gemeinsame Merkmale.Das Feature "Tabellenerweiterungen" benötigt eine Verbindung zu einer Analyse-Erweiterung, um funktionieren zu können.Schauen wir uns beide Features genauer an.

#### Dashboarderweiterungen

[Dashboard-Erweiterungen](https://help.tableau.com/current/pro/desktop/de-de/dashboard_extensions.htm) ermöglichen das Hinzufügen benutzerdefinierter Webanwendungen zu Dashboards mithilfe des Dashboard Extension SDK.

#### Tabellenerweiterungen

Tabellenerweiterungen ermöglichen es Ihnen, eine Tabelle in einer Datenquelle zu erstellen, die Daten und ein Skript an Ihre Analytics-Erweiterung senden kann und als Ergebnis eine vollständige Tabelle beliebiger Form zurück gibt.Die zurückgegebenen Ergebnisse werden im Datenmodell als Tabelle und in einer Arbeitsmappe als Kennzahlen und Dimensionen angezeigt.

#### Analyse-Erweiterungen

Mithilfe des Features [Analyse-Erweiterungen](https://www.tableau.com/de-de/developer/learning/getting-started-analytics-extensions-api) können Sie Tableau-Berechnungen um Programmiersprachen (wie Python), externe Tools und externe Plattformen erweitern.

Nachdem Sie eine Verbindung zu einer Analytics-Erweiterung hergestellt haben, können Sie mit Ihrem externen Server über berechnete Felder mit der Bezeichnung `SCRIPT_X` oder `MODEL_EXTERNAL_X` kommunizieren, wobei `X` der Datentyp der erwarteten Rückgabewerte ist.Weitere Informationen finden Sie unter [Übergeben von Ausdrücken mit Analyse-Erweiterungen](https://help.tableau.com/current/pro/desktop/de-de/r_connection_manage.htm).