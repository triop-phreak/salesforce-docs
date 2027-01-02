---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd3c3ec218ba640fcc27248e6078558627bdc60e37804af01c8be17895f83b1e
title: Een treemap maken
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/public/desktop/buildexamples_treemap.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/nl-nl/buildexamples_treemap.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7682f6707b51accc67351bccde15b44adcc2af9caca8a75f8b37528dee2e3970
description: Build a treemap to display data as nested rectangles sized and colored by measures.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een treemap maken

Gebruik treemaps om gegevens in geneste rechthoeken weer te geven. U gebruikt dimensies om de structuur van de treemap te definiëren en meetwaarden om de grootte of kleur van de afzonderlijke rechthoeken te bepalen. Treemaps zijn relatief eenvoudige datavisualisaties met een aantrekkelijke opmaak die inzicht kunnen bieden.

De basisbouwstenen voor een treemap zijn als volgt:

- **Markeringstype**: Automatisch of Vierkant
- **Kleur**: Dimensie of meetwaarde
- **Formaat**: Meetwaarde
- **Label** of Detail: Dimensie(s)

Volg de onderstaande stappen om een treemap te maken die de verzamelde verkooptotalen voor een reeks productcategorieën weergeeft.

1. Maak verbinding met de databron Voorbeeld - Superstore (indien nodig kunt u deze downloaden van de [Tableau Public-pagina met steekproefdata](https://public.tableau.com/app/learn/sample-data)).
2. Sleep de dimensie Subcategorie naar Kolommen.
    
    Er wordt een horizontale as met productcategorieën weergegeven.
3. Sleep de meetwaarde Verkoop naar Rijen.
    
    Tableau aggregeert de meetwaarde als een som, maakt een verticale as en geeft een staafdiagram weer, het standaard diagramtype als er een dimensie op de container Kolommen en een meetwaarde op de container Rijen is.
4. Klik op de werkbalk Laten zien en selecteer vervolgens het treemapgrafiektype.
    
    ![Een selectietool voor diagrammen waarmee het diagramtype Treemap wordt gemarkeerd.](/tableau/next/nl-nl/public/desktop/nl-nl/Img/tree_1.png)
    
    Tableau geeft de volgende treemap weer:
    
    ![Een treemap illustreert de verkoop van verschillende subcategorieën voor kantoorbenodigdheden, waarbij telefoons en stoelen als bestverkopende producten zijn gemarkeerd.](/tableau/next/nl-nl/public/desktop/nl-nl/Img/tree_2_10.0.png)
    
    In deze treemap worden zowel het formaat als de kleur van de rechthoeken bepaald door de waarde van Verkoop. Hoe groter de som van de verkopen voor elke categorie, hoe donkerder en groter het vak hiervoor.
5. Sleep de dimensie Verzendmodus naar Kleur op de kaart Markeringen. In de weergave die vervolgens wordt getoond, wordt met Verzendmodus de kleur van de rechthoeken bepaald en worden deze in vier hiermee overeenkomende afzonderlijke gebieden gesorteerd. Met Verkoop wordt het formaat van de rechthoeken bepaald:
    
    ![Een treemapdiagram waarin de verkoop in verschillende subcategorieën van producten wordt weergegeven.](/tableau/next/nl-nl/public/desktop/nl-nl/Img/tree_3_10.0.png)
6. Probeer een andere optie om de treemap te wijzigen: klik op de knop **Ongedaan maken** om Verzendmodus uit de weergave te verwijderen.
7. Sleep de meetwaarde Winst naar Kleur op de kaart Markeringen. Nu wordt met Winst de kleur van de rechthoeken en met Verkoop het formaat daarvan bepaald:
    
    ![Een treemapdiagram dat subcategorieën van producten weergeeft op basis van hun totale winst.](/tableau/next/nl-nl/public/desktop/nl-nl/Img/tree_4_10.0.png)

Bij treemaps zijn Formaat en Kleur de cruciale elementen. U kunt meetwaarden plaatsen op Formaat en Kleur, maar als u dat ergens anders doet, heeft dat geen effect. Treemaps kunnen een willekeurig aantal dimensies bevatten, waaronder één of zelfs twee dimensies die op Kleur zijn geplaatst. Verder wordt de kaart echter door het toevoegen van dimensies alleen maar in een steeds groter aantal kleinere rechthoeken opgedeeld. Zie [Voorbeeld – Meerdere velden op kleur](https://help.tableau.com/v0.0/public/desktop/nl-nl/viewparts_marks_markproperties_color_ex1.htm) voor informatie over het plaatsen van twee dimensies op Kleur in een treemap.