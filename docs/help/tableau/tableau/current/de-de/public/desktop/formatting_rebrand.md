---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d7962f5a1335d8d02f1a3bc02511d5fd45d01aa13fa0c46b649c81aac4286649
title: Vornehmen eines Markenwechsels für ein Dashboard
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/formatting_rebrand.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/formatting_rebrand.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7ebcfe4dd9ad65be3d60d1f6cc7c9bfc98c4a001e0558a22da3e7be624297198
description: Rebrand a dashboard by changing fonts, mark colors, tooltips, and adding a logo.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Vornehmen eines Markenwechsels für ein Dashboard

In Tableau Desktop sind visuelle Best Practices in den Standardformatierungseinstellungen fest eingebaut, damit Ihre Visualisierung von Anfang an gut aussieht.Unter Umständen möchten Sie die Formatierungseinstellungen für ein Dashboard ändern, beispielsweise um diese an die Marke Ihrer Organisation anzupassen.

In diesem Artikel werden Sie durch einen Markenwechsel für ein Dashboard für eine fiktive Organisation mit dem Namen Citywide Bike Share geleitet.Die Marke umfasst die Farben Türkis, Orange und Grau sowie die Schriftart "Century Gothic".Der Gesamteindruck ist leicht und übersichtlich, und natürlich dreht sich alles um Fahrräder.

<table style="width: 100%;"><tbody><tr><th style="text-align: left;">Vor</th><th style="text-align: left;">Danach</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/formatting_rebrand_before.png" alt="Eine Karte, Balkendiagramme und ein Liniendiagramm veranschaulichen das Verhalten der Bike-Sharing-Kunden in Chicago."></td><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/formatting_rebrand_after.png" alt="Ein Dialogfeld zum Bearbeiten von Haupt- und Nebenmarkierungen."></td></tr></tbody></table>

## Ändern der Schriftarten und Schriftfarbe Ihrer Titel

Schriftarten und Farben sind in der Regel ein wichtiges Element der Marke einer Organisation.Der schnellste Weg, um alle Titel in Ihrem Dashboard schnell und auf einmal zu ändern, besteht darin, sie auf Arbeitsmappenebene zu ändern.Bei einer Arbeitsmappe handelt es sich um den größtmöglichen Rahmen für Formatierungseinstellungen.

