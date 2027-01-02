---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 30ee74fe62d115d49744dd61d77cd6391000434953c67fdbac6f575e700ca8c5
title: Tabellenerweiterungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/ts_table_extensions.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/ts_table_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a6329143070c31cef746e19a1609713a74b5d634089622ac8bdfde86f4c3e7fd
description: Create table extensions with analytics extension scripts on Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Tabellenerweiterungen

Tabellenerweiterungen ermöglichen es Ihnen, neue Datentabellen mit einem Analyse-Erweiterungen-Skript zu erstellen. Sie können ein benutzerdefiniertes TabPy- oder Rserve-Skript schreiben und optional ein oder mehrere Eingabetabellen hinzufügen. Tabellenerweiterungen werden von Tableau Cloud, Tableau Server und Tableau Desktop unterstützt. Dieses Dokument konzentriert sich auf Tableau Server.

**Hinweis:** Die Daten werden jedes Mal, wenn Sie eine Arbeitsmappe öffnen oder eine Datenquelle aktualisieren, aktualisiert.

### Vorteile

Tabellenerweiterungen bieten neuen und erfahrenen Benutzern die folgenden Vorteile.

- Schnellere Datenverarbeitung
- Low-Code-Editor
- Integration mit [Frag die Daten](https://help.tableau.com/current/server/de-de/ask_data.htm) und [Erklär die Daten](https://help.tableau.com/current/server/de-de/explain_data_basics.htm)
- Integration mit TabPy und Rserve
- Ergebnisse können verwendet werden, um Dashboards oder Visualisierungen zu bauen.

## Voraussetzungen

Bevor Sie Tabellenerweiterungen verwenden können, müssen Sie die folgende Liste durchgehen.

- Konfigurieren einer Analytics-Erweiterung
    - Die Vorgehensweise zum Konfigurieren von Analyse-Erweiterungen-Verbindungen erfahren Sie unter [Konfigurieren von Verbindungen mit Analyse-Erweiterungen](https://help.tableau.com/current/server/de-de/config_r_tabpy.htm).
- Veröffentlichen Ihrer Arbeitsmappe

## Erstellen einer Tabellenerweiterung

Zum Erstellen einer neuen Tabellenerweiterung müssen Sie die folgenden Schritte durchführen.

1. Öffnen Sie eine veröffentlichte Arbeitsmappe.

**Hinweis:** Bevor Sie eine Tabellenerweiterung hinzufügen können, muss die Arbeitsmappe veröffentlicht werden.

3. Wählen Sie unter **Blätter** die Option **Neue Tabellenerweiterung** aus.
    
    ![Menü "Verbindungen"](/tableau/current/de-de/server-linux/de-de/Img/new_table_extension.png)
4. (Optional) Ziehen Sie Blätter in den Bereich "Tabellenerweiterung".
5. Wählen Sie unter **Verbindung auswählen** eine Analytics-Erweiterung aus.
    
    ![Dropdown-Menü "Analyse-Erweiterungen"](/tableau/current/de-de/server-linux/de-de/Img/choose_analytics_extension.png)
6. Geben Sie in **Skript** Ihr Skript ein.
7. Wählen Sie **Übernehmen** aus.
8. Wählen Sie **Jetzt aktualisieren** aus, und die Ergebnisse werden in der Registerkarte **Ausgabetabelle** angezeigt.
    
    ![Ausgegebene Tabelle mit Ergebnissen](/tableau/current/de-de/server-linux/de-de/Img/table_extension_output_table.png)
9. Geben Sie in **Name** einen eindeutigen Namen für Ihre neue Tabellenerweiterung ein.
10. Wechseln Sie zu der Blattregisterkarte und veröffentlichen Sie die Arbeitsmappe, um sie zu speichern.

**Hinweis:** Wenn Sie die Eingabetabelle bearbeiten, müssen Sie erst wieder auf **Übernehmen** klicken, bevor sie die Ausgabetabelle mit den aktualisierten Daten sehen oder verwenden können.

> [!TIP]
> 
> **Tipp für die Fehlerbehebung**: Wenn Ihre Tabellenerweiterung einen Fehler auslöst, versuchen Sie es mit einem Klick auf die runde Schaltfläche **Daten****quelle** **aktualisieren**, die sich neben der Schaltfläche **Speichern** befindet.

### **Unterschied zwischen Tabellenerweiterungen und Analyse-Erweiterungen**

Tableau hat mehrere verschiedene Features im Angebot, deren Name auf "Erweiterung" endet. Auch wenn nicht alle diese Produkte miteinander zusammenhängen – bei Tabellenerweiterungen und Analyse-Erweiterungen ist das der Fall. Das Feature "Tabellenerweiterungen" ist auf eine Verbindung zu einer Analyse-Erweiterung angewiesen, um funktionieren zu können. Schauen wir uns beide Features genauer an.

#### Tabellenerweiterungen

Mithilfe des Features "Tabellenerweiterungen" können Sie Arbeitsmappenberechnungen erstellen, die Daten und ein Verarbeitungsskript an Ihre Analytics-Erweiterung senden. Die zurückgegebenen Ergebnisse werden auf der Registerkarte "Datenquelle" als Tabelle und in der Arbeitsmappe als Kennzahlen und Dimensionen angezeigt.

#### Analyse-Erweiterungen

Mithilfe des Features "Analyse-Erweiterungen" können Sie dynamische Tableau-Berechnungen um Programmiersprachen (wie Python), externe Tools und externe Plattformen erweitern. Nachdem Sie eine Verbindung zu einer Analytics-Erweiterung erstellt haben, können Sie über berechnete Felder mit Ihrem externen Server kommunizieren. Weitere Informationen finden Sie unter [Konfigurieren von Verbindungen mit Analyse-Erweiterungen](https://help.tableau.com/current/server/de-de/config_r_tabpy.htm).