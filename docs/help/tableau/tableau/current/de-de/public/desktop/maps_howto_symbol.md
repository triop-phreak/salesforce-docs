---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1078f12237e5d6f8afdcb9ed2c1fd304ddc09a35312a046cc820f30042146021
title: Erstellen von Karten mit Mengenwerten in Tableau
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/maps_howto_symbol.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/maps_howto_symbol.htm
source_site: help.tableau.com
content_type: documentation
content_hash: da8117182aee111c07c9abaed06c96db118f7db094f092e95e0033b71b811937
description: Create proportional symbol maps that show quantitative values for locations.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen von Karten mit Mengenwerten in Tableau

Sie können in Tableau Desktop Karten erstellen, die quantitative Werte anzeigen. Diese Kartentypen werden als proportionale Symbolkarten bezeichnet.

Karten mit proportionalen Symbolen sind eine großartige Möglichkeit zur Anzeige quantitativer Daten für verschiedene Orte. Sie können ein oder zwei Mengenwerte pro Standort beinhalten (dabei ist ein Wert mit der Größe codiert, während der andere Wert ggf. mit einer Farbe codiert ist). Beispielsweise können Sie die zwischen 1981 und 2014 aufgezeichneten Erdbeben weltweit nach ihrer Magnitude darstellen. Um weitere visuelle Details hinzuzufügen, können Sie die Datenpunkte nach Größe auch farblich gestalten.

![Eine Karte, die Epizentren von Erdbeben und Plattengrenzen anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/maps_symbol6.png)

In diesem Thema wird die Erstellung einer Karte mit proportionalen Symbolen mithilfe eines Beispiels veranschaulicht. Folgen Sie dem Beispiel, um zu erfahren, wie Sie die Datenquelle einrichten und die Ansicht für eine Karte mit proportionalen Symbolen erstellen.

## Ihre Datenquelle

Zum Erstellen einer Karte mit proportionalen Symbolen sollte Ihre Datenquelle die folgenden Informationstypen enthalten:

- quantitative Werte
- Breitengrad- und Längengradkoordinaten oder Ortsnamen (falls von Tableau erkannt)

Außerdem wird empfohlen, dass Ihre Daten eine große Bandbreite verschiedener Werte enthalten, andernfalls werden in der Ansicht Symbole mit etwa der gleichen Größe angezeigt.

Die folgende Tabelle ist ein Ausschnitt aus der Erdbebendatenquelle, die in der [Arbeitsmappe zum Erstellen von Karten mit proportionalen Symbolen in Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateProportionalSymbolMapsinTableauExampleWorkbook/Map) auf Tableau Public enthalten ist. Sie enthält Spalten für die Magnitude des Erdbebens, die Zehnerpotenz der Magnitude sowie Spalten für Breiten- und Längengradwerte. Sie enthält auch eine Spalte für das Datum und die ID des Erdbebens aus Gründen der Klarheit und Organisation.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Earthquake Date Time</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ID</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Magnitude</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Magnitude^10</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Breitengrad</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Längengrad</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/1/73</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">centennial19730101114235</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6,00000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">17.488.747,04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-35,570</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-15,427</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/2/73</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730102005320300_66</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5,50000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">25.329.516,21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-9,854</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">117,427</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/3/73</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730103022942800_33</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4,80000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6.492.506,21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1,548</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">126,305</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/4/73</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730104003142000_33</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4,50000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3.405.062,89</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41,305</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-29,272</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/5/73</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730105003948200_36</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4,70000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5.259.913,22</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">0,683</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-80,018</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">1/6/73</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">pde19730106061852300_83</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">4,90000</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7.979.226,63</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">-22,354</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-69,310</td></tr></tbody></table>

