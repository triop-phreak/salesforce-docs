---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: db333ad4ae8cfc82572b5a55af98d9833f69f583d84f47acc370fd1d7187f152
title: Kaarten met verhoudingen of geaggregeerde data maken in Tableau
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/maps_howto_choropleth.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/maps_howto_choropleth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bd1281663c037a15c81ea12a17ff639696dc8fe297ec6f759b7f66d4cbaf0b79
description: Create choropleth (filled) maps that show ratio or aggregated data in Tableau.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Kaarten met verhoudingen of geaggregeerde data maken in Tableau

U kunt in Tableau Desktop kaarten maken die verhoudingen of geaggregeerde data tonen, vergelijkbaar met het onderstaande voorbeeld. Dergelijke kaarten worden choropleth-kaarten of gevulde kaarten genoemd.

Choropleth-kaarten zijn het meest geschikt voor het tonen van verhoudingen of geaggregeerde data voor veelhoeken. Deze veelhoeken kunnen bestuurlijke gebieden, regio's, staten of andere gebieden of regio's zijn die in Tableau kunnen worden gegeocodeerd. Het kunnen zelfs gebruikersgedefinieerde gebieden zijn die in Tableau zijn gemaakt. Zie [Gebieden op een kaart maken](https://help.tableau.com/current/pro/desktop/nl-nl/maps_custom_territories.htm) voor meer informatie.

![choropleth-kaart](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/choropleth_maps1.png)

Opmerking: Wees voorzichtig met aantallen als u geaggregeerde data gebruikt. Aantallen worden vaak gerelateerd aan de grootte of bevolkingsomvang van regio's. Het is bijvoorbeeld waarschijnlijk dat u hogere aantallen hebt voor verkopen in regio's met meer inwoners.

In dit onderwerp wordt aan de hand van een voorbeeld uitgelegd hoe u een choropleth-kaart maakt. Volg het voorbeeld in dit onderwerp om te leren hoe u uw databron instelt en de weergave voor een choropleth-kaart maakt.

## Uw databron

Om een choropleth-kaart te maken, moet uw databron de volgende soorten informatie bevatten:

- Kwantitatieve of kwalitatieve waarden.
- Locatienamen (indien herkend door Tableau) of aangepaste veelhoeken. Zie [Tableau-kaarten maken op basis van bestanden met ruimtelijke data](https://help.tableau.com/current/pro/desktop/nl-nl/maps_shapefiles.htm) voor meer informatie.

De volgende tabel is een fragment van de databron countyObesity + (Obesity\_State\_County), die is opgenomen in de [Voorbeeldwerkmap Choropleth-kaarten maken in Tableau](https://public.tableau.com/nl-nl/profile/tableau.docs.team#!/vizhome/CreateChoroplethMapsinTableauExampleWorkbook/County_Obesity_Map) op Tableau Public. Deze bevat kolommen voor staat, bestuurlijk gebied en obesitaspercentage - 2012.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Staat</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Bestuurlijk gebied</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Obesitaspercentage - 2012</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Bestuurlijk gebied Autauga</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">30,9000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Bestuurlijk gebied Baldwin</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">26,7000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Bestuurlijke gebied Barbour</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">40,8000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Bestuurlijk gebied Bibb</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">40,1000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Bestuurlijk gebied Blount</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">32,4000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Bestuurlijk gebied Bullock</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">44,5000</td></tr></tbody></table>

## Fundamentele bouwstenen voor kaart:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Container Kolommen</b>:</td><td><i>Lengtegraad</i> (continue meetwaarde, geografische rol voor lengtegraad toegewezen)</td></tr><tr><td><b>Container Rijen</b>:</td><td><i>Breedtegraad</i> (continue meetwaarde, geografische rol voor breedtegraad toegewezen)</td></tr><tr><td><b>Detail</b>:</td><td>Eén of meer <i>geografische eenheden</i> (dimensies met geografische rollen toegewezen)</td></tr><tr><td><b>Kleur</b>:</td><td><i>Meetwaarde</i> of <i>Dimensie</i></td></tr><tr><td><b>Markeringstype</b>:</td><td><i>Automatisch</i> of <i>Kaart</i></td></tr></tbody></table>

## De kaartweergave maken

Om dit voorbeeld te volgen, downloadt u de [Voorbeeldwerkmap Choropleth-kaarten maken in Tableau](https://public.tableau.com/nl-nl/profile/tableau.docs.team#!/vizhome/CreateChoroplethMapsinTableauExampleWorkbook/County_Obesity_Map) vanuit Tableau Public en opent u deze in Tableau Desktop.

1. Open een nieuw werkblad.
2. Dubbelklik in het deelvenster **Data**, onder de map Staat, bestuurlijk gebied, op **Staat**.
    
    Staat wordt toegevoegd aan Detail op de kaart Markeringen, en lengtegraad en breedtegraad worden toegevoegd aan de containers Kolommen en Rijen. Er wordt een kaartweergave gemaakt met een datapunt voor elke staat in uw databron.
3. Selecteer in de kaartweergave de datapunten **Alaska** en **Hawaii** en klik vervolgens op Uitsluiten op de knopinfo die verschijnt.  
      
    ![Een close-up van een datapunt op een choropleth-kaart van de Verenigde Staten voor de staat Alaska, met de opties Alleen deze behouden of Uitsluiten weergegeven.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/choropleth_maps2.png)
4. Klik op de kaart Markeringen op het plusteken op het veld **Staat** om meer details weer te geven over het Bestuurlijk gebied.
    
    Er is nu een datapunt voor elk bestuurlijk gebied in uw databron.
5. Sleep vanuit het deelvenster Data, onder de map countyObesity$, **Percentage-2012** naar Kleur op de kaart Markeringen.
    
    De kaartweergave verandert in een gevuld kaartmarkeringstype en de veelhoeken worden groen gekleurd. Houd er rekening mee dat de standaardaggregatie voor de meetwaarde Percentage-2012 SUM is.  
      
    ![Een choropleth-kaart van de Verenigde Staten, waarbij de provincies zijn gearceerd op basis van een percentage van de totale waarde.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/choropleth_maps3.png)
6. Klik op de kaart Markeringen met de rechtermuisknop op het veld **Percentage-2012** en selecteer Kenmerk.
    
    Omdat de data in dit veld al een percentage zijn, heeft het geen zin om deze als een som te aggregeren.
7. Klik op de kaart Markeringen op Kleur en selecteer Kleuren bewerken.  
      
    ![Kaart Markeringen met instellingen voor kleur, grootte, label en effecten voor markeringen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/choropleth_maps4.png)
8. Klik in het dialoogvenster Kleur bewerken op de vervolgkeuzelijst, selecteer Oranje en klik vervolgens op OK.
9. Klik op de kaart Markeringen op Kleur, klik vervolgens, onder Effecten, op de vervolgkeuzelijst **Rand** en selecteer Geen.  
      
    ![Kaart Markeringen met de weergegeven randkleuropties.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/choropleth_maps5.png)

Uw choropleth-kaart is nu compleet. Voor elke veelhoek (bestuurlijk gebied) op de kaartweergave wordt een obesitaspercentage getoond.  
![Een choropleth-kaart van de Verenigde Staten, waarbij de provincies zijn gearceerd op basis van een percentage van de kenmerkwaarde.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/choropleth_maps6.png)

### Extra ruimtelijke context toevoegen

U kunt extra ruimtelijke context, zoals staatsgrenzen, toevoegen door een extra laag toe te voegen aan uw kaart.

1. Sleep vanuit het deelvenster Data het veld Staat naar het werkblad en zet het op Een markeringslaag toevoegen.  
      
    ![Staatdimensie geplaatst op de laag 'Een markeringslaag toevoegen'.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/maps_choropleth_layer.png)  
    Nu ziet u twee lagen op uw kaart Markeringen: Staat en Bestuurlijk gebied.
2. Stel vanuit de laag Staat op uw kaart Markeringen het markeringstype in op Kaart.
3. Klik op Kleur en sleep vervolgens het opaciteitspercentage van 80% naar 0%.  
      
    ![Choropleth-kaart van de Verenigde Staten.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/maps_choropleth_layer_color.png)

Uw kaart wordt bijgewerkt met staatsgrenzen voor extra context over de data van het bestuurlijk gebied.

### Opmerking over kleurdistributie

De distributie die u opgeeft voor de kleur van de veelhoeken, heeft grote invloed op de manier waarop mensen uw data interpreteren. De kaart die u bijvoorbeeld in de sectie [De kaartweergave maken](#Build) hebt gemaakt, gebruikte de standaardkleurdistributie van Tableau. De kleur was evenredig over alle waarden gedistribueerd. De kaartweergave zag er als volgt uit:  
  
![Een choropletenkaart van de Verenigde Staten.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/choropleth_maps8.png)  

Als u echter besluit om de waarden over vijf kleuren te distribueren (kleurgradatie in Tableau), kan de kaartweergave er als volgt uitzien:  
  
![Een choropletenkaart van de Verenigde Staten.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/choropleth_maps8.png)  

Of misschien wilt u kwartielen zien. Als u percentielen in uw data gebruikt en vervolgens kleurgradatie voor vier stappen gebruikt, bevat elke stap 25% van de data en kan dit er als volgt uitzien:  
  
![Een choropletenkaart van de Verenigde Staten.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/choropleth_maps9.png)  

Ziet u dat de hoge obesitaspercentages in het Zuiden beter zichtbaar zijn als u kwartielen gebruikt?

De kleurdistributie die u kiest, hangt af van de informatie die u wilt tonen.

Als u bijvoorbeeld wilt aantonen dat de obesitaspercentages hoger liggen in het Zuiden, kunt u het kwartielvoorbeeld gebruiken. Als u echter wilt aantonen dat de obesitaspercentages in de Verenigde Staten over het algemeen hoog zijn, kunt u het eerste voorbeeld kiezen, waarbij de kleur evenredig werd gedistribueerd. Geen van de kaarten is goed of fout; ze vertellen alleen een ander verhaal.

### Opmerking over het detailniveau

Het detailniveau dat u in een choropleth-kaart opgeeft, bepaalt welke patronen u in de data wilt zien. Als u een vereenvoudigd patroon wilt zien, kunt u overwegen om te aggregeren naar een hoger detailniveau. Als u dieper wilt graven om kleinere trends te zoeken, kunt u overwegen om te aggregeren tot een lager detailniveau.

De kaartweergave die u bijvoorbeeld in de sectie [De kaartweergave maken](#Build) hebt gemaakt, werd geaggregeerd op detailniveau Bestuurlijk gebied. Het detailniveau Bestuurlijk gebied was het laagste detailniveau in de databron. Als dit geschikt is voor uw dataset, kunt u aggregeren naar een hoger detailniveau, bijvoorbeeld Staat.

## Zie ook:

[Concepten voor het maken van kaarten in Tableau](https://help.tableau.com/current/pro/desktop/nl-nl/maps_build.htm)

[Geografische rollen toewijzen](https://help.tableau.com/current/pro/desktop/nl-nl/maps_geographicroles.htm)

[Kaarten met kwantitatieve waarden maken in Tableau](https://help.tableau.com/current/pro/desktop/nl-nl/maps_howto_symbol.htm)

[Gebieden op een kaart maken](https://help.tableau.com/current/pro/desktop/nl-nl/maps_custom_territories.htm)