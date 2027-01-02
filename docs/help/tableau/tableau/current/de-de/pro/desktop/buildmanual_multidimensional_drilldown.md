---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f72d37e544d008a3895bc87d693d2082ecbfe934526c1d83e79e0b537a61b02
title: Durchführen von Drilldowns und Drillups in Cube-Datenquellenhierarchien
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/buildmanual_multidimensional_drilldown.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/buildmanual_multidimensional_drilldown.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 53b801b8affc9d893608aae9387612847c66e3641c0f2f24bde83c53e100b03f
description: Drill up and down through cube data source hierarchies to navigate levels of detail.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Durchführen von Drilldowns und Drillups in Cube-Datenquellenhierarchien

**Hinweis**: Das Folgende gilt nur für bestimmte mehrdimensionale Datenquellen.

Mehrdimensionale (Cube-)Datenquellen enthalten Hierarchien. Ein Drilldown bzw. Drillup ist für die Navigation in Hierarchien äußerst hilfreich. Wenn Sie beispielsweise die Gesamtumsätze für verschiedene Jahre analysieren, können Sie einen Drilldown durchführen und so die Monatsumsätze innerhalb der einzelnen Jahre anzeigen. Gleichermaßen können Sie bei der Analyse der Gesamtumsätze aller Monate einen Drillup durchführen und so die Umsätze für die einzelnen Jahre anzeigen.

## Hierarchien in Cube-Datenquellen

**Wenn Sie mit Cube-Datenquellen verbunden sind, können Sie in Tableau keine Hierarchien erstellen oder anpassen.** Hierarchien müssen im Cube erstellt werden, **bevor** Sie in Tableau eine Verbindung mit ihnen erstellen.

Hierarchien werden im Datenbereich mit dem folgenden Symbol angezeigt: ![cube\_hierarchy1.png](/tableau/current/de-de/pro/desktop/de-de/Img/cube_hierarchy1.png)

Nachstehend sehen Sie ein Beispiel einer Hierarchie:

![Erweiterte Hierarchie der Produktkategorien mit Produktkategorien, Unterkategorien und Produktnamen.](/tableau/current/de-de/pro/desktop/de-de/Img/cube_hierarchy2.1.png)

**Hinweis**: Sie können in den Feldern, die Teil einer Hierarchie sind, einen Drillup- oder Drilldown-Vorgang ausführen.

## Drillup- und Drilldown für **alle** Dimensionselemente in einer Hierarchie

So führen Sie für alle Dimensionselemente in einer Hierarchie einen Drillup- oder Drilldown-Vorgang aus:

- Klicken Sie im Container "Spalten" oder "Zeilen" oder auf der Karte "Markierungen" auf das Pluszeichen (+) eines Feldes, um einen Drilldown-Vorgang auszuführen, oder klicken Sie auf das Minuszeichen (-), um einen Drillup-Vorgang auszuführen.
    
    ![ Führen Sie für alle Dimensionselemente in einer Hierarchie einen Drillup- oder Drilldown-Vorgang aus.](/tableau/current/de-de/pro/desktop/de-de/Img/cube_hierarchy5.gif)

## Drillup und Drilldown für **einzelne** Dimensionselemente in einer Hierarchie

So führen Sie für einzelne Dimensionselemente in einer Hierarchie einen Drillup- oder Drilldown-Vorgang aus:

- Klicken Sie mit der rechten Maustaste auf eine Tabellenüberschrift und wählen Sie Drilldown oder Drillup aus.
    
    ![Führen Sie für einzelne Dimensionselemente in einer Hierarchie einen Drillup- oder Drilldown-Vorgang aus.](/tableau/current/de-de/pro/desktop/de-de/Img/cube_hierarchy6.gif)
    
    Dies wird häufig als selektiver Drilldown bezeichnet, da Sie nur die für Sie interessanten Elemente anzeigen und nicht alle Elemente einer bestimmten Ebene.
    
    Nachstehend wird beispielsweise der Unterschied zwischen einem Drilldown-Vorgang für alle Dimensionselemente und einem Drilldown-Vorgang für einzelne Dimensionselemente veranschaulicht.
    
    **Einzelnes Dimensionselement: Fahrräder**
    
    ![Eine Tabelle mit den Umsatzbeträgen, unterteilt nach Produktkategorien und Unterkategorien.](/tableau/current/de-de/pro/desktop/de-de/Img/cube_hierarchy3.png)
    
    **Alle Dimensionselemente**
    
    ![Eine Tabelle mit den Umsatzbeträgen, unterteilt nach Produktunterkategorien.](/tableau/current/de-de/pro/desktop/de-de/Img/cube_hierarchy4.png)

Ein selektiver Drilldown eignet sich für Datenquellen mit ungleichmäßiger Hierarchie (asymmetrisches Layout). Zudem ist er hilfreich, wenn Sie ausschließlich die untergeordneten Elemente eines bestimmten Elements anzeigen möchten.

**Hinweis**: Drilldown- bzw. Drillup-Vorgänge führen zum Filtern der Daten.