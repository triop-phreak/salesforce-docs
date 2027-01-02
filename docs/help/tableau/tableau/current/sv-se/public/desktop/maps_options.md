---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6d37d2ee323f07497e58cefb9e05a403bef0984af3f86d5abc9760a9f65c24cc
title: Anpassa kartans utseende
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/maps_options.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/maps_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 784c687c8d61676e6cee6125aa47a2bc53114852fac8c1808769b0821debc591
description: Customize map appearance using map layers, styles, and U.S. demographic data.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Anpassa kartans utseende

Den här artikeln beskriver hur du kan anpassa utseendet på en kartvy i Tableau.

**Obs!** Många av uppgifterna i den här artikeln använder rutan **Kartlager**. För att öppna den här rutan väljer du **Karta** > **Kartlager**. I äldre versioner av Tableau väljer du Karta > **Kartalternativ**.

## Välj en stil för Tableau bakgrundskartor

När du är ansluten till Tableau-bakgrundskartan kan du välja mellan sex inbyggda stilar för bakgrundskartor: Normal, Ljus, Mörk, Gator, Utomhus och Satellit. Du kan se stilarna nedan:

<table><tbody><tr><td><span class="uicontrol">Normal</span></td><td><span class="uicontrol">Ljus</span></td><td><span class="uicontrol">Mörk</span></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/map_options_normal.png" alt="En karta med bakgrundskartstilen Normal i Tableau."></td><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/map_options_grey.png" alt="En karta med bakgrundskartstilen Ljus i Tableau."></td><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/map_options_dark.png" alt="En karta med bakgrundskartstilen Mörk i Tableau."></td></tr><tr><td><span class="uicontrol">Gator</span></td><td><span class="uicontrol">Utomhus</span></td><td><span class="uicontrol">Satellit</span></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/map_options_streets.png" alt="En karta med bakgrundskartstilen Gator i Tableau, som visar gator i regionen."></td><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/map_options_outdoors.png" alt="En karta med bakgrundskartstilen Utomhus i Tableau, som visar regionens topografi."></td><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/map_options_satellite.png" alt="En karta med bakgrundskartstilen Satellit i Tableau, som visar satellitvyn över regionen."></td></tr></tbody></table>

**Så här väljer du en stil för Tableau-bakgrundskartor:**

1. Välj Karta > Kartlager.
2. Klicka på listrutemenyn Stil i rutan Kartlager till vänster om arbetsytan under Bakgrund och välj sedan en stil för bakgrundskartor.

![Fönstret Kartlager med alternativ för att konfigurera bakgrundsstilen och visade lager.](/tableau/current/sv-se/public/desktop/sv-se/Img/layers2.png)

