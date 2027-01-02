---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 056a3840ebea9d24020ae49bb99e76bf5eb25e79250b6ea6111644c0f09fcea8
title: Uw Tableau-dataverhaal aanpassen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/data_stories_customize.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/data_stories_customize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1de01a1740a23dcf07dd385a54236b959cff157b21567d6a02eac066e3f85223
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Uw Tableau-dataverhaal aanpassen

**Belangrijke wijzigingen voor Tableau Dataverhalen**

Tableau Dataverhalen zijn vanaf januari 2025 (2025.1) verouderd in Tableau Desktop, Tableau Cloud, en Tableau Server. Dankzij de vooruitgang in natuurlijke taaltechnologieën ontwikkelen we een verbeterde interface waarmee u gemakkelijker vragen kunt stellen over uw data en op de hoogte blijft van veranderingen. Zie [Hoe Tableau Pulse, mogelijk gemaakt door Tableau AI, de data-ervaring opnieuw vormgeeft](https://www.tableau.com/nl-nl/blog/tableau-pulse-and-tableau-ai) voor meer informatie.

U kunt aangepaste taal gebruiken, afgestemd op uw doelgroep, om uw Tableau-dataverhalen aan te vullen met inzichten die specifiek zijn voor uw bedrijf. Identificeer de analyses en data uit het Dataverhaal die het belangrijkst zijn voor uw doelgroep, en gebruik uw eigen taal om het meest impactvolle verhaal te maken. Net als bij het algemene Tableau-dataverhaal zijn de data en variabelen die in aangepaste inhoud worden gebruikt dynamisch en passen ze zich samen met het dashboard aan.  

## Uw eigen inzichten toevoegen

1. Klik in uw Dataverhaal op Bewerken om het dialoogvenster Bewerken te openen.
2. Zoek het gedeelte waarover u wilt schrijven en klik op Aangepast item toevoegen.  
      
    ![Dialoogvenster Verhaal bewerken waarmee gebruikers kunnen kiezen welke zinnen in een verhaal verschijnen](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_stories_custom_add.png)
3. Voer uw aangepaste tekst in het veld dat verschijnt in.
4. Klik op Opslaan.

## Kop- en voetteksten toevoegen

U kunt boven- en onderaan uw Dataverhaal aangepaste tekst invoegen. Met kop- en voetteksten kunt u uw eigen kwalitatieve analyse aan verhalen toevoegen, aanvullende uitleg over datatrends toevoegen of juridische en privacyvrijwaringen bijvoegen.  
  

1. Klik in uw Dataverhaal op Bewerken om het dialoogvenster Bewerken te openen.
2. Klik op de schakelaar Opmerking tonen.
3. Voer uw aangepaste opmerking in.  
      
    ![Dialoogvenster Verhaal bewerken met de schakelaar Opmerking tonen in de positie Aan. In de aangepaste opmerking staat 'Dit is mijn aangepaste opmerking'.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_stories_custom_note.png)
4. Klik op Opslaan.

Uw opmerking wordt nu bovenaan of onderaan uw Dataverhaal getoond.  

## Functies toevoegen

Het gebruik van een functie in uw Dataverhaal is een geweldige manier om uw verhaal aan te passen en de inzichten te vinden die voor u en uw bedrijf het belangrijkst zijn.

Als u bijvoorbeeld de gemiddelde som van de inkomsten uit toerisme over een bepaalde periode wilt weten, selecteert u Gemiddelde als uw functie en geeft u de meetwaarde vervolgens de naam SUM(Inkomend toerisme). Dit retourneert de gemiddelde som van inkomend toerisme.  
  

1. Klik in uw Dataverhaal op Bewerken om het dialoogvenster Bewerken te openen.
2. Klik op het menu aan de rechterkant van het venster en selecteer Functie toevoegen.  
      
    ![Dialoogvenster Verhaal bewerken waarin één verhaalzin is geselecteerd, zodat het menu open is. De optie 'Functie toevoegen' is gemarkeerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_stories_custom_add_function.png)
3. Selecteer een Dataverhaal-functie en vul de vereiste velden in.  
      
    ![Een open veld waarin u de functie kunt typen en vervolgkeuzemenu's voor het definiëren van een aangepaste functie, dimensie, meetwaarde en filterdimensiewaarde.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_stories_custom_add_function_complete.png)
4. Klik op Toevoegen aan sectie.
5. Klik op Opslaan.  
      
    ![Een voorbeeldverhaal met een aangepaste opmerking in de voettekst. De aangepaste opmerking is gemarkeerd en de rest van het verhaal bevindt zich in de schaduw. Op de opmerking staat: 'Gemiddelde som per jaar 434,09 miljard'.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_stories_function_story.png)

De aangepaste inhoud wordt nu getoond in uw Dataverhaal.  
  

## Voorwaarden toevoegen

Voor elke aangepaste zin die u schrijft, kunt u een voorwaarde toevoegen die bepaalt of de zin in uw tekst wordt gerenderd in uw Dataverhaal. Als aan de voorwaarde is voldaan, verschijnt de aangepaste zin in uw verhaal. Als niet aan de voorwaarde wordt voldaan, wordt de aangepaste zin niet weergegeven.  

U kunt meerdere voorwaarden toepassen op elke aangepaste zin en de voorwaarden kunnen worden gecombineerd met behulp van de knoppen Elke of Alle in het dialoogvenster Een voorwaarde toevoegen.

Voorwaardelijke verklaringen worden het vaakst gebruikt bij numerieke vergelijkingen, maar de functie ondersteunt ook tekenreeksmatching met behulp van de symbolen gelijk (=) of niet gelijk (!=).  
  

1. Klik in uw Dataverhaal op Bewerken om het dialoogvenster Bewerken te openen.
2. Voer uw aangepaste zin in.
3. Klik op het menu aan de rechterkant van het venster en selecteer Voorwaarde toevoegen.
4. Definieer de aangepaste functie die moet worden gebruikt om de voorwaardelijke logica van informatie te voorzien. In dit voorbeeld geeft de zin 'We hebben ons quotum gehaald' aan of de som van het inkomend toerisme groter is dan 5 biljoen.  
    ![Een tekstveld waarin u een voorwaarde kunt invoeren. Er is een knop voor 'Voorwaarde toevoegen' en twee formulevelden om te definiëren wanneer aan de voorwaarde wordt voldaan.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_stories_custom_add_condition.png)
5. Klik op Toevoegen aan sectie.
6. Klik op Opslaan.

De aangepaste zin verschijnt nu alleen in uw Dataverhaal als aan de voorwaarden is voldaan.  

## Aangepaste inhoud dupliceren

U kunt eenvoudig aangepaste inhoud dupliceren die aan uw Dataverhaal is toegevoegd, waardoor het eenvoudiger wordt om verschillende varianten van een zin samen te stellen. We raden u aan een volledig opgebouwde aangepaste zin te kopiëren bij het toepassen van drempelwaarden, het inbouwen van taalvariaties en het maken van verschillende logische variaties.  
  

1. Klik in uw Dataverhaal op Bewerken om het dialoogvenster Bewerken te openen.
2. Maak een aangepaste zin, eventueel compleet met functies en voorwaarden.
3. Klik in het venster met de voltooide zin op het menu aan de rechterkant van het vak en selecteer Dupliceren.  
    ![Dialoogvenster Verhaal bewerken waarin één verhaalzin is geselecteerd, zodat het menu open is. De optie 'Dupliceren' is gemarkeerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_stories_custom_duplicate.png)
4. Klik in uw gedupliceerde zin, update deze naar wens en klik op Toevoegen aan sectie.
5. Klik op Opslaan.

Wanneer u een zin kopieert, worden ook alle functies en voorwaardelijke verklaringen gekopieerd. Het gekopieerde opsommingsteken verschijnt direct onder het oorspronkelijke opsommingsteken in dezelfde sectie.

**Opmerking**: Gekopieerde opsommingstekens kunnen alleen worden toegevoegd aan de sectie waarin het originele opsommingsteken zich bevindt.  

## Aangepaste inhoud toevoegen aan secties voor het weergeven van meer details

Voor verhalen met twee dimensies wordt elke sectie na de eerste sectie een sectie voor het weergeven van meer details genoemd. Secties voor het weergeven van meer details richten zich op een individuele primaire dimensie-entiteit (dat wil zeggen Noord- en Zuid-Amerika in het volgende voorbeeld).  

Omdat de secties voor het weergeven van meer details dezelfde inhoudsstructuur hebben, wordt aangepaste inhoud die in de eerste sectie (d.w.z. Europa) is toegevoegd, toegepast op elke extra sectie (d.w.z. Noord- en Zuid-Amerika). U kunt alleen inhoud maken of bewerken in de eerste sectie voor het weergeven van meer details.  
  

1. Klik in uw Dataverhaal op Bewerken om het dialoogvenster Bewerken te openen.
2. Klik in de eerste sectie voor het weergeven van meer details op Aangepast item toevoegen aan elke entiteit.
3. Voer uw aangepaste inhoud in.
4. Klik op Opslaan.  
      
    ![Dialoogvenster Verhaal bewerken met een knop met de tekst 'Aangepast item toevoegen aan elke entiteit'](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_stories_custom_drilldown_after.png)

Aangepaste inhoud in secties voor het weergeven van meer details heeft al een contextvariabele met de naam Huidige categoriewaarde (dynamisch). Hierdoor wordt een optie voor de dimensiewaarde gemaakt met de naam Huidige categoriewaarde (dynamisch), die altijd de sectie vertegenwoordigt waar de sectie voor het weergeven van meer details over gaat.

> [!TIP]
> 
> Als u inhoud wilt maken die alleen in één specifieke sectie voor het weergeven van meer details verschijnt, kunt u voorwaardelijke logica gebruiken om ervoor te zorgen dat deze alleen wordt geschreven waar dat nodig is.

## Andere artikelen in deze sectie