---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 63c551e494b817c25aa88495ec584ad51d2fd4f485ffe128202975324f176174
title: "Stap 4: de data geografisch verkennen"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/guides/get-started-tutorial/get-started-tutorial-explore.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/nl-nl/get-started-tutorial-explore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ecaed2ca5c727f4f4ff274ceeb33fdcdeb7b862e05ce29723238ad54372426f3
description: "Tutorial step 4: explore your data geographically by building a map view."
---
[Doorgaan naar hoofdinhoud](#main-content)

# Stap 4: de data geografisch verkennen

U hebt een mooie weergave gemaakt waarmee u de verkopen en winsten per product over meerdere jaren kunt bekijken. Nadat u naar de productverkopen en winstgevendheid in het zuiden hebt gekeken, besluit u op zoek te gaan naar trends of patronen in die regio.

Omdat u geografische data (het veld Regio) bekijkt, hebt u de mogelijkheid om een kaartweergave te maken. Kaartweergaven cijn ideaal voor het weergeven en analyseren van dit soort informatie. Bovendien zijn ze gewoon cool.

In dit voorbeeld heeft Tableau al de betreffende geografische rollen toegewezen aan de velden Land, Staat/Provincie, Stad en Postcode. Dat komt omdat het herkende dat elk van die velden geografische data bevatte. U kunt direct aan de slag met het maken van uw kaartweergave.

Meer informatie: kennismaken met geografische rollen

Tableau herkent veel gangbare geografische data, zoals namen van staten en steden. Wanneer Tableau dit type data herkent, worden er automatisch passende geografische rollen aan de velden toegewezen, zodat deze geografische velden worden.

In het deelvenster **Data** staan naast de geografische velden pictogrammen met een wereldbol ![Pictogram met een wereldbol dat velden met geografische data aangeeft](/tableau/current/nl-nl/guides/get-started-tutorial/nl-nl/Img/gs_Explore16_24x13.png). Als aan een veld een geografische rol wordt toegewezen, maakt Tableau automatisch een kaartweergave wanneer u het veld toevoegt aan **Details** op de kaart Markeringen. Daarover later meer.

Als Tableau uw data niet als geografisch herkent, kunt u handmatig een geografische rol toewijzen aan elk van de betreffende velden.

Er zijn verschillende geografische rollen waaruit u kunt kiezen:

- Luchthaven
- Netnummer (VS)
- CBSA/MSA (VS)
- Stad
- Congresdistrict (VS)
- Land/regio
- Bestuurlijk gebied
- NUTS Europa
- Staat/provincie
- Postcode

  
![Afbeelding van het handmatig toewijzen van geografische rollen aan velden](/tableau/current/nl-nl/guides/get-started-tutorial/nl-nl/Img/gs_Explore1.png)

## Een kaartweergave maken

Begin helemaal opnieuw met een nieuw werkblad.

1. Klik onderaan de werkruimte op het pictogram **Nieuw werkblad**.

![Weergave van het pictogram Nieuw werkblad](/tableau/current/nl-nl/guides/get-started-tutorial/nl-nl/Img/gs_explore17.png)

Tableau behoudt uw vorige werkblad en maakt een nieuw werkblad, zodat u uw data kunt blijven bekijken zonder dat uw werk verloren gaat.

4. Dubbelklik In het deelvenster **Data** op **Staat/Provincie** om het toe te voegen aan **Details** op de kaart Markeringen.

Nu hebt u een kaartweergave.

![Een symbolische kaart van Canada en de continentale VS](/tableau/current/nl-nl/guides/get-started-tutorial/nl-nl/Img/gs_explore3.png)

Meer informatie: dubbelklikken om geografische velden toe te voegen

U kunt dubbelklikken op velden om deze snel aan de weergave toe te voegen. Wanneer u dubbelklikt op een geografisch veld, wordt het automatisch toegevoegd aan Details op de kaart Markeringen. Er wordt een kaartweergave gemaakt met markeringen voor elke locatie die in het veld wordt vermeld.

Omdat Tableau al weet dat namen van staten geografische data zijn en omdat aan de / dimensie **Staat/Provincie** de geografische rol Staat/Provincie wordt toegewezen, maakt Tableau automatisch een kaartweergave.

Uw databron bevat een markering voor elk van de 48 aangrenzende staten in de VS en de Canadese provincies. (Helaas zijn Alaska en Hawaï niet in uw databron opgenomen en worden ze daarom niet in kaart gebracht.)

Het veld **Land** is trouwens ook aan de weergave toegevoegd. Dit gebeurt omdat de geografische velden in Sample - Superstore deel uitmaken van een hiërarchie. Hogere niveaus in de hiërarchie kunnen automatisch worden toegevoegd als een detailniveau.

Bovendien zijn de gegenereerde velden Breedtegraad en Lengtegraad toegevoegd aan de containers Kolommen en Rijen. U kunt ze beschouwen als X- en Y-velden. Ze zijn essentieel wanneer u een kaartweergave wilt maken, omdat aan elke locatie in uw data een waarde voor breedtegraad- en lengtegraad wordt toegewezen. Soms worden deze velden door Tableau gegenereerd op basis van geografische velden in uw data. Het kan ook zijn dat uw data eigen breedtegraad- en lengtegraadwaarden bevatten. In de leerbibliotheek vindt u meer informatie over dit onderwerp.

Het is leuk om een mooie kaart te hebben met de VS en Canada, maar u wilde toch zien wat er in het zuiden gebeurde, weet u nog?

13. Sleep **Regio** naar de container **Filters** en filter de data totdat u alleen **Zuiden** overhoudt. De kaartweergave zoomt in op de regio Zuid en er is een markering voor elke staat (in totaal 11).

Nu wilt u meer gedetailleerde data voor deze regio bekijken. U sleept daarom andere velden naar de kaart Markeringen:

15. Sleep de meetwaarde **Verkoop** naar **Kleur** op de kaart Markeringen.
    
    ![Een kaart van 11 zuidelijke Amerikaanse staten, in verschillende tinten blauw](/tableau/current/nl-nl/guides/get-started-tutorial/nl-nl/Img/gs_explore2.png)

De weergave wordt automatisch bijgewerkt naar een ingevulde kaart, waarbij elke staat wordt gekleurd op basis van de totale verkopen. Omdat u productverkopen onderzoekt, wilt u dat de verkopen in USD worden weergegeven. Klik op het veld **SUM(Verkoop)** op de kaart **Markeringen** en selecteer **Opmaken**. Voor Getallen selecteert u **Valuta**.

Wanneer u een continue meetwaarde met positieve getallen (zoals Verkoop) toevoegt aan Kleur op de kaart Markeringen, wordt uw ingevulde kaart blauw gekleurd. Negatieve waarden worden in het oranje weergegeven.

Misschien wilt u niet dat in de kaart blauw wordt gebruikt. Misschien geeft u de voorkeur aan groen of is de kleur blauw niet geschikt voor de data die worden weergegeven. Denk bijvoorbeeld aan bosbranden of files. Dat zou pas verwarrend zijn.

Maakt u zich geen zorgen. U kunt het kleurenpalet wijzigen, zoals u eerder hebt gedaan.

20. Klik op **Kleur** op de kaart Markeringen en klik vervolgens op **Kleuren bewerken**.

Voor dit voorbeeld wilt u weten welke staten het goed doen en welke staten het slecht doen op het gebied van verkopen.

22. Selecteer de optie **Oranje-blauw uiteenlopend** in de vervolgkeuzelijst Palet en sluit het dialoogvenster. Op deze manier kunt u snel zien welke producten slecht en welke producten goed presteren.

Uw weergave wordt bijgewerkt en ziet er als volgt uit:

![Een kaart met blauw-oranje uiteenlopende kleuren op basis van de totale verkoop voor de staat](/tableau/current/nl-nl/guides/get-started-tutorial/nl-nl/Img/gs_Explore5.png)

Maar wacht even. Er is zoveel oranje! Wat is er gebeurd?

De data zijn nauwkeurig en _in principe_ kunt u slechte presteerders vergelijken met goede presteerders, maar is dat wel het hele verhaal?

Zijn de verkopen in de oranje staten echt zo slecht of zijn er gewoon meer mensen in Florida die uw producten kopen? Misschien zijn er kleinere winkels of minder winkels in de oranje staten. Of misschien is de bevolkingsdichtheid hoger in de staten die blauw worden weergegeven, waardoor er gewoon meer mensen zijn die uw spullen kopen.

Hoe dan ook, u wilt deze weergave absoluut niet aan uw baas laten zien, omdat u niet zeker weet of u met de data een zinnig verhaal vertelt.

29. Klik op de werkbalk op het pictogram ![Een pictogram met pijl naar links.](/tableau/current/nl-nl/guides/get-started-tutorial/nl-nl/Img/gs_Explore22.png) **Ongedaan maken** om terug te keren naar die mooie, blauwe weergave.

Er is nog steeds een kleurprobleem. Alles ziet er pico bello uit, dat is het probleem.

Op het eerste gezicht lijkt het erop dat Florida het beste presteert. Als u met de cursor over de markering beweegt, ziet u totale verkopen van 89.474 USD. Ter vergelijking: de totale verkopen van bijvoorbeeld South Carolina zijn slechts 8.482 USD. Zijn er trouwens ook staten in het zuiden die _winstgevend_ zijn geweest?

32. Sleep **Winst** naar **Kleur** op de kaart Markeringen. om te zien of u deze vraag kunt beantwoorden.

![Een kaart met blauw tot oranje uiteenlopende kleuren op basis van de totale winsten voor de staat](/tableau/current/nl-nl/guides/get-started-tutorial/nl-nl/Img/gs_Explore6.png)

Dat is beter. .Omdat winst vaak uit zowel positieve als negatieve waarden bestaat, selecteert Tableau automatisch het kleurenpalet Oranje-blauw uiteenlopend om snel de staten met negatieve winst en de staten met positieve winst te tonen.

Het is nu duidelijk dat Tennessee, North Carolina en Florida een negatieve winst hebben, ook al leken ze het op het gebied van verkopen goed (zelfs geweldig) te doen. Maar waarom? Dat antwoord krijgt u in de volgende stap.

Controleer uw werk. Bekijk 'Een kaartweergave maken' in actie

_Klik op de afbeelding om de animatie opnieuw af te spelen_  

**Opmerking**: Details in deze gif komen mogelijk niet exact overeen met wat u op uw scherm ziet.

Ga verder met [Stap 5: inzoomen op de details](https://help.tableau.com/current/guides/get-started-tutorial/nl-nl/get-started-tutorial-drilldown.htm).