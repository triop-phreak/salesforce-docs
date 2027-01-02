---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7d79b9ce9e8fb22577e4a1fad3d0c83f70b2b70c6a3434b39ade6d72e5efe139
title: Hochladen von Arbeitsmappen auf eine Tableau-Site
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/upload.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/upload.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a4a66ed719e28cc9333603485a54ff28ebfffadfa208f7b5f964622e372eaee6
description: Upload workbooks directly to a Tableau Cloud or Tableau Server site.
---
[Zum Hauptinhalt springen](#main-content)

# Hochladen von Arbeitsmappen auf eine Tableau-Site

Die meisten Arbeitsmappen, die auf einer Tableau Cloud- oder Tableau Server-Site zu finden sind, werden mithilfe von Tableau Desktop erstellt und im Web veröffentlicht oder direkt im Web erstellt. Wenn Desktop nicht verfügbar ist, können Sie Tableau-Arbeitsmappen und Tableau-Arbeitsmappenpakete direkt auf Ihre Tableau Cloud- oder Tableau Server-Site hochladen, sofern Sie über die Site-spezifische Rolle "Creator" und "Explorer (kann veröffentlichen)" verfügen.

## Hochladen einer neuen Arbeitsmappe auf eine Tableau-Site

So laden Sie eine Arbeitsmappe hoch:  

1. Melden Sie sich in Tableau Cloud oder Tableau Server bei einer Site an.
2. Wählen Sie Neu > Arbeitsmappen-Upload auf der Startseite oder auf der Seite "Untersuchen" aus.
    
    ![Ein Menü mit Optionen zum Erstellen eines neuen Projekts, einer neuen Arbeitsmappe oder eines neuen Schemas oder zum Hochladen einer vorhandenen Arbeitsmappe.](/tableau/current/de-de/pro/desktop/de-de/Img/uploadworkbook.png)
3. Gehen Sie im sich öffnenden Dialogfeld wie folgt vor:
    
    - Wählen Sie Datei auswählen, um eine .twb- oder .twbx-Datei von Ihrem Computer auszuwählen
    - Ziehen Sie eine Datei in den Upload-Bereich des Dialogfelds, und legen Sie diese ab.
    
    Hochzuladende Dateien dürfen maximal 50 MB groß sein.
    
    ![Ein Dialogfeld zum Hochladen einer Arbeitsmappe.](/tableau/current/de-de/pro/desktop/de-de/Img/uploadworkbook_dialog.png)
4. Geben Sie im Feld "Name" einen Namen für Ihre Arbeitsmappe ein. Standardmäßig behält die Arbeitsmappe den Namen der Datei bei.
5. Wählen Sie ein Projekt aus, in dem Ihre Arbeitsmappe veröffentlicht werden soll, oder belassen Sie es so, um die Arbeitsmappe im Standardprojekt zu veröffentlichen.
    
    **Hinweis:** Sie sehen eine Warnung, wenn das Projekt bereits eine Arbeitsmappe mit dem gleichen Namen enthält. Sie können eine vorhandene Arbeitsmappe überschreiben oder das Feld Name auf einen anderen Wert aktualisieren.
6. Fügen Sie optional eine Arbeitsmappenbeschreibung hinzu, oder wählen Sie Blätter als Registerkarten anzeigen aus, um eine registerkartenbasierte Navigation bereitzustellen.
    
    Auf Berechtigungen wirkt sich auch aus, wie Blattregisterkarten konfiguriert sind. Wenn eine Arbeitsmappe Blätter als Registerkarten anzeigt, werden Berechtigungsregeln auf Arbeitsmappenebene auf die Blätter angewendet. Wenn die Blätter nicht als Registerkarten angezeigt werden, gelten alle Änderungen an Arbeitsmappenberechtigungen nicht für die einzelnen Blätter (Ansichten). Berechtigungen auf Ansichtsebene müssen unabhängig voneinander festgelegt werden. Weitere Informationen finden Sie auf der Registerkarte [Festlegen von Inhaltsberechtigungen](https://help.tableau.com/current/server/de-de/permissions.htm#set-permissions) im Thema [Berechtigungen](https://help.tableau.com/current/server/de-de/permissions.htm).
7. Wählen Sie Hochladen aus.

Wenn die Arbeitsmappe eine vorhandene Arbeitsmappe überschreibt, müssen Sie den Überschreibungsvorgang bestätigen oder Abbrechen auswählen, um sie umzubenennen.

9. Wenn die Arbeitsmappe erfolgreich hochgeladen wird, werden Sie zum ersten Blatt der Arbeitsmappe weitergeleitet.

**Hinweis:** Beim Hochladen wird jedes Blatt in der Arbeitsmappe veröffentlicht. Um die Veröffentlichung auf bestimmte Blätter zu beschränken, sollten Sie Tableau Desktop zum Hochladen verwenden.

## Berechtigungen und Datenquellenverbindungen

Zum Hochladen einer Arbeitsmappe müssen Sie über die Berechtigung zum Veröffentlichen auf der Website und dem Projekt verfügen.

Wenn Ihre Arbeitsmappe eine eingebettete Datenquelle verwendet, wofür ein Kennwort erforderlich ist, können Sie Anmeldeinformationen einbetten, nachdem Sie die Arbeitsmappe veröffentlicht haben.

So bearbeiten Sie die Datenquellenverbindung nach dem Hochladen und Veröffentlichen einer Arbeitsmappe:

- Öffnen Sie die Arbeitsmappe zur Bearbeitung, und wählen Sie die Registerkarte "Datenquelle" und "Verbindung bearbeiten" aus.
- Wählen Sie auf der Registerkarte "Datenquellen" das Menü "Aktionen" und dann "Verbindung bearbeiten" aus.