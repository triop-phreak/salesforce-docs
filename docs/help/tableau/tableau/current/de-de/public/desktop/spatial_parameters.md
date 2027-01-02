---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cf30a2ad0a9afb8f9479753a11717bebe9236ad9863e725afcea183122bffadf
title: Räumliche Parameter und Operatoren
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/spatial_parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/spatial_parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8f768d858e1f2c4304281d8f11255dec568d8559e022fcd0adcba3932b74faef
description: Create spatial parameters and use spatial operators in calculations.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Räumliche Parameter und Operatoren

## Räumliche Parameter

Sie können einen räumlichen Parameter erstellen, der in Berechnungen aus räumlichen Daten verwendet werden kann. Sie können räumliche Parameter aus einer Datenquelle laden oder Well-Known-Text (WKT) verwenden, um räumliche Parameter in Tableau zu erstellen. Ein räumlicher Parameter kann ein Punkt, ein Polygon, ein Multipolygon, eine Linie oder eine homogene Sammlung dieser Typen sein. Sie können räumliche Parameter auf die gleiche Weise wie andere Parameter (z. B. Parametersteuerelemente, Parameteraktionen und dynamische Werte) in Tableau verwenden.

Seit Tableau 25.2 können Sie einen dynamischen Kartenanzeigebereich-Parameter verwenden, um einen räumlichen Datenwert-Parameter auf das Rechteck Ihres aktuellen Kartenanzeigebereichs zu setzen. Mit dieser Funktion können Sie interaktivere und responsivere Kartenvisualisierungen erstellen. Weitere Informationen finden Sie unter [Parameter für Kartenanzeigebereiche](https://help.tableau.com/current/pro/desktop/de-de/Map_Viewport_Parameters.htm).

**Hinweis:** Räumliche Parameter können nur mit Feldern aus räumlichen Daten, wie etwa Breiten- und Längengradkoordinaten, erstellt werden. Sie können nicht mit Textzeichenfolgenfeldern erstellt werden. Beispielsweise ist ein Länderfeld eine Textzeichenfolge, der zwar eine geografische Rolle zugewiesen ist, die aber dennoch eine bloße Textzeichenfolge bleibt.

### Erstellen eines räumlichen Parameters

So erstellen Sie einen Parameter im Datenbereich:

1. Klicken Sie auf den Dropdown-Pfeil in der oberen rechten Ecke und wählen Sie Parameter erstellen aus.
    
    Alternativ können Sie mit der rechten Maustaste auf ein Feld klicken und Parameter erstellen auswählen.  
      
    ![Dialogfeld zum Erstellen eines Parameters.](/tableau/current/de-de/public/desktop/de-de/Img/parameter_create.png)
2. Benennen Sie im Dialogfeld „Parameter erstellen“ Ihren räumlichen Parameter.
3. Öffnen Sie die Dropdown-Liste „Datentyp“ und wählen Sie Räumlich.  
      
    ![Dropdown-Liste „Datentyp“ im Dialogfeld zum Erstellen eines Parameters mit hervorgehobenem räumlichen Typ.](/tableau/current/de-de/public/desktop/de-de/Img/spatialtype_parameter.png)
4. Wählen Sie unter „Zulässige Werte“ entweder Alle oder Liste.  
    Wählen Sie „Liste“ aus, um die Werte mithilfe von WKT oder aus einem Feld aufzufüllen. Für Listendomänenparameter empfehlen wir die Verwendung eines Alias beim Benennen Ihres Parameters. Nennen Sie Ihren räumlichen Parameter beispielsweise nicht „POINT(-73.9856 40.7484079)“, sondern „Empire State Building“. Die Verwendung eines Alias ist nur für Listendomänenparameter verfügbar.
5. Öffnen Sie das Dropdown-Menü neben Werte hinzufügen von und wählen Sie ein Feld aus. Sie können die WKT-Werte auch direkt in das Raster eingeben
6. Wählen Sie OK.

Der räumliche Parameter erscheint am unteren Rand des Datenbereichs unter dem Abschnitt „Parameter“.

### Visualisieren Ihres räumlichen Parameters

Um den räumlichen Parameter zu visualisieren, verwenden Sie den Parameter in einer Berechnung.

1. Wählen Sie Analyse > Berechnetes Feld erstellen aus.
2. Benennen Sie das berechnete Feld im Berechnungs-Editor, der sich öffnet.
3. Ziehen Sie im Berechnungs-Editor Ihren Parameter und legen Sie ihn in der Formel ab.
4. Wählen Sie OK.

Das neue berechnete Feld wird dem Datenbereich hinzugefügt. Vor dem Datentypsymbol steht ein =, um anzuzeigen, dass es sich um ein berechnetes Feld handelt. Sie können Ihre Parameter jetzt visualisieren, indem Sie sie auf eine Kartenebene ziehen oder auf die Pille doppelklicken.

Sie können die Parameterwerte mithilfe eines Parametersteuerelements, einer Parameteraktion oder eines dynamischen Parameters ändern.

### Anzeigen eines Parametersteuerelements on der Visualisierung

Ein Parametersteuerelement ist eine Arbeitsblattkarte, auf der Sie den Parameterwert ändern können. Parametersteuerelemente sind Filterkarten insofern ähnlich, als dass sie Steuerelemente zum Ändern der Ansicht enthalten.

Klicken Sie zum Anzeigen des Parametersteuerelements mit der rechten Maustaste (Ctrl+Mausklick auf einem Mac) auf den Parameter im Datenbereich, und wählen Sie Parameter anzeigen aus.  
  
![Parameter-Kontextmenü mit der hervorgehobenen Option „Parameter anzeigen“.](/tableau/current/de-de/public/desktop/de-de/Img/parameter_save.png)  

Das räumliche Parametersteuerelement kann auf verschiedene Arten verwendet werden. Als Eingabesteuerung können Sie WKT eingeben, um Ihren Parameterwert festzulegen, oder Sie können den Alias des Parameters eingeben. Sie können auch Listen- oder Dropdown-Steuerelemente verwenden, um Ihre räumlichen Parameter anzuzeigen.

Weitere Informationen zu Parametern und ihrer Verwendung finden Sie unter [Parameter erstellen](https://help.tableau.com/current/pro/desktop/de-de/parameters_create.htm).

## Räumliche Operatoren

Seit Tableau Version 24.3 können Sie räumliche Operatoren in einer Berechnung verwenden.

Weitere Informationen zu berechneten Feldern und deren Verwendung finden Sie unter [Zuweisen einer geografischen Rolle zu einem Feld](https://help.tableau.com/current/pro/desktop/de-de/calculations_calculatedfields_formulas.htm).

### Erstellen eines berechneten Felds mithilfe eines räumlichen Operators

1. Wählen Sie in einem Arbeitsblatt in Tableau Analyse > Berechnetes Feld erstellen aus.
2. Benennen Sie das berechnete Feld im Berechnungs-Editor, der sich öffnet.
3. Verwenden Sie im Berechnungs-Editor einen räumlichen Operator in der Formel.
    
    Beispiel: UNION(\[Geometrie\])
4. Wählen Sie OK.

Das neue berechnete Feld wird dem Datenbereich mit einem Symbol ![Gleichheitszeichen und Globussymbol zur Kennzeichnung eines räumlichen berechneten Feldes.](/tableau/current/de-de/public/desktop/de-de/Img/spatialcalculatedfieldlogo_28x15.png) vor dem Datentypsymbol hinzugefügt, was anzeigt, dass es sich um ein berechnetes Feld handelt, das mit einem räumlichen Operator verwendet wird.

### In Tableau verfügbare räumliche Operatoren

#### DIFFERENCE

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Operator</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>DIFFERENCE</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Definition</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Berechnet die Teile der Regionen, die übrig bleiben, wenn in überlappenden Bereichen alle Regionen im zweiten Argument aus dem ersten Argument herausgeschnitten werden. Verwirft Regionen aus dem zweiten Argument in Bereichen, die sich nicht überschneiden.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Beispiel</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/spatialoperator_difference.png" alt="Venn-Diagramm, bei dem neben zwei geografischen Gebieten nur die linke Seite ausgefüllt ist, die Mitte jedoch nicht, sodass nur der Unterschied zwischen den beiden angezeigt wird."></p></td></tr></tbody></table>

#### INTERSECTION

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Operator</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>INTERSECTION</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Definition</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Berechnet und gibt die Teile der Regionen im zweiten Argument zurück, die sich mit den Regionen im ersten Argument überschneiden.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Beispiel</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/spatialoperator_intersection.png" alt=""></p></td></tr></tbody></table>

#### SYMDIFFERENCE

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Operator</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>SYMDIFFERENCE</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Definition</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Berechnet alle Teile der Regionen aus dem zweiten Argument, die sich mit den Regionen im ersten Argument überschneiden, und verwirft sie aus beiden. Gibt die verbleibenden Teile der Regionen aus beiden Argumenten zurück.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Beispiel</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/spatialoperator_symdifference.png" alt="Venn-Diagramm mit verworfenem mittleren Teil neben einer Karte mit zwei Sätzen räumlicher Daten mit verworfenem Überlappungsbereich."></p></td></tr></tbody></table>

#### UNION

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Operator</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>UNION</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Definition</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><strong>Monadische Vereinigung (ein einziger Parameter) </strong></p><p>Syntax: <code>Union (Spatial)</code></p><ul><li><p>Punkte und Linienzüge: Gibt die ursprüngliche Eingabe zurück.</p></li><li><p>Polygone: Berechnet die räumliche Vereinigung und löst dabei alle einzelnen Polygone in einem Multipolygon an den Stellen, an denen sie sich überschneiden, in größere Polygone auf. Gibt ein Multipolygon zurück (das manchmal aus einem einzigen Polygon besteht).</p></li></ul><p><strong>Dyadische Vereinigung (zwei Parameter) </strong></p><p>Syntax: <code>Union (Spatial, Spatial)
</code></p><ul><li><p>Punkte und Linienzüge: Kombiniert alle Elemente jedes Typs aus beiden Parametern.</p></li><li><p>Polygone: Führt die räumliche Vereinigung durch und löst alle Polygone aus beiden Parametern an den Stellen, an denen sie sich überschneiden, in größere Polygone auf. Gibt ein Multipolygon zurück (das manchmal aus einem einzigen Polygon besteht).</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Beispiel</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/spatialoperator_union.png" alt="Eine Karte des Bundesstaates Washington, auf der alle Städte durch ihr eigenes Polygon neben einem Umriss des Bundesstaates Washington angezeigt werden, nachdem der räumliche Vereinigungsoperator in einem berechneten Feld verwendet wurde."></p></td></tr></tbody></table>