---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fcd305b53a96d721797f55aff09f9816f43e3dd2019c0b97f91c93b2bd2ed17e
title: Aan de slag met kaarten maken in Tableau
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/buildexamples_maps.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/buildexamples_maps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b651c19aae1bba2348be1dcdba50453d7ee0232b2fa32de30beec12c49178ece
description: Get started mapping in Tableau by connecting, joining, and formatting geographic data into a map view.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Aan de slag met kaarten maken in Tableau

Deze zelfstudie leidt u door enkele van de meest voorkomende taken die u kunt uitvoeren bij het maken van kaarten in Tableau.

U leert hoe u verbinding kunt maken met geografische data en er een join van kunt maken, hoe u die data in Tableau kunt opmaken, hoe u locatiehiërarchieën kunt maken, hoe u een basiskaartweergave kunt maken en presenteren en hoe u onderweg de belangrijkste kaartfuncties kunt toepassen.

Als u nieuw bent in het bouwen van kaarten in Tableau, is dit een geweldige plek om te beginnen.

## Stap 1: Verbinding maken met uw geografische data

Geografische data zijn er in vele vormen en formaten. Wanneer u Tableau Desktop opent, worden op de startpagina de beschikbare connectors weergegeven in het venster **Verbinding maken** aan de linkerkant. Zo maakt u verbinding met uw data.

U kunt met geografische data werken door verbinding te maken met ruimtelijke bestanden, of u kunt verbinding maken met locatiedata die zijn opgeslagen in spreadsheets, tekstbestanden of op een server.

Ruimtelijke bestanden, zoals een shapefile of geoJSON-bestand, bevatten werkelijke geometrieën (punten, lijnen of polygonen), terwijl tekstbestanden of spreadsheets puntlocaties in lengte- en breedtegraadcoördinaten bevatten, of benoemde locaties die, wanneer ze in Tableau worden gebracht, verbinding maken met de Tableau-geocodering (opgeslagen geometrieën waarnaar uw data verwijzen).

