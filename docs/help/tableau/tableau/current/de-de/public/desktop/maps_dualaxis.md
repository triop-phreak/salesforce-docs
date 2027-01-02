---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 45af8ce51563fda97d5df181325cdf284af8aa987725cb7fd684d7f5311350d1
title: Erstellen von zweiachsigen (geschichteten) Karten in Tableau
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/maps_dualaxis.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/maps_dualaxis.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ec5bccd5af741890ad1a5319fe0a5a316183061f296dbc18503ef72fb8548e26
description: Create dual-axis (layered) maps that overlay two sets of geographic data.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen von zweiachsigen (geschichteten) Karten in Tableau

In diesem Artikel wird anhand verschiedener Beispiele demonstriert, wie Sie zweiachsige (geschichtete) Karten in Tableau erstellen können. Bei einer zweiachsigen Karte handelt es sich um eine Karte mit zwei geografischen Datensätzen, die übereinander angeordnet bzw. überlagert sind. Dies kann beispielsweise eine gefüllte Karte der US-Bundesstaaten mit Datenpunkten für alle Städte sein, die darüber angeordnet sind.

Es gibt drei Möglichkeiten, zweiachsige Karten in Tableau zu erstellen:

- [Mithilfe der Tableau-Felder "Breitengrad (generiert)" und "Längengrad (generiert)"](#generated)
- [Mithilfe von benutzerdefinierten Feldern für den Breitengrad und Längengrad](#customonly)
- [Mithilfe einer Kombination aus den Tableau-Feldern "Breitengrad (generiert)" und "Längengrad (generiert)" und benutzerdefinierten Feldern für den Breitengrad und Längengrad](#custom)

Führen Sie die folgenden Schritte aus, um zu erfahren, wie Sie anhand dieser Methoden eine zweiachsige Karte erstellen.

## Erstellen einer zweiachsigen Karte mithilfe der Tableau-Felder "Breitengrad (generiert)" und "Längengrad (generiert)"

1. Öffnen Sie Tableau Desktop.
2. Stellen Sie im Verbindungsbereich unter "Gespeicherte Datenquellen" eine Verbindung zur Datenquelle **Beispiel – Superstore** her.
3. Doppelklicken Sie im Bereich **Daten** unter "Dimensionen" auf State (Bundesland/Kanton).
    
    Es wird eine Kartenansicht erstellt.
    
    ![Eine einfache Punktkarte der Vereinigten Staaten.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis1.png)
4. Klicken Sie auf der Markierungskarte auf die Dropdown-Liste „Markierungstyp“, und wählen Sie Karte aus.
    
    ![Dropdown-Liste „Markierungstyp“ mit ausgewähltem Typ „Karte“.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis2.png)
5. Ziehen Sie den Wert Umsatz aus dem Bereich **Daten** unter "Kennzahlen" in den Bereich Farbe auf der Karte "Markierungen".
    
    Die Karte wird aktualisiert und zeigt dann die Summe der Verkäufe nach Bundesland and. Bundesländer mit mehr Verkäufen werden in einem dunkleren Blau angezeigt, Bundesländer mit weniger in einem helleren Blau.
    
    ![Eine einfache gefüllte Karte der Vereinigten Staaten.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis3.png)
6. Ziehen Sie im **Spalten**\-Container das Feld Längengrad (generiert) bei gedrückter Strg-Taste (Befehlstaste auf einem Mac), und platzieren Sie es rechts neben dem ersten Längengradfeld.
    
    ![Erstellen Sie eine zweiachsige Karte.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis4.gif)
7. Wählen Sie auf der Karte "Markierungen" die obere Registerkarte **Längengrad (generiert)**.
    
    ![Eine zweiachsige Karte mit zwei Markierungskarten.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis5.gif)
8. Ziehen Sie auf der Karte "Markierungen" Region aus dem Bereich **Daten** unter "Dimensionen" in den Bereich Farbe.
    
    Die Kartenansicht auf der linken Seite wird aktualisiert.
    
    ![Zwei Karten der Vereinigten Staaten nebeneinander mit unterschiedlichen Farbpaletten.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis6.png)
9. Klicken Sie im Container "Spalten" mit der rechten Maustaste auf das Feld **Längengrad (generiert)** auf der rechten Seite, und wählen Sie Doppelachse.
    
    Die Kartenansichten überlappen nun. Unter Umständen können Sie die Karte in der unteren Ebene nicht sehen.
    
    ![Eine Karte, die die Umsätze nach Regionen in den USA anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis7.png)
10. Stellen Sie auf der Karte "Markierungen" sicher, dass die untere Registerkarte "Längengrad (generiert)" ausgewählt ist, und klicken Sie dann auf Farbe > Farben bearbeiten.
11. Klicken Sie in dem anschließend geöffneten Dialogfeld "Farben bearbeiten" auf die Dropdown-Liste "Palette", wählen Sie Grau, und klicken Sie dann auf OK.
    
    Die Farben der Karte werden aktualisiert.
    
    ![Eine zweiachsige Karte der Vereinigten Staaten, die die Umsätze nach Regionen anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis8.png)
12. Klicken Sie auf der Karte "Markierungen" erneut auf Farbe.
13. Stellen Sie den Schieberegler im Pop-up-Dialogfeld unter "Opazität" auf etwa 75 % ein.
    
    ![Formatierungsfarben einer zweiachsigen Karte.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis9.gif)

Die zweiachsige (geschichtete) Karte ist nun vollständig. Sie können nun für jede Region sehen, welche Bundesländer die meisten Verkäufe aufweisen.

**Tipp**: Zum Ändern der Karte, die ganz oben angezeigt wird, sortieren Sie die Felder "Längengrad (generiert)" im Spalten-Container neu.

![Eine Karte mit einer Doppelachse.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis10.gif)

## Erstellen einer zweiachsigen Karte mithilfe von benutzerdefinierten Feldern für den Breitengrad und Längengrad

Wenn Ihre Datenquelle benutzerdefinierte Felder für den Breitengrad und Längengrad enthält, können Sie sie anstelle der Tableau-Felder "Breitengrad (generiert)" und "Längengrad (generiert)" verwenden, um eine zweiachsige Karte zu erstellen. In den nachfolgenden Schritten erfahren Sie, wie das geht.

1. Öffnen Sie Tableau, und stellen Sie eine Verbindung zu einer Datenquelle mit benutzerdefinierten Werten für den Breitengrad und Längengrad her.
2. Navigieren Sie zu einem neuen Arbeitsblatt.
3. Klicken Sie im Bereich **Daten** mit der rechten Maustaste auf das benutzerdefinierte Feld für den Breitengrad, und wählen Sie die Option Geografische Rolle > Breitengrad aus.
    
    ![Ein Kontextmenü für das Kennzahlfeld mit angewendeter geografischer Rolle „Breitengrad“.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis27.png)
    
    Beachten Sie, dass die geografische Rolle "Breitengrad" möglicherweise bereits dem Feld zugewiesen wurde.
4. Klicken Sie im Bereich **Daten** mit der rechten Maustaste auf das benutzerdefinierte Feld für den Längengrad, und wählen Sie die Option Geografische Rolle > Längengrad aus.
    
    Beachten Sie, dass die geografische Rolle "Längengrad" möglicherweise bereits dem Feld zugewiesen wurde.
5. Ziehen Sie das benutzerdefinierte Feld für den Breitengrad aus dem Bereich **Daten** auf den Container Zeilen.
6. Ziehen Sie das benutzerdefinierte Feld für den Längengrad aus dem Bereich **Daten** auf den Container Spalten.
7. Ziehen Sie im Bereich **Daten** unter "Dimensionen" ein geografisches Feld zu Details auf der Karte "Markierungen".
    
    In diesem Beispiel wird das geografische Feld "Land (Name)" verwendet.
    
    ![Eine Karte von Japan mit einem blauen Punkt in der Mitte.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis29.png)
8. Klicken Sie auf der Markierungskarte auf die Dropdown-Liste „Markierungstyp“, und wählen Sie Karte aus.
    
    ![Dropdown-Liste „Markierungstyp“ mit ausgewähltem Typ „Karte“.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis2.png)
    
    Die Karte wird aktualisiert und in eine gefüllte Karte umgewandelt.
9. Klicken Sie im Container "Zeilen" bei gedrückter Strg-Taste (Befehlstaste auf einem Mac) auf das benutzerdefinierte Feld für den Breitengrad, und ziehen Sie es nach rechts. Dadurch wird das Feld kopiert.
    
    Es wird eine zweite identische Karte erstellt, und die Karte "Markierungen" wird aktualisiert, sodass sie drei Registerkarten enthält. Die mittlere Registerkarte ist für die obere Karte vorgesehen, und die untere Registerkarte wird für die untere Karte verwendet.
    
    ![Eine zweiachsige Karte von Japan, wobei eine Karte über der anderen liegt.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis30.png)
10. Klicken Sie auf der Karte "Markierungen" auf die untere Registerkarte, und entfernen Sie das geografisches Feld, indem Sie es wegziehen.
11. Ziehen Sie im Bereich **Daten** ein neues geografisches Feld zu Details auf der Karte "Markierungen".
    
    In diesem Beispiel wird "Flughafen (Stadt)" verwendet.
    
    ![Eine zweiachsige Karte von Japan, wobei eine Karte über der anderen liegt. Eine Karte ist eine gefüllte Karte und die andere ist eine Punktkarte.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis31.png)
12. Klicken Sie auf der Karte "Markierungen" auf Farbe, und wählen Sie eine Farbe für die Markierungen aus. In diesem Beispiel wird die Farbe orange verwendet.
13. Klicken Sie im Container "Spalten" mit der rechten Maustaste auf das benutzerdefinierte Feld für den Breitengrad auf der rechten Seite, und wählen Sie Doppelachse aus.
    
    Die beiden Karten werden nun kombiniert.
    
    ![Eine zweiachsige Karte, die die Standorte von 41 Datenpunkten in Japan anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis32.png)

## Erstellen einer zweiachsigen Karte mithilfe einer Kombination aus generierten und benutzerdefinierten Feldern für den Breitengrad und Längengrad

Befolgen Sie die Schritte in den einzelnen Szenarien, um zu erfahren, wie Sie eine zweiachsige Karte aus generierten und benutzerdefinierten Feldern für den Breitengrad und Längengrad erstellen.

* * *

### Bewährte Methoden zum Erstellen von zweiachsigen Karten mit zwei Sätzen aus Feldern für den Breitengrad und Längengrad:

- Die Felder "Breitengrad (generiert)" und Längengrad (generiert) müssen in den Containern "Spalten" und "Zeilen" angeordnet werden.
- Die benutzerdefinierten Felder für den Breitengrad und Längengrad müssen unter Details auf der Karte "Markierungen" angeordnet und dann in Dimensionen konvertiert werden. Weitere Informationen finden Sie unter den [Schritten 11 und 12](#dimension) in Szenario 1.
- Die benutzerdefinierten Felder für den Breitengrad und Längengrad müssen den geografischen Rollen "Breitengrad" und "Längengrad" zugewiesen werden. Weitere Informationen finden Sie im Thema über das [Zuweisen geografischer Rollen](https://help.tableau.com/current/public/desktop/de-de/maps_geographicroles.htm).
- Verwenden Sie beim Verknüpfen von Datenquellen eine vollständige äußere Verknüpfung. Weitere Informationen finden Sie unter [Verknüpfen Ihrer Daten](https://help.tableau.com/current/public/desktop/de-de/joining_tables.htm).

* * *

### Szenario 1: Verwenden von generierten und benutzerdefinierten Feldern für den Breitengrad und Längengrad aus einer einzelnen Datenquelle

1. Öffnen Sie Tableau Desktop, und stellen Sie eine Verbindung zu einer Datenquelle her.
    
    In diesem Beispiel wird ein Excel-Arbeitsblatt verwendet, das Länder- und Städtenamen sowie benutzerdefinierte Spalten für den Breitengrad und Längengrad von Flughafenstandorten weltweit enthält.
    
    ![Eine Tabelle mit Flughafendaten, einschließlich IATA-Code, Name, Stadt, Land und geografischen Koordinaten.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis12.png)
2. Navigieren Sie zu einem neuen Arbeitsblatt.
    
    Beachten Sie, dass im Bereich "Daten" unter "Kennzahlen" zwei Sätze mit Feldern für den Breitengrad und Längengrad vorhanden sind: die benutzerdefinierten Felder für Breitengrad und Längengrad aus der Datenquelle und die generierten Felder für Breitengrad und Längengrad, die Tableau anhand der geografischen Felder erstellt.
    
    ![Kennzahlen im Datenbereich, wobei vier Kennzahlen mit angewendeten geografischen Feldern angezeigt werden.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis13.png)
3. Ziehen Sie im Bereich **Daten** unter "Kennzahlen" den Eintrag Längengrad (generiert) in den Container Spalten.
4. Ziehen Sie im Bereich **Daten** unter "Kennzahlen" den Eintrag Breitengrad (generiert) in den Container Zeilen.
5. Ziehen Sie im Bereich **Daten** unter "Dimensionen" einen geografischen Standort zu Details auf der Karte "Markierungen".
    
    In diesem Beispiel wird **Land (Name)** verwendet. Eine Kartenansicht mit einem Datenpunkt für jedes Land in der Datenquelle wird erstellt.
    
    ![Eine einfache Punktkarte der Welt.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis11.png)
6. Klicken Sie auf der Karte "Markierungen" auf die Dropdown-Liste für den Markierungstyp, und wählen Sie Karte aus.
    
    ![Dropdown-Liste „Markierungstyp“ mit ausgewähltem Typ „Karte“.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis14.png)
7. Klicken Sie im Container "Zeilen" bei gedrückter Strg-Taste (Befehlstaste auf einem Mac) auf das Feld Breitengrad (generiert), und ziehen Sie es nach rechts. Dadurch wird das Feld kopiert.
    
    Es wird eine zweite identische Karte erstellt, und die Karte "Markierungen" wird aktualisiert, sodass sie zwei Registerkarten mit der Beschriftung "Breitengrad (generiert)" enthält. Die obere Registerkarte ist für die obere Karte vorgesehen, und die untere Registerkarte wird für die untere Karte verwendet.
    
    ![Fügen Sie eine Doppelachse zu einer Karte hinzu.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis15.gif)
8. Klicken Sie auf der Karte "Markierungen" auf die untere Registerkarte **Breitengrad (generiert)**, und entfernen Sie den Eintrag Land (Name).
    
    ![Eine Karte mit einer Doppelachse.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis16.gif)
9. Ziehen Sie im Bereich "Daten" unter "Kennzahlen" das benutzerdefinierte Feld **Breitengrad** zu Details auf der Karte "Markierungen".
10. Ziehen Sie im Bereich "Daten" unter "Kennzahlen" das benutzerdefinierte Feld **Längengrad** zu Details auf der Karte "Markierungen".
11. Klicken Sie auf der Karte "Markierungen" mit der rechten Maustaste auf das benutzerdefinierte Feld **Breitengrad**, und wählen Sie Dimension aus.
12. Wiederholen Sie Schritt 11 für das benutzerdefinierte Feld **Längengrad**.
    
    ![Konvertieren einer Kennzahl in eine Dimension.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis17.gif)
13. Klicken Sie auf der Karte „Markierungen“ auf Farbe und wählen Sie dann eine neue Farbe aus.
    
    In diesem Beispiel wird die Farbe orange verwendet.
14. Klicken Sie im Container "Zeilen" mit der rechten Maustaste auf das Feld Breitengrad (generiert) auf der rechten Seite, und wählen Sie Doppelachse aus.
    
    ![Dropdown-Feld für den Breitengrad mit Option für Doppelachse.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis18.png)
    
    Die beiden Karten werden nun kombiniert. Sie können die Ansicht bei Bedarf filtern oder einen bestimmten Bereich vergrößern.
    
    ![Punktkarte der Vereinigten Staaten.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis19.png)

#### Kontrollieren Sie Ihre Arbeit! Sehen Sie sich unten die Schritte 2–14 an:

![Erstellen Sie eine zweiachsige Karte.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis20.gif)

* * *

### Szenario 2: Verknüpfen von räumlichen Daten mit einer unabhängigen Datenquelle und Darstellen der Daten auf derselben Karte

1. Öffnen Sie Tableau Desktop, und stellen Sie eine Verbindung zu räumlichen Daten her. Weitere Informationen finden Sie unter [Herstellen der Verbindung zu räumlichen Daten](https://help.tableau.com/current/public/desktop/de-de/maps_shapefiles.htm#Connect).
    
    In diesem Beispiel wird eine Formdatei mit Polygondaten für US-Bundesstaaten verwendet.
2. Klicken Sie auf der Seite "Datenquelle" im Bereich "Verbindungen" auf Hinzufügen.
3. Stellen Sie eine Verbindung zu einer anderen Datenquelle her.
    
    In diesem Beispiel wird ein Excel-Arbeitsblatt mit benutzerdefinierten Spalten für den Breitengrad und Längengrad verwendet.
4. Verknüpfen Sie die neue Datenquelle mit den räumlichen Daten. Verwenden Sie dabei eine vollständige äußere Verknüpfung. Weitere Informationen zum Verknüpfen von Daten finden Sie unter [Verknüpfen Ihrer Daten](https://help.tableau.com/current/public/desktop/de-de/joining_tables.htm).
    
    In diesem Beispiel wird das Excel-Arbeitsblatt mithilfe von Spalten, die die Namen von Bundesstaaten aus allen Datenquellen enthalten, mit der Formdatei verknüpft.
    
    ![Eine vollständige äußere Verknüpfung zweier Datenquellen.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis21.png)
5. Navigieren Sie zu einem neuen Arbeitsblatt.
    
    Beachten Sie, dass im Bereich "Daten" zwei Sätze mit "Dimensionen" und zwei Sätze mit "Kennzahlen" vorhanden sind – eine für jede Datenquelle.
6. Ziehen Sie im Bereich **Daten** unter "Kennzahlen" den Eintrag Breitengrad (generiert) in den Container Zeilen.
7. Ziehen Sie im Bereich **Daten** unter "Kennzahlen" den Eintrag Längengrad (generiert) in den Container Spalten.
    
    Es wird eine leere Karte erstellt.
8. Ziehen Sie im Bereich **Daten** entweder das Feld "Geometrie" aus der Quelle der räumliche Daten oder ein geografisches Feld aus der Excel-Datenquelle zu Details auf der Karte "Markierungen".
    
    Das von Ihnen ausgewählte Feld wird für die untere Datenebene verwendet. Wenn beispielsweise in der räumlichen Datei Polygondaten enthalten sind, verwenden Sie das Feld "Geometrie", sodass die untere Ebene mit Polygonen gefüllt wird. Wenn die räumliche Datei lineare Geometrien enthält, verwenden Sie ein geografisches Feld aus der Excel-Datenquelle, und formatieren Sie die Karte als gefüllte oder Punktkarte.
    
    In diesem Beispiel wird das Feld **Geometrie** aus der Formdatei verwendet. Die Karte wird aktualisiert und in eine gefüllte Karte der USA umgewandelt.
    
    ![Eine gefüllte Karte der Vereinigten Staaten.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis22.png)
9. Klicken Sie im Container "Zeilen" bei gedrückter Strg-Taste (Befehlstaste auf einem Mac) auf das Feld Breitengrad (generiert), und ziehen Sie es nach rechts. Dadurch wird das Feld kopiert.
    
    Es wird eine zweite identische Karte erstellt, und die Karte "Markierungen" wird aktualisiert, sodass sie zwei Registerkarten mit der Beschriftung "Breitengrad (generiert)" enthält. Die obere Registerkarte ist für die obere Karte vorgesehen, und die untere Registerkarte wird für die untere Karte verwendet.
10. Klicken Sie auf der Karte "Markierungen" auf die untere Registerkarte **Breitengrad (generiert)**, und entfernen Sie das geografische Feld.
    
    In diesem Fall wird COLLECT (Geometrie) entfernt.
    
    ![Eine Karte mit einer Doppelachse.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis23.gif)
11. Klicken Sie im Bereich **Daten** unter "Kennzahlen" mit der rechten Maustaste auf das benutzerdefinierte Feld für den Breitengrad, und wählen Sie die Option Geografische Rolle > Breitengrad aus. Weitere Informationen finden Sie im Thema über das [Zuweisen geografischer Rollen](https://help.tableau.com/current/public/desktop/de-de/maps_geographicroles.htm).
12. Klicken Sie im Bereich **Daten** unter "Kennzahlen" mit der rechten Maustaste auf das benutzerdefinierte Feld für den Längengrad, und wählen Sie die Option Geografische Rolle > Längengrad aus.
13. Ziehen Sie im Bereich **Daten** unter "Kennzahlen" das benutzerdefinierte Feld für den Breitengrad zu Details auf der Karte "Markierungen".
    
    In diesem Beispiel wird das benutzerdefinierte Feld für den Breitengrad mit Y benannt.
14. Ziehen Sie im Bereich **Daten** unter "Kennzahlen" das benutzerdefinierte Feld für den Längengrad zu Details auf der Karte "Markierungen".
    
    In diesem Beispiel wird das benutzerdefinierte Feld für den Längengrad mit X benannt.
    
    ![Eine Markierungskarte mit Optionen für zwei Achsen.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis25.png)
15. Klicken Sie auf der Karte "Markierungen" mit der rechten Maustaste auf das benutzerdefinierte Feld für den Breitengrad, und wählen Sie Dimension aus.
16. Wiederholen Sie Schritt 13 für das benutzerdefinierte Feld für den Längengrad.
    
    ![Konvertieren einer Kennzahl in eine Dimension.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis24.gif)
17. Klicken Sie auf der Karte „Markierungen“ auf Farbe und wählen Sie dann eine neue Farbe aus.
    
    In diesem Beispiel wird die Farbe orange verwendet.
18. Klicken Sie im Container "Zeilen" mit der rechten Maustaste auf das Feld Breitengrad (generiert) auf der rechten Seite, und wählen Sie Doppelachse aus.
    
    Die beiden Karten werden nun kombiniert. Sie können die Ansicht bei Bedarf filtern oder einen bestimmten Bereich vergrößern.
    
    ![Eine zweiachsige Karte der Vereinigten Staaten. Eine mit dem Markierungstyp „Karte“, die andere mit dem Markierungstyp „Automatisch“.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis26.png)

#### Kontrollieren Sie Ihre Arbeit! Sehen Sie sich unten die Schritte 1–18 an:

![Erstellen Sie eine zweiachsige Karte.](/tableau/current/de-de/public/desktop/de-de/Img/maps_dualaxis27.gif)

## Siehe auch

[Erstellen einer zweiachsigen Karte anhand räumlicher Daten](https://help.tableau.com/current/public/desktop/de-de/maps_shapefiles.htm#dual)

[Verknüpfen Ihrer Daten](https://help.tableau.com/current/public/desktop/de-de/joining_tables.htm)

[Räumliche Datei](https://help.tableau.com/current/public/desktop/de-de/examples_spatial_files.htm)

[Zuweisen geografischer Rollen](https://help.tableau.com/current/public/desktop/de-de/maps_geographicroles.htm)