## Einfache Blöcke zum Erstellen von Karten:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Container "Spalten"</b>:</td><td><i>Längengrad</i> (fortlaufende Kennzahl, geografische Rolle für Längengrad zugewiesen)</td></tr><tr><td><b>Container "Zeilen"</b>:</td><td><i>Breitengrad</i> (fortlaufende Kennzahl, geografische Rolle für Breitengrad zugewiesen)</td></tr><tr><td><b>Detail</b>:</td><td>Ein oder mehrere Dimensionsfelder</td></tr><tr><td><b>Größe</b>:</td><td>Ein Kennzahlenfeld (aggregiert)</td></tr><tr><td><b>Markierungstyp</b>:</td><td><i>Automatisch</i></td></tr></tbody></table>

## Erstellen der Kartenansicht

Um dieses Beispiel nachzuverfolgen, laden Sie die [Beispielarbeitsmappe zum Erstellen von Karten mit proportionalen Symbolen in Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateProportionalSymbolMapsinTableauExampleWorkbook/Map) von Tableau Public herunter und öffnen Sie sie in Tableau Desktop.

1. Öffnen Sie ein neues Arbeitsblatt.
2. Doppelklicken Sie im Bereich "Daten" auf **Breitengrad** und auf **Längengrad**.
    
    Das Breitengradfeld wird dem Container "Rows" (Zeilen) und das Längengradfeld dem Container "Columns" (Spalten) hinzugefügt. Eine Kartenansicht mit einem Datenpunkt wird erstellt.
3. Ziehen Sie den Wert **ID** aus dem Bereich "Daten" in den Bereich Karte auf der Karte "Markierungen". Wenn ein Warndialogfeld angezeigt wird, klicken Sie auf Alle Elemente hinzufügen.
    
    Eine niedrigere Detailgenauigkeitsebene wird der Ansicht hinzugefügt.
    
    ![Eine Weltkarte, auf der die Standorte von Erdbeben angezeigt werden.](/tableau/current/de-de/public/desktop/de-de/Img/maps_symbol1.png)
4. Ziehen Sie im Datenbereich **Magnitude^10** auf der Karte "Markierungen" auf Größe.
    
    Beachten Sie dass das Feld "Magnitude^10" für die Größe verwendet wird und nicht das Feld "Magnitude". Der Grund ist, dass "Magnitude^10" einen breiteren Wertebereich enthält, sodass die Unterschiede zwischen den Werten deutlich zu erkennen sind.
    
    ![Eine Punktkarte der Vereinigten Staaten.](/tableau/current/de-de/public/desktop/de-de/Img/maps_symbol4.png)
    
    Jetzt haben Sie eine Karte mit proportionalen Symbolen erstellt. Die größeren Datenpunkte entsprechen Erdbeben mit größeren Magnituden und die kleineren Datenpunkte Erdbeben mit kleineren Magnituden.
    
    In den meisten Fällen ist dies ausreichend, um quantitative Werte für einzelne Orte zu zeigen. In diesem Fall sind aufgrund der vielen Datenpunkte in der Ansicht jedoch mehr visuelle Details erforderlich, damit Sie zwischen den Erdbebenstärken unterscheiden und Trends ausmachen können.
5. Ziehen Sie den Wert **Magnitude** aus dem Datenbereich in den Bereich Farbe auf der Karte "Markierungen".
6. Klicken Sie auf der Karte "Markierungen" auf Farbe \> Farben bearbeiten.
7. Gehen Sie im Dialogfeld "Farben bearbeiten" wie folgt vor:

- Klicken Sie in der Dropdown-Liste "Farbe" auf die Palette Orange-Blau auseinanderlaufend.
- Wählen Sie Abgestufte Farbe aus, und geben Sie dann 8 ein.
    
    Dadurch werden acht Farben erstellt: vier Orange- und vier Blauschattierungen.
- Wählen Sie Umgekehrt aus.
    
    Dadurch wird die Palette so umgekehrt, dass orange eine höhere Stärke darstellt als blau.