Zie de lijst met [Dataverbindingen](https://www.tableau.com/nl-nl/products/desktop#data-sources-personal) op de Tableau-website voor een volledige lijst met verbindingen die Tableau ondersteunt.

![Het deelvenster Tableau Cloud-verbinding.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_getstarted1.png)

Voor deze zelfstudie gaat u verbinding maken met een Excel-bestand dat bij Tableau Desktop wordt geleverd. Het bevat locatienamen die Tableau kan geocoderen. Wanneer u een kaartweergave bouwt, verwijzen de locatienamen naar de geometrieën die zijn opgeslagen in de Tableau-kaartservice op basis van de geografische rol die u aan het veld toewijst. Later in deze zelfstudie leert u meer over geografische rollen.

1. Open Tableau Desktop.
2. Klik in het deelvenster Verbinding maken op Excel.
3. Navigeer naar **Documenten** > **Mijn Tableau-opslagplaats** > **Databronnen** en open vervolgens het bestand **Sample - Superstore.xls**.

Zodra u verbinding maakt met de databron, ziet uw scherm er als volgt uit:

![Het canvas van Tableau Databron.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_getstarted2.png)

Dit wordt de pagina Databron genoemd en hier kunt u uw locatiedata voorbereiden voor gebruik in Tableau.

Enkele van de taken die u op de pagina Databron kunt uitvoeren, zijn onder meer de volgende, maar u hoeft niet al deze dingen te doen om een kaartweergave te maken:

- Extra verbindingen toevoegen en een join maken van uw data
- Meerdere bladen toevoegen aan uw databron
- Geografische rollen aan uw velden toevoegen of deze wijzigen
- Het datatype van uw kolommen wijzigen (bijvoorbeeld van getallen naar tekenreeksen)
- Kolommen hernoemen
- Kolommen splitsen, zoals een volledig adres splitsen in meerdere kolommen voor straat, stad, staat en postcode

Raadpleeg de onderwerpen in de sectie [Databronnen instellen](https://help.tableau.com/current/public/desktop/nl-nl/datasource_prepare.htm) voor meer informatie over de pagina Databron en enkele taken die u daarop kunt uitvoeren.

## Stap 2: Een join maken van uw data

Uw data worden vaak bewaard in meerdere databronnen of bladen. Zolang deze databronnen of bladen een gemeenschappelijke kolom hebben, kunt u er een join van maken in Tableau. Joins maken is een methode voor het combineren van de gerelateerde data in die gemeenschappelijke velden. Het resultaat van het combineren van data met behulp van een join is een virtuele tabel die doorgaans horizontaal wordt uitgebreid door kolommen met data toe te voegen.

Een join maken is vaak nodig met geografische data, met name ruimtelijke data. U kunt bijvoorbeeld een join maken van een KML-bestand met aangepaste geografieën voor schooldistricten in Oregon, VS, met een Excel-spreadsheet met demografische informatie over die schooldistricten.

Voor dit voorbeeld voegt u twee bladen samen in de databron Voorbeeld-Superstore.

1. Dubbelklik aan de linkerkant van de pagina Databron onder Bladen op Orders.
2. Dubbelklik onder Bladen op Personen.
    
    Tableau maakt een binnen-join tussen de twee spreadsheets, waarbij de kolom Regio uit beide spreadsheets als joinveld wordt gebruikt. Nu is er een verkoper toegewezen aan elke locatie in uw databron, evenals aan regio's.
    
    ![Maak een datajoin in het deelvenster Databron.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_getstarted3.gif)
    
    Om deze join te bewerken, klikt u op het joinpictogram (de twee cirkels). U kunt de join bewerken in het dialoogvenster Join dat wordt geopend. Zie [Joins maken van uw data](https://help.tableau.com/current/public/desktop/nl-nl/joining_tables.htm) voor meer informatie over joins maken van data in Tableau.
    
    ![Het dialoogvenster Join heeft samenvoegingsopties waarmee gebruikers kunnen bepalen hoe tabellen worden samengevoegd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_getstarted4.png)

## Stap 3: Uw geografische data opmaken in Tableau

Nadat u uw databron hebt ingesteld, moet u mogelijk uw geografische data voorbereiden voor gebruik in Tableau. Niet al deze procedures zullen altijd nodig zijn om een kaartweergave te maken, maar het is wel belangrijke informatie om te weten als het gaat om het voorbereiden van geografische data voor gebruik in Tableau.

Afhankelijk van het type kaart dat u wilt maken, moet u bepaalde datatypen, datarollen en geografische rollen aan uw velden (of kolommen) toewijzen.

In de meeste gevallen moeten uw velden voor de breedtegraad en lengtegraad bijvoorbeeld een _datatype_ van **getal (decimaal)** en een _datarol_ van **meetwaarde** hebben en moeten ze de _geografische rollen_ **Breedtegraad** en **Lengtegraad** toegewezen krijgen. Alle andere geografische velden moeten een _datatype_ van **tekenreeks** en een _datarol_ van **dimensie** hebben en ze moeten de juiste geografische rollen toegewezen krijgen.

**Opmerking**: als u verbinding maakt met een ruimtelijk bestand, wordt er een veld Geometrie gemaakt. Het zou een meetwaarde als datarol moeten hebben.

Deze stap laat zien hoe u uw geografische data kunt opmaken zodat ze aan deze criteria voldoen.

### Het datatype van een kolom wijzigen

Wanneer u voor het eerst verbinding maakt met geografische data, wijst Tableau datatypen toe aan al uw kolommen. Deze datatypen omvatten Getal (decimaal), Getal (geheel), Datum en tijd, Datum, Tekenreeks en Booleaanse waarde. Soms krijgt Tableau deze datatypen niet goed en moet u ze bewerken. Tableau kan bijvoorbeeld aan een kolom Postcode het datatype Getal (geheel) toewijzen. Om kaartweergaven te maken, moeten uw postcodedata het datatype Tekenreeks hebben.

Het datatype van een kolom wijzigen:

1. Klik op de pagina Databron op het datatypepictogram (de wereldbol) voor Postcode en selecteer Tekenreeks.
    
    ![Een geografische rol converteren naar een tekenreeks.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_getstarted5.gif)
    
    Zie [Datatypen](https://help.tableau.com/current/public/desktop/nl-nl/datafields_typesandroles_datatypes.htm) voor meer informatie over datatypen.

### Geografische rollen toewijzen aan uw geografische data

In Tableau koppelt een _geografische rol_ elke waarde in een veld aan een breedtegraad- en lengtegraadwaarde. Wanneer u de juiste geografische rol aan een veld toewijst, wijst Tableau breedtegraad- en lengtegraadwaarden toe aan elke locatie in dat veld door een overeenkomst te vinden die al in de geïnstalleerde geocoderingsdatabase is ingebouwd. Zo weet Tableau waar uw locaties op de kaart moeten worden uitgezet.

Wanneer u een geografische rol aan een veld toewijst, zoals Staat, maakt Tableau een veld Breedtegraad (gegenereerd) en een veld Lengtegraad (gegenereerd).

Geografische rollen worden soms automatisch aan uw data toegewezen, zoals in dit voorbeeld. U kunt zien dat een geografische rol aan uw data is toegewezen, omdat de kolom een wereldbolpictogram bevat.

Als er niet automatisch een geografische rol wordt toegewezen, kunt u er handmatig een aan uw veld toewijzen. Voor dit voorbeeld hoeft u dit niet te doen, maar het is belangrijk om te weten hoe u dit voor uw eigen data kunt doen.

Een geografische rol toewijzen of bewerken:

1. Klik op de pagina Databron op het wereldbolpictogram.
2. Selecteer Geografische rol en selecteer vervolgens een rol die het beste bij uw data past.
    
    In dit geval is er bijvoorbeeld geen geografische rol toegewezen aan de kolom Land, dus wordt de geografische rol Land/regio toegewezen.
    
    ![Een tekenreeks converteren naar een geografische rol.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_getstarted6.gif)

**Opmerking**: als u problemen ondervindt bij het toewijzen van geografische rollen aan uw data, of als u data hebt die niet zijn ingebouwd in de Tableau-kaartserver, zijn er een paar dingen die u kunt doen om die data in Tableau te krijgen. Zie [Geografische rollen toewijzen](https://help.tableau.com/current/public/desktop/nl-nl/maps_geographicroles.htm#norecognize).

### Wijzigen van dimensies naar meetwaarden

Wanneer u verbinding maakt met geografische data, wijst Tableau ook databronnen toe aan al uw kolommen. Een kolom kan een _dimensie_ of _meetwaarde_ zijn. In de meeste gevallen moeten uw kolommen voor breedtegraad en lengtegraad meetwaarden zijn. Voor speciale gevallen, bijvoorbeeld als u elke locatie in uw databron op een kaart wilt weergeven zonder de mogelijkheid om een detailniveau omhoog of omlaag te gaan (zoals van Stad naar Staat), kunnen dit dimensies zijn. Een mooi voorbeeld hiervan is een kaart met [puntdistributie](https://help.tableau.com/current/public/desktop/nl-nl/maps_howto_pointdistribution.htm).

De rest van uw geografische data moeten dimensies zijn.

Voor dit voorbeeld hoeft u de datarol van een kolom niet te wijzigen, maar het is wel belangrijk om te weten hoe u dit voor uw eigen data kunt doen. Voel u vrij om hier te oefenen. U kunt eventuele wijzigingen altijd ongedaan maken.

De datarol van een kolom wijzigen:

1. Klik op de pagina Databron op Blad 1.
    
    Uw werkruimte wordt bijgewerkt en ziet er als volgt uit:
    
    ![Een Tableau-werkblad.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_getstarted7.png)
    
    Dit wordt een werkblad genoemd en hier gaat u uw kaart bouwen. Aan de linkerkant van het scherm staat het deelvenster **Data**. Alle kolommen in uw databron worden in dit venster als velden weergegeven. Bijvoorbeeld Land en Staat. Deze velden bevatten alle onbewerkte data in uw kolommen. Houd er rekening mee dat Tableau een veld voor breedtegraad en lengtegraad heeft gegenereerd (_Breedtegraad (gegenereerd)_ en _Lengtegraad (gegenereerd)_). Dit komt omdat u geografische rollen aan uw data hebt toegewezen.
    
    De velden in het deelvenster Data zijn onderverdeeld in meetwaarden en dimensies. De velden die in de sectie Dimensies van het deelvenster Data worden geplaatst, zijn vaak categorische data, zoals Datum en Klant-ID, terwijl de velden die in de sectie Meetwaarden van het deelvenster Data worden geplaatst, vaak kwantitatieve data zijn, zoals Verkoop en Hoeveelheid.
2. Selecteer in het deelvenster **Data** onder Dimensies een veld, zoals Rij-ID, en sleep dit omlaag naar de sectie Meetwaarden.
    
    ![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_getstarted8.gif)
    
    Het veld wordt toegevoegd aan de sectie Meetwaarden en verandert van blauw in groen. U hebt zojuist een Dimensie naar een Meetwaarde geconverteerd. Om een veld van een meetwaarde naar een dimensie te converteren, sleept u het veld van de sectie Meetwaarden naar de sectie Dimensies.
    
    Zie [Dimensies en meetwaarden, blauw en groen](https://help.tableau.com/current/public/desktop/nl-nl/datafields_typesandroles.htm) voor meer informatie.

## Stap 4: Een geografische hiërarchie maken

Nu u zich in de werkbladruimte bevindt, kunt u geografische hiërarchieën maken. Dit is niet vereist om een kaartweergave te maken, maar door een geografische hiërarchie te maken, kunt u snel inzoomen op de niveaus van geografische details die uw data bevatten, in de volgorde die u opgeeft.

Een geografische hiërarchie maken:

1. Klik in het deelvenster Data met de rechtermuisknop op het geografische veld, Land, en selecteer vervolgens Hiërarchie \> Hiërarchie maken.
2. Geef in het dialoogvenster Hiërarchie maken dat wordt geopend een naam aan de hiërarchie, zoals Kaartitems, en klik vervolgens op OK.
    
    Onderaan de sectie Dimensies wordt de hiërarchie Kaartitems gemaakt met het veld Land.
3. Sleep in het deelvenster Data het veld Staat naar de hiërarchie en plaats het onder het veld Land.
4. Herhaal stap 3 voor de velden Stad en Postcode.
    
    ![Een hiërarchie maken op een veld met een geografische rol.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_getstarted9.gif)
    
    Wanneer u klaar bent, zou uw hiërarchie deze volgorde moeten hebben:
    
    - Land
    - Staat
    - Stad
    - Postcode

## Stap 5: Een basiskaart bouwen

Nu u verbinding hebt gemaakt met uw data en er een join van hebt gemaakt, uw data hebt opgemaakt en een geografische hiërarchie hebt opgebouwd, bent u klaar om te beginnen met het bouwen van uw kaart. U begint met het bouwen van een basiskaartweergave.

1. Dubbelklik in het deelvenster Data op Land.
    
    Het veld Land wordt toegevoegd aan Detail op de kaart Markeringen, en Breedtegraad (gegenereerd) en Lengtegraad (gegenereerd) worden toegevoegd aan de containers Kolommen en Rijen. Er wordt een kaartweergave met één datapunt gemaakt. Omdat aan Land een geografische rol is toegewezen, maakt Tableau een kaartweergave. Als u dubbelklikt op een ander veld, zoals een dimensie of meetwaarde, voegt Tableau dat veld toe aan de container Rijen of Kolommen of de kaart Markeringen, afhankelijk van wat u al in de weergave hebt. Geografische velden worden echter altijd op Detail op de kaart Markeringen geplaatst.
    
    Aangezien deze databron slechts één land bevat (Verenigde Staten), is dit het enige datapunt dat wordt weergegeven. U moet meer detailniveaus toevoegen om extra datapunten te zien. Omdat u een geografische hiërarchie hebt gemaakt, is dit eenvoudig.
2. Klik op de kaart Markeringen op het **+**\-pictogram op het veld Land.
    
    ![Een Tableau-puntenkaart maken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_getstarted10.gif)
    
    Het veld Staat wordt toegevoegd aan Detail op de kaart Markeringen en de kaart wordt bijgewerkt om voor elke staat in de databron een datapunt op te nemen.
    
    Als u geen hiërarchie hebt gemaakt, is het +-pictogram in het veld Land niet beschikbaar. Als u in dit geval Staat als een ander detailniveau wilt toevoegen, sleept u handmatig Staat van het deelvenster **Data** naar Detail op de kaart Markeringen.

Gefeliciteerd! U hebt nu een basiskaartweergave die u in de volgende stappen kunt aanpassen en waarop u kunt voortbouwen.

## Stap 6: Veranderen van punten naar polygonen

Het standaard kaarttype in Tableau is vaak een puntenkaart. Wanneer u echter geografische rollen hebt toegewezen aan uw geografische data, kunt u deze datapunten eenvoudig wijzigen in polygonen.

**Opmerking**: gevulde kaarten zijn niet beschikbaar voor steden of luchthavens.

1. Klik op de kaart Markeringen op de vervolgkeuzelijst Markeringstype en selecteer Gevulde kaart.
    
    ![Wijzig het markeringstype van het automatische markeringstype naar een gevulde kaart.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_getstarted11.gif)
    
    De kaart wordt bijgewerkt naar een polygoonkaart.

## Stap 7: Visuele details toevoegen

U kunt meetwaarden en dimensies aan de kaart Markeringen toevoegen om visuele details aan uw weergave toe te voegen. In dit voorbeeld voegt u kleur en labels toe aan de weergave.

### Kleur toevoegen

- Sleep vanuit Meetwaarden Verkoop naar Kleur op de kaart Markeringen.
    
    ![Versleep de verkoop naar de kleur om de kaart een kleur te geven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_getstarted12.gif)
    
    Elke staat wordt gekleurd door de som van de verkopen. Omdat Verkoop een meetwaarde is, wordt er gebruik gemaakt van een kwalitatief kleurenpalet. Als u een dimensie op kleur plaatst, wordt er gebruik gemaakt van een categorisch kleurenpalet.

### Labels toevoegen

1. Sleep vanuit Meetwaarden Verkoop naar Label op de kaart Markeringen.
    
    Elke staat is gelabeld met de som van de verkopen. De cijfers hebben echter een beetje opmaak nodig.
2. Klik met de rechtermuisknop in het deelvenster Data op Verkoop en selecteer Standaardeigenschappen > Getalopmaak.
3. Selecteer in het dialoogvenster Standaard getalopmaak dat wordt geopend Nummer (aangepast) en doe vervolgens het volgende:
    
    - Voor Decimalen voert u 0 in.
    - Voor Eenheden selecteert u Duizendtallen (k).
    - Klik op OK.
    
    De labels en de kleurlegenda worden bijgewerkt met de opgegeven opmaak.
    
    ![Het dialoogvenster Aangepaste getalopmaak.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_getstarted13.png)

## Stap 8: Uw achtergrondkaart aanpassen

De achtergrondkaart is alles achter uw markeringen (grenzen, oceanen, locatienamen, enzovoort). U kunt de stijl van deze achtergrondkaart aanpassen en kaartlagen en datalagen toevoegen. Naast het aanpassen van de achtergrondkaarten kunt u ook verbinding maken met uw eigen WMS-server of Mapbox-kaart. Zie [WMS-servers (Web Map Service) gebruiken](https://help.tableau.com/current/public/desktop/nl-nl/maps_mapsources_wms.htm) en [Mapbox-kaarten gebruiken](https://help.tableau.com/current/public/desktop/nl-nl/maps_mapsources_mapbox.htm) voor meer informatie.

Uw achtergrondkaart aanpassen:

1. Selecteer Kaart \> Kaartlagen.
    
    Het deelvenster Kaartlagen verschijnt aan de linkerkant van de werkruimte. Dit is waar alle aanpassing van de achtergrondkaart plaatsvindt.
2. Klik in het deelvenster Kaartlagen op de vervolgkeuzelijst **Stijl** en selecteer Normaal.
    
    De achtergrondkaart wordt bijgewerkt en ziet er als volgt uit:
    
    ![Eenvoudige ingevulde kaart van de Verenigde Staten met labels.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_getstarted14.png)
3. Selecteer in het deelvenster Kaartlagen onder Kaartlagen Kust en schakel vervolgens Grenzen van landen/regio's, Namen van landen/regio's, Grenzen van staten/provincies en Namen van staten/provincies uit.
    
    ![Een kaart van de Verenigde Staten met verkoopdata voor verschillende staten en het menu Kaartlagen geopend.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_getstarted15.png)
4. Klik bovenaan het deelvenster Kaartlagen op de **X** om terug te keren naar het deelvenster **Data**.
    
    De achtergrondkaart is nu vereenvoudigd om de aandacht op uw data te vestigen.

## Stap 9: Aangepaste gebieden maken

Terwijl u uw kaartweergave maakt, wilt u mogelijk bestaande locaties groeperen om uw eigen gebieden of regio's te maken, zoals verkoopgebieden voor uw organisatie.

1. Klik met de rechtermuisknop in het deelvenster Data op **Staat** en selecteer Maken \> Groep.
2. Selecteer in het dialoogvenster Groep maken dat wordt geopend **Californië**, **Oregon** en **Washington** en klik vervolgens op Groep. Elke groep die u maakt, vertegenwoordigt een gebied.
    
    Opmerking: voor een meervoudige selectie houdt u Ctrl (Command op een Mac) ingedrukt terwijl u staten selecteert.
3. Klik met de rechtermuisknop op de nieuwe groep die u zojuist hebt gemaakt en selecteer Naam wijzigen.
4. Wijzig de naam van de groep in Westkust.
5. Selecteer voor het volgende gebied Alabama, Florida, Georgia, Louisiana, Mississippi, South Carolina en Texas en klik vervolgens op **Groep**.
6. Wijzig de naam van deze groep in Zuiden.
7. Selecteer voor het derde gebied Connecticut, Delaware, District of Columbia, Main, Maryland, Massachusetts, New Hampshire, New Jersey, New York, Pennsylvania, Rhode Island, Vermont en ten slotte West Virginia en klik vervolgens op Groep.
8. Wijzig de naam van deze groep in **Oostkust**.
9. Selecteer Overige opnemen om de resterende staten te groeperen.
10. Wijzig de naam van de groep Overige in Centraal.
    
    ![Een dialoogvenster voor het bewerken van een veldgroep met de naam "Status (groep)"](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_getstarted16.png)
11. Klik op OK.
    
    Er verschijnt een veld Staat (groep) in het deelvenster **Data** onder uw andere kaartitems.
12. Sleep vanuit het deelvenster Data Staat (groep) naar Kleur op de kaart Markeringen.
    
    De weergave wordt bijgewerkt en ziet er als volgt uit:
    
    ![Een kaart van de Verenigde Staten met verkoopcijfers per staat en regio, waaronder de oostkust, zuidkust, westkust en overig.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_getstarted17.png)
    
    Merk op dat elke groep een andere kleur heeft.
13. Klik op de kaart Markeringen op het pictogram Kleur en selecteer Kleuren bewerken.
14. Selecteer in het dialoogvenster Kleuren bewerken dat verschijnt Palet toewijzen en klik vervolgens op OK.
    
    De markeringen worden bijgewerkt met nieuwe kleuren.
    
    ![Een kaart van de Verenigde Staten met gearceerde regio's die verkoopdata voor verschillende gebieden weergeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_getstarted18.png)
15. Sleep vanuit Meetwaarden Verkoop naar Knopinfo op de kaart Markeringen.
    
    Wanneer u over een staat beweegt, verschijnt knopinfo met onder meer de verkopen voor die staat. U leert later hoe u deze knopinfo kunt bewerken.
    
    ![Een kaart van de Verenigde Staten met Oregon gemarkeerd en knopinfo met verkoopdata.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_getstarted19.png)
16. Klik op de kaart Markeringen op het minteken (-) op het veld Land om Staat uit het detailniveau te verwijderen.
    
    Als u geen hiërarchie hebt gemaakt, kunt u **Staat** uit de weergave slepen om het te verwijderen. U kunt elk veld verwijderen door het uit de weergave te slepen.
    
    De staten verschijnen niet meer op de kaart. Merk op dat de som van de verkopen is bijgewerkt voor de labels en in de knopinfo. Dit komt omdat aangepaste gebieden worden geaggregeerd op het niveau van de groep, in plaats van afzonderlijk voor elke locatie binnen de groep. Dus de som van de verkopen die u in de groep Westkust ziet, is bijvoorbeeld de totale verkoop voor Californië, Oregon en Washington samen.
    
    ![Een kaart van de Verenigde Staten met de verkoopcijfers per regio.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_getstarted20.png)

## Stap 10: Een kaart met dubbele as maken

Tot nu toe hebt u twee kaartweergaven gemaakt: één die de verkopen per staat toont, en één die de verkopen per regio toont. Zou u deze kaarten op elkaar kunnen stapelen? Ja. In Tableau kunt u een kaart maken met twee lagen markeringen. Dit wordt in Tableau een kaart met dubbele as genoemd en wordt vaak gebruikt om punten over polygonen te leggen. In dit voorbeeld legt u twee polygoonkaarten op elkaar.

Een kaart met dubbele as maken:

1. Sleep vanuit het deelvenster Data Lengtegraad (gegenereerd) naar de container Kolommen en plaats deze rechts van het eerste veld Lengtegraad.
    
    De weergave wordt bijgewerkt met twee identieke kaarten.
    
    ![Maak een kaart met dubbele as.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_getstarted21.gif)
    
    Er zijn nu drie tabbladen op de kaart Markeringen: één voor elke kaartweergave en één voor beide weergaven (Alle). U kunt deze gebruiken om de visuele details van de kaartweergaven te beheren. Het bovenste tabblad Lengtegraad komt overeen met de kaart aan de linkerkant van de weergave, en het onderste tabblad Lengtegraad komt overeen met de kaart aan de rechterkant van de weergave.
    
    ![Een kaart met twee assen en twee kaarten Markeringen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_getstarted22.gif)
2. Selecteer het bovenste tabblad **Lengtegraad (gegenereerd)** op de kaart Markeringen.
3. Sleep vanuit Meetwaarden Verkoop naar Kleur op het bovenste tabblad Lengtegraad (gegenereerd) van de kaart Markeringen.
    
    De kaart aan de linkerkant wordt bijgewerkt.
4. Klik op het bovenste tabblad Lengtegraad (gegenereerd) van de kaart Markeringen op het **+**\-pictogram op het veld Land om terug te gaan naar het detailniveau Staat.
5. Klik op de kaart Markeringen op Kleur en selecteer vervolgens Kleuren bewerken.
6. Klik in het dialoogvenster Kleuren bewerken dat wordt geopend, op de vervolgkeuzelijst Palet en selecteer Grijs en klik vervolgens op OK.
    
    Op dit punt zien uw kaarten er als volgt uit:
    
    ![Een kaart van de Verenigde Staten met twee assen, gesegmenteerd per regio en gelabeld met de som van de verkopen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_getstarted23.png)
7. Klik in de container Kolommen met de rechtermuisknop op het veld Lengtegraad (gegenereerd) aan de rechterkant en selecteer Dubbele as.
    
    ![De tweede as verwijderen uit een kaart met twee assen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_getstarted24.gif)
8. Selecteer het onderste tabblad Lengtegraad (gegenereerd) op de kaart Markeringen.
9. Sleep op het onderste tabblad Lengtegraad (gegenereerd) van de kaart Markeringen beide SOM(Verkoop)\-velden uit de weergave om ze te verwijderen.
    
    De labels voor elke kaart overlappen elkaar niet langer.
10. Klik op het onderste tabblad Lengtegraad (gegenereerd) van de kaart Markeringen op Kleur en voer vervolgens voor Opaciteit 50% in.
    
    Dit is een cruciale stap als u de kaart op de onderste laag wilt kunnen zien.
    
    De kaartweergave wordt bijgewerkt en ziet er als volgt uit:
    
    ![Een kaart van de Verenigde Staten met twee assen, gesegmenteerd per regio en gelabeld met de som van de verkopen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_getstarted25.png)
    
    U kunt nu zien hoe elke staat binnen elke groep heeft gepresteerd.
11. Klik op het onderste tabblad Lengtegraad (gegenereerd) van de kaart Markeringen op Knopinfo.
    
    Er wordt een dialoogvenster Knopinfo bewerken geopend.
12. Kopieer de volgende tekst en plak deze in het dialoogvenster Knopinfo bewerken en klik vervolgens op OK:
    
    Totaal regioverkoop <Staat (groep)>: **<SOM(Verkoop)>**
    
    De knopinfo ziet er ongeveer zo uit:
    
    ![Een kaart van de zuidelijke Verenigde Staten met verkoopdata.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_getstarted26.png)
    
    Gefeliciteerd! U hebt een kaart met dubbele as gemaakt. Er is nog maar één ding te doen.
    
    Zie [Dual Axis Mapping - Many Ways (Kaarten met dubbele as - Verschillende manieren)](https://community.tableau.com/people/sarah.battersby.0/blog/2017/06/24/dual-axis-mapping-many-ways) in de Tableau-community voor meer informatie over kaarten met dubbele as.

## Stap 11: Aanpassen hoe anderen met uw kaart kunnen werken

Nu u uw kaartweergave hebt gemaakt, kunt u aanpassen hoe mensen ermee kunnen werken. U wilt nu bijvoorbeeld dat iedereen op uw kaart kan in- of uitzoomen of kan pannen. Of u wilt misschien een kaartschaal weergeven. U kunt deze twee opties en meer aanpassen in het dialoogvenster Kaartopties.

Aanpassen hoe anderen met uw kaart kunnen werken:

1. Selecteer Kaart \> Kaartopties.
2. Doe het volgende in het dialoogvenster Kaartopties dat verschijnt:
    
    - Selecteer Kaartschaal tonen.
    - Schakel Zoekopdracht kaart tonen uit.
    - Schakel Weergavewerkbalk tonen uit.
    
    Er verschijnt een schaal in de rechterbenedenhoek van de kaart en het kaartzoekpictogram en de werkbalk in de linkerbovenhoek van de kaart verdwijnen. U kunt nog steeds pannen en zoomen met behulp van sneltoetsen. Zie [Zoomen en pannen in weergaven, en markeringen selecteren](https://help.tableau.com/current/public/desktop/nl-nl/inspectdata_pan_zoom.htm) voor meer informatie.
    
    En we zijn klaar. Uw kaartweergave kan nu worden gepresenteerd of gecombineerd met een andere weergave in een dashboard. Zie [Een dashboard maken](https://help.tableau.com/current/public/desktop/nl-nl/dashboards_create.htm) voor meer informatie over dashboards.

Wilt u uw werk controleren? Download de [voorbeeldwerkmap](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/GetStartedMappinginTableauExampleWorkbook/Sheet1) van Tableau Public.

## Wat is het volgende?

[Leer enkele basisprincipes van kaartvisualisatie.](https://help.tableau.com/current/public/desktop/nl-nl/maps_build.htm)

[Leer meer over de typen kaarten die u in Tableau kunt bouwen en hoe u deze kunt maken.](https://help.tableau.com/current/public/desktop/nl-nl/maps_build.htm#Types)

Op zoek naar meer geavanceerde inhoud? Zie de [reeks over kaarten in de Tableau-community](https://community.tableau.com/people/sarah.battersby.0/content).

Ontdek [andere Help-inhoud](https://help.tableau.com/current/public/desktop/nl-nl/maps.htm) over kaarten.

Hebt u een specifieke vraag of probleem? Bekijk het [forum over kaarten](https://community.tableau.com/community/forums/content?filterID=contentstatus%5Bpublished%5D~category%5Bmaps-geocoding%5D) in de Tableau-community of zoek in de [knowledgebase](https://www.tableau.com/nl-nl/support/knowledgebase).