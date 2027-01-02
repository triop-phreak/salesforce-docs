---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 68587716dfed5c8ec3bf0188d78657278e08637b5c52fae13e58d604c6991291
title: Erstellen von Karten mit Pfaden zwischen Ursprung und Ziel in Tableau
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/maps_howto_origin_destination.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/maps_howto_origin_destination.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 707e274e7b244498d9ee1e256b112ba0379832af665de520db7905df415bdd1e
description: Create spider (origin-destination) maps that show paths between hubs and points.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen von Karten mit Pfaden zwischen Ursprung und Ziel in Tableau

Sie können Karten in Tableau Desktop erstellen, in denen Pfade zwischen Start- und Zielpunkten gezeigt werden. Diese Kartentypen werden als Netzkarten oder Ursprung-Ziel-Karten bezeichnet.

Netzkarten sind hervorragend geeignet, wenn Sie mit zentralen Punkten arbeiten, die mit zahlreichen umgebenden Punkten verbunden sind. Sie bieten eine hervorragende Möglichkeit, den Pfad zwischen einem Ursprungs- und einem oder mehreren Zielorten zu zeigen.

Es gibt viele Möglichkeiten, Netzkarten in Tableau zu erstellen. In diesem Thema wird die Erstellung einer Netzkarte mithilfe von zwei Beispielen veranschaulicht. Folgen Sie den Beispielen in diesem Thema, um zu erfahren, wie Sie Ihre Datenquelle einrichten und die Ansicht für zwei unterschiedliche Netzkarten erstellen.

Andere Beispiele, die Ihren Daten möglicherweise eher entsprechen, finden Sie in den folgenden Arbeitsmappen in Tableau Public:

- [Puget Sound Radio Tower Bandwidth](https://public.tableau.com/shared/Z4WHPB222?:display_count=yes)
- [Recruitment Strategies in the English Premier League](https://public.tableau.com/views/EPLRecruitmentStrategies_10_0/EPLTransferMovement?:embed=y&:display_count=yes)
- [2014 U.S. Flight Departure Delays](https://public.tableau.com/views/OnTimeFlights2014_92/Departures?:embed=y&:display_count=yes)

Hinweis: In den folgenden Beispielen verfügt die Datenquelle über Punkte, die jeweils eine eindeutige Pfad-ID haben und sich jeweils in einer anderen Zeile befinden. Wenn sich Ihre Start- und Zieldaten in derselben Zeile befinden, können Sie die MAKELINE-Funktion verwenden, um eine Linienmarkierung zwischen zwei räumlichen Punkten zu generieren. Informationen dazu finden Sie unter [Erstellen einer Visualisierung mit MAKELINE](https://help.tableau.com/current/public/desktop/de-de/functions_functions_spatial.htm#Create2).

## Beispiel 1: Verkehr an U-Bahn-Stationen in Paris, Frankreich

Gehen Sie dazu wie folgt vor

### Einrichten Ihrer Datenquelle

Zum Erstellen dieses Netzkartentyps in Tableau sollte Ihre Datenquelle folgende Informationen enthalten:

- eine Pfad-ID für jeden eindeutigen Pfad. Weitere Informationen finden Sie im Abschnitt [Die Spalte "Line Group (Path ID)"](#LineGroup) unten.
- Zahlen zum Definieren der Zeichnungsreihenfolge für jeden Datenpunkt (Ort). Weitere Informationen finden Sie im unten stehenden Abschnitt [Die Spalte "Order of Points"](#Order).
- Breiten- und Längengradkoordinaten für jeden Standort. Siehe die Beispieltabelle unten.
- Eine Spalte mit Ihren Ortsnamen (empfohlen, aber nicht erforderlich).

Die folgende Tabelle ist ein Ausschnitt aus der Transport-Datenquelle, die in der [Arbeitsmappe zum Erstellen von Netzkarten in Tableau Beispiel 1](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateSpiderMapsinTableauExample/Feuille1) auf Tableau Public enthalten ist. Sie enthält Daten zum U-Bahn-Verkehr für alle U-Bahn-Linien in Paris, Frankreich. Die ersten drei U-Bahn-Stationen für zwei U-Bahn-Linien sind in diesem Beispiel enthalten, einschließlich der erforderlichen Spalten **Line Group (Path ID)**, **Order of Points**, **Latitude** und **Longitude**. Außerdem sind die zusätzlichen Spalten **Line**, **Station** und **Traffic** aus Gründen der Klarheit und Organisation enthalten, sie sind jedoch nicht zum Erstellen der Kartenansicht erforderlich.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Linie</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Line Group (Path ID)</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Order of Points</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Station</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Breitengrad</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Längengrad</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Datenverkehr</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">La Défense (Grande Arche)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48,891934</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2,237883</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">14.275.382</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Esplanade de la Défense</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48,887843</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2,250442</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">9.843.051</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pont de Neuilly</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48,884509</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2,259892</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">6.902.931</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10 BOUCLE</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Boulogne-Jean-Jaurès</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48,842222</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2,238836</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">3.847,782</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10 BOUCLE</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Porte d'Auteuil</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48,848074</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2,258648</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">687.237</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10 BOUCLE</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Michel-Ange-Auteuil</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">48,847740</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">2,264297</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">2.222.709</td></tr></tbody></table>

**Die Spalte "Line Group (Path ID)"**

Für jeden Pfad ist ein eindeutiger Schlüssel oder eine eindeutige Zeichenfolge vorhanden, die jedem Ort in diesem Pfad hinzugefügt wird.

In diesem Beispiel wird die Spalte "Line Group (Path ID)" verwendet, um die einzelnen eindeutigen Pfade zu identifizieren. Mit dieser Spalte können Sie eine semantische Karte erstellen.

In der Tabelle oben gibt es beispielsweise zwei U-Bahn-Linien (1 und 10 Boucle), und für jede dieser Linien wird eine eindeutige Pfad-ID in der Spalte **Line Group (Path ID)** aufgeführt. Für U-Bahn-Linie 1 lautet die Liniengruppe 1. Für U-Bahn-Linie 10 Boucle lautet die Liniengruppe 10. Jeder Ort der Linie 1 enthält die Liniengruppe 1 und jeder Ort der Linie 10 Boucle enthält die Liniengruppe 10.

Die Spalte "Order of Points"

Diese Spalte definiert die Punktreihenfolge und die Richtung, in die die Linie vom ersten bis zum letzten Datenpunkt auf Ihrer Karte gezeichnet wird. In diesem Beispiel sind dies der Beginn und das Ende der U-Bahn-Linie. Dieses Feld ist sehr wichtig, wenn ein Pfad mehr als zwei Orte umfasst, da es dafür sorgt, dass die Pfade in der gewünschten Reihenfolge gezeichnet werden (wie beim Verbinden von Punkten).

In der Beispieltabelle oben hat die Linie 1 drei Stationen. Sie werden in der Reihenfolge von La Défense (Grande Arche) bis Pont de Neuilly aufgelistet und sind in der Spalte **Order of Points** von **1** bis **3** nummeriert. Das Gleiche gilt für die Linie 10 Boucle.

### Einfache Blöcke zum Erstellen von Karten:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Container "Spalten"</b>:</td><td><i>Längengrad</i> (fortlaufende Kennzahl, geografische Rolle für Längengrad zugewiesen)</td></tr><tr><td><b>Container "Zeilen"</b>:</td><td><i>Breitengrad</i> (fortlaufende Kennzahl, geografische Rolle für Breitengrad zugewiesen)</td></tr><tr><td><b>Detail</b>:</td><td><i>Feld "Pfad-ID"</i> (diskrete Dimension)</td></tr><tr><td><b>Pfad</b>:</td><td><i>Feld "Reihenfolge"</i> (fortlaufende Dimension)</td></tr><tr><td><b>Markierungstyp</b>:</td><td><i>Linie</i></td></tr></tbody></table>

### Erstellen der Kartenansicht

Um dieses Beispiel nachzuverfolgen, laden Sie die [Arbeitsmappe zum Erstellen von Netzkarten in Tableau Beispiel 1](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateSpiderMapsinTableauExample/Feuille1) von Tableau Public herunter und öffnen Sie sie in Tableau Desktop.

1. In der **Beispielarbeitsmappe zum Erstellen von Netzkarten in Tableau** klicken Sie auf das Symbol für ein neues Arbeitsblatt.
2. Ziehen Sie im neuen Arbeitsblatt Longitude aus "Kennzahlen" in den Container Columns (Spalten) und Latitude in den Container Rows (Zeilen).
3. Ziehen Sie Line Group (Path ID) aus dem Datenbereich zu Detail auf der Karte "Markierungen".
4. Klicken Sie auf der Karte "Marks" (Markierungen) auf die Dropdown-Liste für den Markierungstyp, und wählen Sie Line aus.
    
    Die Kartenansicht wird mit einer Linie aktualisiert, die alle Punkte verbindet. Die Schaltfläche für den Pfad wird auf der Karte "Marks" (Markierungen) angezeigt.
    
    ![Ein Liniendiagramm auf einer Karte.](/tableau/current/de-de/public/desktop/de-de/Img/spidermap7.png)
5. Ziehen Sie Point Order (Punktreihenfolge) aus dem Datenbereich zu Path (Pfad) auf der Karte "Markierungen".
    
    Die Punktreihenfolge wird als Summe aggregiert.
6. Klicken Sie auf der Karte "Markierungen" mit der rechten Maustaste auf das Feld SUM(Point Order), und wählen Sie Dimension aus.
    
    Die Kartenansicht wird mit einer Linie für jede U-Bahn-Linie aktualisiert.
    
    ![Eine Karte mit einem Netzwerk aus blauen Linien.](/tableau/current/de-de/public/desktop/de-de/Img/spidermap8.png)
7. Ziehen Sie Line Group (Path ID) aus dem Datenbereich zu Color (Farbe) auf der Karte "Markierungen".
    
    Jeder Linie wird eine eigene Farbe zugewiesen, und eine Farblegende wird der Ansicht hinzugefügt.
8. Ziehen Sie Longitude (Längengrad) aus dem Datenbereich in den Spalten\-Container und platzieren Sie es rechts neben dem ersten Feld "Longitude" (Längengrad).
    
    Jetzt enthält der Container "Spalten" zwei Felder "Longitude". Die Ansicht wird mit zwei identischen Karten aktualisiert. Die Karte "Marks" (Markierungen) verfügt jetzt über zwei Registerkarten: eine für die Karte auf der linken und eine für die Karte auf der rechten Seite. Sie können jede dieser Registerkarten anpassen, um das visuelle Detail der jeweiligen Kartenansicht zu ändern. Über die Registerkarte "All" (Alle) kann das visuelle Detail der beiden Karten gleichzeitig gesteuert werden.
    
    ![Das Dropdown-Menü der Markierungskarte mit dem ausgewählten Linienmarkierungstyp.](/tableau/current/de-de/public/desktop/de-de/Img/spidermap9.png)
9. Klicken Sie auf der Karte "Markierungen" auf die untere Registerkarte **AVG(Longitude) (2)**.
10. Klicken Sie auf der Karte "Marks" (Markierungen) unter der unteren Registerkarte "AVG (Longitude)" auf die Dropdown-Liste für den Markierungstyp, und wählen Sie Automatic (Automatisch).
    
    Die Kartenansicht auf der rechten Seite wechselt zu einer Punktkarte.
    
    ![Eine zweiachsige Karte mit einer Netzkarte neben einer Punktkarte.](/tableau/current/de-de/public/desktop/de-de/Img/spidermap11.png)
11. Klicken Sie im Container "Columns" (Spalten) mit der rechten Maustaste auf das zweite Feld AVG (Longitude) (rechts), und wählen Sie Dual Axis (Doppelachse) aus.
    
    ![Eine zweiachsige Karte mit einer Netzkarte neben einer Punktkarte.](/tableau/current/de-de/public/desktop/de-de/Img/spidermap10.png)
    
    Ihre Kartenansichten sind nun übereinandergelegt.
12. Ziehen Sie Traffic (Verkehr) aus dem Datenbereich zu Size (Größe) auf der unteren Markierungskarte "AVG (Longitude)".
    
    Die Größe der Datenpunkte wird aktualisiert, um das Verkehrsaufkommen pro Station anzuzeigen.
13. Klicken Sie auf der Karte "Markierungen" auf Größe und bewegen Sie den Schieberegler nach rechts.
14. Klicken Sie auf der Karte "Markierungen" auf Farbe und danach unter "Effekte" auf die Dropdown-Liste **Rahmen** und wählen Sie eine Farbe aus.
    
    Die Ansicht ist nun vollständig. Die verkehrsreichsten Stationen jeder U-Bahn-Linie sind jetzt einfach zu erkennen.
    
    ![Eine Netzkarte mit Linien, die mit verschiedenen Knotenpunkten verbunden sind.](/tableau/current/de-de/public/desktop/de-de/Img/spidermap12.png)

#### Filtern der Menge an Informationen in der Ansicht

Sie möchten die Anzahl der Linien, die Sie in der Ansicht sehen, filtern:

- Ziehen Sie Line Group (Liniengruppe) aus dem Datenbereich in den Filter-Container.
    
    Sie können auch mit der rechten Maustaste auf das Feld Line Group (Liniengruppe) klicken und Filter anzeigen auswählen, um eine Filterkarte in der Ansicht anzuzeigen.  
    ![Liniengruppe in einer Netzkarte.](/tableau/current/de-de/public/desktop/de-de/Img/maps_build9.png)

## Beispiel 2: Bike Sharing-Daten in Seattle, Washington

Gehen Sie dazu wie folgt vor

### Einrichten Ihrer Datenquelle

Ähnlich wie im ersten Beispiel sollte Ihre Datenquelle für diesen Netzkartentyp folgende Informationen enthalten:

- eine Pfad-ID für jeden eindeutigen Pfad. Weitere Informationen finden Sie im unten stehenden Abschnitt [Die Spalte "Path ID"](#Path).
- Breiten- und Längengradkoordinaten für jeden Standort. Siehe die Beispieltabelle unten.

- Zwei Zeilen in Ihrer Datenquelle für jeden Pfad. Es sollten eine Zeile für die Startortdaten und eine Zeile für die Zielortdaten vorhanden sein, und das für jeden Pfad. Dieses wichtige Merkmal ermöglicht Tableau, die Pfade korrekt zu zeichnen. Weitere Informationen finden Sie im unten stehenden Abschnitt [Die Zeilen "Origin-destination"](#Origin).

- Eine Spalte mit Ihren Ortsnamen (empfohlen, aber nicht erforderlich).

Das folgende Beispiel ist ein Ausschnitt aus der Datenquelle zum Bike-Sharing-Programm in Seattle, das in der [Arbeitsmappe zum Erstellen von Netzkarten in Tableau Beispiel 2](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateSpiderMapsExampleWorkbook/SpiderMapSimpleFilterExample) enthalten ist. Das Beispiel enthält die Spalten **Origin-Destination**, **Station**, **Path ID**, **Breitengrad** und **Längengrad**. Nur die letzten drei Spalten in dieser Datenquelle sind zur Erstellung einer Netzkarte erforderlich, die Spalten "Origin-Destination" und "Location Name" wurden jedoch aus Gründen der Klarheit und Organisation eingeschlossen.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Ursprung-Ziel</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Station</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Pfad-ID</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Breitengrad</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Längengrad</b></td></tr><tr style="background-color:#b2b2ff" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ursprung</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,35101</td></tr><tr style="background-color:#b2b2ff" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ziel</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,35101</td></tr><tr style="background-color:#ffdb99" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ursprung</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-03</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,35101</td></tr><tr style="background-color:#ffdb99" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ziel</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-03</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-03</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61576</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,34843</td></tr><tr style="background-color:#b2d8b2" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ursprung</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,35101</td></tr><tr style="background-color:#b2d8b2" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ziel</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61613</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,34108</td></tr><tr style="background-color:#b2b2b2" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ursprung</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-05</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,35101</td></tr><tr style="background-color:#b2b2b2" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Ziel</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">BT-05</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">BT-01_BT-05</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">47,61303</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-122,34410</td></tr></tbody></table>

Die Zeilen "Origin-destination"

Für jeden eindeutigen Pfad, den Sie erstellen möchten, benötigen Sie eine Zeile für den Ursprungsort und eine Zeile für den Zielort in Ihrer Datenquelle. Dies bedeutet, dass Ihr Ursprungsort mit jedem Zielort gekoppelt wird.

Wenn Sie beispielsweise einen Pfad zwischen einem Bike-Sharing-Ursprungsort und mehreren Zielorten in einer Stadt anzeigen möchten, benötigen Sie eine Zeile für den Ursprungsort und eine Zeile für den Zielort für _jeden einzelnen Pfad_.

In dem oben stehenden Beispiel wird der Ursprungsort BT-01 mit mehreren Zielorten (BT-01, BT-03, BT-04, BT-05) gekoppelt, um zu zeigen, dass Fahrräder an der Station BT-01 entliehen und entweder an derselben oder einer anderen Station zurückgegeben wurden. Jedes Paar aus Ursprungs- und Zielort ist farbcodiert, um zu verdeutlichen, dass sie zu einem Pfad gehören. Zur weitergehenden Veranschaulichung dieses Konzepts ist eine Spalte für Ursprungs- und Zielort enthalten, diese Spalte ist jedoch nicht erforderlich.

Die Spalte "Path ID"

Die Spalte "Path ID" wird verwendet, um jeden eindeutigen Pfad zwischen Ursprungs- und Zielort zu identifizieren. Mit dieser Spalte können Sie eine semantische Karte erstellen.

Für jeden Ursprungs- und Zielort ist ein eindeutiger Schlüssel oder eine eindeutige Zeichenfolge vorhanden, mit dem oder der sie als Paar identifiziert werden.

Im unten stehenden Beispiel lautet die Pfad-ID für den ersten Pfad zwischen Ursprungs- und Zielort "BT-01\_BT-01". Für den zweiten Pfad zwischen Ursprungs- und Zielort lautet die Pfad-ID "BT-01\_BT-03". Jede Pfad-ID wird zweimal aufgeführt, einmal für den Ursprungsort und einmal für den Zielort. Wieder ist jedes Paar farbcodiert, um zu verdeutlichen, dass sie zu einem Pfad gehören.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Ursprung-Ziel</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Location Name</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Pfad-ID</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Breitengrad</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Längengrad</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ursprung</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td style="background-color:#b2b2ff" class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,35101</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ziel</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td style="background-color:#b2b2ff" class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,35101</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ursprung</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td style="background-color:#ffdb99" class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-03</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,35101</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Ziel</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">BT-03</td><td style="background-color:#ffdb99" class="TableStyle-Basic-Border-BodyB-Column1-Body1">BT-01_BT-03</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">47,61576</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-122,34843</td></tr></tbody></table>

**Hinweis**: Die Pfad-ID kann eine beliebige Zeichenfolge sein. Wenn Sie jedoch komplexe berechnete Felder erstellen möchten, um die Orte später zu filtern, können einheitliche Pfad-IDs für alle Pfade hilfreich sein. Eine ausgezeichnete Möglichkeit, dies zu erreichen, sind Pfad-IDs, die aus einer Kombination der Namen von Ursprungs- und Zielort und einem Trennzeichen bestehen. Die Pfad-ID für den Ursprungsort BT-01 und den Zielort BT-03 lautet beispielsweise "BT-01\_BT-03". Ein Beispiel für die Gründe finden Sie im Abschnitt [Option 2: Erstellen eines dynamischen Filters:](#Filterodmaps).

### Einfache Blöcke zum Erstellen von Karten:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Container "Spalten"</b>:</td><td><i>Längengrad</i> (fortlaufende Dimension, geografische Rolle für Längengrad zugewiesen)</td></tr><tr><td><b>Container "Zeilen"</b>:</td><td><i>Breitengrad</i> (fortlaufende Dimension, geografische Rolle für Breitengrad zugewiesen)</td></tr><tr><td><b>Detail</b>:</td><td><i>Feld "Pfad-ID"</i> (diskrete Dimension)</td></tr><tr><td><b>Markierungstyp</b>:</td><td><i>Linie</i></td></tr></tbody></table>

### Erstellen der Kartenansicht

Nachdem Sie Ihre Datenquelle eingerichtet haben, können Sie in Tableau Desktop eine Verbindung dazu herstellen und eine Netzkarte erstellen. Um dieses Beispiel nachzuverfolgen, laden Sie die [Arbeitsmappe zum Erstellen von Netzkarten in Tableau Beispiel 2](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateSpiderMapsExampleWorkbook/SpiderMapSimpleFilterExample) von Tableau Public herunter.

1. Ziehen Sie Longitude (Längengrad) aus dem Datenbereich in den Spalten\-Container und Latitude (Breitengrad) in den Zeilen\-Container.
2. Klicken Sie im Container "Columns" mit der rechten Maustaste auf das Feld Longitude, und wählen Sie Dimension aus. Führen Sie das Gleiche für das Feld Latitude (Breitengrad) im Container Rows (Zeilen) aus.
    
    Dadurch wird sichergestellt, dass Tableau Ihre Ursprungs- und Zielorte nicht aggregiert.

Sie sollten alle Orte in der Datenquelle als Datenpunkte auf der Karte sehen. In diesem Beispiel wird ein Datenpunkt pro Bike-Sharing-Station in der Datenquelle angezeigt.

![Eine einfache Punktkarte mit Standorten in Seattle.](/tableau/current/de-de/public/desktop/de-de/Img/spidermap2.png)

5. Klicken Sie auf der Karte "Marks" (Markierungen) auf die Dropdown-Liste für den Markierungstyp, und wählen Sie Line aus. Die Ansicht wird mit einer Linie zum Verbinden der einzelnen Datenpunkte aktualisiert, und auf der Karte "Marks" (Markierungen) wird die Schaltlfäche "Path" (Pfad) angezeigt.
    
    ![Eine Karte mit vielen Linien, die Punkte entlang der Küste verbinden.](/tableau/current/de-de/public/desktop/de-de/Img/spidermap5.png)
6. Ziehen Sie Path-ID aus dem Datenbereich zu Detail auf der Karte "Markierungen".

Wenn Sie nur über wenige Ursprungs- und Zielortpaare verfügen, kann Ihre Ansicht aussehen wie folgt:

![Eine Netzkarte mit Linien, die von einem zentralen Knoten ausgehen.](/tableau/current/de-de/public/desktop/de-de/Img/spidermap3.png)

Wenn Sie jedoch über zahlreiche Ursprungs- und Zielortpaare verfügen, sieht Ihre Ansicht eher so aus:

![Eine Karte mit vielen Linien, die Punkte entlang der Küste verbinden.](/tableau/current/de-de/public/desktop/de-de/Img/spidermap4.png)

Dies kommt sehr häufig vor und kann behoben werden, indem Sie einen großen Teil der Pfade aus der Ansicht herausfiltern. Im folgenden Abschnitt lernen Sie mehrere Möglichkeiten dazu kennen.

#### Filtern der Menge an Informationen in der Ansicht

Wenn Ihre Datenquelle zahlreiche Ursprungs- und Zielortpaare enthält, können Sie die meisten davon aus der Ansicht herausfiltern.

**Option 1: Erstellen eines einfachen Filters:**

1. Ziehen Sie Path-ID aus dem Datenbereich in den Filter-Container.
2. Gehen Sie in dem anschließend geöffneten Dialogfeld "Filter" wie folgt vor:

- Wählen Sie auf der Registerkarte **Allgemein** die Option Keine aus.
- Klicken Sie auf die Registerkarte Platzhalter.
- Geben Sie auf der Registerkarte Platzhalter für Übereinstimmungswert den Wert BT-01 ein, und klicken Sie auf Beginnt mit.
- Klicken Sie auf OK.
    
    Dadurch wird die Ansicht gefiltert und enthält nur noch die Pfade, die mit "BT-01" beginnen.

**Option 2: Erstellen eines dynamischen Filters:**

Sie können auch ein berechnetes Feld erstellen und es mit einem Parameter kombinieren, sodass Sie zwischen den Pfaden, die Sie sehen möchten, direkt in der Ansicht wechseln können. In den nachfolgenden Schritten erfahren Sie, wie das geht.

Schritt 1: Erstellen des Parameters

1. Klicken Sie im Datenbereich auf das Dropdown-Element "Datenbereich" und wählen Sie Parameter erstellen aus.
2. Gehen Sie im Dialogfeld "Parameter erstellen" folgendermaßen vor:

- Benennen Sie den Parameter mit **StationSelected**.
- Wählen Sie als Datentyp die Option Zeichenfolge aus.
- Klicken Sie für Zulässige Werte auf Liste, wählen Sie Aus Feld hinzufügen und dann das Feld **Location Names** aus.
- Klicken Sie auf **OK**.

Schritt 2: Erstellen des berechneten Felds

1. Wählen Sie Analyse > Berechnetes Feld erstellen aus.
2. Im Berechnungseditor benennen Sie das berechnete Feld **Select by Origin-Destination**, und geben Sie dann die folgende Formel ein:
    
    `IF      LEFT([Path ID], FIND([Path ID], "_") -1) = [StationSelected] THEN "Origin"      ELSEIF      RIGHT([Path ID], LEN([Path ID]) - FIND([Path ID], "_")) = [StationSelected] THEN "Destination"      ELSE      "Unselected stations"   END`
    
    In der [Tabelle oben](#table) enthält jede Pfad-ID (beispielsweise BT-01\_BT-03) einen Unterstrich (**\_**) als Trennzeichen zwischen dem Namen des Ursprungsorts (BT-01) und dem Namen des Zielorts (BT-03). Dieses Trennzeichen wird in der Formel verwendet, um Tableau mitzuteilen, welche Orte (in den in Schritt 1 dieser Vorgehensweise erstellten Parametern ausgewählt) Ursprungsorte und welche Zielorte sind. Der Parameter, den Sie oben erstellt haben, wird auch in der Formel (StationSelected) verwendet.
3. Stellen Sie sicher, dass die Berechnung gültig ist, und klicken Sie auf OK.

Schritt 3: Hinzufügen des berechneten Felds zum Container "Filter"

1. Ziehen Sie das berechnete Feld aus dem Datenbereich in den Filter\-Container.
2. Wählen Sie im Dialogfeld "Filter" die Option Origin, und klicken Sie anschließend auf **OK**.

Schritt 4: Anzeigen des Parametersteuerelements

Klicken Sie im Datenbereich mit der rechten Maustaste auf den Parameter, den Sie erstellt haben, und wählen Sie Parametersteuerelement anzeigen aus.

Jetzt können Sie einen Ursprungsort über das Parametersteuerelement in der Ansicht auswählen, und die Markierungen auf der Kartenansicht werden aktualisiert.

![Eine Ursprung-Ziel-Karte mit blauen Linien, die von einem Punkt an einer Küstenlinie ausgehen.](/tableau/current/de-de/public/desktop/de-de/Img/spidermap1.png)

## Siehe auch:

Beitrag der Tableau-Community: [Ursprung-Ziel-Karten (oder Strömungskarten)](https://community.tableau.com/people/sarah.battersby.0/blog/2018/01/12/origin-destination-maps-or-flow-maps)

[Erstellen von Karten, für die in Tableau eine zeitabhängige Veränderung angezeigt wird](https://help.tableau.com/current/public/desktop/de-de/maps_howto_flow.htm)

[Konzepte der Kartenerstellung in Tableau](https://help.tableau.com/current/public/desktop/de-de/maps_build.htm)

[Erstellen von Parametern](https://help.tableau.com/current/public/desktop/de-de/parameters_create.htm)

[Filtern von Daten in den Ansichten](https://help.tableau.com/current/public/desktop/de-de/filtering.htm)