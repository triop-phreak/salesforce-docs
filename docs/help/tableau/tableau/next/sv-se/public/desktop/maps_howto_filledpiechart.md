---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f96000eda97142826e66172453a21455add4e17d61baf7586785eda056664f4
title: Skapa ifyllda kartor med cirkeldiagram i Tableau
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/public/desktop/maps_howto_filledpiechart.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/sv-se/maps_howto_filledpiechart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b14455b73e5b6dab14a1376e61e2c62d34491bc1e33063bc66cc4cfeeebaa5ee
description: Create filled maps with pie charts to show proportions by geographic location.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa ifyllda kartor med cirkeldiagram i Tableau

Markeringar med cirkeldiagram kan vara smidiga för att visa enkla proportioner till helheten. Till exempel kan markeringar med cirkeldiagram vara effektiva när du vill visa hur stor del av vinsten en produkt utgör för en geografisk plats.

I det här exemplet använda markeringen med cirkeldiagram med ifyllda kartor för att visa andelen av vinsten som utgörs av kontorsmaterial, möbler och teknik i förhållande till den totala vinsten per län. Här används datakällan Sample – Superstore, som medföljer Tableau Desktop.

## Skapa kartvyn med lager

1. I Tableau öppnar du en ny arbetsbok och ansluter till datakällan Sample – Superstore.
2. På sidan Datakälla klickar du på Blad 1 för att gå till ett nytt arbetsblad.
3. Öppna mappen Plats och dubbelklicka på Län i rutan Data, under tabellen Order.
    
    Tableau skapar en symbolkarta med en datapunkt för varje län i datakällan Sample – Superstore.
4. Klicka på listrutan Markeringstyp på kortet Markeringar och välj markeringstypen **Karta**.
    
    ![En expanderad listrutemeny på kortet Markeringar som visar olika alternativ för diagramtyp, med Karta valt.](/tableau/next/sv-se/public/desktop/sv-se/Img/filled_pie1.png)
5. Från rutan Data drar du **Vinst** till **Färg** på kortet Markeringar.
6. Från rutan Data, under tabellen Order, öppnar du mappen Plats och drar Län till kartan. När fältet ligger över kartan ser du alternativet Lägg till ett markeringslager. Släpp Län här för att skapa ett nytt lager.  
    ![Rutan Lägg till ett markeringslager, som visas när du drar ett geografiskt fält till en arbetsyta som redan innehåller en karta.](/tableau/next/sv-se/public/desktop/sv-se/Img/maps_marks_layer.png)  
    
    Du har nu en karta med två lager: ifyllda länspolygoner som visar vinst- och poängplatser i mitten av varje län. Vi omvandlar dessa punkter till cirkeldiagram i nästa steg.
7. Om du vill organisera och namnge dina lager klickar du på listrutan till höger om lagernamnet, väljer Byt namn och byter namn på lagret till ett namn som återspeglar dess innehåll, till exempel ”Cirkeldiagram”.
8. Klicka på listrutan Markeringstyp på lagret Cirkeldiagram och välj markeringstypen Cirkel.  
    ![Listrutemenyn på kortet Markeringar, med markeringstypen Cirkel vald.](/tableau/next/sv-se/public/desktop/sv-se/Img/maps_marks_pie_mark.png)
9. Från tabellen Order i rutan Data drar du Försäljning till Storlek på kortet Markeringar på lagret Cirkeldiagram.
    
    Den totala försäljningen för varje län visas i en proportionell cirkel.
10. Under tabellen Order i rutan Data öppnar du mappen Produkt och drar Kategori till Färg på kortet Markeringar.  
    Tips! Om storleken på cirkeldiagrammen är för liten klickar du på Storlek på kortet Markeringar för att justera storleken.  
    Kartan uppdateras så att den totala vinsten samt försäljningssumman för varje kategori och län visas.

![En karta som visar försäljning per kategori i USA.](/tableau/next/sv-se/public/desktop/sv-se/Img/filled_pie4.png)

## Skapa kartvyn med en dubbel axel

1. I Tableau öppnar du en ny arbetsbok och ansluter till datakällan Sample – Superstore.
2. På sidan Datakälla klickar du på Blad 1 för att gå till ett nytt arbetsblad.
3. Öppna mappen Plats och dubbelklicka på Län i rutan Data, under tabellen Order.
    
    Tableau skapar en symbolkarta med en datapunkt för varje län i datakällan Sample – Superstore.
4. Klicka på listrutan Markeringstyp på kortet Markeringar och välj markeringstypen **Karta**.
    
    ![En expanderad listrutemeny på kortet Markeringar som visar olika alternativ för diagramtyp, med Karta valt.](/tableau/next/sv-se/public/desktop/sv-se/Img/filled_pie1.png)
5. Från rutan Data drar du **Vinst** till **Färg** på kortet Markeringar.
6. Från rutan Data drar du **Latitud (genererad)** till hyllan **Rader** och placerar den till höger om det andra fältet Latitud.
    
    Nu har du två identiska kartvyer.
7. Högerklicka på det andra **Latitud**\-fältet på hyllan Rader och välj **Dubbel axel**.  
    ![En expanderad listrutemeny från ett fält på hyllan Rader, med alternativet Dubbel axel valt.](/tableau/next/sv-se/public/desktop/sv-se/Img/filled_pie3.png)  
    
    Den andra kartan ligger nu som ett lager över den första kartan. Det finns nu tre listrutor på kortet Markeringar: en för varje kartvy och en för båda vyerna (alla). Det finns tre separata markeringskort som du kan använda för att styra de visuella detaljerna för var och en av kartvyerna.
8. På kortet Markeringar klickar du på en av flikarna Latitud (genererad) och sedan på listrutan Markeringstyp där du väljer markeringstypen Cirkeldiagram .
9. Från tabellen Order i rutan Data drar du **Försäljning** till **Storlek** på kortet Markeringar för latitud (genererad) som du har valt.
    
    Den totala försäljningen för varje län visas i en proportionell cirkel.
10. Under tabellen Order öppnar du mappen Produkt och drar **Kategori** till **Färg** på samma markeringskort.

Tips! Om storleken på cirkeldiagrammen är för liten klickar du på Storlek på kortet Markeringar för att justera storleken.

I kartvyn visas nu den totala vinsten samt försäljningssumman för varje kategori i varje län.

![En karta som visar försäljning per kategori i USA.](/tableau/next/sv-se/public/desktop/sv-se/Img/filled_pie4.png)

## Se även:

[Kartläggningskoncept i Tableau](https://help.tableau.com/v0.0/public/desktop/sv-se/maps_build.htm)

[Kom igång med mappning i Tableau](https://help.tableau.com/v0.0/public/desktop/sv-se/buildexamples_maps.htm)