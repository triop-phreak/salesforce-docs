---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 23bc5747f2ce4af08724fa60ec1800ad6fab7d68c469b4fcbd0808350f07f195
title: "Voorbeeld: Een parameter toevoegen aan een kaartweergave"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/parameters_ex1parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/parameters_ex1parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 32dc6b49ba96aff2dea0e5f371254643ceb023e3a56c5064b4cc68e92f28f11d
description: "example: add a parameter to a map view to set a birth rate threshold."
products:
  - Tableau Desktop
  - Tableau Public
---
[Doorgaan naar hoofdinhoud](#main-content)

# Voorbeeld: Een parameter toevoegen aan een kaartweergave

In dit voorbeeld wordt de voorbeelddatabron World Indicators gebruikt om het volgende te demonstreren:

- Een kaartweergave maken die het geboortecijfer voor elk land ter wereld weergeeft.
- Een berekend veld maken dat landen/regio's met een laag geboortecijfer onderscheidt van landen/regio's met een hoog geboortecijfer.
- Een parameter maken en weergeven, zodat gebruikers de drempelwaarde voor een laag of hoog geboortecijfer kunnen instellen.

## Een kaartweergave maken

1. Dubbelklik in het deelvenster Data op Lengtegraad en op Breedtegraad.
    
    Tableau stelt Lengte in op Kolommen, Breedte op Rijen, en geeft een kaart van de wereld weer.
2. Sleep de dimensie Jaar naar Filters.
3. Selecteer in het dialoogvenster Veld filteren \[Jaar\] de optie Jaar en klik op Volgende:
    
    ![Een filtervelddialoogvenster met een lijst met opties voor het filteren van data op jaar.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/parameter_example1.png)
4. Selecteer in het dialoogvenster Filter \[Jaar van Jaar\] de optie 2012, en klik vervolgens op OK:
    
    ![Een filterdialoogvenster met selectievakjes voor het selecteren van de jaren 2002 tot en met 2012.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/parameter_example2.png)
5. Sleep de dimensie Land naar Detail.
6. Stel het markeringstype in op Kaart:
    
    ![Het vervolgkeuzemenu in de kaart Markeringen is uitgevouwen en toont verschillende grafiektypeopties, met de kaart geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/filled_pie1.png)
7. Sleep de meting van Geboortecijfer naar Label.

U hebt nu een kaart met geboortecijfers voor landen/regio's over de hele wereld:

![Een wereldkaart met percentagelabels.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/parameter_example4.png)

U kunt inzoomen op de kaart of eroverheen bewegen om knopinfo voor een land te bekijken.

## Een berekend veld maken om een drempelwaarde instellen

Vervolgens maakt u onderscheid tussen een laag en een hoog geboortecijfer.

1. Selecteer in het bovenste menu Analyse > Berekend veld maken.
2. Noem het veld `High Birth Rate` en typ of plak deze berekening in het formuleveld:
    
    `IF ([Birth Rate]) >= 0.014 THEN "High" ELSE "Low" END`
    
    De waarde 0,014 komt overeen met 1,4%. De werkelijke waarden die we op de kaart kunnen zien, variëren van minder dan 1% tot bijna 5%.
    
    Wanneer u klikt OK om deze berekening toe te passen en op te slaan, categoriseert Tableau deze als een dimensie.
3. Sleep Hoog geboortecijfer naar Kleur.
    
    De kaart toont nu landen/regio's met een laag geboortecijfer in één kleur en landen/regio's met een hoog geboortecijfer in een andere kleur:
    
    ![Een kaart die de wereldwijde verschillen in geboortecijfers illustreert.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/parameter_example6.png)
    
    Maar de definitie van een hoog geboortecijfer als alles wat gelijk is aan of groter is dan 1,4%, is willekeurig: die waarde is gekozen omdat de landen/regio's van de wereld daardoor ongeveer gelijk worden verdeeld.
    
    In plaats daarvan kunt de drempelwaarde door gebruikers laten definiëren, of hen een besturingselement geven waarmee ze kunnen zien hoe de kaart verandert als ze de drempelwaarde wijzigen. Hiervoor maakt u een parameter.
    
    ## Een parameter maken

1. Klik met de rechtermuisknop (Ctrl+Klik op een Mac) in het deelvenster Data en selecteer Maken > Parameter.
    
    **Opmerking**: als u op een veld in het deelvenster Data klikt, worden sommige velden mogelijk ingevuld. U kunt de velden zo nodig wijzigen.
2. Geef in het dialoogvenster Parameter maken de nieuwe parameter de naam `Set Birth Rate` en configureer deze zoals weergegeven:
    
    ![Een deelvenster voor het bewerken van parameters met opties om de parameter een naam te geven en eigenschappen en een waardebereik in te stellen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/parameter_example7.png)
    
    Voor informatie over de velden in het dialoogvenster Parameter maken raadpleegt u [Parameters maken](https://help.tableau.com/current/public/desktop/nl-nl/parameters_create.htm).
    
    Omdat het Datatype Zwevend is, zal de parameterbesturing, wanneer u deze in de volgende procedure weergeeft, de vorm hebben van een schuifregelaar. Dit komt doordat zwevende-kommawaarden continu zijn: er zijn oneindig veel mogelijke waarden.
    
    Met de Huidige waarde wordt de standaardwaarde voor de parameter ingesteld: 0,019 is 1,9%. In de sectie Waardenbereik worden de minimum- en maximumwaarde en de stapgrootte ingesteld, dat wil zeggen de kleinste hoeveelheid waarmee de waarde kan veranderen.
3. Klik op OK.

## Parameterbesturingselement maken en weergeven

Nu moet u de parameter verbinden met het veld Hoog geboortecijfer.

1. Klik met de rechtermuisknop op Hoog geboortecijfer in het deelvenster Data en selecteer Bewerken.
2. Vervang de hardgecodeerde waarde 0,014 in de velddefinitie door de parameternaam:
    
    `IF ([Birth Rate]) >= [Set Birth Rate] THEN "High" ELSE "Low" END`
    
    Klik vervolgens op OK.
3. Klik met de rechtermuisknop op de parameter Geboortecijfer instellen in het deelvenster Data en selecteer Parameterbesturingselement tonen.

Het parameterbesturingselement wordt standaard rechts weergegeven. Nu kunnen u en de gebruikers van uw weergave deze waarde stapsgewijs verhogen of verlagen om te zien hoe het wijzigen van de definitie van 'hoog geboortecijfer' de kaart beïnvloedt.

![Een kaart die de wereldwijde variaties in geboortecijfers illustreert, met een parametervak waarmee de gebruiker de scores op een bepaald niveau kan bekijken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/parameter_example8.png)