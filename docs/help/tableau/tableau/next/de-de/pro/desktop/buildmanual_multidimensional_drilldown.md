---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 66cdb6e508567322fb854b1a166c7948e291efe6b2c835f1f65a0e5c7efb5622
title: Durchführen von Drilldowns und Drillups in Cube-Datenquellenhierarchien
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/pro/desktop/buildmanual_multidimensional_drilldown.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/de-de/buildmanual_multidimensional_drilldown.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 94e00d82c4a8aba5466deeac60653a461b97aa726436d9853b07b7923a38b2cf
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

Hierarchien werden im Datenbereich mit dem folgenden Symbol angezeigt: ![cube\_hierarchy1.png](/tableau/next/de-de/pro/desktop/de-de/Img/cube_hierarchy1.png)

Nachstehend sehen Sie ein Beispiel einer Hierarchie:

![Erweiterte Hierarchie der Produktkategorien mit Produktkategorien, Unterkategorien und Produktnamen.](/tableau/next/de-de/pro/desktop/de-de/Img/cube_hierarchy2.1.png)

**Hinweis**: Sie können in den Feldern, die Teil einer Hierarchie sind, einen Drillup- oder Drilldown-Vorgang ausführen.

## Drillup- und Drilldown für **alle** Dimensionselemente in einer Hierarchie

So führen Sie für alle Dimensionselemente in einer Hierarchie einen Drillup- oder Drilldown-Vorgang aus:

- Klicken Sie im Container "Spalten" oder "Zeilen" oder auf der Karte "Markierungen" auf das Pluszeichen (+) eines Feldes, um einen Drilldown-Vorgang auszuführen, oder klicken Sie auf das Minuszeichen (-), um einen Drillup-Vorgang auszuführen.
    
    ![ Führen Sie für alle Dimensionselemente in einer Hierarchie einen Drillup- oder Drilldown-Vorgang aus.](/tableau/next/de-de/pro/desktop/de-de/Img/cube_hierarchy5.gif)

## Drillup und Drilldown für **einzelne** Dimensionselemente in einer Hierarchie

So führen Sie für einzelne Dimensionselemente in einer Hierarchie einen Drillup- oder Drilldown-Vorgang aus:

- Klicken Sie mit der rechten Maustaste auf eine Tabellenüberschrift und wählen Sie Drilldown oder Drillup aus.
    
    ![Führen Sie für einzelne Dimensionselemente in einer Hierarchie einen Drillup- oder Drilldown-Vorgang aus.](/tableau/next/de-de/pro/desktop/de-de/Img/cube_hierarchy6.gif)
    
    Dies wird häufig als selektiver Drilldown bezeichnet, da Sie nur die für Sie interessanten Elemente anzeigen und nicht alle Elemente einer bestimmten Ebene.
    
    Nachstehend wird beispielsweise der Unterschied zwischen einem Drilldown-Vorgang für alle Dimensionselemente und einem Drilldown-Vorgang für einzelne Dimensionselemente veranschaulicht.
    
    **Einzelnes Dimensionselement: Fahrräder**
    
    ![Eine Tabelle mit den Umsatzbeträgen, unterteilt nach Produktkategorien und Unterkategorien.](/tableau/next/de-de/pro/desktop/de-de/Img/cube_hierarchy3.png)
    
    **Alle Dimensionselemente**
    
    ![Eine Tabelle mit den Umsatzbeträgen, unterteilt nach Produktunterkategorien.](/tableau/next/de-de/pro/desktop/de-de/Img/cube_hierarchy4.png)

Ein selektiver Drilldown eignet sich für Datenquellen mit ungleichmäßiger Hierarchie (asymmetrisches Layout). Zudem ist er hilfreich, wenn Sie ausschließlich die untergeordneten Elemente eines bestimmten Elements anzeigen möchten.

**Hinweis**: Drilldown- bzw. Drillup-Vorgänge führen zum Filtern der Daten.