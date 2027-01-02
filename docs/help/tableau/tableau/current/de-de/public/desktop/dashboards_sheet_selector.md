---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0f3f9c0a5a33d4b4d1abe0424da87c3af431c75f3a33aadf2116fa34c521596e
title: Erstellen eines Arbeitsblattauswahl-Menüs für ein Dashboard
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/dashboards_sheet_selector.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/dashboards_sheet_selector.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d8341d49a109f64fb60a43a0e7bff9f60ecec63776cd25c4264260f0cfdb4d42
description: Create a sheet selection menu using a parameter and calculated field to swap views in a dashboard.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen eines Arbeitsblattauswahl-Menüs für ein Dashboard

Mithilfe einer Kombination aus einem Parameter und einem berechneten Feld können Sie ein Dropdown-Menü erstellen, in dem Benutzer eine einzelne Ansicht auswählen können, die automatisch erweitert wird, um ein Dashboard auszufüllen.

**Tipp:** Um Blätter mit separaten Schaltflächen anstelle eines einzelnen Menüs anzuzeigen, verwenden Sie stattdessen [Schaltflächen anzeigen/ausblenden](https://help.tableau.com/current/public/desktop/de-de/dashboards_create.htm#Show). Dies ist ein viel einfacherer Ansatz, obwohl jede Schaltfläche ein separates Objekt anzeigt. Um ein Dashboard zu verlassen und ein völlig anderes Blatt zu öffnen, verwenden Sie [Navigationsobjekte](https://help.tableau.com/current/public/desktop/de-de/dashboards_create.htm#Add).

![Wählen Sie ein Dropdown-Menü mit den Anzeigeoptionen „Alle“, „Karte“, „Balkendiagramm“ und „Liniendiagramm“ aus.](/tableau/current/de-de/public/desktop/de-de/Img/CreatingSheetSelector_Main.png)

1. Klicken Sie in einem einzelnen Arbeitsblatt mit der rechten Maustaste auf einen leeren Abschnitt des Bereichs Daten auf der linken Seite, und wählen Sie **Parameter erstellen** aus.
    
    ![Erstellen Sie einen Parameter auf einem Arbeitsblatt.](/tableau/current/de-de/public/desktop/de-de/Img/sheet_selector_parameter.png)
2. Gehen Sie im Dialogfeld "Parameter erstellen" folgendermaßen vor:
    
    - Geben Sie einen Namen ein, der über dem Menü angezeigt wird, z. B. **Ansicht auswählen**.
    - Wählen Sie für den Datentyp die Option **Zeichenfolge** aus.
    - Wählen Sie als zulässige Werte Liste aus.
    - Geben Sie unter Liste der Werte für den ersten Wert **Alle** ein, und fügen Sie dann Werte mit dem Namen der einzelnen Ansichten im Dashboard hinzu.
        
        ![Das Dialogfeld „Parameter bearbeiten“ zeigt das Feld „Name“ an.](/tableau/current/de-de/public/desktop/de-de/Img/CreatingSheetSelector_Parameter.png)
3. Klicken Sie auf **OK**.
4. Klicken Sie in einem beliebigen Blatt mit der rechten Maustaste auf einen leeren Abschnitt des Bereichs "Daten" auf der linken Seite, und wählen Sie **Berechnetes Feld erstellen** aus.
5. Geben Sie der Berechnung einen beschreibenden Namen wie Blatt anzeigen. Geben Sie im Formeltextfeld den Namen des zuvor erstellten Parameters ein. Klicken Sie dann auf OK.
    
    ![Ein Dialogfeld zur Bestätigung der Gültigkeit einer Berechnung.](/tableau/current/de-de/public/desktop/de-de/Img/CreatingSheetSelector_CalcParameter.png)
6. Öffnen Sie ein Blatt, das Sie Ihrem Dashboard hinzufügen möchten, und ziehen Sie die neue Berechnung in den Filter-Container Gehen Sie dann im Dialogfeld "Filter" wie folgt vor:
    
    - Wählen Sie **Liste mit benutzerdefinierten Werten** aus.
    - Geben Sie in das Textfeld **Alle** ein, und klicken Sie auf die Schaltfläche **Element hinzufügen**.
    - Geben Sie in das Textfeld den Namen der aktuellen Ansicht ein (z. B "Karte"), und klicken Sie auf die Schaltfläche **Element hinzufügen**.
    
    Klicken Sie nach Beendigung auf OK.
    
    ![Der Filterdialog zeigt das Symbol „Element hinzufügen“ zum Erstellen einer benutzerdefinierten Werteliste an.](/tableau/current/de-de/public/desktop/de-de/Img/CreatingSheetSelector_FilterBarChart.png)
7. Wiederholen Sie Schritt 6 für jedes Blatt, das Sie Ihrem Dashboard hinzufügen möchten.
8. Wählen Sie **Dashboard** > **Neues Dashboard** aus.
9. Ziehen Sie im Bereich Objekte unten links einen Layout-Rahmen vom Typ **Vertikal** oder Horizontal auf das Dashboard.
    
    ![Ziehen Sie Objekte auf ein Dashboard.](/tableau/current/de-de/public/desktop/de-de/Img/sheet_selector_layout_container.png)
10. Ziehen Sie nun die einzelnen Blätter in den Layout-Rahmen, der durch eine dunkelblaue Umrandung gekennzeichnet ist.
    
    ![Ziehen Sie ein Arbeitsblatt auf das Dashboard.](/tableau/current/de-de/public/desktop/de-de/Img/sheet_selector_layout_container_addto.png)
11. Um die Blattauswahl zu öffnen, wählen Sie im Dropdown-Menü am oberen Rand einer Ansicht Parameter > \[Neuer Parametername\] aus.
    
    ![Wenden Sie einen Parameter auf ein Dashboard an.](/tableau/current/de-de/public/desktop/de-de/Img/sheet_selector_parameter_apply.png)
12. Gehen Sie folgendermaßen vor, um sicherzustellen, dass ausgewählte Ansichten das Dashboard ausfüllen:
    
    - Stellen Sie im Dropdown-Menü oben in jeder Ansicht sicher, dass Feste Breite _nicht_ ausgewählt ist.
    - Klicken Sie mit der rechten Maustaste auf den Titelbereich der einzelnen Ansichten, und wählen Sie dann Titel ausblenden aus.

Ihre Blattauswahl ist damit fertig! Ähnliche Beispiele finden Sie unter [Verwenden von Parametern, um Ansichten interaktiver zu gestalten](https://help.tableau.com/current/public/desktop/de-de/changing-views-using-parameters.htm).