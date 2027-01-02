---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 89b9ff8358a8b14ddbd6e279a825755da207f4e2c05aa7ee05fbe07195b986d8
title: Gebieden op een kaart maken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/maps_custom_territories.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/maps_custom_territories.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 309e8d62fc056a0abcd6c1df7dfed2fd5977b8620ffee22dfcae0d7262a78fbd
description: Create custom territories on a map by grouping locations or geographic fields.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Gebieden op een kaart maken

Wanneer u data op een kaartweergave analyseert, wilt u mogelijk _bestaande_ locaties groeperen om uw eigen gebieden of regio's te maken, zoals verkoopgebieden voor uw organisatie.

In Tableau zijn er verschillende manieren om gebieden te maken:

- [Optie 1: Locaties op een kaart selecteren en groeperen](#OnMap)
- [Optie 2: Een gebied maken vanuit een geografisch veld](#group)
- [Optie 3: Een gebiedsveld geocoderen met behulp van een ander geografisch veld](#table)

## Optie 1: Locaties op een kaart selecteren en groeperen

Als u een kaartweergave hebt gemaakt, kunt u locaties (markeringen) op de kaart selecteren en groeperen om uw gebieden te creëren.

De volgende kaartweergave toont bijvoorbeeld de totale verkoop per postcode voor een bedrijf met verkopen in heel Australië.

![Kaart van Australië met de totale omzet per postcode van een bedrijf met omzet in het hele land.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_custom_territories1.png)

Het eerste wat u misschien denkt: dat zijn een heleboel postcodes! In feite is er in deze kaartweergave voor elke 4-cijferige postcode in Australië een markering aanwezig, en elk van die markeringen heeft een aggregatie voor de SUM van de verkoop. Als u op zoek bent naar verkoopinformatie voor elke postcode in Australië, dan is dit de juiste weergave voor u.

Het is echter mogelijk dat u niet elke afzonderlijke locatie in uw kaartweergave wilt analyseren. In plaats daarvan kunt u uw eigen gebieden, regio's of territoria hebben die u als geheel wilt analyseren. Stel dat uw organisatie Australië in vijf verschillende verkoopgebieden heeft verdeeld en u de totale verkoop voor elk gebied wilt analyseren.

Omdat u in dit geval al een kaartweergave hebt gemaakt, kunt u locaties rechtstreeks op de kaart selecteren en groeperen om uw eigen gebieden te creëren. Volg de onderstaande stappen om te leren hoe u dit kunt doen.

### Stap 1: Locaties selecteren op de kaart om te groeperen in een gebied

Selecteer in de kaartweergave de locaties (markeringen) die u in uw eigen gebied wilt groeperen. Zie [Markeringen selecteren](https://help.tableau.com/current/public/desktop/nl-nl/inspectdata_pan_zoom.htm#Select) voor meer informatie over het selecteren van markeringen.

### Stap 2: De eerste groep (uw eerste gebied) maken

Wanneer u markeringen in de weergave selecteert of met de muis een selectie aanwijst, verschijnt er een knopinfo. Klik in die knopinfo op het pictogram Groeperen en selecteer vervolgens het detailniveau waarop u de locaties wilt groeperen.

![Kaart van Australië met de optie voor postcode en landdetails geselecteerd in de knopinfo.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_custom_territories3.png)

Er is een nieuw groepsveld toegevoegd aan het deelvenster Data met een groepspictogram ernaast. Om de locaties binnen de groep op elk gewenst moment te wijzigen, klikt u met de rechtermuisknop op het groepsveld in het deelvenster Data en selecteert u Groep bewerken.

![Het gedeelte Dimensies van het deelvenster Data met een dimensie Postcode en Landgroep.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_custom_territories4.png)

Het nieuwe veld is ook toegevoegd aan Kleur op de kaart Markeringen.

![Kleurgedeelte van de kaart Markeringen met de dimensies Postcode en Land.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_custom_territories5.png)

U ziet dat de geselecteerde markeringen nu allemaal dezelfde kleur hebben.

### Stap 3: Doorgaan met het groeperen van data om gebieden toe te voegen

Herhaal stappen 1 en 2 om meer gebieden te maken. Elk gebied wordt toegevoegd als een groep binnen het groepsveld dat u in stap 2 hebt gemaakt. U kunt zoveel gebieden maken als u wilt.

### Stap 4: Het groepsveld toevoegen aan de weergave

Sleep het nieuw gemaakte groepsveld vanaf het deelvenster Data naar Detail op de kaart Markeringen. Om elk gebied als één enkele markering weer te geven, moet u ook de bijbehorende geografische velden uit de weergave verwijderen.

Als u bijvoorbeeld postcodes hebt gegroepeerd op het niveau **Postcode, Land** moet u de velden **Postcode** en **Land** uit de weergave verwijderen.

In de onderstaande afbeelding ziet u dat de velden **Postcode** en **Land** niet meer bij **Detail** op de kaart **Markeringen** staan, omdat ze zijn vervangen door het veld **Postcode en Land (groep)**.

In dit voorbeeld zijn er vijf groepen binnen het veld Postcode en Land (groep), waardoor er vijf gebieden op de kaart verschijnen. Aggregaties, zoals SUM (Verkoop), worden berekend op het niveau van het gebied, in plaats van afzonderlijk voor elke locatie binnen het gebied.

U kunt nu de SUM (Verkoop) voor elk gebied op kleur bekijken. Gebied 5 heeft de meeste verkopen.

![Groep postcode- en landvelden binnen zes gebieden op een kaart van Australië.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_custom_territories6.png)

## Optie 2: Een gebied maken vanuit een geografisch veld

U kunt ook gebieden maken door groepen te maken in het deelvenster Data.

1. Klik in het deelvenster Data met de rechtermuisknop op een geografisch veld (zoals Stad of Staat) en selecteer Maken \> Groep.
2. Selecteer in het dialoogvenster Groep maken de locaties die u in uw eerste gebied wilt opnemen en klik op Groep. Elke groep die u maakt, vertegenwoordigt een gebied.
3. Herhaal stap 2 totdat u al uw gebieden hebt gemaakt en klik vervolgens op OK.
    
    De nieuwe groep is toegevoegd aan het deelvenster Data.
4. Sleep het nieuw gemaakte groepsveld vanaf het deelvenster Data naar Detail op de kaart Markeringen.
    
    U kunt het veld ook slepen naar Kleur of Label op de kaart Markeringen om onderscheid te helpen maken tussen elk gebied.

### Locaties in uw gebiedsgroepen wijzigen

Als u op enig moment de locaties in uw gebiedsgroepen wilt wijzigen, klikt u met de rechtermuisknop op het groepsveld in het deelvenster Data en selecteert u Groep bewerken.

## Optie 3: Een gebiedsveld geocoderen met behulp van een ander geografisch veld

Als uw databron al een gebruikersgedefinieerd gebiedsveld bevat, kunt u dit snel geocoderen om een kaart in Tableau te maken met behulp van een bestaand geografisch veld in uw databron.

De volgende databron bevat bijvoorbeeld een gebruikersgedefinieerd gebiedsveld voor geografische gebieden, genaamd **Geografische zone**. Het bevat de waarden, **Noord**, **Midden** en **Zuid**.

Als u dit veld zelfstandig in Tableau zou importeren, kan Tableau het niet als geografische data herkennen.

Deze databron bevat echter ook drie geografische velden die Tableau _wel_ herkent: **Land**, **Regio** en **Stad**.

Elke rij in deze databron bevat een waarde voor land, regio, stad en geografische zone. Daarom wordt aan elke locatie een waarde toegewezen uit het gebruikersgedefinieerde gebiedsveld.

![Tabel in Tableau met land, regio, stad en een aangepast gegeocodeerd gebiedsveld.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_custom_territories10.png)

Omdat het veld Geografische zone is opgenomen in de werkmap met andere geografische velden die locaties bevatten die door Tableau worden herkend, kunt u het veld geocoderen op het detailniveau van een van die velden.

Volg de onderstaande stappen om een gebiedsveld te geocoderen met behulp van een ander geografisch veld:

### Stap 1: Een geografische rol toewijzen aan het gebiedsveld

Klik op de pagina Databron op het datatypepictogram voor het gebruikersgedefinieerde gebiedsveld en selecteer Geografische rol > Maken van en selecteer vervolgens een detailniveau om het veld te aggregeren.

![Pictogram Datatype gemarkeerd boven een tabel met data.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_custom_territories9.png)

De opties die u ziet, zijn gebaseerd op de beschikbare geografische velden in uw databron. Kies het gewenste aggregatieniveau in de weergave. Als u niet zeker weet hoe dit uw weergave beïnvloedt, probeer dan verschillende detailniveaus. U kunt dit altijd ongedaan maken en opnieuw proberen.

Nadat u een geografische rol hebt toegewezen aan het gebiedsveld, wordt deze toegevoegd aan de betreffende plaats in de locatiehiërarchie. U kunt dit zien in het deelvenster Data wanneer u naar een werkblad gaat.

![Locatiegedeelte van het deelvenster Data waarin de locatiehiërarchie van geografische dimensies wordt weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_custom_territories8.png)

**Opmerking:** U kunt ook op het datatypepictogram naast het veld in het deelvenster Data klikken om een gebiedsveld te geocoderen met behulp van de bovenstaande procedure.

### Stap 2: Het gebiedsveld toevoegen aan de weergave

Maak een kaartweergave en voeg het gebiedsveld waarvoor nieuwe geocode is aangemaakt toe aan de kaart Markeringen. U kunt het veld plaatsen op Detail, Kleur, Label of Knopinfo. De velden op Detail bepalen het aggregatieniveau in de weergave.

Het gebruikersgedefinieerde gebiedsveld functioneert op dezelfde manier als uw andere geografische velden.

In het onderstaande voorbeeld staat het gebruikersgedefinieerde gebiedsveld (Geografische zone) op Detail en Kleur op de kaart Markeringen. De gemiddelde winst wordt voor elk gebied getoond (omdat het gebiedsveld het laagste detailniveau is).

Als u een ander geografisch veld toevoegt aan Detail op de kaart Markeringen, zoals het landveld (Land), wordt de aggregatie bijgewerkt om informatie voor dat detailniveau te tonen.

![Een weergave met het toegevoegde veld 'Territorium'.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_custom_territories7.png)

### Gebruikersgedefinieerde gebiedsdata combineren

Als uw databron geen gebiedsveld bevat, kunt u een gebiedsveld samenvoegen met een ander geografisch veld in uw databron. Zie [Geografische data combineren](https://help.tableau.com/current/public/desktop/nl-nl/maps_customgeocode_ex_datablend.htm) voor meer informatie. Nadat u uw gebruikersgedefinieerde gebiedsveld hebt gecombineerd met een ander veld, volgt u de procedure in [Stap 1: Een geografische rol toewijzen aan het gebruikersgedefinieerde gebiedsveld](#step1) om uw gebiedsveld te geocoderen.