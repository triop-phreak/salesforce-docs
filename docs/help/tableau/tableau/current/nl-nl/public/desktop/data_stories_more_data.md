---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a2490bdae4ac15b92f8116744e082bf612c4ad3613a9cb8f6114dd70efd7ae55
title: Meer data toevoegen aan een Tableau-dataverhaal
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/data_stories_more_data.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/data_stories_more_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2cb13395c9d46a7ad9cd0a598c102bb09c28c1b83a982e44ffe1da9f0d523a80
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Meer data toevoegen aan een Tableau-dataverhaal

**Belangrijke wijzigingen voor Tableau Dataverhalen**

Tableau Dataverhalen zijn vanaf januari 2025 (2025.1) verouderd in Tableau Desktop, Tableau Cloud, en Tableau Server. Dankzij de vooruitgang in natuurlijke taaltechnologieën ontwikkelen we een verbeterde interface waarmee u gemakkelijker vragen kunt stellen over uw data en op de hoogte blijft van veranderingen. Zie [Hoe Tableau Pulse, mogelijk gemaakt door Tableau AI, de data-ervaring opnieuw vormgeeft](https://www.tableau.com/nl-nl/blog/tableau-pulse-and-tableau-ai) voor meer informatie.

Dataverhalen ondersteunt momenteel verhalen met twee dimensies en één meetwaarde, of één dimensie en maximaal 10 meetwaarden. Als u wilt schrijven over data die u niet op uw dashboard hoeft te tonen, gebruik dan een verborgen blad om uw dashboard te vereenvoudigen. Als u meer dan twee dimensies aan uw verhaal wilt toevoegen, voegt u dimensies samen of maakt u meerdere dataverhalen en stapelt u deze op elkaar.  
  

## Een verborgen blad gebruiken

Als u data hebt die u wilt opnemen in een Tableau-dataverhaal en niet alle data hoeft te tonen die tot het inzicht hebben geleid, kunt u een verborgen blad gebruiken om extra meetwaarden en dimensies aan uw verhaal toe te voegen zonder het dashboard onoverzichtelijk te maken.  
  

1. Sleep het Dataverhaal\-object naar uw dashboard om te zien over welke werkbladen u kunt schrijven in het dialoogvenster Dataverhaal. In dit voorbeeld zijn er twee werkbladen beschikbaar om over te schrijven.  
      
    ![Dialoogvenster Dataverhaal met twee beschikbare bladen: Toerisme per land/regio en Toerisme in de loop van de tijd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_story_configure_view.png)

1. Voeg een andere databron toe, zoals 'Bevolking', door naar het menu aan de linkerkant te navigeren, Zwevend te selecteren en dat blad naar uw dashboard te slepen.  
      
    ![Dialoogvenster Dataverhaal met drie beschikbare bladen: Bevolking, Toerisme per land/regio en Toerisme in de loop van de tijd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_stories_hidden_3.png)

Het dialoogvenster Dataverhaal wordt bijgewerkt met de nieuwe beschikbare databron.  

1. Klik in Lay-out en pas het formaat aan naar 1 x 1 om het blad te verbergen maar de onderliggende data in uw verhaal te behouden.  
      
    ![Het deelvenster Dashboard met Zwevend geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_stories_hidden_1.1.png)

U kunt nu uw verhalen configureren met behulp van dit verborgen blad.  

**Opmerking:** Mogelijk moet u extra legenda-elementen deselecteren om het blad verborgen te houden.  

## Samengevoegde afmetingen

Als uw data drie dimensies en één meetwaarde bevatten en een Discreet verhaal is, kunt u twee van deze dimensies samenvoegen (aan elkaar koppelen) door een berekend veld te maken.  
  

1. Klik op het werkblad dat u in uw verhaal wilt gebruiken, klik op Analyse en selecteer Berekend veld maken.
2. Geef het berekende veld een naam en gebruik de volgende formule om uw berekening te maken, waarbij u het + teken gebruikt om een join te maken van de dimensies.  
    \[Dimensie 1\] + \[Dimensie 2\]  
      
    ![Een berekeningsveld met de tekst '\[Bevolking 0-14\] + \[Bevolking 15-64\]'](Img/data_stories_concatenate.png)

> [!TIP]
> 
> Sleep uw dimensies naar het vak Berekend veld en plaats ze in de formule.  

1. Klik op OK.
2. Sleep uw nieuwe berekende veld naar het deelvenster Detail om het toegankelijk te maken in uw dataverhaal.

## Meerdere dataverhalen stapelen

Schrijf over meer meetwaarden en dimensies door meerdere Dataverhalen te maken en deze verticaal of horizontaal op uw dashboard te stapelen.  

Als u bijvoorbeeld een verhaal wilt maken over de werkelijke omzet versus de benchmarkomzet, kunt u twee verschillende verhalen maken (een met de werkelijke omzet en de eerste benchmark, en een andere met de werkelijke omzet en de tweede benchmark) en deze vergelijken.