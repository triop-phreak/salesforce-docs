---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6e47950a9859a97bf5168d8952673607cbf88b3b7ed76eaeeed3be342a586d0e
title: Verfeinern Ihres Dashboards
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/dashboards_refine.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/dashboards_refine.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 47cfe6b4961a700e7bf5b8a0200326fe93a9904dbe16bf5c383356544271f832
description: Refine a dashboard by checking placement, label readability, sizing, and image display.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Verfeinern Ihres Dashboards

Nach der Erstellung und Gestaltung des Layouts Ihres Dashboards sollten Sie sich einen Moment Zeit nehmen, um es zu bewerten.In diesem Thema sind einige Bereiche aufgeführt, die Sie prüfen und verfeinern können.

## Ist alles an der richtigen Stelle?

### Bestätigen der Platzierung

Vergewissern Sie sich, dass die Ansicht mit Ihren wichtigsten Erkenntnissen oder der Hauptfrage die obere linke Ecke Ihres Dashboards einnimmt.In Ihren Ansichten sollten sich die wichtigsten Daten auf der X- oder Y-Achse befinden und die weniger wichtigen Daten unter "Farbe", "Größe" oder "Form".

![Pfeil, der zeigt, wie eine Navigation zu einem Dashboard hinzugefügt wird.](/tableau/current/de-de/public/desktop/de-de/Img/dashboard_placement.png)

### Prüfen Sie die Ausrichtung der Beschriftung und Lesbarkeit.

Wichtige Beschriftungen sollten horizontal angelegt sein, damit sie leicht zu lesen sind.

![Zwei Balkendiagramme zeigen dieselben Daten zur Fahrgastzahl an verschiedenen Haltestellen, wobei auf einem Diagramm die vertikale Achse beschriftet ist und auf dem anderen die horizontale Achse.](/tableau/current/de-de/public/desktop/de-de/Img/label_swap.png)

## Überprüfen der Größe und des Layouts

### Testen Sie Ihre Arbeit, und passen Sie die Größe an.

Es hat sich bewährt, Ihr Dashboard nach Fertigstellung zu testen, um zu prüfen, welche Erfahrungen Ihre Benutzer damit machen.Verwenden Sie beispielsweise den Tableau Reader auf einem Laptop zur Anzeige Ihres Dashboards? Wird das Dashboard auf Tableau Server veröffentlicht? Oder wird es in eine Webanwendung eingebunden und auf einem Tablet angezeigt?

Nachdem Sie Ihr Dashboard getestet haben, gibt es unter Umständen Änderungen, die Sie vornehmen möchten, wie beispielsweise an der Größe oder in welcher Weise Elemente normalerweise positioniert sind.

Tableau-Dashboards sind auf eine feste Standardgröße festgelegt, die gut auf typischen Desktops funktionieren soll.Wenn Sie Ihr Dashboard jedoch veröffentlichen (im Web, in einem Blog, für eine Präsentation usw.), müssen Sie einige Einschränkungen in Kauf nehmen.

Sie können die Gesamtgröße des Dashboards anhand der Einstellungen unter Größe im Dashboard\-Bereich auf der linken Seite angeben.Wählen Sie aus dem Dropdown-Menü eine neue Größe.

![Ein Menü zur Auswahl einer festen oder relativen Größe.](/tableau/current/de-de/public/desktop/de-de/Img/sizing1.png)

- Automatisch: Die Größe des Dashboards wird automatisch so angepasst, dass es das Anzeigefenster ausfüllt.
- Feste Größe: Die Größe des Dashboards bleibt immer gleich.Wenn das Dashboard größer als das Fenster ist, werden die Steuerelemente für einen Bildlauf eingeblendet.
- Bereich: Das Dashboard wird zwischen der angegebenen minimalen und maximalen Größe skaliert, und es wird je nach Bedarf eine Bildlaufleiste oder ein leerer Bereich angezeigt.

### Anpassen der Bildanzeige (nur Tableau Desktop)

