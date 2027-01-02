---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1eb281fb6b7f8e9b96fb9037a2913fc4ca62173bb388172c22670758cf466556
title: Aangepaste meetwaarderelaties maken in uw Tableau-dataverhaal
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/data_stories_relationship_story.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/data_stories_relationship_story.htm
source_site: help.tableau.com
content_type: documentation
content_hash: da217005565870006ec4539d718b1dcf3e0e77a9d78826cf2bf84b2ba356fd45
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Aangepaste meetwaarderelaties maken in uw Tableau-dataverhaal

**Belangrijke wijzigingen voor Tableau Dataverhalen**

Tableau Dataverhalen zijn vanaf januari 2025 (2025.1) verouderd in Tableau Desktop, Tableau Cloud, en Tableau Server. Dankzij de vooruitgang in natuurlijke taaltechnologieën ontwikkelen we een verbeterde interface waarmee u gemakkelijker vragen kunt stellen over uw data en op de hoogte blijft van veranderingen. Zie [Hoe Tableau Pulse, mogelijk gemaakt door Tableau AI, de data-ervaring opnieuw vormgeeft](https://www.tableau.com/nl-nl/blog/tableau-pulse-and-tableau-ai) voor meer informatie.

U kunt een relatieverhaal maken in uw Tableau-dataverhaal om te zien hoe data zich verhouden tot een andere dataset. Om een relatieverhaal op te bouwen, moet u minimaal twee meetwaarden en één dimensie hebben. Data die u wilt vergelijken, worden vaak gegroepeerd in één datakolom met de naam 'Jaar' of 'Maand', met waarden als '2022' of 'Maart'.

U kunt [Een eenvoudig berekend veld maken](https://help.tableau.com/current/pro/desktop/nl-nl/calculations_calculatedfields_formulas.htm) om '2022' te scheiden van '2021' (of maart van februari), zodat u de twee tijdsperioden in een relatieverhaal kunt vergelijken.  
  

1. Begin in het blad dat u wilt gebruiken in uw Dataverhaal.
2. Klik op Analyse en selecteer Een berekend veld maken.
3. Maak een berekend veld, zoals 'Huidige periode'.  
      
    ![Een berekend veld met de tekst: Als DATETRUNC ('jaar', \[Jaar\])= {MAX(DATETRUNC('jaar', \[Jaar\]))} THEN \[Aantal records\] END](Img/data_stories_calcfield_current.png)

> [!TIP]
> 
> Volg de structuur van het berekende veld dat hier wordt getoond, maar vervang uw eigen namen van dimensies of meetwaarden (oranje tekst).  

1. Maak een berekend veld, zoals 'Vorige periode'.  
      
    ![Een berekend veld met de tekst: Als DATETRUNC ('jaar', \[Jaar\])= DATEADD('jaar', -1, {MAX(DATETRUNC('jaar', \[Jaar\]))}) THEN \[Aantal records\] END](Img/data_stories_calcfield_previous.png)

1. Sleep de nieuwe meetwaarden naar de markering Detail.
2. Klik vanuit uw dashboard op het verhaal en voeg de twee nieuwe meetwaarden toe aan uw Dataverhaal.  
      
    ![Dialoogvenster Dataverhaal geopend op het tabblad Veld met beschikbare dimensies en meetwaarden.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/data_stories_calcfield_addnew.png)

1. Klik vanuit uw dashboard op het pictogram Instellingen in de linkerbovenhoek van uw Dataverhaal-object.
2. Klik op het tabblad Relaties in het dialoogvenster Dataverhaal.
3. Configureer een relatieverhaal met de twee aangepaste meetwaarden.  
      
    ![Het dialoogvenster Dataverhaal-instellingen wordt geopend op het tabblad Relaties. Het selectievakje Huidige/Meest recente versus Vorige periode is aangevinkt. De gerelateerde meetwaarden zijn SUM(Vorige periode) en SUM(Huidige periode).](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/data_stories_set_relationship.png)

1. Klik op Opslaan.

Uw verhaal schrijft nu zinnen die de aangepaste meetwaarden vergelijken.