- Klicken Sie auf Erweitert, wählen Sie Center aus, und geben Sie dann **7** ein.
    
    Dadurch wird die Farbpalette umgeschaltet und sichergestellt, dass Erdbeben mit der Stärke von über 7,0 in Orange angezeigt werden, während Erdbeben unter einer Stärke von 7,0 in Blau angezeigt werden.
- Klicken Sie auf OK.

9. Klicken Sie auf der Karte "Markierungen" erneut auf Farbe, und führen Sie die folgenden Aktionen aus:

- Geben Sie für die **Opazität** den Wert **70 %** ein.
- Klicken Sie unter "Effekte" auf das Dropdown-Menü **Rahmen**, und wählen Sie eine dunkelblaue Rahmenfarbe aus.

Die Kartenansicht wird mit neuen Farben aktualisiert. Die dunkelorangen Datenpunkte stellen Erdbeben mit höheren Stärken dar. Die dunkelblauen Datenpunkte stellen demgegenüber Erdbeben mit niedrigeren Stärken dar. Die Deckkraft der Markierungen liegt bei 70 %. So können Sie sehen, wo sich die Datenpunkte überschneiden.

![Eine Weltkarte mit Markierungen in Größe und Farbe zur Darstellung der Stärke von Erdbeben.](/tableau/current/de-de/public/desktop/de-de/Img/maps_symbol2.png)

13. Klicken Sie auf der Karte "Markierungen" mit der rechten Maustaste auf das Feld **ID**, und wählen Sie Sortieren aus.
14. Führen Sie im Dialogfeld "Sortieren" Folgendes aus:

- Wählen Sie für "Sortieren nach" die Option Feld aus, klicken Sie in die Dropdown-Liste und wählen Sie **Magnitude** aus.
- Wählen Sie für die Sortierreihenfolge die Option Absteigend aus.
- Klicken Sie auf OK.

Dadurch werden die Datenpunkte in der Ansicht sortiert, damit die höheren Stärken oben angezeigt werden.

Ihre proportionale Symbolkarte ist nun vollständig.

![Eine Weltkarte mit Markierungen in Größe und Farbe zur Darstellung der Stärke von Erdbeben.](/tableau/current/de-de/public/desktop/de-de/Img/maps_symbol3.png)

## Punktposition und Attributbedeutung

Es ist wichtig, darauf hinzuweisen, dass Symbole auf einer Karte beim Darstellen einer tatsächlichen Grundfläche manchmal falsch interpretiert werden können. Wenn Sie beispielsweise über eine Kartenansicht verfügen, in der die Auswirkung der Krater auf die Erde über Nordamerika hinweg dargestellt und die Größe jedes Symbols nach dem Durchmesser (in Kilometern) des Auswirkungsbereichs angepasst wird, sieht die Kartenansicht möglicherweise wie folgt aus:

![Eine Punktkarte der Vereinigten Staaten mit nach Größe codierten Markierungen.](/tableau/current/de-de/public/desktop/de-de/Img/maps_symbol5.png)

In diesem speziellen Fall könnte es sehr einfach passieren, die Größe dieser Datenpunkte als die Darstellung der tatsächlichen Grundfläche der Krater zu interpretieren. Ihre Zielgruppe könnte annehmen, dass der größte Teil des südwestlichen Montana, eines US-Bundesstaates, durch einen Krater zerstört wurde, was nicht korrekt ist. In Wirklichkeit handelte es sich beim Krater in Montana einfach um einen der größeren Krater in der Datenquelle, der größentechnisch entsprechend dargestellt wurde.

Um Fehlinterpretationen zu vermeiden, könnte es hilfreich sein, Anmerkungen oder Erklärungen zu den tatsächlichen Größenangaben beizufügen. Auch wenn es augenscheinlich ist.

## Siehe auch:

[Konzepte der Kartenerstellung in Tableau](https://help.tableau.com/current/public/desktop/de-de/maps_build.htm)

[Zuweisen geografischer Rollen](https://help.tableau.com/current/public/desktop/de-de/maps_geographicroles.htm)