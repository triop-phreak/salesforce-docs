---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6adcdc901457f73fb049b1b23fd0565f2f9866eafc70ce01aa7844319991cd9b
title: De vormgeving van uw kaarten aanpassen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/maps_options.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/maps_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 333625076f320c24b79e52de4b26aad6b54ea932c354b9105c5f96a5f74f15f2
description: Customize map appearance using map layers, styles, and U.S. demographic data.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# De vormgeving van uw kaarten aanpassen

In dit artikel wordt beschreven hoe u de vormgeving van een kaartweergave in Tableau kunt aanpassen.

**Opmerking**: Veel van de taken in dit artikel worden uitgevoerd in het deelvenster **Kaartlagen**. Selecteer **Kaart** > **Kaartlagen** om dit deelvenster te openen. In oudere versies van Tableau selecteert u Kaart \> **Kaartopties**.

## Een stijl voor Tableau-achtergrondkaarten selecteren

Wanneer u verbinding maakt met de Tableau-achtergrondkaart, kunt u kiezen uit zes ingebouwde stijlen voor de achtergrondkaart: Normaal, Licht, Donker, Straten, Outdoors en Satelliet. Hieronder ziet u deze stijlen:

<table><tbody><tr><td><span class="uicontrol">Normaal</span></td><td><span class="uicontrol">Licht</span></td><td><span class="uicontrol">Donker</span></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/map_options_normal.png" alt="Een kaart met de stijl Normale achtergrond in Tableau."></td><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/map_options_grey.png" alt="Een kaart met de stijl Lichte achtergrond in Tableau."></td><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/map_options_dark.png" alt="Een kaart met de stijl Donkere achtergrond in Tableau."></td></tr><tr><td><span class="uicontrol">Straten</span></td><td><span class="uicontrol">Outdoors</span></td><td><span class="uicontrol">Satelliet</span></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/map_options_streets.png" alt="Een kaart met de achtergrondstijl Straten in Tableau waarop de straten van de regio worden weergegeven."></td><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/map_options_outdoors.png" alt="Een kaart met de achtergrondstijl Buiten in Tableau die de topografie van de regio weergeeft."></td><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/map_options_satellite.png" alt="Een kaart met de achtergrondstijl Satelliet in Tableau die de satellietweergave van de regio weergeeft."></td></tr></tbody></table>

**Een stijl voor Tableau-achtergrondkaarten selecteren:**

1. Selecteer Kaart \> Kaartlagen.
2. Klik in het deelvenster Kaartlagen links in de werkruimte, onder Achtergrond, op het vervolgkeuzemenu Stijl en selecteer vervolgens een stijl voor de achtergrondkaart.

![Een kaartlaagvenster met opties voor het configureren van de achtergrondstijl en weergegeven lagen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/layers2.png)

