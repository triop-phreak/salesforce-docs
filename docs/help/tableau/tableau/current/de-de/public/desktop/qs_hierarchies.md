---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ccd19a432b56e1fb8dc6c52c3601b9e65ca050bd30c5496a7a535e7ea7e4b24a
title: Erstellen von Hierarchien
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/qs_hierarchies.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/qs_hierarchies.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 47e8dfc1bdc9830338db66169d84a41adc9bb9247926e1b9117b8168bfcbd05b
description: Create hierarchies to quickly drill up and down between field levels in a viz.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen von Hierarchien

Wenn Sie eine Verbindung zu einer Datenquelle herstellen, gliedert Tableau die Datumsfelder automatisch in Hierarchien, sodass Sie die Visualisierung aufschlüsseln können. Sie können auch eigene benutzerdefinierte Hierarchien erstellen. Wenn Sie z. B. über die Felder Region, Bundesland und Landkreis verfügen, können Sie anhand dieser Felder eine Hierarchie erstellen, damit Sie schneller einen Drilldown zwischen den einzelnen Ebenen in der Visualisierung durchführen können.

## Erstellen einer Hierarchie

So erstellen Sie eine Hierarchie:

1. Ziehen Sie im Bereich **Daten** ein Feld und legen Sie es direkt auf einem anderen Feld ab.  
    
    **Hinweis:** Wenn Sie eine Hierarchie über ein Feld in einem Ordner erstellen möchten, klicken Sie mit der rechten Maustaste (bzw. bei Mac-Computern bei gedrückter Strg-Taste) auf das Feld, und wählen Sie dann **Hierarchie erstellen** aus.
2. Geben Sie, wenn Sie aufgefordert werden, einen Namen für die Hierarchie ein und klicken Sie auf OK.
3. Ziehen Sie nach Bedarf zusätzliche Felder in die Hierarchie. Außerdem können Sie Felder in der Hierarchie per Drag-and-drop neu anordnen, indem Sie sie an eine neue Position ziehen.
    
    ![Erstellen Sie Hierarchien im Datenbereich.](/tableau/current/de-de/public/desktop/de-de/Img/hierarchies1.gif)
    
    ## Durchführen von Drillups und Drilldowns in einer Hierarchie
    
    Wenn Sie ein Feld aus einer Hierarchie zur Visualisierung hinzufügen, können Sie schnell Drillups bzw. Drilldowns in der Hierarchie durchführen, um die Detailgenauigkeit zu erhöhen oder zu verringern.
    
    So können Sie in einer Hierarchie in Tableau Desktop oder in der Webdokumenterstellung Drillups und Drilldowns durchführen:
    
    - Klicken Sie in der Visualisierung auf die Symbole **+** oder **\-** im Hierarchiefeld.
        
        ![Erstellen Sie eine Hierarchie im Spalten-Container.](/tableau/current/de-de/public/desktop/de-de/Img/hierarchy1.gif)
        
        Wenn Sie die Visualisierung im Web bearbeiten oder anzeigen, können Sie auf das Symbol **+** oder **\-** neben einer Feldbeschriftung klicken.
        
        ![Erstellen Sie in der Visualisierung eine Hierarchie.](/tableau/current/de-de/public/desktop/de-de/Img/hierarchy2.gif)
    
    ## Entfernen einer Hierarchie
    
    So entfernen Sie eine Hierarchie:
    
    - Klicken Sie im Bereich **Daten** mit der rechten Maustaste (bzw. klicken Sie bei Mac-Computern bei gedrückter Strg-Taste) auf die Hierarchie und wählen Sie die Option Hierarchie entfernen aus.
        
        Die Felder in der Hierarchie werden aus der Hierarchie entfernt und die Hierarchie wird nicht mehr im Bereich "Daten" angezeigt.