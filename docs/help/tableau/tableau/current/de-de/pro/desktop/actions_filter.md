---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7f67d392666d2af878347edcb922184dcad690d504316bb083aa6fc784beef08
title: Filteraktionen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/actions_filter.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/actions_filter.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4d00f34869c8df1b47d79f3a4e3cd45375c3035378af4564f8ff2a8b29015010
description: Configure filter actions to pass data values from a source sheet to related target sheets.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Filteraktionen

Filteraktionen tauschen Informationen zwischen Arbeitsblättern aus. Normalerweise sendet eine Filteraktion Informationen einer ausgewählten Markierung an ein anderes Blatt, das verwandte Informationen anzeigt. Im Hintergrund senden Filteraktionen Datenwerte der relevanten Quellfelder als Filter an das Zielblatt.

Stellen Sie sich beispielsweise eine Ansicht vor, in der die Verkaufspreise von Häusern angezeigt werden. Wenn Sie ein bestimmtes Haus auswählen, kann eine Filteraktion alle vergleichbaren Häuser (laut dem Kaufpreis und der Quadratmeteranzahl) in einer anderen Ansicht anzeigen.

**Sehen Sie ein Video zu Aktionen mit Beispielen mit Praxisbezug. Filteraktionen werden ab der Markierung 2:20 vorgestellt.** Die Benutzeroberfläche im Video ist veraltet und die Arbeitsmappe kann nicht heruntergeladen werden. Der Inhalt ist jedoch immer noch relevant.

## Erstellen und Bearbeiten einer Filteraktion

1. Gehen Sie auf eine der folgenden Weisen vor:
    
    - Wählen Sie auf dem Arbeitsblatt > Aktionen aus.
    - Wählen Sie auf einem Dashboard Dashboard > Aktionen aus.
        
        Sie können im Dropdown-Menü eines Dashboard-Arbeitsblattes auch den Eintrag Als Filter verwenden auswählen. Im Dialogfeld Aktionen wird "Generiert" in den Standardnamen der auf diese Weise erstellten Aktionen angezeigt.
        
        ![Ein Menü mit Optionen zur Verwendung eines Diagramms als Filter.](/tableau/current/de-de/pro/desktop/de-de/Img/filter_actions1.png)
2. Klicken Sie im Dialogfeld "Aktionen" auf Aktion hinzufügen, und wählen Sie dann Filter aus. Oder wählen Sie eine vorhandene Aktion aus, und klicken Sie anschließend auf Bearbeiten.
    
    ![Aktionenfenster mit Optionen zum Hinzufügen, Bearbeiten oder Entfernen von Aktionen in einem Blatt. Das Menü „Aktionen hinzufügen“ wird erweitert und die Option „Filtern“ ist ausgewählt.](/tableau/current/de-de/pro/desktop/de-de/Img/filteraction1.png)
