---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9267ffa7038f281663ad50465cd4da30b23429eb7723e5854b3b6ebfb6dafb52
title: Een gelijktijdig bestaande visualisatie configureren met behulp van een parameter en een set
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/co_occurrence.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/co_occurrence.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e6da687907a6117917d2d494c313ec5c2f6d5a365346216b02a38f8f5d13bd6f
description: Create a co-occurrence visualization with a parameter and a set for market basket analysis.
products:
  - Tableau Desktop
  - Tableau Public
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een gelijktijdig bestaande visualisatie configureren met behulp van een parameter en een set

U kunt gelijktijdig bestaande visualisaties maken in Tableau. Met een gelijktijdig bestaande visualisatie kunnen gebruikers één veldwaarde kiezen en vervolgens zien met welke andere veldwaarden deze gelijktijdig voorkomt, en hoe vaak. Een praktische toepassing van een dergelijke analyse is een marktmandanalyse, die u kunt gebruiken om het koopgedrag van klanten te verkennen en te begrijpen. U kunt een marktmandanalyse gebruiken om vragen als de volgende te beantwoorden:

- Hoeveel mensen hebben zowel product A als product B gekocht?
- Welke andere producten kopen mensen die Product A hebben gekocht doorgaans?
- Voor welke andere cursussen schrijven studenten die zich hebben ingeschreven voor Cursus A zich vaak in?

Volg de stappen in dit artikel om een gelijktijdige bestaande visualisatie te maken (in dit geval een marktmandanalyseweergave) met behulp van een parameter, berekende velden en een set. Op een hoog niveau zijn de betrokken stappen:

1. Maak een parameter die u gaat gebruiken om de weergave dynamisch te wijzigen op basis van het item dat u selecteert.
2. Maak berekende velden die u gaat gebruiken om informatie te krijgen over welke items ook worden besteld wanneer een bepaald item wordt besteld.
3. Maak een set om te bepalen of een order het item bevat dat is geselecteerd in de parameterbesturingselementen.
4. Bouw de weergave op om weer te geven welke items ook in een order bij het geselecteerde item zijn opgenomen.

Het scenario maakt gebruik van de databron Voorbeeld - Superstore die bij Tableau Desktop wordt geleverd. De details worden besproken in de volgende secties.

## Een parameter maken

Volg deze stappen om een parameter te maken en vervolgens een parameterbesturingselement weer te geven dat gebruikers kunnen gebruiken om een waarde voor de Subcategorie te kiezen.

1. Maak verbinding met de databron Voorbeeld - Superstore.
2. Klik met de rechtermuisknop (Ctrl+Klik op een Mac) in het deelvenster Data en selecteer Maken > Parameter.
3. In het dialoogvenster Parameter maken, doet u het volgende:
    
    1. Geef de parameter de naam Order bevat.
    2. Kies voor het Datatype de optie Tekenreeks.
    3. Kies voor de Toegestane waarden de optie Lijst.
    4. Klik in de sectie Lijst met waarden op Toevoegen vanuit veld > Subcategorie.
    5. Klik op OK.
4. Klik met de rechtermuisknop op de parameter Order bevat in het deelvenster Data en kies Parameterbesturingselement tonen.

## Berekende velden maken

Volg deze stappen om de berekende velden te maken die u gaat gebruiken om te tonen welke items ook worden besteld wanneer het door de gebruiker geselecteerde item (via het parameterbesturingselement) wordt besteld.

1. Maak een berekend veld om de producten te identificeren die de order ook bevat (naast degene die de gebruiker selecteert).
    
    Kies Analyse > Berekend veld maken om de berekeningseditor te openen. Geef het berekende veld de naam Order bevat dan ook en typ of plak het volgende in het formulegebied:
    
    `IF [Sub-Category] <> [Order Contains] THEN [Sub-Category] END`
    
    Mogelijk moet u `&lt;&gt;` vervangen met `<>` nadat u hebt geplakt.
2. Maak nog een berekend veld om overeenkomende producten te identificeren.
    
    Geef het veld de naam Productovereenkomsten en typ of plak het volgende in het formulegebied:
    
    `IF [Sub-Category] = [Order Contains] THEN 1 END`

## Een set maken

1. Maak nu een set om te bepalen of een order het item bevat dat is geselecteerd in het parameterbesturingselement.
2. Beweeg de cursor over de dimensie Order-ID in het deelvenster Data, klik op de pijl Omlaag aan de rechterkant van het veld en kies Maken \> Set.
    
    ![Er wordt een vervolgkeuzemenu weergegeven met de optie om een set te maken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/cooccurrence_create_set.png)
3. Typ in het dialoogvenster Set maken de optie Order bevat geselecteerde product in het tekstvak Naam.
4. Ga naar het tabblad Voorwaarde, selecteer Op veld en maak in de vervolgkeuzelijsten de volgende selecties en gegevens om de voorwaarde samen te stellen:
    
    1. Selecteer in de eerste vervolgkeuzelijst de optie Productovereenkomsten.
    2. Selecteer in de tweede vervolgkeuzelijst de optie Som.
    3. Selecteer in de volgende vervolgkeuzelijst de optie \>=.
    4. Typ in het laatste tekstvak 1.
    5. Klik op OK.
5. Klik op OK.

## De weergave maken

Bouw ten slotte de weergave op om weer te geven welke items ook in een order bij het geselecteerde item zijn opgenomen.

1. Sleep Order bevat dan ook naar Kolommen.
2. Sleep Order-ID naar Rijen.
    
    Klik in het Waarschuwingsdialoogvenster op Alle leden toevoegen.
3. Klik in het veld Order-ID op Rijen en kies Meetwaarde > Aantal (uniek) om de aggregatie te wijzigen.
4. Klik met de rechtermuisknop (Ctrl+Klik op een Mac) op de Null-balk op de X-as en kies Uitsluiten.
5. Sleep de set Order bevat geselecteerde product naar de container Filters.
6. Druk op Ctrl+W om de velden van Rijen en Kolommen om te wisselen.

U (of uw gebruikers) kunnen nu het parameterbesturingselement Order bevat gebruiken om een item in een order te selecteren en vervolgens een staafdiagram te zien die weergeeft welke andere items ook zijn opgenomen in orders met het geselecteerde item.

![Een staafdiagram geeft het unieke aantal bestel-ID's weer voor artikelen zoals mappen, stoelen en tafels.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/cooccurrence_result.png)