Zie [Achtergrondkaarten selecteren](https://help.tableau.com/current/public/desktop/nl-nl/maps_mapsources.htm) voor meer informatie over de ingebouwde Tableau-achtergrondkaarten.

## Uw eigen achtergrondkaart importeren

Als de stijlen van de ingebouwde Tableau-achtergrondkaarten niet aan uw behoeften voldoen, kunt u uw eigen achtergrondkaart importeren vanaf een WMS-server (Web Map Service) of een Mapbox-kaart.

Uw eigen achtergrondkaart importeren:

1. Selecteer Kaart \> Achtergrondkaarten > Kaartservices.
2. Klik in het dialoogvenster Kaartservices op Toevoegen en selecteer vervolgens of u WMS-servers of Mapbox-kaarten wilt toevoegen.
3. Volg de aanwijzingen om Tableau te verbinden met de kaartservice van uw keuze.
    
    Zie [WMS-servers (Web Map Service) gebruiken](https://help.tableau.com/current/public/desktop/nl-nl/maps_mapsources_wms.htm) of [Mapbox-kaarten gebruiken](https://help.tableau.com/current/public/desktop/nl-nl/maps_mapsources_mapbox.htm) voor meer informatie.
4. Klik op **Sluiten** als u klaar bent.
5. Selecteer Kaart \> Achtergrondkaarten en selecteer vervolgens de achtergrondkaart die u wilt gebruiken.
    
    De kaart wordt bijgewerkt met de door u gekozen achtergrondkaart.

## Een statische achtergrondafbeelding toevoegen

Naast het importeren van uw eigen achtergrondkaart, kunt u een statische achtergrondafbeelding aan uw werkmap toevoegen en uw data hierop weergeven. U kunt bijvoorbeeld een afbeelding van Google Maps nemen en uw data hierop weergeven.

Zie de volgende onderwerpen voor meer informatie:

- [Achtergrondafbeeldingen gebruiken in uw weergaven](https://help.tableau.com/current/public/desktop/nl-nl/bkimages.htm)
- [Afbeeldingen uit Google Maps en OpenStreetMap toevoegen als achtergrondafbeeldingen in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/bkimages_maps.htm)
- [Coördinaten van achtergrondafbeelding zoeken](https://help.tableau.com/current/public/desktop/nl-nl/bkimages_coordinates.htm)

## Kaartlagen tonen of verbergen

Als u de Tableau-achtergrondkaart of een WMS- of Mapbox-kaart met aangepaste lagen gebruikt, kunt u lagen op uw achtergrondkaart tonen of verbergen om de achtergrondelementen die uw georuimtelijke data omlijsten aan te passen. U kunt bijvoorbeeld straten, snelwegen of provinciegrenzen op de kaart weergeven om uw data context te geven.

**Kaartlagen toevoegen of verwijderen:**

1. Selecteer Kaart \> Kaartlagen.
2. Selecteer een of meerdere kaartlagen in het gedeelte Kaartlagen in het deelvenster Kaartlagen.
    
    **Opmerking:** Sommige kaartlagen zijn alleen zichtbaar bij specifieke zoomniveaus. Als een kaartlaag niet beschikbaar is op uw huidige zoomniveau, wordt deze grijs weergegeven.  
      
    Als u lagen wilt gebruiken die niet beschikbaar zijn, zoomt u verder in op de weergave.

![Deelvenster Kaartlagen met Basis, Landbedekking, Grenzen van landen/regio's, Namen van landen/regio's, Grenzen van staten/provincies en Namen van staten/provincies geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/buildmap2.png)

Sommige kaartlagen zijn ontwikkeld om met bepaalde stijlen te werken. Hieronder volgt een beschrijving van de verschillende beschikbare kaartlagen. Sommige van deze lagen zijn alleen beschikbaar bij gebruik van bepaalde kaartstijlen.

<table class="table--plain"><colgroup><col><col><col></colgroup><thead><tr class="Head-Header1"><th>Naam van laag</th><th>Beschrijving</th><th>aanwezig in kaartstijl</th></tr></thead><tbody><tr class="Body-Body1"><td>Basis</td><td>Toont de basiskaart inclusief water- en landgebieden.</td><td>Alle</td></tr><tr class="Body-Body2"><td>Landbedekking</td><td>Schaduwen van natuurgebieden en parken zorgen dat de kaart meer diepte krijgt.</td><td>Alle behalve Satelliet</td></tr><tr class="Body-Body2"><td>Terrein</td><td>Geeft een reliëf weer van verticale hoogteverschillen.</td><td>Alle behalve Satelliet</td></tr><tr class="Body-Body1"><td>Kust</td><td>Geeft kustlijnen weer.</td><td>Licht, Donker, Normaal</td></tr><tr class="Body-Body2"><td>Wegen, snelwegen en routes</td><td>Markeert snelwegen en kleine straten. Deze laag bevat ook snelweg- en straatnamen.</td><td>Alle</td></tr><tr class="Body-Body1"><td>Grenzen van landen/regio's lichtgedrukt</td><td>Toont een lichtgrijze omtrek van land-/regiogrenzen en -namen.</td><td>Licht, Donker, Normaal</td></tr><tr class="Body-Body2"><td>Namen van landen/regio's lichtgedrukt</td><td>Toont land- en regionamen in het lichtgrijs.</td><td>Licht, Donker, Normaal</td></tr><tr class="Body-Body1"><td>Grenzen van landen/regio's</td><td>Markeert lands- en regiogrenzen in donkergrijs.</td><td>Alle</td></tr><tr class="Body-Body2"><td>Namen van landen/regio's</td><td>Markeert land- en regionamen in donkergrijs.</td><td>Alle</td></tr><tr class="Body-Body1"><td>Grenzen van staten/provincies lichtgedrukt</td><td>Toont een lichtgrijze omtrek van provinciegrenzen en -namen.</td><td>Licht, Donker, Normaal</td></tr><tr class="Body-Body2"><td>Namen van staten/provincies lichtgedrukt</td><td>Geeft de namen van staten en provincies weer in lichtgrijs.</td><td>Licht, Donker, Normaal</td></tr><tr class="Body-Body1"><td>Grenzen van staten/provincies</td><td>Markeert staats- en provinciegrenzen in donkergrijs.</td><td>Alle</td></tr><tr class="Body-Body2"><td>Namen van staten/provincies</td><td>Markeert de namen van staten en provincies in donkergrijs.</td><td>Alle</td></tr><tr class="Body-Body1"><td>Grenzen van bestuurlijke gebieden</td><td>Markeert grenzen op het tweede bestuursniveau en grenzen van Amerikaanse bestuurlijke gebieden.</td><td>Licht, Donker, Normaal</td></tr><tr class="Body-Body2"><td>Namen van bestuurlijke gebieden</td><td>Markeert namen op het tweede bestuursniveau en namen van Amerikaanse bestuurlijke gebieden.</td><td>Licht, Donker, Normaal</td></tr><tr class="Body-Body1"><td>Postcodegebieden</td><td><p>Markeert postcodegrenzen voor de VS en bepaalde landen. U dient in te zoomen om deze laag te zien.</p></td><td>Licht, Donker, Normaal</td></tr><tr class="Body-Body2"><td>Postcodelabels</td><td>Geeft labels weer van postcodegrenzen in de VS en bepaalde landen. U dient in te zoomen om deze laag te zien.</td><td>Licht, Donker, Normaal</td></tr><tr class="Body-Body1"><td>Netnummerbereiken</td><td>Markeert de grenzen van Amerikaanse netnummers. U dient in te zoomen om deze laag te zien.</td><td>Licht, Donker, Normaal</td></tr><tr class="Body-Body2"><td>Netnummerlabels</td><td>Geeft labels weer voor de netnummers van de VS. U dient in te zoomen om deze laag te zien.</td><td>Licht, Donker, Normaal</td></tr><tr class="Body-Body1"><td>Grenzen van grootstedelijke regio's in VS (CBSA)</td><td>Markeert de grenzen van grootstedelijke statistische gebieden en grootstedelijke gebieden in de VS.</td><td>Licht, Donker, Normaal</td></tr><tr class="Body-Body2"><td>Labels van grootstedelijke regio's in VS (CBSA)</td><td>Geeft labels weer voor grootstedelijke statistische gebieden en grootstedelijke gebieden in de VS.</td><td>Licht, Donker, Normaal</td></tr><tr class="Body-Body2"><td>Labels van wateren</td><td>Geeft labels weer voor watergebieden.</td><td>Alle</td></tr><tr class="Body-Body2"><td>Plaatsen</td><td>Geeft labels voor plaatsen weer.</td><td>Alle</td></tr><tr class="Body-Body2"><td>Speciale punten</td><td>Geeft labels weer voor speciale punten zoals scholen, parken, begraafplaatsen, bedrijven en belangrijke gebouwen. Deze laag is afhankelijk van het zoomniveau.</td><td>Alle</td></tr><tr class="Body-Body2"><td>Wijken</td><td>Geeft labels weer voor wijken in plaatsen. U dient in te zoomen om deze laag te zien.</td><td>Alle</td></tr><tr class="Body-Body2"><td>Metro- en treinstations</td><td>Geeft de namen van metro- en treinstations weer. U dient in te zoomen om deze laag te zien.</td><td>Alle behalve Satelliet</td></tr><tr class="Body-Body1"><td>Contouren van gebouwen</td><td>Geeft de omtrek van gebouwen weer, indien beschikbaar. U dient in te zoomen om deze laag te zien.</td><td>Satelliet, Straten, Outdoors</td></tr><tr class="Body-Body1"><td>Huisnummers</td><td>Geeft de huisnummers van gebouwen weer, met en zonder contouren van gebouwen. U dient in te zoomen om deze laag te zien.</td><td>Straten, Outdoors</td></tr><tr class="Body-Body1"><td>Hoogtelijnen</td><td>Geeft lijnen weer met de verticale hoogteverandering in meters. Deze laag is afhankelijk van het zoomniveau.</td><td>Outdoors</td></tr></tbody></table>

## Lagen toevoegen voor demografische data uit de VS

Als u de Tableau-achtergrondkaart gebruikt, kunt u diverse vooraf gedefinieerde datalagen inschakelen die informatie uit de Amerikaanse volkstelling weergeven. De data in deze lagen zijn afkomstig van demografische data die zijn verzameld via de Amerikaanse ACS-telling.

**Opmerking:** Kaartdatalagen zijn alleen beschikbaar voor locaties in de VS.  
  
Als u datalagen voor locaties buiten de VS wilt toevoegen, kunt u verbinding maken met een WMS-server die de gewenste demografische informatie bevat. Zie [WMS-servers (Web Map Service) gebruiken](https://help.tableau.com/current/public/desktop/nl-nl/maps_mapsources_wms.htm) voor meer informatie.

**Zo voegt u een Amerikaanse datalaag toe aan uw kaartweergave:**

1. Selecteer Kaart \> Kaartlagen
2. Ga in het deelvenster Kaartlagen onder **Datalaag** als volgt te werk:
    
    - Klik op het vervolgkeuzemenu **Laag** en selecteer een datalaag.
    - Klik op het vervolgkeuzemenu Door en stapel de data vervolgens op **Staat**, **Bestuurlijk gebied**, **Postcode** of **Blokgroep**.
    - Klik op het vervolgkeuzemenu Met gebruik van om een kleurenschema te selecteren.

![Een visualisatie van een kaart van de Verenigde Staten met datapunten die over elkaar heen worden gelegd. Het deelvenster Datalaag is gehighlight om aan te geven dat de datapunten op de kaart de bevolkingsomvang per staat weergeven met behulp van een blauwgroen kleurenspectrum.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/buildmap4.png)

Als u een datalaag selecteert, wordt deze als arcering aan de kaart toegevoegd. Daarnaast wordt er een legenda weergegeven waarin de kleuren van de lagen worden uitgelegd. Selecteer Kaart \> Kaartlegenda om deze legenda op elk gewenst moment te verbergen of weer te geven.

## Het markeringstype wijzigen

Wanneer u een geografisch veld aan de weergave toevoegt, maakt Tableau standaard een puntenkaart. U kunt dit wijzigen in een veelhoekkaart (gevuld), een lijnkaart of een dichtheidskaart (heatmap).

**Opmerking**: Gevulde kaarten zijn niet beschikbaar op het niveau van plaatsen of postcodes.

Een puntenkaart veranderen in een gevulde of een lijnkaart:

- Klik op de kaart Markeringen op de vervolgkeuzelijst Markeringstype en selecteer Kaart.
    
    ![Vervolgkeuzelijst van de kaart Markeringen met het markeringstype Kaart geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_marks.png)

Een puntenkaart veranderen in een heatmap (dichtheidskaart):

- Klik op de kaart Markeringen op de vervolgkeuzelijst Markeringstype en selecteer Dichtheid.
    
    ![De vervolgkeuzelijst Markeringstype met het markeringstype Dichtheid gehighlight.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/density_densitymark.png)

## Detailniveaus toevoegen

Bij kaarten worden uw data gedetailleerder naarmate u meer details toevoegt. U kunt bijvoorbeeld kijken naar de obesitascijfers op provincieniveau, maar u kunt ook dieper ingaan op gemeenteniveau, zoals in de onderstaande voorbeelden. Door details toe te voegen of te verwijderen, verandert u de samenstelling van uw kaart.

![Een kaart van de Verenigde Staten, waarbij de staten in verschillende tinten groen en geel zijn aangegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_customize7.png) ![Een kaart van de Verenigde Staten, waarbij de staten in verschillende tinten groen en geel zijn aangegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_customize8.png)

Meer detailniveaus aan de weergave toevoegen:

- Sleep een geografisch veld vanuit Dimensies naar Detail op de kaart Markeringen.

## Kleur toevoegen

Er zijn twee manieren om kleur toe te voegen aan uw kaartweergave: u kunt locaties per categorie of kwantitatief inkleuren.

**Locaties op uw kaart per categorie inkleuren:**

- Sleep vanuit het deelvenster **Data** een dimensie naar Kleur op de kaart Markeringen.
    
    De afbeelding hieronder toont elke staat in de VS, gekleurd per regio: West, Centraal, Zuid en Oost. De dimensie Regio bevindt zich in Kleur op de kaart Markeringen.
    
    ![Een kaart van de Verenigde Staten, gesegmenteerd per regio.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_customize3.png)

Elke locatie op uw kaart kwantitatief inkleuren:

- Sleep vanuit het deelvenster **Data** een meetwaarde naar Kleur op de kaart Markeringen.
    
    De afbeelding hieronder toont elke staat in de VS, gekleurd op basis van de behaalde verkopen. De meetwaarde Verkoop bevindt zich in Kleur op de kaart Markeringen.
    
    ![Een gevulde kaart van de Verenigde Staten.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_customize2.png)

Zie [Kleurpaletten en -effecten](https://help.tableau.com/current/public/desktop/nl-nl/viewparts_marks_markproperties_color.htm) voor meer informatie over kleur.

## Labels toevoegen

U kunt labels aan uw locaties toevoegen om meer context te bieden. U kunt bijvoorbeeld labels toevoegen voor locatienaam en verkoop.

Als u labels aan uw data wilt toevoegen, gaat u naar het deelvenster **Data** en sleept u een dimensie of meetwaarde naar Label op de kaart Markeringen.

Er verschijnt een label in het midden van uw locatie (als het een veelhoek is) of aan de zijkant van uw locatie (als het een datapunt is).

U kunt meerdere labels toevoegen.

![Een kaart met landen die zijn gelabeld met de naam van het land en het percentage van de omzet.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_customize10.png)

## De grootte van uw datapunten aanpassen

U kunt de grootte van uw datapunten aanpassen om ze te vergelijken en met elkaar te contrasteren, of om kleinere datapunten beter zichtbaar te maken.

De grootte van uw datapunten gelijkmatig aanpassen:

- Klik op de kaart Markeringen op Formaaten verplaats de schuifregelaar vervolgens naar links of rechts.
    
    ![Schuifregelaar voor de markeringsgrootte.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_customize5.png)

De grootte van uw datapunten kwantitatief bepalen:

- Sleep vanuit Meetwaarde een veld naar Formaat op de kaart Markeringen.
    
    ![Een puntenkaart van het Middenwesten van de Verenigde Staten waarop stedelijke gebieden zijn afgebeeld.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_customize4.png)

## Aangepaste knopinfo maken

U kunt aangepaste knopinfo maken om extra informatie over uw locaties weer te geven wanneer uw doelgroep een locatie aanwijst met de muis of erop klikt. U kunt zelf informatie invoeren die voor alle markeringen wordt weergegeven, of een veld toevoegen dat wordt bijgewerkt met informatie die specifiek is voor elke markering.

![Kaart van de Verenigde Staten met knopinfo voor Colfaax County, New Mexico.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_customize6.png)

**Een veld aan knopinfo toevoegen:**

- Sleep vanuit het deelvenster Data het veld naar Knopinfo op de kaart Markeringen.

**Knopinfo bewerken:**

1. Klik op de kaart Markeringen op Knopinfo.
2. In het dialoogvenster Knopinfo bewerken kunt u de knopinfo naar wens opmaken.

Zie [Knopinfo opmaken](https://help.tableau.com/current/public/desktop/nl-nl/formatting_specific_titlecaption.htm#Format_tooltips) en [Knopinfo toevoegen aan markeringen](https://help.tableau.com/current/public/desktop/nl-nl/viewparts_marks_markproperties.htm#TooltipProp) voor meer informatie over het aanpassen van knopinfo.

## Zie ook:

[Concepten voor het maken van kaarten in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/maps_build.htm)

[WMS-servers (Web Map Service) gebruiken](https://help.tableau.com/current/public/desktop/nl-nl/maps_mapsources_wms.htm)

[Mapbox-kaarten gebruiken](https://help.tableau.com/current/public/desktop/nl-nl/maps_mapsources_mapbox.htm)

[Achtergrondkaarten selecteren](https://help.tableau.com/current/public/desktop/nl-nl/maps_mapsources.htm)