3. Geben Sie einen Namen für die Aktion an.
    
    ![Teil des Dialogfelds „Filteraktion hinzufügen“ mit dem Filternamen.](/tableau/current/de-de/pro/desktop/de-de/Img/filteraction2.png)
    
    **Tipp:** Wenn Sie beabsichtigen, eine Aktion über ein Quickinfo-Menü zu öffnen, verwenden Sie einen aussagekräftigen Namen, damit Benutzer den Zweck der Aktion verstehen werden. Im Menü rechts neben dem Feld "Name" können Sie [Variablen einfügen, die aus den Werten ausgewählter Felder gezogen werden](https://help.tableau.com/current/pro/desktop/de-de/actions_fieldvalues_names.htm).
4. Wählen Sie ein Quellblatt oder eine Datenquelle aus. Wenn Sie eine Datenquelle oder ein Dashboard auswählen, können Sie zugehörige Blätter auswählen, von denen aus die Aktion gestartet werden soll.
    
    ![Teil des Dialogfelds „Filteraktion hinzufügen“ mit hervorgehobenen Optionen für Quellblätter.](/tableau/current/de-de/pro/desktop/de-de/Img/filteraction3.png)
5. Geben Sie an, wie die Aktion ausgeführt wird:
    
    - Mit der Maus zeigen: Die Aktion wird ausgeführt, wenn Sie den Mauszeiger über Markierungen in der Ansicht halten.
    - Auswählen: Die Aktion wird ausgeführt, wenn Sie auf Markierungen in der Ansicht klicken. Wenn Sie vermeiden möchten, dass die Aktion ausgeführt wird, wenn mehrere Markierungen ausgewählt sind, aktivieren Sie außerdem Nur Einzelauswahl.
    - Menü: Die Aktion wird ausgeführt, wenn Sie mit der rechten Maustaste (Windows) oder bei gedrückter Strg-Taste (macOS) auf eine Markierung in der Ansicht klicken und dann auf eine Option im Quickinfo-Menü klicken.
6. Wählen Sie ein Zielblatt aus. Wenn Sie ein Dashboard auswählen, können Sie ein oder mehrere Blätter darin auswählen.
    
    ![Abschnitt „Zielblätter“ des Dialogfelds „Filteraktion hinzufügen“.](/tableau/current/de-de/pro/desktop/de-de/Img/filteraction5.png)
7. Geben Sie an, was geschieht, wenn die Auswahl in der Ansicht aufgehoben wird.
    
    - **Filter beibehalten**: Auf den Zielblättern werden weiterhin gefilterte Ergebnisse angezeigt. (In der Webdokumenterstellung nennt sich diese Option Gefilterte Werte behalten)
    - **Alle Werte anzeigen**: Ändert den Filter so, dass alle Werte einbezogen werden.
    - **Alle Werte ausschließen**: Ändert den Filter so, dass alle Werte ausgeschlossen werden. Diese Option ist beim Erstellen von Dashboards nützlich, in denen Blätter nur angezeigt werden, wenn ein Wert auf einem anderen Blatt ausgewählt ist.
8. Geben Sie die Daten an, die in den Zielblättern angezeigt werden sollen. Sie können den Filtervorgang für Alle Felder oder Ausgewählte Felder durchführen.
9. Wenn Sie Ausgewählte Felder ausgewählt haben, klicken Sie auf ein Dropdown-Menü in der Spalte Quellfeld, und wählen Sie ein Feld aus. Wählen Sie dann eine Zieldatenquelle und ein Zielfeld aus.
    
    ![Eine Tabelle mit Spalten für ein Quellfeld, eine Zieldatenquelle und ein Zielfeld. Eine leere Zelle in der Tabelle wird mit dem Text „Zum Hinzufügen klicken“ hervorgehoben.](/tableau/current/de-de/pro/desktop/de-de/Img/filteraction_web.png)
    
    **Hinweis:** Filteraktionen, die von einer [Benutzerfunktion](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_user.htm) abhängig sind – wie beispielsweise USERNAME() –, werden nicht funktionieren, da [Sicherheit auf Zeilenebene](https://help.tableau.com/current/pro/desktop/de-de/publish_userfilters.htm) den Zugriff auf die Daten einschränkt.

## Grundlegendes zu verfügbaren Zielfeldern

Im Dialogfeld "Filter hinzufügen" sind die in der Dropdown-Liste "Zielfeld" verfügbaren Felder auf den Datentyp des Quellfelds beschränkt. Wenn Sie beispielsweise ein Textfeld für die Quelle auswählen, sind nur Textfelder als Ziele verfügbar.

Wenn Sie mit einer relationalen Datenquelle verbunden sind, können Sie datenquellenübergreifende Blattverknüpfungen auch dann hinzufügen, wenn die Feldnamen nicht übereinstimmen. Beispiel: Wenn eine Datenquelle das Feld „Breitengrad“ und eine andere das Feld „LAT“ (für Latitude) enthält, können Sie die Felder mithilfe der Dropdown-Listen im Dialogfeld „Filter hinzufügen“ zuordnen. Bei Verwendung einer mehrdimensionalen Datenquelle müssen Ziel- und Quellblatt die gleiche Datenquelle verwenden, und die Namen der Ziel- und Quellfelder müssen identisch sein. (Mehrdimensionale Datenquellen werden von Tableau nur unter Windows unterstützt.)