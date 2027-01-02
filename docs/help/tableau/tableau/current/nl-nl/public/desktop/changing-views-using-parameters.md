---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 72141667d4d179ff0ea27b2b9d5a7ba1a470d8510af5dfa703b2dbd88a636dda
title: Parameters gebruiken om weergaven interactiever te maken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/changing-views-using-parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/changing-views-using-parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0a773a8042708a0cfa4a206eeeddb09e50c565482c6dde9196802a18c8b807a1
description: Use parameters and calculated fields to let viewers interactively change what a view displays.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Parameters gebruiken om weergaven interactiever te maken

Parameters zijn handig als u interactiviteit en flexibiliteit aan een rapport wilt toevoegen, of wilt experimenteren met wat-als-scenario's. Stel dat u niet zeker weet welke velden u in uw weergave moet opnemen of welke opmaak het beste zou werken voor uw kijkers. Dan kunt u parameters in uw weergave opnemen, zodat viewers kunnen kiezen hoe ze de data willen bekijken.

Wanneer u parameters gebruikt, moet u deze op de een of andere manier aan de weergave koppelen:

- U kunt parameters gebruiken in berekeningen en berekende velden die in de weergave worden gebruikt.
- U kunt het besturingselement Parameter in de weergave weergeven, zodat gebruikers parameters kunnen selecteren.
- U kunt naar parameters verwijzen in [parameteracties](https://help.tableau.com/current/public/desktop/nl-nl/actions_parameters.htm).

Bepaal voordat u begint welke velden u interactief wilt maken. U kunt gebruikers bijvoorbeeld toestaan de categorieën binnen een dimensie op kleur te bekijken, of verkoopdata over een door hen gekozen periode te bekijken, enz. Met het hier beschreven voorbeeld wordt een tabel opgezet waarvoor gebruikers de dimensies kunnen selecteren die in de kolommen en rijen moeten worden weergegeven.

**Een video bekijken:** bekijk [Parameters | Onvoorstelbare mogelijkheden!](https://youtu.be/Xk9HnpmWtsU) (in het Engels) (45 minuten) voor een diepgaande presentatie.  
  
**Meer informatie**: raadpleeg [Parameters gebruiken om meerdere weergaven aan uw visualisatie toe te voegen](http://www.tableau.com/nl-nl/about/blog/2015/7/lrtt-parameters-alter-your-viz-40767) in het Tableau-[blog](https://www.tableau.com/nl-nl/about/blog) (in het Engels) evenals meerdere praktische onderwerpen over het gebruik van parameters op de website van [Data School](https://www.thedataschool.co.uk/).

## De parameters maken

Bij deze stappen wordt de voorbeeldwerkmap Superstore gebruikt om nieuwe parameters te maken.

1. Open eerst Tableau Desktop en vervolgens de voorbeeldwerkmap Superstore.
2. Klik in het deelvenster Data op de vervolgkeuzepijl in de rechterbovenhoek en selecteer Parameter maken.
3. Voer in het dialoogvenster Parameter maken de volgende stappen uit:

1. Geef de parameter een naam, zodat kijkers kunnen zien wat het veranderen ervan zal betekenen. In dit voorbeeld wordt **Kop Kolom 1 selecteren** gebruikt.
2. Selecteer voor **Datatype** de optie **Tekenreeks**.
3. Selecteer voor **Toegestane waarden** de optie **Lijst**, typ **Geen** als de eerste waarde in de lijst en druk vervolgens op **Enter**.
4. Maak de lijst compleet door de namen te typen van de extra dimensievelden die u via de parameter wilt laten zien.
    
    **Opmerking:** In dit voorbeeld worden de velden voor klantnaam, klantsegment, regio, afdeling en categorie gebruikt. Dit zijn allemaal dimensies van hetzelfde datatype (tekenreeks). Als u een meetwaarde zoals winst in deze lijst wilt opnemen, kunt u deze meetwaarde bijvoorbeeld omzetten in een tekenreekswaarde. Dit door u door het berekende veld samen te stellen met de functie `STR()`. In dit artikel wordt alleen het scenario met één datatype beschreven.
    
    De aliassen **Weergeven als** zijn standaard de veldnaam en voor deze oefening kunt u deze laten zoals ze zijn.
    
    ![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/change-view-parameters-DPV.png)
5. Klik op **OK** om terug te gaan naar het dialoogvenster Berekend veld.

5. Herhaal de vorige stap om de volgende aanvullende parameters in te stellen:
    
    - Kop Kolom 2 selecteren
    - Kop Rij 1 selecteren
    - Kop Rij 2 selecteren
    
    **Tip:** In plaats van elke waarde in de lijst te typen, klikt u op **Waarden toevoegen van > Parameters** om de waarden toe te voegen vanuit **Kop Kolom 1 selecteren**.

## Berekend veld maken

Bij deze stappen wordt het Superstore-voorbeeld gebruikt om de berekende velden samen te stellen die gebruik zullen maken van uw parameters.

1. Klik in het deelvenster Data op de vervolgkeuzepijl in de rechterbovenhoek en selecteer Berekend veld maken.
2. Typ in het dialoogvenster Berekend veld voor Naam Categorie Kolom 1.
3. Maak in het dialoogvenster Berekend veld voor **Formule** de volgende berekening:
    
    `CASE [Select Column 1 Heading]   WHEN 'Customer Name' THEN [Customer Name]   WHEN 'Customer Segment' THEN [Customer Segment]   WHEN 'Region' THEN [Region]   WHEN 'Department' THEN [Department]   WHEN 'Category' THEN [Category]   ELSE ''   END`
    
    ![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/change-views-parameters2.png)
    
    Controleer of het statusbericht aangeeft dat de formule geldig is en klik vervolgens op **OK**.
    
    **Opmerking:** ELSE is verantwoordelijk voor de waarde **Geen** die u in de parameter hebt opgenomen en retourneert een lege tekenreeks.
4. Maak nog drie berekende velden, één voor elke aanvullende parameter die u hebt gemaakt:
    
    | Parameternaam | Naam van berekend veld |
    | --- | --- |
    | Kop Kolom 2 selecteren | Categorie Kolom 2 |
    | Kop Rij 1 selecteren | Categorie Rij 1 |
    | Kop Rij 2 selecteren | Categorie Rij 2 |
    
    De basisformule voor elk berekend veld is hetzelfde als in de vorige stap, behalve dat u in elke `CASE``statement.` naar een andere parameter verwijst,

## Kijkers een manier bieden om met weergaven te communiceren

Maak vervolgens het parameterbesturingselement beschikbaar, zodat gebruikers de categorieën kunnen selecteren die ze willen weergeven.

1. Ga als volgt te werk voor elke parameter die u hebt gemaakt:
    
    Klik onder Parameters met de rechtermuisknop op de parameter en selecteer **Parameterbesturingselement tonen**.
    
    ![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/change-views-parameters4.png)
2. Sleep vanuit het deelvenster Data de berekende velden die u hebt gemaakt naar de containers Kolommen en Rijen.
3. Sleep vanuit het deelvenster Data een meetwaarde naar de weergave. In dit voorbeeld wordt **Verkoop** geplaatst op **Label** op de kaart Markeringen.
4. Test uw parameters door velden in de parameterbesturingselementen te selecteren.
    
    **Tips:**
    
    - Sorteer de dynamische dimensievelden alfabetisch.
    - Verberg veldlabels voor rijen en kolommen.
    
    ![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/change-views-parameters5.png)
5. Stel alle parameters weer in op **Geen** en publiceer de werkmap naar Tableau Server.
    
    ![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/change-views-parameters6.png)
    
    Kijkers kunnen hun eigen rapporten opstellen, hun parameterinstellingen opslaan en weergaven met anderen delen.

## Aanvullende informatie

Zie [Meetwaarden omwisselen met behulp van parameters](https://help.tableau.com/current/pro/desktop/nl-nl/parameters_swap.htm) voor informatie over het dynamisch samenstellen van weergaven.

Raadpleeg [Parameters maken](https://help.tableau.com/current/public/desktop/nl-nl/parameters_create.htm) en de gerelateerde onderwerpen in de Help van Tableau voor informatie over de verschillende gebieden in de Tableau-interface waarin u parameters kunt maken en opnemen.

**Vrijwaring**: Dit onderwerp bevat informatie over parameters uit een blog van derden, [The Information Lab: Data School](http://www.thedataschool.co.uk/blog/) (in het Engels). Hoewel we er alles aan doen om verwijzingen naar inhoud van derden accuraat te houden, kan de informatie die we hier verstrekken zonder voorafgaande kennisgeving veranderen als de inhoud op de website van de derde partij verandert.