Wenn Sie einem Dashboard ein Bildobjekt hinzufügen, können Sie bestimmen, wie das Bild dargestellt wird. Wählen Sie dazu eine Option im Menü des Bildes aus.Sie können beispielsweise Bild anpassen festlegen, wodurch die Größe des Bildes an das Bildobjekt auf dem Dashboard angepasst wird.

Standardmäßig werden die in einem Dashboard verwendeten Bilder mit hoher Auflösung in Standardauflösung und immer der gleichen Größe angezeigt, unabhängig davon, ob Sie sie auf einem Standard- oder einem Retina-Display betrachten.

Um die Vorteile von Bildern mit hoher Auflösung in Dashboards voll ausnutzen zu können, die auf einem Retina-Display angezeigt werden sollen, können Sie die @2x-Benennungskonvention verwenden:

1. Navigieren Sie auf Ihrem Retina-Display zu dem Bild mit hoher Auflösung.
2. Benennen Sie das Bild mit hoher Auflösung so um, dass der Name den @2x-Modifizierer enthält. Verwenden Sie das Format <Bildname>@2x<Dateierweiterung>.Beispiel: logo@2x.png.
3. Klicken Sie in Ihrer Arbeitsmappe auf ein Bildobjekt, und ziehen Sie es auf das Dashboard.
4. Wählen Sie das soeben anhand der @2x-Benennungskonvention umbenannte Bild aus, wenn Sie dazu aufgefordert werden, und klicken Sie auf Öffnen.

Hinweis: EMF-Bilddateifomate sind nicht mit Tableau Desktop für Mac-Computer kompatible.

### Verwenden Sie einen Layout-Container.

Ein Layout-Container kann für Ihre Benutzer angenehmer sein, da er dabei hilft, Dashboard-Objekte neu zu positionieren und deren Größe anzupassen, wenn eine Ansicht eine andere filtert.

Im folgenden Bild sehen Sie das Verhalten eines Dashboards, wenn zwei Ansichten in einem vertikalen Layout-Rahmen platziert werden, bzw. das Verhalten, wenn sie in keinem Layout-Rahmen platziert werden.Achten Sie darauf, wie in einem Dashboard mit Layout-Container die Ansichten vertikal angepasst werden, wenn verschiedene Filter angewendet werden.

![Tableau-Dashboard mit und ohne Layout-Container.](/tableau/current/de-de/public/desktop/de-de/Img/layout_container2_with.gif)  
Klicken Sie zur erneuten Wiedergabe auf das Bild.

So fügen Sie einen Layout-Rahmen hinzu

1. Ziehen Sie einen horizontalen oder vertikalen Layout-Rahmen auf das Dashboard.
    
    ![Abschnitt „Objekte“ des Dashboard-Bereichs mit hervorgehobenen horizontalen und vertikalen Optionen.](/tableau/current/de-de/public/desktop/de-de/Img/layout_container1.png)
2. Fügen Sie dem Layout-Rahmen Blätter und Objekte hinzu.Wenn Sie Objekte mit der Maus auf den Layout-Rahmen bewegen, zeigt ein blauer Rahmen an, dass das Objekt dem Fluss im Layout-Rahmen hinzugefügt wird.
    
    ![In einer Visualisierung auf einen Layout-Container gezogene Objekte.](/tableau/current/de-de/public/desktop/de-de/Img/layout_container2.png)
3. Zur gleichmäßigen Positionierung der Elemente wählen Sie Gleichmäßig verteilen aus dem Kontextmenü des Layout-Rahmens aus:
    
    ![Ein Kontextmenü eines Dashboard-Containers mit der Option zur gleichmäßigen Verteilung der Hervorhebung.](/tableau/current/de-de/public/desktop/de-de/Img/dashboards_layout_container_evendistr.png)
    
    Der Befehl Gleichmäßig verteilen ist nur für Layout-Rahmen verfügbar, die Sie einem Dashboard explizit hinzugefügt haben.Er ist nicht für Layout-Rahmen verfügbar, die automatisch beim Hinzufügen von Elementen hinzugefügt wurden.

### Gewinnen Sie mehr Raum mit einem unverankerten Layout.

Tableau verwendet standardmäßig ein gekacheltes Layout in Dashboards. Dadurch werden die Ansichten, Legenden und Objekte in einem Raster auf einer Ebene nebeneinander angeordnet, ähnlich einem gefliesten Boden.

