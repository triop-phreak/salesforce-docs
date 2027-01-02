---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5ca6355cf72e349b77031a89791d7cb857370b6c2ea9072bcdd4de72eba3815f
title: Voorbeeld – Meerdere velden op kleur
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/viewparts_marks_markproperties_color_ex1.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/viewparts_marks_markproperties_color_ex1.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 696d38adcbf7caeef34ef1a12491713fcc81aabb76b2cee61a03a21aed5175d4
description: Example of using multiple fields on color to build a treemap.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Voorbeeld – Meerdere velden op kleur

Als u een veld neerzet op Kleur en vervolgens een ander veld neerzet op Kleur, vervangt het tweede veld het eerste veld. Afhankelijk van het grafiektype, bijvoorbeeld treemaps en puntengrafieken, kunt u echter meerdere velden neerzetten op Kleur. U kunt het ene veld gebruiken om de tint in te stellen en het andere om de gradaties binnen die tint weer te geven.

Volg deze stappen en gebruik de databron Voorbeeld - Superstore om een treemap te maken met twee velden op Kleur.

1. Sleep Categorie en Subcategorie naar Kolommen.
2. Sleep Verkoop naar Formaat op de kaart Markeringen.
3. Klik op Laten zien in de werkbalk en selecteer vervolgens het grafiektype Treemap.
    
    ![Preview van 'Laten zien' met een gehighlighte treemap.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/showme_treemap.png)
    
    Tableau verplaatst alle velden naar de kaart Markeringen en zet SUM(Verkoop) op zowel Formaat als Kleur, en Categorie en Subcategorie op Label:
    
    ![Een treemap geeft de totale omzet per categorie en subcategorie weer.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/twocolor_treemap_10.0.png)
4. Klik op het labelpictogram links van Categorie op de kaart Markeringen en selecteer Kleur:
    
    ![De kaart Markeringen met de vervolgkeuzelijst Categorie uitgevouwen en de kleuroptie geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/twocolor_treemap2_10.0.png)
    
    Categorie vervangt SUM(Verkoop) op Kleur. De markeringen worden nog steeds bepaald door de som van Verkoop, maar nu worden ze gekleurd op basis van Categorie:
    
    ![Een treemap met drie kleuren die de verkopen in drie categorieën en hun subcategorieën weergeeft.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/twocolor_treemap3_10.0.png)
5. Klik op het labelpictogram links van Subcategorie op de kaart Markeringen en selecteer Kleur.
    
    Tableau gebruikt duidelijke, categorische kleuren voor het eerste veld, Categorie, en een reeks opeenvolgende tinten om waarden voor het tweede veld, Subcategorie, te onderscheiden:
    
    ![Een treemap met verschillende kleuren die zijn geselecteerd om de verkopen in drie categorieën en hun subcategorieën weer te geven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/twocolor_treemap4_10.0.png)
    
    Het formaat van de afzonderlijke rechthoeken wordt nog steeds bepaald door Verkoop, op basis van Categorie en Subcategorie.
    
    De twee velden op Kleur (Categorie en Subcategorie) zijn binnen een hiërarchie aan elkaar gerelateerd, dus als u hun posities op de kaart Markeringen omwisselt, waardoor Subcategorie wordt verplaatst naar een positie boven Categorie, is het effect hetzelfde als wanneer u Categorie helemaal uit de weergave had verwijderd. De treemap wordt gewijzigd om voor elke Subcategorie een uniek gekleurde rechthoek te tonen:
    
    ![Een treemap met uniek gekleurde rechthoeken voor elke subcategorie.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/twocolor_treemap5_10.0.png)
    
    Wanneer de twee velden op Kleur niet binnen een hiërarchie aan elkaar gerelateerd zijn, kunt u de volgorde van de velden op de kaart Markeringen omwisselen, zodat het veld dat werd gebruikt voor categorische kleuren, wordt gebruikt voor opeenvolgende tinten, en omgekeerd.
    
    Als u niet tevreden bent met de kleuren die Tableau gebruikt, kunt u deze wijzigen. Om het dialoogvenster Kleuren bewerken te openen, voert u een van de volgende handelingen uit:
    
    - Dubbelklik in Tableau Desktop op de kleurlegenda.
    - Klik in Tableau Server of Tableau Cloud op de vervolgkeuzepijl in de rechterbovenhoek van de legenda.
6. Maak de weergave leesbaarder door Categorie, Subcategorie en Verkoop toe te voegen aan Label. Gebruikers kunnen de muis bewegen om knopinfo te zien voor een rechthoek die standaard te klein is om tekst te tonen.
    
    ![Een treemap met uniek gekleurde rechthoeken voor elke subcategorie en knopinfo voor elke rechthoek.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/twocolor_treemap6_10.0.png)