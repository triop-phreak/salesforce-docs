---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c034d10dd4c1925057dc8de95f9a6e3488c3e6ae78b3e5059ca87d4fce9f0109
title: Skapa en enkel karta
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/maps_howto_simple.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/maps_howto_simple.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5594141c67292996fe4ff55f553b5615b7d0100577c0037817631492e3910711
description: Build a simple point, filled, or density map for geographic analysis.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa en enkel karta

Du kan skapa flera olika typer av kartor för geografisk analys i Tableau. Om kartor är nytt för dig eller du bara vill utnyttja de inbyggda kartfunktionerna i Tableau kan du skapa en enkel punktkarta eller en fylld (polygon) karta som ser ut som exemplen nedan.

**Förutsättningar**: För att skapa en enkel karta måste datakällan innehålla platsdata (till exempel platsnamn eller koordinater). Läs mer i [Kartdata](https://help.tableau.com/current/public/desktop/sv-se/maps_data.htm) om hur du kan ansluta till platsdata om datakällan saknar platsdata.

<table><colgroup><col><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/maps_simple6.png" alt="En punktkarta över USA med försäljningsdata per delstat kodade i markeringsstorleken."></td><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/maps_simple5.png" alt="En enkel ifylld karta över USA."></td></tr><tr><td>&nbsp;</td><td>&nbsp;</td></tr></tbody></table>

I det här avsnittet lär dig skapa en enkel karta med hjälp av ett exempel. Följ exemplet nedan genom att öppna Tableau Desktop och ansluta till datakällan **Sample-Superstore** som medföljer Tableau.

## Skapa en enkel punktkarta

1. Navigera till ett arbetsblad.
2. Öppna mappen Plats och dubbelklicka på Län i rutan **Data**.
    
    En kartvy skapas automatiskt eftersom fältet Län är ett geografiskt fält. Mer information om geografiska fält och hur du skapar dem finns i [Tilldela en geografisk roll till ett fält](https://help.tableau.com/current/public/desktop/sv-se/maps_geographicroles.htm#AssignRole).
    
    ![En enkel punktkarta.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_simple1.png)
3. Från tabellen Ordrar i rutan Data drar du **Försäljning** till **Storlek** på kortet markeringar.
    
    Datapunkterna på kartan uppdateras och visar försäljningsvolymerna proportionellt.
    
    ![En punktkarta över USA med försäljningsdata per delstat kodade i markeringsstorleken.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_simple2.png)
4. Välj **Kartor** > **Bakgrundslager**.
5. Klicka på listrutan Stil i rutan Bakgrund och välj Normal.
6. Under Lager för bakgrundskarta rensar du Namn på länder/regioner. Bakgrundskartan uppdateras med de nya inställningarna.  
    ![En punktkarta över USA med försäljningsdata per delstat kodade i markeringsstorleken och rutan Bakgrundslager visas.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_simple7.png)

## Skapa en enkel fylld (polygon) karta

1. Navigera till ett nytt arbetsblad.
2. Öppna mappen Plats och dubbelklicka på **Län** i rutan **Data**.
    
    En kartvy skapas automatiskt.
    
    ![En enkel punktkarta.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_simple1.png)
3. Klicka på listrutan Markeringstyp på kortet Markeringar och välj **Karta**.
    
    ![Listrutemenyn Markeringstyp.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_simple3.png)
    
    Kartvyn uppdateras till en fylld (polygon) karta.
    
    ![En karta över USA där delstatsgränserna visas.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_simple4.png)
4. Från tabellen Ordrar i rutan Data drar du **Försäljning** till **Färg** på kortet markeringar.
    
    Polygonerna på kartan uppdateras och visar försäljningsvolymerna i färg.
    
    ![En enkel ifylld karta över USA.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_simple5.png)

## Bygga en termisk karta

Termiska kartor hjälper dig att identifiera platser med fler eller färre datapunkter. Termiska kartor är mest effektiva när man arbetar med en datauppsättning som innehåller många datapunkter där det finns en stor överlappning mellan markeringarna på kartan.

Mer information om termiska kartor och hur du skapar och anpassar dem finns i [Skapa termiska kartor som visar trender eller densitet i Tableau](https://help.tableau.com/current/public/desktop/sv-se/maps_howto_heatmap.htm).

För att följa exemplet laddar du ner [exempelarbetsboken heatmap\_taxi\_howto](https://www.google.com/url?q=https://help.tableau.com/current/pro/desktop/sv-se/maps_howto_heatmap.htm&sa=D&source=docs&ust=1657929968647155&usg=AOvVaw0qszl8KpilOoxnzWI1M3Ag). (klicka på Ladda ner i det övre högra hörnet) och öppnar den i Tableau Desktop.

1. Navigera till ett nytt arbetsblad.
2. Dra både Hämtningslatitud och Hämtningslongitud från rutan Data till arbetsytan.

En kartvy skapas automatiskt.  
![En karta över New York med en blå prick som representerar en taxiupphämtningsplats.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_simple10.png)

Obs! Eftersom Tableau tar ett medelvärde av datans latitud och longitud finns det bara en markering på arbetsytan. Detta uppdateras när du lägger till ett mätvärde.

1. Dra ett mätvärdesfält, till exempel ID, till Detalj på kortet Markeringar.
2. Klicka på listrutan Markeringstyp på kortet Markeringar och välj Densitet.  
    ![Listrutemenyn Markeringstyp.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_simple3.png)

Markeringarna uppdateras på kartan för att visa koncentrationen av taxihämtningar per plats. De

mörkare färgerna indikerar platser med fler hämtningar och de ljusare färgerna indikerar platser med färre hämtningar.  
![En termisk karta över taxiupphämtningar i New York.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_simple9.png)

## Se även:

[Kartläggningskoncept i Tableau](https://help.tableau.com/current/public/desktop/sv-se/maps_build.htm)

[Skapa kartor i Tableau](https://help.tableau.com/current/public/desktop/sv-se/maps_build2.htm)

[Anpassa kartans utseende](https://help.tableau.com/current/public/desktop/sv-se/maps_options.htm)