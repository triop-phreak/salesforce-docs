---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1358d18c08131422db400639810b4af79db1a6fbd179e15209abec005fc9262a
title: Een highlighttabel of heatmap maken
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/public/desktop/buildexamples_highlight.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/nl-nl/buildexamples_highlight.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 71508a263dff433546c3dfa4418c04ff7ea339fe920704faba8f2a47f26b3b82
description: Build a highlight table or heat map to compare categorical data using color and cell size.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een highlighttabel of heatmap maken

Gebruik highlighttabellen om categorische data te vergelijken met behulp van kleur.

In Tableau maakt u een highlighttabel door een of meer dimensies op de container Kolommen en een of meer dimensies op de container Rijen te plaatsen. Vervolgens selecteert u Vierkant als het markeringstype en plaatst u een meetwaarde die voor u interessant is op de container Kleur.

U kunt deze basishighlighttabel verbeteren door de grootte en vorm van de tabelcellen in te stellen om een heatmap te maken.

Volg deze stappen om een highlighttabel te maken om te onderzoeken hoe de winst varieert tussen regio's, productsubcategorieën en klantsegmenten:

1. Maak verbinding met de databron Voorbeeld - Superstore (indien nodig kunt u deze downloaden van de [Tableau Public-pagina met steekproefdata](https://public.tableau.com/app/learn/sample-data)).
2. Sleep de dimensie Segment naar Kolommen.
    
    Tableau maakt kopteksten met labels die zijn afgeleid van de namen van dimensieleden.
3. Sleep de dimensies Regio en Subcategorie naar Rijen en zet Subcategorie neer aan de rechterkant van Regio.
    
    Nu hebt u een geneste tabel met categorische data (dat wil zeggen de dimensie Subcategorie is genest binnen de dimensie Regio).
4. Sleep de meetwaarde Winst naar Kleur op de kaart Markeringen.
    
    Tableau aggregeert de meetwaarde als een som. De kleurlegenda weerspiegelt het continue databereik.
    
    ![Een heatmap die de winst per segment, regio en subcategorie weergeeft.](/tableau/next/nl-nl/public/desktop/nl-nl/Img/heat_6.png)
    
    In deze weergave ziet u alleen data voor de regio Centraal. Scrol naar beneden om data voor andere regio's te bekijken.
    
    In de regio Centraal blijken kopieerapparaten de meest winstgevende subcategorie te zijn (donkerblauw) en zijn inbindmachines en apparaten het minst winstgevend (diep oranje).
5. Klik op Kleur op de kaart Markeringen om configuratieopties weer te geven. In de vervolgkeuzelijst Rand selecteert u een middelgrijze kleur voor de celranden. Het is nu gemakkelijker om de afzonderlijke cellen in de weergave te zien:
    
    ![Bijgewerkte heatmap met middelgrijze kleur voor de celranden.](/tableau/next/nl-nl/public/desktop/nl-nl/Img/heat_8.png)
6. Het standaardkleurenpalet is Oranje-blauw uiteenlopend. Een palet Rood-zwart uiteenlopend is misschien geschikter voor winst. Om het kleurenpalet te wijzigen en de kleuren duidelijker te maken, doet u het volgende:
    
    - Beweeg over de kleurlegenda SOM(Winst), klik vervolgens op de vervolgkeuzepijl die verschijnt en selecteer Kleuren bewerken.
    - Selecteer in het dialoogvenster Kleuren bewerken in het veld Palet de optie Rood-zwart uiteenlopend in de vervolgkeuzelijst.
    - Schakel het selectievakje Volledig kleurbereik gebruiken in en klik op Toepassen en vervolgens op OK.
        
        ![Een kleurenpaletvenster met een rood-zwart uiteenlopende kleurenschaal. De kleurenschaal loopt van - € 5300 tot € 12.790. De optie Volledig kleurbereik gebruiken is geselecteerd.](/tableau/next/nl-nl/public/desktop/nl-nl/Img/heat_10.png)
        
        Wanneer u deze optie selecteert, kent Tableau het startnummer een volledige intensiteit toe en het eindnummer een volledige intensiteit. Als het bereik tussen -10 en 100 ligt, verandert de kleur die negatieve getallen vertegenwoordigt veel sneller van tint dan de kleur die positieve getallen vertegenwoordigt.
        
        Wanneer u Volledig kleurbereik gebruiken niet selecteert, wijst Tableau de kleurintensiteit toe alsof het bereik tussen -100 en 100 ligt, zodat de verandering in tint aan beide zijden van nul hetzelfde is. Het effect is dat de kleurcontrasten in uw weergave veel duidelijker worden.
        
        Zie [Kleurpaletten en -effecten](https://help.tableau.com/v0.0/public/desktop/nl-nl/viewparts_marks_markproperties_color.htm) voor meer informatie over kleuropties.
    
    ![Bijgewerkte weergave met een rood-zwart uiteenlopend kleurenpalet.](/tableau/next/nl-nl/public/desktop/nl-nl/Img/heat_11.png)

## De grootte wijzigen om een heatmap te maken

1. Sleep de meetwaarde Verkoop naar Formaat op de kaart Markeringen om de grootte van de vakken te bepalen aan de hand van de meetwaarde Verkoop. U kunt absolute verkoopcijfers (op grootte van de vakken) en winst (op kleur) vergelijken.
    
    In eerste instantie zien de markeringen er als volgt uit:
    
    ![Een weergave waarin de aanvankelijke grootte van de vakken wordt weergegeven.](/tableau/next/nl-nl/public/desktop/nl-nl/Img/heat_12.png)
2. Klik op **Formaat** op de kaart Markeringen om een grootteschuifregelaar weer te geven als u de markeringen wilt vergroten:
    
    ![Een menu met opties voor kleur, grootte, label, details en een schuifregelaar. Er zijn twee knoppen met de labels SUM(Winst) en SUM(Verkoop).](/tableau/next/nl-nl/public/desktop/nl-nl/Img/heat_13.png)
3. Sleep de schuifregelaar naar rechts totdat de vakken in de weergave de optimale grootte hebben. Nu is uw weergave compleet:
    
    ![Een weergave met vakken waarvan de grootte is aangepast.](/tableau/next/nl-nl/public/desktop/nl-nl/Img/heat_14.png)