![Streudiagramm mit gekachelter Legende.](/tableau/current/de-de/public/desktop/de-de/Img/layout_container_float1.png)

Wenn Elemente überlappen sollen, können Sie stattdessen für eines oder mehrere Elemente das Layout Unverankert verwenden:

![Kontextmenü für ein Element in einer Visualisierung mit ausgewählter Option „Unverankert“.](/tableau/current/de-de/public/desktop/de-de/Img/layout_container_float2.png)

![Kontextmenü für eine Legende in einem Streudiagramm, erweitert mit ausgewählter Option „Unverankert“.](/tableau/current/de-de/public/desktop/de-de/Img/layout_container_float2_web.png)

Legenden können manchmal unverankert über andere Elemente gelegt werden, anstatt nebeneinander zu bleiben.

![Streudiagramm mit unverankerter (schwebender) Legende.](/tableau/current/de-de/public/desktop/de-de/Img/layout_container_float3.png)

Weitere Informationen finden Sie unter [Festlegen der Größe und des Layouts Ihres Dashboards](https://help.tableau.com/current/public/desktop/de-de/dashboards_organize_floatingandtiled.htm).

Nur Tableau Desktop: Wenn Sie Geräte-Layouts für ein Dashboard erstellen, verwenden Sie ein Layout Nebeneinander.Dieses bietet Ihnen die größte Kontrolle über die Positionierung der angezeigten Objekte.Die einzelnen Schritte finden Sie unter [Erstellen von Dashboard-Layouts für unterschiedliche Gerätetypen](https://help.tableau.com/current/public/desktop/de-de/dashboards_dsd_create.htm).

## Hervorheben der wichtigsten Informationen

### Zeigen Sie nur das, was Ihre Benutzer benötigen.

Legenden, Titel, Bildunterschriften und Filter können für Ihre Benutzer hilfreich sein.Stellen Sie sicher, dass Sie Ihren Benutzern nur das geben, was sie benötigen.

So ändern Sie die Anzeige für Ihre Benutzer:

1. Wählen Sie im Dashboard eine Ansicht aus.
2. Klicken Sie auf das Dropdown-Menü in der oberen rechten Ecke der ausgewählten Ansicht, und wählen Sie die anzuzeigenden Elemente aus.Sie können z. B. den Titel, die Überschrift, Legenden und verschiedene Filter einblenden.
    
    ![Ein Dropdown-Menü mit Optionen zum Anzeigen verschiedener Elemente auf einer Karte, einschließlich Titel, Beschriftung und Legende.](/tableau/current/de-de/public/desktop/de-de/Img/organizing1.png)
    
    Alternativ können Sie mit der rechten Maustaste auf ein Element im Abschnitt Layout des Bereichs Dashboard klicken, um auf all dieselben Befehle zuzugreifen.
    
    ![Ein Dropdown-Menü mit Optionen für Blätter, Titel, Beschriftungen, Legenden, Filter, Textmarker, Parameter, Seitensteuerelemente, Symbolleisten und die Verwendung als Filter.](/tableau/current/de-de/public/desktop/de-de/Img/organizing4.png)

**Hinweis:** Filter sind nur für die Felder verfügbar, die in der Originalansicht verwendet werden.

### Entfernen Sie unübersichtliche Elemente.

Im Allgemeinen sollten Sie versuchen, in einem einzelnen Dashboard höchstens zwei Farbpaletten zu verwenden. Idealerweise sollte es nur eine Palette sein, wenn Ihre Daten quantitativ sind.Entfernen Sie überflüssige Texte, Zeilen oder Schattierungen, die Ihren Benutzern keine brauchbaren Informationen liefern.Vergewissern Sie sich, dass angegebene Legenden auch wirklich benötigt werden. Denken Sie daran, die endgültige, veröffentlichte Größe Ihres Dashboards zu berücksichtigen.

![Eine überladene Visualisierung.](/tableau/current/de-de/public/desktop/de-de/Img/declutter.gif)  
Klicken Sie zur erneuten Wiedergabe auf das Bild.