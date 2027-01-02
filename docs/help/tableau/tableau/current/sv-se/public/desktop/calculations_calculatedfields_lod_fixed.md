---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 88e5728c54bf1a73aba82a7a2b722f4e01c878486b624f80f1bef66dd4dbb160
title: LOD-uttryck av typen FIXED
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/calculations_calculatedfields_lod_fixed.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/calculations_calculatedfields_lod_fixed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a7e8d9a112ecfb2758c3676e443bc889fc73c398f39646947346350f3d84936e
description: Use FIXED LOD expressions to compute values from specified dimensions, ignoring the view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[Hoppa till huvudinnehåll](#main-content)

# LOD-uttryck av typen FIXED

LOD-uttrycket FIXED beräknar ett värde med hjälp av de angivna dimensionerna, utan att referera till dimensionerna i vyn.

Följande exempel kan återskapas med hjälp av datakällan Urval - Superstore.

## Exempel 1

Följande vy visar intervallet mellan en kunds första inköpsdatum och eventuella efterföljande köp:

![Ett linjediagram som visar genomsnittlig försäljning över tid, med en textruta som pekar på en distinkt punkt i linjediagrammet där det står ”De tidigaste kunderna tenderar att göra större initiala inköp och fortsätta att köpa mer”.](/tableau/current/sv-se/public/desktop/sv-se/Img/calculations_lod_fixed_ex1_758x524.png)

### Steg-för-steg

Så här bygger du vyn ovan med hjälp av datakällan Urval - Superstore som medföljer Tableau Desktop.

1. Skapa två beräknade fält: ett LOD-uttryck av typen FIXED och en datumsubtraktion.
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Namn</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Formel</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Första inköpsdatum</span></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">{FIXED [kund-namn] : MIN([orderdatum])}</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><span class="uicontrol">Dagar sedan första inköpet</span></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">DATETRUNC('dag', [orderdatum])-DATETRUNC('dag', [första inköpsdatum])</td></tr></tbody></table>
2. Dra Dagar sedan första inköpet från området Mätvärden i rutan Data till området Dimensioner.
    
    Eftersom det här beräknade fältet innehåller en subtraktion är resultatet ett tal och därför tilldelar Tableau det till mätvärdeskategorin. Du kommer däremot att använda det som en dimension.
3. Dra Dagar sedan första inköpet till Kolumner.
4. Klicka på Dagar sedan första inköpet på Kolumner och välj Kontinuerliga.
5. Dra Försäljning till Rader.
6. Ändra aggregeringen för Försäljning på Rader från SUM till AVG.
7. Lägg till en snabb tabellberäkning till Försäljning på Rader: Löpande totalsumma.
8. Dra Första inköpsdatum till Färg.
9. Klicka på + i fältet YEAR(Första inköpsdatum) på Färg för att lägga till nästa underliggande nivå i datumhierarkin: QUARTER(Första inköpsdatum).
    
    ![Markören hovrar över ett fält på kortet Markeringar och verktygstipset ”År för första inköpsdatum” visas.](/tableau/current/sv-se/public/desktop/sv-se/Img/calculations_lod_fixed_ex1b.png)
10. Tableau kommer inte att sätta två fält på Färg automatiskt, men du göra det själv genom att klicka på ikonen till vänster om fältet QUARTER(Första inköpsdatum) och välja Färg:
    
    ![En expanderad listrutemeny bredvid ett fält på kortet Markeringar som visar flera alternativ, från vilka färg väljs.](/tableau/current/sv-se/public/desktop/sv-se/Img/calculations_lod_fixed_ex1c.png)
11. Dra färgförklaringen till vyns vänstra sida nedanför kortet Markeringar.
    
    Vyn ska nu se ut så här:
    
    ![Ett linjediagram som visar den kumulativa genomsnittliga försäljningen per kvartal från 2013 till 2016.](/tableau/current/sv-se/public/desktop/sv-se/Img/calculations_lod_fixed_ex1d.png)

Visualiseringen ger insikter när du interagerar med den. Välj enskilda kvartal i färgförklaringen till vänster för att se hur kunder som värvats i specifika enskilda kvartal fortsatte att spendera i efterföljande kvartal. Lägg märke till att kunder som värvats tidigt (2013) tenderar att spendera i en högre takt, även med tanke på att de hade mer tid att göra det. Därför är de blå linjerna (för 2013) högre upp på x-axeln än andra linjer. Om du hade använt ett standarddatumvärde på y-axeln skulle vyn ha varit lättare att skapa, men linjerna skulle inte börja på samma koordinater och det skulle därför vara svårare att jämföra värvningstakt.

Du kan också dra antingen YEAR(Första inköpsdatum) eller QUARTER(Första inköpsdatum) från Färg för att se säsongs- eller årstrender tydligare.

## Exempel 2

Följande LOD-uttryck av typen FIXED beräknar försäljningssumman per region:

`{FIXED [Region] : SUM([Sales])}`

Det här LOD-uttrycket med namnet \[Försäljning per region\] placeras då på Text för att visa den totala försäljningen per region:

![En tabell som visar summan av försäljningen per amerikansk delstat, organiserad efter region.](/tableau/current/sv-se/public/desktop/sv-se/Img/calculations_lod_fixed_states.png)

Vyns detaljnivå är \[**Region**\] plus \[**Län**\], men eftersom LOD-uttryck av typen FIXED inte tar hänsyn till vyns detaljnivå använder beräkningen endast dimensionen \[**Region**\]. Därför är värdena för de enskilda länen i varje region identiska. Du hittar en förklaring till varför det är så i [LOD-uttryck och aggregering](https://help.tableau.com/current/public/desktop/sv-se/calculations_calculatedfields_lod_replication.htm).

Om nyckelordet INCLUDE hade använts i LOD-uttrycket istället för FIXED skulle värdena vara olika för varje län. Tableau skulle nämligen lägga till dimensionen i uttrycket (\[Region\]) till eventuella ytterligare dimensioner i vyn (\[Län\]) för att bestämma värden för uttrycket. Resultatet skulle bli följande:

![En tabell som visar delstatsbefolkning per region.](/tableau/current/sv-se/public/desktop/sv-se/Img/calculations_fixed_states_include.png)