Mer information om de inbyggda Tableau-bakgrundskartorna finns i [Välja bakgrundskartor](https://help.tableau.com/current/public/desktop/sv-se/maps_mapsources.htm).

## Importera din egen bakgrundskarta

Om de inbyggda stilarna för Tableau-bakgrundskartor inte uppfyller dina behov kan du importera din egen bakgrundskarta från en WMS-server (Web Map Service) eller en Mapbox-karta.

Så här importerar du din egen bakgrundskarta:

1. Välj Karta \> Bakgrundskartor > Karttjänster.
2. Klicka på Lägg till i dialogrutan Karttjänster och välj sedan att lägga till WMS-servrar eller Mapbox-kartor.
3. Följ uppmaningarna för att ansluta Tableau till din önskade karttjänst.
    
    Mer information finns i [Använda WMS-servrar (Web Map Service)](https://help.tableau.com/current/public/desktop/sv-se/maps_mapsources_wms.htm) eller [Använda Mapbox-kartor](https://help.tableau.com/current/public/desktop/sv-se/maps_mapsources_mapbox.htm).
4. Klicka på **Stäng** när du är klar.
5. Välj Kartor > Bakgrundskartor och välj sedan den bakgrundskarta du vill använda.
    
    Kartan uppdateras för att inkludera bakgrundskartan du väljer.

## Lägga till en statisk bakgrundsbild

Förutom att importera din egen bakgrundskarta kan du lägga till en statisk bakgrundsbild i din arbetsbok och rita in dina data på den. Du kan till exempel ta en Google Maps-bild och rita in dina data på den.

Mer information finns i följande avsnitt:

- [Använda bakgrundsbilder i vyer](https://help.tableau.com/current/public/desktop/sv-se/bkimages.htm)
- [Lägga till bilder från Google Maps och OpenStreetMap som bakgrundsbilder i Tableau](https://help.tableau.com/current/public/desktop/sv-se/bkimages_maps.htm)
- [Hitta koordinater för bakgrundsbilder](https://help.tableau.com/current/public/desktop/sv-se/bkimages_coordinates.htm)

## Visa eller dölja kartlager

Om du använder Tableau-bakgrundskartan eller en WMS-karta eller Mapbox-karta som innehåller anpassade lager kan du visa eller dölja lager på din bakgrundskarta för att anpassa bakgrundselementen som ramar in dina geospatiala data. Du kan till exempel lägga över gator, vägar och motorvägar eller countygränser på kartan för att ge dina data sammanhang.

**Så här lägger du till eller tar bort kartlager:**

1. Välj Karta > Kartlager.
2. Välj ett eller flera kartlager i rutan Kartlager under sektionen Kartlager.
    
    **Obs!** Vissa kartlager är endast synliga på specifika zoomnivåer. Om ett kartlager inte är tillgängligt på din nuvarande zoomnivå visas det som gråmarkerat.  
      
    Om du vill använda lager som inte är tillgängliga behöver du zooma in längre in i vyn.

![Fönstret Kartlager med alternativen Bas, Marktäcke, Gränser för länder/regioner, Namn på länder/regioner, Gränser för delstat/provins och Namn på delstat/provins valda.](/tableau/current/sv-se/public/desktop/sv-se/Img/buildmap2.png)

Vissa kartlager är byggda för att fungera med vissa stilar. Nedan följer en beskrivning av de olika kartlager som finns tillgängliga. Vissa av lagren är bara tillgängliga när du använder vissa kartstilar.

<table class="table--plain"><colgroup><col><col><col></colgroup><thead><tr class="Head-Header1"><th>Namn på lager</th><th>Beskrivning</th><th>Förekommer i kartstilen</th></tr></thead><tbody><tr class="Body-Body1"><td>Bas</td><td>Visar baskartan inklusive vatten- och landområden.</td><td>Allt</td></tr><tr class="Body-Body2"><td>Marktäcke</td><td>Skuggar vildmarksområden och parker för att ge kartan mer djup.</td><td>Alla utom Satellit</td></tr><tr class="Body-Body2"><td>Terräng</td><td>Visar en relief av vertikala höjdförändringar.</td><td>Alla utom Satellit</td></tr><tr class="Body-Body1"><td>Kustlinjer</td><td>Visar kustlinjer.</td><td>Ljus, mörk, normal</td></tr><tr class="Body-Body2"><td>Gator, vägar och motorvägar</td><td>Markerar vägar och motorvägar samt små stadsgator. Det här lagret inkluderar även namn på motorvägar och gator.</td><td>Allt</td></tr><tr class="Body-Body1"><td>Gränser för länder/regioner i ljusgrått</td><td>Visar en ljusgrå kontur av gränser för länder/regioner och namn.</td><td>Ljus, mörk, normal</td></tr><tr class="Body-Body2"><td>Namn på länder/regioner i ljusgrått</td><td>Visar namn på länder och regioner i ljusgrått.</td><td>Ljus, mörk, normal</td></tr><tr class="Body-Body1"><td>Gränser för länder/regioner</td><td>Framhäver gränser för länder och regioner i en mörkare grå färg.</td><td>Allt</td></tr><tr class="Body-Body2"><td>Namn på länder/regioner</td><td>Framhäver namn på länder och regioner i en mörkare grå färg.</td><td>Allt</td></tr><tr class="Body-Body1"><td>Gränser för delstat/provins i ljusgrått</td><td>Visar en ljusgrå kontur av gränser för delstater och namn.</td><td>Ljus, mörk, normal</td></tr><tr class="Body-Body2"><td>Namn på delstat/provins i ljusgrått</td><td>Visar namn på delstater och provinser i ljusgrått.</td><td>Ljus, mörk, normal</td></tr><tr class="Body-Body1"><td>Gränser för delstat/provins</td><td>Framhäver gränser för delstater och provinser i en mörkare grå färg.</td><td>Allt</td></tr><tr class="Body-Body2"><td>Namn på delstat/provins</td><td>Framhäver namn på delstater och provinser i en mörkare grå färg.</td><td>Allt</td></tr><tr class="Body-Body1"><td>Gränser för counties</td><td>Framhäver administrativa gränser på andra nivån och gränser för amerikanska counties.</td><td>Ljus, mörk, normal</td></tr><tr class="Body-Body2"><td>Namn på counties</td><td>Framhäver administrativa namn på andra nivån och namn på amerikanska counties.</td><td>Ljus, mörk, normal</td></tr><tr class="Body-Body1"><td>Gränser för postnummer</td><td><p>Markerar postnummer och postnummergränser för USA och utvalda länder. Du måste zooma in för att se det här lagret.</p></td><td>Ljus, mörk, normal</td></tr><tr class="Body-Body2"><td>Etiketter för postnummer</td><td>Visar etiketter med postnummer och postnummergränser för USA och utvalda länder. Du måste zooma in för att se det här lagret.</td><td>Ljus, mörk, normal</td></tr><tr class="Body-Body1"><td>Gränser för riktnummer</td><td>Markerar gränser för amerikanska riktnummer. Du måste zooma in för att se det här lagret.</td><td>Ljus, mörk, normal</td></tr><tr class="Body-Body2"><td>Etiketter för riktnummer</td><td>Visar etiketter för amerikanska riktnummer. Du måste zooma in för att se det här lagret.</td><td>Ljus, mörk, normal</td></tr><tr class="Body-Body1"><td>Gränser för storstadsområden i USA (CBSA)</td><td>Markerar gränser för större och mindre statistiska storstadsområden i USA.</td><td>Ljus, mörk, normal</td></tr><tr class="Body-Body2"><td>Etiketter för storstadsområden i USA (CBSA)</td><td>Visar etiketter för större och mindre statistiska storstadsområden i USA.</td><td>Ljus, mörk, normal</td></tr><tr class="Body-Body2"><td>Etiketter för vattenmassor</td><td>Visar etiketter för vattenmassor.</td><td>Allt</td></tr><tr class="Body-Body2"><td>Orter</td><td>Visar etiketter för orter.</td><td>Allt</td></tr><tr class="Body-Body2"><td>Intressepunkter</td><td>Visar etiketter för intressepunkter som skolor, parker, kyrkogårdar, företag och viktiga byggnader. Det här lagret är beroende av zoomnivån.</td><td>Allt</td></tr><tr class="Body-Body2"><td>Stadsdelar</td><td>Visar etiketter för stadsdelar i städer. Du måste zooma in för att se det här lagret.</td><td>Allt</td></tr><tr class="Body-Body2"><td>Tåg- och tunnelbanestationer</td><td>Visar namnen på tåg- och tunnelbanestationer. Du måste zooma in för att se det här lagret.</td><td>Alla utom Satellit</td></tr><tr class="Body-Body1"><td>Byggnadsyta</td><td>Visar konturerna av byggnader, om tillgängligt. Du måste zooma in för att se det här lagret.</td><td>Satellit, gator, utomhus</td></tr><tr class="Body-Body1"><td>Husnummer</td><td>Visar husnumren för byggnader, med och utan byggnadsyta. Du måste zooma in för att se det här lagret.</td><td>Gator, utomhus</td></tr><tr class="Body-Body1"><td>Höjdkurvor</td><td>Visar linjer som indikerar vertikal höjdförändring i meter. Det här lagret är beroende av zoomnivån.</td><td>Utomhus</td></tr></tbody></table>

## Lägga till lager för demografiska data i USA

Om du använder Tableau-bakgrundskartan kan du aktivera en mängd fördefinierade datalager som visar folkräkningsinformation i USA. De data som visas i de här lagren är demografiska data som samlats in från amerikanska ACS Census.

**Obs!** Kartdatalager är bara tillgängliga för platser i USA.  
  
För att lägga till datalager för platser utanför USA kan du ansluta till en WMS-server som innehåller önskad demografisk information. Mer information finns i [Använda WMS-servrar (Web Map Service)](https://help.tableau.com/current/public/desktop/sv-se/maps_mapsources_wms.htm).

**Så här lägger du till ett amerikanskt datalager i kartvyn:**

1. Välj Karta > Kartlager
2. Gör följande i rutan Kartlager under **Datalager**:
    
    - Klicka på listrutemenyn **Lager** och välj ett datalager.
    - Klicka på listrutemenyn Efter och välj sedan att lagra data efter **Län**, **County**, **Postnummer** eller **Blockgrupp**.
    - Klicka på listrutemenyn Med för att välja ett färgschema.

![En visualisering som visar en karta över USA med datapunkter med rutan Datalager markerad ovanpå för att visa att datapunkterna på kartan visar befolkning per delstat med hjälp av ett blågrönt färgspektrum.](/tableau/current/sv-se/public/desktop/sv-se/Img/buildmap4.png)

När du har valt ett datalager läggs det till som skuggning på kartan och en förklaring visas som förklarar färgerna på lagren. Om du vill dölja eller visa förklaringen väljer du Karta > Kartförklaring.

## Ändra typ av markering

När du lägger till ett geografiskt fält i vyn skapas en punktkarta som standard i Tableau. Du kan ändra den till en polygonkarta (ifylld karta), en linjekarta eller en termisk karta

**Obs!** Ifyllda kartor är inte tillgängliga på orts- eller postnummernivån.

Så här ändrar du en punktkarta till en ifylld karta eller linjekarta:

- Klicka på listrutan Markeringstyp på kortet Markeringar och välj Karta.
    
    ![Listrutan för kortet Markeringar, med markeringstypen Karta vald.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_marks.png)

Så här ändrar du en punktkarta till en termisk karta:

- Klicka på listrutan Markeringstyp på kortet Markeringar och välj Densitet.
    
    ![Listrutan för kortet Markeringar, med markeringstypen Densitet markerad.](/tableau/current/sv-se/public/desktop/sv-se/Img/density_densitymark.png)

## Lägga till detaljnivåer

Med kartor blir dina data mer detaljerade för varje detaljnivå du lägger till. Du kan till exempel titta på fetmanivåer på delstatsnivå, eller så kan du gå djupare till countynivå som i exemplen nedan. Om du lägger till eller tar bort detaljnivåer ändras din kartas sammansättning.

![En karta över USA med delstater skuggade i olika nyanser av grönt och gult.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_customize7.png) ![En karta över USA med delstater skuggade i olika nyanser av grönt och gult.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_customize8.png)

Så här lägger du till detaljnivåer i vyn:

- Från Dimensioner drar du ett geografiskt fält till Detalj på kortet Markeringar.

## Lägga till färg

Det finns två sätt att lägga till färg i kartvyn: Du kan färglägga platser kategoriskt, eller så kan du färglägga platser kvantitativt.

**Så här färglägger du platser på kartan kategoriskt:**

- Dra en dimension från rutan **Data** till Färg på kortet Markeringar.
    
    Bilden nedan visar varje delstat i USA färgad efter region: Västra, Centrala, Södra och Östra. Dimensionen Region är på Färg på kortet Markeringar.
    
    ![En karta över USA som är segmenterad efter region.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_customize3.png)

Så här färglägger du varje plats på kartan kategoriskt:

- Dra ett mätvärde från rutan **Data** till Färg på kortet Markeringar.
    
    Bilden nedan visar varje delstat i USA färgad enligt hur mycket försäljning de uppnått. Mätvärdet Försäljning är på Färg på kortet Markeringar.
    
    ![En ifylld karta över USA.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_customize2.png)

Mer information om färg finns i [Färgpaletter och effekter](https://help.tableau.com/current/public/desktop/sv-se/viewparts_marks_markproperties_color.htm).

## Lägga till etiketter

Du kan lägga till etiketter på dina platser för att ge extra sammanhang. Du kan till exempel lägga till etiketter för platsnamn och försäljning.

Om du vill lägga till etiketter till dina data drar du en dimension eller ett mätvärde från rutan **Data** till Etikett på kortet Markeringar.

En etikett visas mitt i platsen (om polygon) eller vid sidan av platsen (om datapunkt).

Du kan lägga till flera etiketter.

![En karta med länder märkta med landets namn och procentandel av försäljningen.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_customize10.png)

## Justera storleken på dina datapunkter

Du kan justera storleken på dina datapunkter för att jämföra och kontrastera dem, eller göra mindre datapunkter lättare att se.

Så här justerar du storleken på dina datapunkter enhetligt:

- Klicka på Storlek på kortet Markeringar och justera reglaget åt vänster eller höger.
    
    ![Reglaget för markeringsstorlek.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_customize5.png)

Så här justerar du storleken på dina datapunkter kvantitativt:

- Från Mätvärden drar du ett fält till Storlek på kortet Markeringar.
    
    ![En punktkarta över mellanvästra USA som visar stadsområden.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_customize4.png)

## Skapa anpassade verktygstips

Du kan skapa anpassade verktygstips för att visa mer information om dina platser när din målgrupp hovrar över eller klickar på dem. Du kan ange din egen information som ska visas för alla markeringar, eller lägga till ett fält som uppdateras med information som är specifik för varje markering.

![En karta över USA med ett verktygstips för Colfaax County, New Mexico.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_customize6.png)

**Så här lägger du till ett fält i ett verktygstips:**

- Dra fältet från rutan Data till Verktygstips på kortet Markeringar.

**Redigera ett verktygstips:**

1. Klicka på Verktygstips på kortet Markeringar.
2. I dialogrutan Redigera verktygstips formaterar du verktygstipset som du vill att det ska se ut.

Mer information om hur du anpassar verktygstips finns i [Formatera verktygstips](https://help.tableau.com/current/public/desktop/sv-se/formatting_specific_titlecaption.htm#Format_tooltips) och [Lägga till verktygstips till markeringar](https://help.tableau.com/current/public/desktop/sv-se/viewparts_marks_markproperties.htm#TooltipProp).

## Se även:

[Kartläggningskoncept i Tableau](https://help.tableau.com/current/public/desktop/sv-se/maps_build.htm)

[Använda WMS-servrar (Web Map Service)](https://help.tableau.com/current/public/desktop/sv-se/maps_mapsources_wms.htm)

[Använda Mapbox-kartor](https://help.tableau.com/current/public/desktop/sv-se/maps_mapsources_mapbox.htm)

[Välja bakgrundskartor](https://help.tableau.com/current/public/desktop/sv-se/maps_mapsources.htm)