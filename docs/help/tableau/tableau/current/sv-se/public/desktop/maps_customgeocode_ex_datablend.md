---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc11333c69fd474de627c3d7b66affab612b3baabda23de4fc9e0a756eee7510
title: Blanda geografiska data
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/maps_customgeocode_ex_datablend.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/maps_customgeocode_ex_datablend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7589b71dd2aaaa45bc9876fc729bdc2e571fe73a5afc883edf86e85481f00068
description: Example of blending geographic data to plot custom locations on a map.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Blanda geografiska data

Detta exempel visar hur man blandar geografiska data i Tableau med hjälp av två små exempeldatakällor. Följ stegen i detta ämne för att lära dig hur du skapar en fil som definierar dina geografiska data, blandar två datakällor och skapar kartvyn nedan med hjälp av de två datakällorna.

Den inbäddade vyn nedan visar kända teatrar runt om i världen och skapades genom att blanda geografiska data med en annan datakälla. För muspekaren över markeringarna i vyn för att se information om respektive teater. Om du vill följa stegen i detta ämne klickar du på Ladda ner i vyn nedan och väljer sedan Tableau-arbetsboken. Detta öppnar vyn i Tableau Desktop.

## Steg 1: Skapa en fil som definierar dina geografiska data

När du har en datakälla som innehåller geografisk information som inte automatiskt geokodas i Tableau är det första steget att skapa en andra datakälla som definierar latitudinella och longitudinella värden för den informationen. Senare kommer du att ansluta till den här filen i Tableau Desktop och blanda den med din ursprungliga datakälla.

Skapa en andra datakälla med följande information:

- **Kolumn för geografiskt namn**: Den här kolumnen innehåller all geografisk information som du vill rita in i en kartvy och matchar vanligtvis ett kolumn för geografiskt namn i dina ursprungliga data. Om till exempel den ursprungliga datakällan har en kolumn som heter Gatuadress ska den andra datakällan också ha en kolumn som heter Gatuadress. Uppgifterna i den här kolumnen skulle då vara alla gatuadresser som du vill rita in i en kartvy.
    
    Om kolumnen inte matchar en kolumn för geografiskt namn i den ursprungliga datakällan kan du behöva redigera relationerna mellan de två datakällorna i Tableau Desktop. Mer information finns i [Steg 3](#Step3).
    
    Slutligen bör denna kolumn inte matcha namnen på några geografiska roller som redan finns i Tableau, såsom **län**, **riktnummer** eller **CBSA/MSA**.
    
    **Obs!** Data i dessa kolumner kan vara strängar eller siffror. Men om dina platser är siffror, särskilt siffror med inledande nollor (till exempel 00501) ska du säkerställa att fältets datatyp är inställd på Sträng i Tableau. Mer information finns i [Datatyper](https://help.tableau.com/current/public/desktop/sv-se/datafields_typesandroles_datatypes.htm).
- **Kolumner för latitud och longitud**: Värdena i dessa kolumner måste vara i decimalgrader (till exempel 47.651808, -122.356881).

Nedan visas ett exempel på en ursprunglig datakälla med geografiska platser och en andra datakälla som definierar dessa geografiska platser.

<table><colgroup><col><col></colgroup><tbody><tr><td><b>Ursprunglig datakälla</b></td><td><b>Andra datakällan</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/blend_geodata2.png" alt="En del av en tabell om teatrar med kolumnrubrikerna Namn, Beräknade platser och Gatuadress."></td><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/blend_geodata1.png" alt="En del av en tabell med kolumnrubrikerna Gatuadress, Latitud och Longitud."></td></tr></tbody></table>

## Steg 2: Anslut till datakällorna

1. Anslut till den ursprungliga datakällan.
2. Anslut till datakällan som definierar dina geografiska data.
    
    ![Rutan Data som visar dimensionerna Namn, Gatuadress och Mätvärdesnamn.](/tableau/current/sv-se/public/desktop/sv-se/Img/blend_geodata3.png)

## Steg 3: Redigera relationer

(Valfritt) Om de två datakällorna delar samma kolumnnamn bör dina data blandas automatiskt när du lägger till fält i vyn. Om filen du skapade för att definiera dina geografiska data inte har samma kolumnnamn som de geografiska uppgifterna i den ursprungliga datakällan måste du skapa en relation mellan dessa två fält med alternativet Redigera relationer. Information om hur du redigerar relationer finns i [Kombinera data](https://help.tableau.com/current/public/desktop/sv-se/multiple_connections.htm#step4relationships).

### Steg 4: Rita in data i en kartvy

1. I rutan Data väljer du den andra datakällan som definierar dina geografiska data. Under Mätvärden tilldelar du den geografiska rollen Latitud till fältet Latitud och den geografiska rollen Longitud till fältet Longitud. Mer information finns i [Tilldela geografiska roller](https://help.tableau.com/current/public/desktop/sv-se/maps_geographicroles.htm).
    
    ![Tilldela geografiska roller till fält.](/tableau/current/sv-se/public/desktop/sv-se/Img/blend_geodata4.gif)
2. I rutan Data markerar du den ursprungliga datakällan och drar sedan fältet som du vill rita in i en karta till **Detalj** på kortet **Markeringar**.
    
    ![Dra ett dimensionsfält till Detalj.](/tableau/current/sv-se/public/desktop/sv-se/Img/blend_geodata5.gif)
    
    **Obs!** Detta fält bör ha datatypen Sträng och bör vara en dimension. Mer information om hur du ändrar datatypen för ett fält finns i [Datatyper](https://help.tableau.com/current/public/desktop/sv-se/datafields_typesandroles_datatypes.htm).
3. I rutan Data väljer du den andra datakällan och dubbelklickar sedan på Latitud och Longitudför att lägga till dem i Kolumner och Rader.
    
    Länkikonen ![En rödaktig orange ikon som föreställer en kedjelänk.](/tableau/current/sv-se/public/desktop/sv-se/Img/blend_geodata8.png) anger att fältet Gatuadress blandas med fältet Gatuadress i den ursprungliga datakällan. En bruten länkikon ![En blå ikon som föreställer en trasig kedjelänk.](/tableau/current/sv-se/public/desktop/sv-se/Img/blend_geodata9.png) anger att fältet Gatuadress inte är blandat med fältet Gatuadress i den ursprungliga datakällan.
    
    ![Rutan Data som visar två datauppsättningar, dimensioner och alternativ för filtrering och sortering.](/tableau/current/sv-se/public/desktop/sv-se/Img/blend_geodata6.png)

Vyn är nu klar. Varje markering representerar en adress från den ursprungliga datakällan.

![En världskarta med blå markeringar som indikerar genomsnittlig latitud och longitud.](/tableau/current/sv-se/public/desktop/sv-se/Img/blend_geodata7.png)

## Se även

[Kombinerade data kontra anpassad geokodning](https://help.tableau.com/current/public/desktop/sv-se/maps_customgeocode_datablend.htm)