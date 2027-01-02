---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 69ff2bc4564d0952c7e7335a52cbd52120eb540dd09b254c03497dd31aa8436e
title: Ruimtelijke parameters en operators
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/spatial_parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/spatial_parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4e2efff7aea23061f7f5b22576002f711bf16aac2d7f3d9c4fcb2c2a326771ac
description: Create spatial parameters and use spatial operators in calculations.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Ruimtelijke parameters en operators

## Ruimtelijke parameters

U kunt een ruimtelijke parameter maken voor gebruik in berekeningen met ruimtelijke data. U kunt ruimtelijke parameters laden vanuit een databron of u kunt bekende tekst (WKT) gebruiken om ruimtelijke parameters in Tableau te maken. Een ruimtelijke parameter kan een punt, een polygoon, een multipolygoon, een lijn of een homogene verzameling van deze typen zijn. Gebruik ruimtelijke parameters op dezelfde manier als andere parameters in Tableau, zoals parameterbesturingselementen, parameteracties en dynamische waarden.

Vanaf Tableau 25.2 kunt u een dynamische parameter voor kaartweergavevensters gebruiken om een parameter voor ruimtelijke datawaarden in te stellen voor de rechthoek die fungeert als uw kaartweergavevenster. Met deze functie kunt u meer interactieve en responsieve kaartvisualisaties maken. Zie [Parameters voor kaartweergavevensters](https://help.tableau.com/current/pro/desktop/nl-nl/Map_Viewport_Parameters.htm) voor meer informatie.

**Opmerking:** ruimtelijke parameters kunnen alleen worden gemaakt met velden uit ruimtelijke data, zoals breedtegraad- en lengtegraadcoördinaten. Ze kunnen niet worden gemaakt met teksttekenreeksvelden. Een landveld is bijvoorbeeld een teksttekenreeks waarop een geografische rol is toegepast, maar het veld is nog steeds een teksttekenreeks.

### Een ruimtelijke parameter maken

Een parameter maken vanuit het deelvenster Data:

1. Klik op de vervolgkeuzepijl in de rechterbovenhoek en selecteer Parameter maken.
    
    U kunt ook met de rechtermuisknop op een veld klikken en Parameter maken selecteren.  
      
    ![Het dialoogvenster om een parameter te maken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/parameter_create.png)
2. Geef uw ruimtelijke parameter in het dialoogvenster Parameter maken een naam.
3. Open de vervolgkeuzelijst Datatype en selecteer Ruimtelijk.  
      
    ![Vervolgkeuzelijst Datatype in het dialoogvenster om een parameter te maken met het ruimtelijk type gemarkeerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/spatialtype_parameter.png)
4. Selecteer onder Toegestane waarden de optie Alle of Lijst.  
    Selecteer Lijst om de waarden invullen met behulp van WKT of vanuit een veld. Voor lijstdomeinparameters raden we aan een alias te gebruiken bij het geven van een naam aan uw parameter. In plaats van de ruimtelijke parameter POINT(-73.9856 40.7484079) te noemen, kunt u deze bijvoorbeeld Empire State Building noemen. Het gebruik van een alias is alleen beschikbaar voor lijstdomeinparameters.
5. Open het vervolgkeuzemenu naast Waarden toevoegen uit en selecteer een veld. U kunt de WKT-waarden ook rechtstreeks in het raster typen.
6. Selecteer OK.

De ruimtelijke parameter wordt onderaan in het deelvenster Data weergegeven, onder het gedeelte Parameters.

### Uw ruimtelijke parameter visualiseren

Als u de ruimtelijke parameter wilt visualiseren, gebruikt u de parameter in een berekening.

1. Selecteer Analyse > Berekend veld maken.
2. Geef uw berekende veld een naam in de Berekeningseditor die wordt geopend.
3. Sleep uw parameter in de Berekeningseditor naar de formule.
4. Selecteer OK.

Het nieuwe berekende veld wordt toegevoegd aan het deelvenster Data. Er staat een = voor het datatypepictogram om aan te geven dat het een berekend veld is. U kunt uw parameter nu visualiseren door deze op een kaartlaag te plaatsen of door op de pil te dubbelklikken.

U kunt de parameterwaarden wijzigen met behulp van een parameterbesturingselement, een parameteractie of een dynamische parameter.

### Een besturingselement voor een ruimtelijke parameter weergeven in de visualisatie

Een parameterbesturingselement is een werkbladkaart waarmee de parameterwaarde kan worden gewijzigd. Parameterbesturingselementen lijken op filterkaarten doordat ze besturingselementen bevatten waarmee de weergave kan worden gewijzigd.

Als u het besturingselement voor een ruimtelijke parameter wilt weergeven, klikt u met de rechtermuisknop (Ctrl-klik Mac) op de parameter in het deelvenster Data en selecteert u Parameter weergeven.  
  
![Contextmenu voor parameters met de optie Parameter weergeven gemarkeerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/parameter_save.png)  

Het ruimtelijke parameterbesturingselemenat kan op verschillende manieren worden gebruikt. Als type-in-besturingselement kunt u WKT typen om uw parameterwaarde in te stellen, of u kunt de alias van de parameter typen. U kunt ook lijsten of vervolgkeuzemenu's gebruiken om uw ruimtelijke parameters te bekijken.

Zie [Parameters maken](https://help.tableau.com/current/pro/desktop/nl-nl/parameters_create.htm) voor meer informatie over parameters en hoe u deze kunt gebruiken.

## Ruimtelijke operatoren

Vanaf Tableau versie 24.3 kunt u ruimtelijke operatoren gebruiken in een berekening.

Zie [Een eenvoudig berekend veld maken](https://help.tableau.com/current/pro/desktop/nl-nl/calculations_calculatedfields_formulas.htm) voor meer informatie over berekende velden en hoe u deze kunt gebruiken.

### Een berekend veld maken met behulp van een ruimtelijke operator

1. Selecteer in een werkblad in Tableau de opties Analyse > Berekend veld maken.
2. Geef uw berekende veld een naam in de Berekeningseditor die wordt geopend.
3. Gebruik in de Berekeningseditor een ruimtelijke operator in de formule.
    
    Bijvoorbeeld: UNION(\[Geometry\])
4. Selecteer OK.

Het nieuwe berekende veld wordt aan het deelvenster Data toegevoegd met een ![Gelijkteken en wereldbolpictogram om een ruimtelijk berekend veld aan te geven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/spatialcalculatedfieldlogo_28x15.png)pictogram vóór het datatypepictogram om aan te geven dat het een berekend veld is dat wordt gebruikt met een ruimtelijke operator.

### Ruimtelijke operatoren die beschikbaar zijn in Tableau

#### DIFFERENCE

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Operator</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>DIFFERENCE</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Definitie</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Berekent de delen van regio's die overblijven wanneer alle regio's in het tweede argument uit het eerste argument worden gehaald in overlappende gebieden. Verwijdert regio's uit het tweede argument in gebieden die niet overlappen.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Voorbeeld</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/spatialoperator_difference.png" alt="Venn-diagram waarbij alleen de linkerkant is gevuld en niet het midden, naast twee geografische gebieden waarbij alleen het verschil tussen de twee wordt getoond."></p></td></tr></tbody></table>

#### INTERSECTION

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Operator</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>INTERSECTION</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Definitie</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Berekent en retourneert de delen van regio's in het tweede argument die overlappen met regio's in het eerste argument.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Voorbeeld</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/spatialoperator_intersection.png" alt=""></p></td></tr></tbody></table>

#### SYMDIFFERENCE

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Operator</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>SYMDIFFERENCE</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Definitie</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Berekent alle delen van regio's uit het tweede argument die overlappen met regio's in het eerste argument en verwijdert deze uit beide. Retourneert de resterende delen van regio's uit beide argumenten.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Voorbeeld</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/spatialoperator_symdifference.png" alt="Venn-diagram waarbij het middelste gedeelte is weggelaten, naast een kaart van twee sets ruimtelijke data waarbij het overlappende gebied is weggelaten."></p></td></tr></tbody></table>

#### UNION

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Operator</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>UNION</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Definitie</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><strong>Monadische vereniging (één parameter) </strong></p><p>Syntaxis: <code>Union (Spatial)</code></p><ul><li><p>Punten en lijntekenreeksen: Retourneert de oorspronkelijke invoer.</p></li><li><p>Polygonen: Berekent de ruimtelijke eenheid door alle afzonderlijke polygonen in een multipolygoon op te lossen in grotere polygonen, indien ze elkaar overlappen. Retourneert een multipolygoon (dat soms uit één polygoon bestaat).</p></li></ul><p><strong>Dyadische vereniging (twee parameters) </strong></p><p>Syntaxis: <code>Union (Spatial, Spatial)
</code></p><ul><li><p>Punten en lijntekenreeksen: Combineert alle elementen van elk type van beide parameters.</p></li><li><p>Polygonen: Voert de ruimtelijke vereniging uit en lost alle polygonen van beide parameters op in grotere polygonen, indien ze elkaar overlappen. Retourneert een multipolygoon (dat soms uit één polygoon bestaat).</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Voorbeeld</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/spatialoperator_union.png" alt="Een kaart van de staat Washington met alle steden aangegeven met hun eigen polygoon, naast de omtrek van de staat Washington nadat de ruimtelijke operator Union is gebruikt in een berekend veld."></p></td></tr></tbody></table>