1. Klicken Sie auf Formatieren > Arbeitsmappe.
2. Nehmen Sie Ihre Änderungen unter Schriftarten im Bereich Arbeitsmappe formatieren vor.
    
    An dieser Stelle wurde die Schriftart in "Century Gothic" und die Schriftfarbe in "Türkis" geändert.Wir haben uns entschlossen, jeden Titel in der Arbeitsmappe zu ändern. Sie können jedoch auch das Erscheinungsbild einzelner Titel ändern.
    
    ![Eine neu formatierte Karte, Balkendiagramme und ein Liniendiagramm veranschaulichen das Verhalten der Bike-Sharing-Kunden in Chicago.](/tableau/current/de-de/public/desktop/de-de/Img/formatting_rebrand1.png)
    
    Wenn die Schriftart, die Sie verwenden möchten, in Tableau standardmäßig nicht vorhanden ist, können Sie sie hinzufügen.Weitere Informationen finden Sie unter [Verwenden benutzerdefinierter Schriftarten](https://help.tableau.com/current/public/desktop/de-de/formatting_create_custom_fonts.htm).

## Ändern der Markierungsfarben

Markierungen stehen für Daten in einer Ansicht.In diesem Szenario eines Markenwechsels zeigen die Markierungen die Speicherorte der freigegebenen Fahrräder an.Das Ändern der Farben von Markierungen ist eine weitere Möglichkeit, um Ihre Zielgruppe auf die Marke Ihrer Organisation aufmerksam zu machen.Für bestimmte Markierungstypen können Sie auch Halos, d. h. einen farbigen Ring um eine Markierung herum, hinzufügen und formatieren.

1. Gehen Sie zu einer Ansicht in Ihrem Dashboard, und klicken Sie im Kontextmenü der Ansicht auf Gehe zu Blatt.
2. Klicken Sie in der Ansicht auf der Karte Markierungen auf Farbe.
3. Erstellen Sie Ihre neue Farbauswahl.
    
    An dieser Stelle wurden die Markierungen in der Karte "Chicago Ride Share" in Grau mit einem türkisen Halo geändert:
    
    ![Eine neu formatierte Karte, Balkendiagramme und ein Liniendiagramm veranschaulichen das Verhalten der Bike-Sharing-Kunden in Chicago.](/tableau/current/de-de/public/desktop/de-de/Img/formatting_rebrand2.png)
4. Wiederholen Sie die oben beschriebenen Schritte für jede Ansicht in Ihrem Dashboard.

Wenn eine Farbe, die Sie verwenden möchten, nicht verfügbar ist, können Sie Ihre eigene benutzerdefinierte Palette erstellen.Weitere Informationen finden Sie unter [Erstellen von benutzerdefinierten Farbpaletten](https://help.tableau.com/current/public/desktop/de-de/formatting_create_custom_colors.htm).An dieser Stelle wurden beispielsweise die Farben im Diagramm geändert, indem eine benutzerdefinierte abweichende Farbpalette erstellt wurde.

![Eine neu formatierte Karte, Balkendiagramme und ein Liniendiagramm veranschaulichen das Verhalten der Bike-Sharing-Kunden in Chicago und zeigen das Dialogfeld mit den abweichenden Farben.](/tableau/current/de-de/public/desktop/de-de/Img/formatting_rebrand3.png)

Nach nur wenigen Änderungen an den Schriftarten und den Farben für Markierungen nimmt die Markenbildung für das Dashboard bereits Form an.

![Eine neu formatierte Karte, Balkendiagramme und ein Liniendiagramm veranschaulichen das Verhalten der Bike-Sharing-Kunden in Chicago.](/tableau/current/de-de/public/desktop/de-de/Img/formatting_rebrand4.png)

## Anpassen Ihrer QuickInfos

QuickInfos werden angezeigt, wenn Sie mit dem Mauszeiger über eine Markierung fahren.QuickInfos werden standardmäßig für die meisten Ansichten angezeigt.Sie bieten großartige Möglichkeiten, Ihre Marke zu stärken und eine bessere Story zu erzählen.

Im Folgenden wird die alte Standardansicht der Karten-QuickInfos dargestellt:

![Eine neu formatierte Karte und ein Tooltip mit einem anderen angewendeten Farbschema.](/tableau/current/de-de/public/desktop/de-de/Img/formatting_rebrand6.png)

1. Gehen Sie zu den Ansichten des Arbeitsblatts, und klicken Sie auf Arbeitsblatt > QuickInfo.
2. Bestätigen Sie, dass die QuickInfo über die Informationen verfügt, die Sie anzeigen möchten.Sie können Schriftarten, Formulierungen, die Reihenfolge, Ausrichtung und Farbe ändern.
    
    Für dieses Szenario des Markenwechsels wurde die Anzahl an Elementen reduziert, die in der QuickInfo angezeigt werden, damit Benutzer schneller das sehen können, woran sie am meisten interessiert sind. Darüber hinaus wurden ein paar Elemente umformuliert, und die Farbe Orange wurde als kontrastierende, markengeeignete Farbe hinzugefügt:
    
    ![Zwei Dialogfelder „Tooltip bearbeiten“ mit unterschiedlichem Format.](/tableau/current/de-de/public/desktop/de-de/Img/formatting_rebrand5.png)
    
    Im Folgenden wird die neue Ansicht der Karten-QuickInfos dargestellt:
    
    ![Eine neu formatierte Karte und ein Tooltip mit einem anderen angewendeten Farbschema.](/tableau/current/de-de/public/desktop/de-de/Img/formatting_rebrand7.png)

## Hinzufügen eines Bilds oder Logos

Das Hinzufügen Ihrer eigenen Bilder ist eine weitere Möglichkeit, die Marke Ihrer Organisation einer Arbeitsmappe hinzuzufügen.Sie können beispielsweise ein Logo importieren und es oben in Ihrem Dashboard verwenden, anstatt den Standard-Dashboard-Titel anzuzeigen.

Gehen Sie wie folgt vor, um den Titel zu entfernen und ein Bild hinzuzufügen:

1. Unterbinden Sie im Bereich "Dashboard" die Anzeige des Dashboard-Titels, indem Sie in der unteren linken Ecke das Kontrollkästchen Dashboard-Titel anzeigen deaktivieren.
    
    ![Objektbereich mit deaktivierter Option zum Anzeigen des Dashboard-Titels.](/tableau/current/de-de/public/desktop/de-de/Img/formatting_rebrand10.png)
2. Ziehen Sie das Objekt Bild in den Bereich, in dem Ihr Logo angezeigt werden soll.Außerdem ist ggf. das Anpassen oder Entfernen weiterer Dashboard-Objekte erforderlich.
    
    ![Ziehen Sie ein Bild auf ein Dashboard.](/tableau/current/de-de/public/desktop/de-de/Img/formatting_rebrand13.gif)  
    Klicken Sie zur erneuten Wiedergabe auf das Bild.
    
    Im Folgenden wird die finale Arbeitsmappe nach dem Markenwechsel dargestellt:
    
    ![Eine neu formatierte Karte, Balkendiagramme und ein Liniendiagramm veranschaulichen das Verhalten der Bike-Sharing-Kunden in Chicago.](/tableau/current/de-de/public/desktop/de-de/Img/formatting_rebrand14.png)