---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 82a636c9cf3d6912bb684cd9c267eeefd342c0ed5d607ff6d0be4a0082d1707e
title: "Stap 6: een dashboard maken om uw inzichten te tonen"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/guides/get-started-tutorial/get-started-tutorial-build.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/nl-nl/get-started-tutorial-build.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fa6b18f2b4b6be350020d03fec5fe026ee847203db58c85849d4fcbee21ed689
description: "Tutorial step 6: build a dashboard to show your insights and add interactivity."
---
[Doorgaan naar hoofdinhoud](#main-content)

# Stap 6: een dashboard maken om uw inzichten te tonen

U hebt vier werkbladen gemaakt met belangrijke informatie die uw baas onder ogen moet krijgen.Nu moet u een manier vinden om de negatieve winsten in Tennessee, North Carolina en Florida te tonen en enkele redenen voor de lage winsten toe te lichten.

U kunt hiervoor dashboards gebruiken om meerdere werkbladen tegelijk weer te geven en, als u dat wilt, ze met elkaar te laten communiceren.

Zie [Dashboards maken in Tableau Desktop](https://www.tableau.com/nl-nl/node/106947?playlist=509089) voor gerelateerde bronnen en video's.

## Uw dashboard instellen

U wilt benadrukken dat bepaalde verkoopartikelen op bepaalde locaties slecht worden verkocht.Uw staafdiagramweergave van de winst en uw kaartweergave laten dit goed zien.

1. Klik op de knop **Nieuw dashboard**.
    
    ![Het pictogram voor nieuw dashboard](/tableau/current/nl-nl/guides/get-started-tutorial/nl-nl/Img/gs_Build1.png)
2. In het deelvenster **Dashboard** aan de linkerkant ziet u de bladen die u hebt gemaakt.Sleep **Verkoop in het zuiden** naar uw lege dashboard.
3. Sleep **Winstkaart** naar uw dashboard en zet deze neer op de weergave Verkoop in het zuiden.

Uw dashboard wordt bijgewerkt en ziet er als volgt uit:

![Een dashboard met de bladen Winstkaart en Verkoop in het zuiden](/tableau/current/nl-nl/guides/get-started-tutorial/nl-nl/Img/gs_Build2.png)

Nu kunt u beide weergaven tegelijk zien.

Helaas is het staafdiagram een beetje in elkaar gedrukt en is het daarom niet erg overzichtelijk voor uw baas.

## Uw dashboard ordenen

Het is niet eenvoudig om details te bekijken voor elk item onder **Subcategorie** uit uw staafdiagram Verkoop in het zuiden.

Als u dit probleem oplost, krijgt u meer ruimte om de benodigde informatie over te brengen.

1. Klik in 'Verkoop in het zuiden' met de rechtermuisknop op een waarde onder de kolomkop **Categorie** en schakel de optie **Koptekst tonen** uit.
    
    ![Een menu waarin Koptekst tonen is geselecteerd](/tableau/current/nl-nl/guides/get-started-tutorial/nl-nl/Img/gs_Build3.png)
2. Klik bij 'Verkoop in het zuiden' met de rechtermuisknop op de kop Orderdatum / Subcategorie en selecteer 'Veldlabels voor kolommen verbergen'.
    
    ![Het menu voor kolomveldlabels](/tableau/current/nl-nl/guides/get-started-tutorial/nl-nl/Img/gs_build4.png)
    
    U hebt nu onnodige informatie in uw dashboard verborgen, terwijl de uitsplitsing van uw data behouden blijft.Dankzij de extra ruimte kunt u de data op uw dashboard beter bekijken, maar laten we het nog wat overzichtelijker maken.
3. Klik met de rechtermuisknop op de titel **Winstkaart** en selecteer **Titel verbergen**.
    
    De titel Winstkaart is verborgen op het dashboard en er is nog meer ruimte gecreëerd.
4. Herhaal deze stap voor de weergavetitel **Verkoop in het zuiden**.
5. Elke keer dat u een werkblad naar voren haalde, kwamen de filters ook mee.Dit betekent dat er dubbele filters worden weergegeven.Selecteer de eerste filterkaart **Subcategorie** aan de rechterkant van uw weergave en klik bovenaan de kaart op het pictogram ![Het pictogram Verwijderen van dashboard](/tableau/current/nl-nl/guides/get-started-tutorial/nl-nl/Img/gs_build5.png)**Verwijderen**.
6. Herhaal deze stap voor de tweede filterkaart **Subcategorie** en een van de filterkaarten **Jaar van besteldatum**.
7. Klik op de **kleurenlegenda voor Winst** en sleep deze van de rechterkant tot onder Verkoop in het zuiden.
8. Selecteer ten slotte het resterende filter **Jaar van besteldatum**, klik op de bijbehorende vervolgkeuzepijl en selecteer vervolgens **Zwevend**.Verplaats het naar de witte ruimte in de kaartweergave.In dit voorbeeld ligt het net voor de oostkust, in de Atlantische Oceaan.

Probeer verschillende jaren te selecteren in het filter Jaar van besteldatum.Uw data worden snel gefilterd en laten zien dat de resultaten per staat van jaar tot jaar verschillen.Dat is mooi, maar de data kunnen nog makkelijker worden vergeleken.

10. Klik op de vervolgkeuzepijl bovenaan het filter **Jaar van besteldatum** en selecteer **Eén waarde (schuifregelaar)**.

Uw weergave wordt bijgewerkt en ziet er als volgt uit:

![Een dashboard met de bladen Winstkaart en Verkoop in het zuiden met minder kolomkoppen en filters](/tableau/current/nl-nl/guides/get-started-tutorial/nl-nl/Img/gs_build6.png)

Meer informatie: zwevende en naast elkaar geplaatste objecten op een dashboard gebruiken

Objecten op een dashboard kunnen worden ingesteld op **Naast elkaar geplaatst** of **Zwevend**.

Van naast elkaar geplaatste items wordt automatisch de grootte aangepast aan de zone waarin u ze neerzet. Zwevende items kunnen vrijelijk worden verplaatst en in grootte worden aangepast, onafhankelijk van andere objecten op het dashboard.Als u wilt, kunt u zelfs zwevende en naast elkaar geplaatste items op hetzelfde dashboard gebruiken.

**Meer over het inrichten van uw dashboard** vindt u in de leerbibliotheek (in het bovenste menu).

Nu ziet uw dashboard er echt goed uit.U kunt nu eenvoudig de winst en verkopen per jaar vergelijken.Het is echter niet meer dan een paar plaatjes in een presentatie en u gebruikt nota bene Tableau.Tijd om uw dashboard wat aantrekkelijker te maken.

Controleer uw werk.Bekijk 'Uw dashboard ordenen' in actie

_Klik op de afbeelding om de animatie opnieuw af te spelen_  

**Opmerking**: Details in deze gif komen mogelijk niet exact overeen met wat u op uw scherm ziet.

## Interactiviteit toevoegen

Zou het niet handig zijn als u kon zien welke subcategorieën winstgevend zijn in specifieke staten?

1. Selecteer **Winstkaart** in het dashboard en klik op het pictogram ![Het pictogram Gebruiken als filter](/tableau/current/nl-nl/guides/get-started-tutorial/nl-nl/Img/gs_build7.png)**Gebruiken als filter** in de rechterbovenhoek.
2. Selecteer een staat in de regio Zuid van de kaart.
    
    Het staafdiagram Verkoop in het zuiden wordt automatisch bijgewerkt en toont alleen de verkopen van de subcategorieën in de geselecteerde staat.U kunt snel bekijken welke subcategorieën winstgevend zijn.
3. Klik op een gebied op de kaart dat niet de gekleurde zuidelijke staten bevat om uw selectie te wissen.

U wilt ook dat kijkers de verandering in winst kunnen zien op basis van de besteldatum.

5. Selecteer het filter **Jaar van besteldatum**, klik op de vervolgkeuzepijl en selecteer **Toepassen op werkbladen** > **Alle die gebruikmaken van deze databron**.

Bekijk de resultaten van de staten per jaar met uw nieuwe, interactieve dashboard.

Controleer uw werk.Bekijk 'Interactiviteit toevoegen' in actie

Hier filteren we de verkopen in het zuiden uitsluitend op artikelen die in North Carolina zijn verkocht en bekijken we vervolgens de winst op jaarbasis.

_Klik op de afbeelding om de animatie opnieuw af te spelen_  

**Opmerking**: Details in deze gif komen mogelijk niet exact overeen met wat u op uw scherm ziet.

## Naam aanpassen en verdergaan

U laat uw baas uw dashboard zien en ze vindt het geweldig.Ze noemt het 'Regionale verkopen en winst' en u doet hetzelfde door op het tabblad **Dashboard 1** te dubbelklikken en **Regionale verkopen en winst** te typen.

Na enig rondkijken op het dashboard concludeert uw baas ook dat het besluit om in 2025 machines op de markt te introduceren in North Carolina een _slecht idee_ was.

Uw baas is blij dat ze dit dashboard heeft kunnen bekijken, maar ze wil ook dat u een duidelijk actieplan aan het hele team presenteert.Ze vraagt u om een presentatie over uw bevindingen te maken.

Gelukkig weet u alles over verhalen maken in Tableau.

Ga verder met [Stap 7: Een verhaal maken om te presenteren](https://help.tableau.com/current/guides/get-started-tutorial/nl-nl/get-started-tutorial-story.htm).