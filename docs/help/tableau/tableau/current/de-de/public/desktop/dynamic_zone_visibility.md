---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 62df70c6700936a6b004583655742cb13a68efb1c50c8086cebf8e4f405dc912
title: Verwenden von dynamischer Zonensichtbarkeit
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/dynamic_zone_visibility.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/dynamic_zone_visibility.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8706763a562a1ba548895fa82243b69fb30e6754d14680225eeb0a9962379c31
description: Use Dynamic Zone Visibility to show or hide dashboard zones based on a field or parameter value.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Verwenden von dynamischer Zonensichtbarkeit

Der Platz in Dashboards ist wertvoll, insbesondere wenn Sie schrittweise Erkenntnisse über Daten einblenden möchten. Mit dynamischer Zonensichtbarkeit können Sie einzelne Zonen (gekachelte oder frei schwebende Dashboard-Elemente) je nach dem Wert eines Feldes oder Parameters ein- oder ausblenden. Während Sie mit dem Dashboard interagieren, tauchen Zonen in dem Dashboard auf oder verschwinden wieder. Das Ergebnis ist ein dynamisches Dashboard, ohne dass Sie Abstriche bei dem von Ihnen gewünschten Layout machen müssen.

Auch wenn Sie [Objekte durch Klick auf eine Schaltfläche im Dashboard ein- oder ausblenden](https://help.tableau.com/current/pro/desktop/de-de/dashboards_create.htm#Show) können, bietet dynamische Zonensichtbarkeit ihnen die Möglichkeit, Objekte automatisch ein- oder ausblenden zu lassen. Das ist ideal für Dashboards, die von unterschiedlichen Benutzergruppen verwendet werden. So können Sie beispielsweise möchten, dass unterschiedlichen Benutzergruppen unterschiedliche Zonen im Dashboard angezeigt werden.

Und Sie können dynamische Zonensichtbarkeit mit [Parameteraktionen](https://help.tableau.com/current/pro/desktop/de-de/actions_parameters.htm) verwenden. Wenn zum Beispiel ein Benutzer auf eine Markierung in einer Visualisierung klickt, wird eine zuvor ausgeblendete Zone sichtbar. Das ist ideal für komplexe Dashboards, da Sie auf diese Weise auswählen können, wann tiefere Ebenen mit Daten eingeblendet werden sollen.

## Unterstützte Feldtypen

Um für dynamische Zonensichtbarkeit verwendet werden zu können, muss ein Feld oder Parameter Folgendes sein:

- Boolescher Wert.
- Einzelner Wert.
- Unabhängig von der Visualisierung sein, d.h. das Feld gibt einen konstanten Wert unabhängig von der Visualisierung zurück (z. B. eine Berechnung mit fester Detailgenauigkeit).

## Konfigurieren einer dynamischen Dashboard-Zone

Das folgende Beispiel hat zwei Blätter, die [Superstore-Daten](https://help.tableau.com/current/guides/get-started-tutorial/de-de/get-started-tutorial-connect.htm) verwenden: das erste Blatt enthält ein Balkendiagramm mit Umsatz nach Kategorie, und das zweite Blatt enthält ein Balkendiagramm mit Umsatz nach Unterkategorie. Aufgrund des Einsatzes von dynamischer Zonensichtbarkeit ist das zweite Blatt nur dann sichtbar, nachdem auf eine Markierung in der Zone "Umsatz nach Kategorie" geklickt wurde. Dieses Beispiel basiert auf einem booleschen berechneten Feld, das als Quellfeld für eine Parameteraktion dient. Damit die Berechnung als Quellfeld für die Parameteraktion verwendet werden kann, muss die Berechnung zu der Karte "Markierungen" hinzugefügt werden.

1. Als erstes müssen Sie auf dem Blatt "Umsatz nach Kategorie" [einen Parameter erstellen](https://help.tableau.com/current/pro/desktop/de-de/parameters_create.htm). In diesem Beispiel muss der Parameter Datentyp auf Boolesch festgelegt werden.
2. Als nächstes müssen Sie auf dem Blatt "Umsatz nach Kategorie" [ein berechnetes Feld erstellen](https://help.tableau.com/current/pro/desktop/de-de/calculations_calculatedfields_formulas.htm). In diesem Beispiel wird die folgende Berechnung verwendet: `True`
3. Ziehen Sie die Berechnung, die Sie erstellt haben, aus dem Blatt "Umsatz nach Kategorie" zu Details auf der Karte "Markierungen".
4. Erstellen Sie ein Dashboard.
5. Ziehen Sie das Blatt, das immer sichtbar sein soll, auf Ihr Dashboard. Im vorliegenden Beispiel möchten wir, dass "Umsatz nach Kategorie" sichtbar sein soll.
6. Klicken Sie in Ihrem Dashboard auf die Zone (das Dashboard-Objekt) "Umsatz nach Kategorie". Als nächstes [erstellen Sie eine Parameteraktion](https://help.tableau.com/current/pro/desktop/de-de/actions_parameters.htm) über das Menü "Arbeitsblatt" auf Ihrem Dashboard. In diesem Beispiel wird die folgende Aktion vom Typ Parameter ändern verwendet:  
    Das Quellblatt wird so festgelegt, dass es das von Ihnen erstellte Dashboard und das Blatt "Umsatz nach Kategorie" verwendet.  
    Der Zielparameter ist der Parameter, den Sie erstellt haben.  
    Das Quellfeld ist die Berechnung, die Sie erstellt haben.  
    ![Bild mit einer Parameteraktion, die wie in dem oben aufgeführten Text konfiguriert wurde](/tableau/current/de-de/public/desktop/de-de/Img/dynamic_zone_action.png)
7. Ziehen Sie das Arbeitsblatt "Umsatz nach Unterkategorie" auf Ihr Dashboard.
8. Klicken Sie auf die Zone "Umsatz nach Kategorie". Klicken Sie auf den Dropdown-Pfeil in der Ecke rechts oben und wählen Sie Als Filter verwenden aus.
9. Klicken Sie auf die Zone "Umsatz nach Unterkategorie" und klicken Sie dann auf die Registerkarte Layout.
10. Aktivieren Sie das Kästchen neben Sichtbarkeit mithilfe eines Wertes steuern.
11. Wählen Sie in dem Dropdown-Element den Parameter aus, den Sie erstellt haben, um die Zonensichtbarkeit zu steuern.

**Hinweis:** Wenn die Option zum Steuern der Sichtbarkeit mithilfe eines Wertes nicht das Feld enthält, das Sie verwenden möchten, müssen Sie sich vergewissern, dass das Feld von einem unterstützten Feldtyp ist.

![Das Kästchen "Sichtbarkeit mithilfe eines Wertes steuern" ist aktiviert, und ein Parameter namens "Zone mit Parameter ausblenden" ist ausgewählt](/tableau/current/de-de/public/desktop/de-de/Img/dynamic_zone_visibility.png)

Wenn Sie nun auf eine Kategoriemarkierung in der Zone "Umsatz nach Kategorie" klicken, wird die Zone "Umsatz nach Unterkategorie" in Ihrem Dashboard eingeblendet.

![Eine Animation die zeigt, wenn auf eine Markierung in einem Dashboard geklickt wird, erscheint dank dynamischer Zonensichtbarkeit ein anderes Diagramm](/tableau/current/de-de/public/desktop/de-de/Img/dynamic_zone_demo.gif)

## Einschränkungen und Grenzfälle

Sichtbarkeit dynamischer Zonen funktioniert nicht, wenn das Arbeitsblatt in [Storys](https://help.tableau.com/current/pro/desktop/de-de/stories.htm) verwendet wird (einer Folge von Visualisierungen, die zusammenarbeiten, um Informationen zu vermitteln).