---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dc233c4a8549ebaf9b688335b5b48591a2089dfa4a66aefb41121a773d15228d
title: Link zu einer PNG-, PDF- oder CSV-Datei einer Ansicht
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/link_view.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/link_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 723dce61e59e07250a55232712d0a856677aab8da43df86b606a041c306b60d3
description: Link to PNG, PDF, or CSV versions of a view for sites that don't support embedding.
products:
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Link zu einer PNG-, PDF- oder CSV-Datei einer Ansicht

**Hinweis:** Um diese Formate herunterzuladen, anstatt eine Verknüpfung mit ihnen herzustellen, finden Sie weitere Informationen unter [Herunterladen von Ansichten und Arbeitsmappen](https://help.tableau.com/current/pro/desktop/de-de/export.htm). Wenn Sie alternativ Tableau Desktop verwenden, finden Sie weitere Informationen unter [Exportieren von Ansichten](https://help.tableau.com/current/pro/desktop/de-de/save_export_image.htm) und [Exportieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/save_export_data.htm).

Wenn Sie mit einer Website oder einer Anwendung arbeiten, die keine [eingebetteten, interaktiven Tableau-Ansichten](https://help.tableau.com/current/pro/desktop/de-de/embed.htm) unterstützt, können Sie eine Verknüpfung zu PNG- oder PDF-Versionen der Ansichten herstellen.

Falls Sie mit der Skripterstellung vertraut sind, können Sie auch Verknüpfungen verwenden, um mehrere Ansichten automatisch in PNG-, PDF- oder sogar CSV-Dateien zu konvertieren. Die resultierenden Dateien können mit Personen geteilt werden, die kein Tableau Cloud- oder Tableau Server-Konto haben, in Präsentationen eingebunden werden oder für zukünftige Referenzzwecke archiviert werden.

Wenn Sie eine Verknüpfung zu einem dieser Formate herstellen, werden immer die letzten auf dem Server verfügbaren Daten geladen. Bedenken Sie jedoch, dass CSV-Dateien von Dashboards nur mit einem Blatt verknüpft werden, und zwar mit dem Blatt, dessen Titel als Erstes in alphabetischer Reihenfolge auftaucht.

1. Stellen Sie mithilfe eines Tableau-Inhaltsbesitzers oder Site-Administrators sicher, dass Ihre Benutzer [berechtigt sind, auf die Inhalte zuzugreifen](https://help.tableau.com/current/online/de-de/permissions.htm). (Wenn Sie ein Skript zur Verarbeitung von mehreren Dateien verwenden, benötigen nur Sie Zugriff.)
    - Zum Herstellen einer Verknüpfung zu PNG- und PDF-Dateien benötigen Benutzer die Berechtigung zum Herunterladen von Bildern/PDF.
    - Für Links zu CSV-Dateien benötigen Benutzer die Berechtigung „Zusammengefasste Daten herunterladen“.
2. Ersetzen Sie das Ende der Browser-URL einer Ansicht durch die entsprechende Dateierweiterung.
    
    Ändern Sie z. B. `http://<servername>/#/views/<workbook>/sheet**?:iid=7**` in `http://<servername>/#/views/<workbook>/sheet**.png**`
3. Wenn Sie eine Ansicht filtern möchten, fügen Sie ein Fragezeichen nach der Dateierweiterung hinzu, gefolgt von den [URL-Parametern](https://help.tableau.com/current/pro/desktop/de-de/embed_structure.htm#Adding), die die Datenstruktur der Ansicht repräsentieren.
    
    Ändern Sie z. B. `http://<servername>/#/views/<workbook>/sheet.png` in `http://<servername>/#/views/<workbook>/sheet.png**?Region=South&Department=Sales**`