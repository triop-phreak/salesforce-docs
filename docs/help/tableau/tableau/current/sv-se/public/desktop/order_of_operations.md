---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3e7c6f6e15ceee7d8f09cd6e889f64eab080d1129aa2b0c10e6de6a15ed57d2f
title: Tableaus åtgärdsordning
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/order_of_operations.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/order_of_operations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b566d2516f637b822ce1337795ae22d95348dbc367b77f70983bffbdb4ba94f1
description: Understand Tableau's order of operations (query pipeline) for filters and calculations.
---
[Hoppa till huvudinnehåll](#main-content)

# Tableaus åtgärdsordning

Ordningsföljden för åtgärder i Tableau, ibland kallad ”frågepipelinen”, är den ordning i vilken Tableau utför olika åtgärder. Åtgärder kallas också ”insatser”. Många insatser använder filter, vilket innebär att när du skapar en vy och lägger till filter körs dessa filter alltid i den ordning som fastställts av insatsordningen.

**Titta på en video**: För att se relaterade koncept som demonstreras i Tableau, titta på [Förstår insatsordningen i Tableau](https://youtu.be/fyDY0_Ivy54), en 1-timmes, gratis videopresentation.

Den här artikeln innehåller två scenarier för att uppdatera en vy med syfte att rätta till problem som uppstår till följd av insatsordningen: konvertera ett dimensionsfilter till ett kontextfilter och konvertera en tabellberäkning till en FIXED detaljnivå.

## Om insatsordningen (även kallad ”frågepipeline”)

Ibland kan du förvänta dig att Tableau kör filter i en viss ordning, men insatsordningen kräver att de körs i en annan ordning, vilket ger dig oväntade resultat. När detta händer kan du ibland ändra den ordning i vilken insatser körs i pipelinen.

Tableaus insatsordning omfattar följande, uppifrån och ned.

![Ett flödesschema över filtertyper i en dataanalys.](/tableau/current/sv-se/public/desktop/sv-se/Img/order_of_operations_overall.png)

**Obs!** I insatsordningen är det [senaste datumfiltret](https://help.tableau.com/current/public/desktop/sv-se/filtering.htm#LatestDatePresets) globalt för arbetsboken, medan kontextfilter gäller per arbetsblad. Det senaste datumet fastställs när arbetsboken öppnas för första gången, efter datakällsfilter, men före kontextfilter. Datumet ställs in och den senaste datuminställningen används som ett dimensionsfilter.

## Exempel 1: Konvertera ett dimensionsfilter till ett kontextfilter

Detta och följande exempel använder datakällan Sample – Superstore som medföljer Tableau Desktop.

I det här exemplet behandlar vyn följande fråga: Vilka är de tio största kunderna, räknat i total försäljning, i New York City?

Vyn innehåller två dimensionsfilter, ett som du skapar på fliken Allmänt i dialogrutan Filter, och det andra på fliken Översta n.  Problemet är att dessa filter körs samtidigt, medan du vill att det allmänna filtret ska tillämpas före filtret Översta n, detta så att filtret Översta n kan agera på resultaten som tidigare filtrerats av det allmänna filtret. Lösningen är att omdefiniera ett av filtren som ett kontextfilter så att en tydlig rangordning fastställs.

Detta är stegen för att skapa den här vyn.

1. Dra Försäljning till Kolumner.
2. Dra Ort och \[Kundnamn\] till Rader.
3. Dra Ort från rutan Data igen, den här gången till Filter. På fliken Allmänt i dialogrutan Filter ställer du in filtret så att det bara visar ett enda värde: New York City. Gör detta genom att klicka på Ingen och sedan välja New York City.
    
    Detta skapar ett allmänt dimensionsfilter.
4. Klicka på knappen Sortera fallande (![Ikonen för sortering i fallande ordning.](/tableau/current/sv-se/public/desktop/sv-se/Img/sort_descend.png)) i verktygsfältet. Vyn ser nu ut så här:
    
    ![Ett stapeldiagram som visar försäljning per kundnamn i New York.](/tableau/current/sv-se/public/desktop/sv-se/Img/OrderOfOperations1.png)
    
    Notera de första namnen i listan: Ashbrook, Fuller, Vernon, osv.
5. Dra nu \[Kundnamn\] från rutan Data till Filter och skapa ett Topp 10-filter för att endast visa de 10 bästa kunderna efter total försäljning:
    
    ![En filtermeny med alternativ för allmänt, jokertecken, skick och topp.](/tableau/current/sv-se/public/desktop/sv-se/Img/OrderOfOperations2.png)
    
    När du har använt det andra filtret ser vyn rätt ut, men observera att namnen som visas inte längre är desamma som tidigare:
    
    ![Ett stapeldiagram som visar försäljning per kundnamn i New York.](/tableau/current/sv-se/public/desktop/sv-se/Img/OrderOfOperations3.png)
    
    Vad hände med Peter Fuller, tidigare på andra plats? Målet var att visa de 10 bästa kunderna i New York City, men nu visar vyn faktiskt de 10 bästa kunderna totalt.
    
    Problemet är att topp- och generella dimensionsfilter appliceras samtidigt - de är båda dimensionsfilter, och de visas på samma plats i Tableau-insatsordningen:
    
    ![Ett flödesschema som visar de olika typerna av filter i en dataanalys.](/tableau/current/sv-se/public/desktop/sv-se/Img/order_of_operations_filters.png)
    
    Lösningen är att lägga till det allmänna dimensionsfiltret (på City) i sammanhanget - det vill säga genom att omvandla det till ett kontextfilter som körs före något annat filter som du skapar i ett arbetsblad.
    
    Mer information finns i [Använda kontextfilter](https://help.tableau.com/current/public/desktop/sv-se/filtering_context.htm).
6. Högerklicka på Ort på hyllan Filter (Control + klick på en Mac) och välj Lägg till i sammanhang. Som ett kontextfilter har det här filtret nu företräde framför dimensionsfiltret, varför vyn nu visar det som det är avsett att visa:
    
    ![Ett vågrätt stapeldiagram som visar försäljning per kundnamn i New York.](/tableau/current/sv-se/public/desktop/sv-se/Img/OrderOfOperations5.png)

## Exempel 2: Konvertera en tabellberäkning till en FIXED detaljuttrycksnivå

I det här exemplet behandlar vyn följande fråga: Hur stor är procentandelen av den totala försäljningen per produktunderkategori?

Vyn innehåller ett dimensionsfilter och en tabellberäkning. Tableau tillämpar dimensionsfiltret innan tabellberäkningen utförs. Om du vill invertera ordningsföljden för dessa insatser använder du ett LOD-uttryck av typen istället för en tabellberäkning.

Detta är stegen för att skapa den här vyn.

1. Dra Försäljning till Kolumneri ett nytt arbetsblad.
2. Dra Underkategori till Rader.
3. Högerklicka på SUMMA(Försäljning) i Kolumner och välj en snabb tabellberäkning – Procent av summa.
4. Klicka på knappen Sortera fallande (![Ikonen för sortering i fallande ordning.](/tableau/current/sv-se/public/desktop/sv-se/Img/sort_descend.png)) i verktygsraden för att sortera kategorierna från störst till minst.
5. Klicka på knappen Visa markeringsetiketter (![Ikonen för att lägga till etiketter på kortet Markeringar.](/tableau/current/sv-se/public/desktop/sv-se/Img/marklabels.png)) i verktygsfältet för att visa mätvärden i vyn.
    
    Vyn ser nu ut så här:
    
    ![Ett vågrätt stapeldiagram som visar procentandelen av den totala försäljningen för varje underkategori.](/tableau/current/sv-se/public/desktop/sv-se/Img/OrderOfOperations10.png)
    
    Notera procentsatserna för de första posterna: 14,37 %, 14,30 % osv.
6. Högerklicka på Underkategori på Rader och välj Visa filter.
7. Avmarkera bocken för Stolar i filtret.
    
    ![En lista över underkategorier med kryssrutor för inkluderade data. En underkategori är avmarkerad.](/tableau/current/sv-se/public/desktop/sv-se/Img/OrderOfOperations11.png)
    
    I vyn är procentsatserna nu annorlunda - den högsta procentsatsen ligger nu på över 16%. I vissa fall kan detta vara just det resultat som du vill ha (det vill säga att procentsatserna ska räknas om när du arbetar med snabbfiltret). I andra fall kanske du emellertid vill att procentsatserna ska ligga stadigt även när du filtrerar objekt in eller ut. Det är vad vi vill ha i det här fallet.
    
    I insatsordningen tillämpas ett dimensionsfilter före en tabellberäkning:
    
    ![Ett flödesschema över filtertyper i en dataanalys.](/tableau/current/sv-se/public/desktop/sv-se/Img/order_of_operations_overall.png)
    
    Om du vill att Tableau ska beräkna procentsatserna innan det inverkar på snabbfiltret skapar du ett LOD-uttryck av typen FIXED och använder denna i stället för tabellberäkningen.
    
    LOD-uttrycket FIXED beräknar ett värde med hjälp av de angivna dimensionerna, utan att referera till dimensionerna i vyn. I det här fallet använder du det för att fastställa procentsatser för de olika underkategorierna - procentsatser som inte påverkas av det allmänna dimensionsfiltret. Varför? Eftersom ett LOD-uttryck av typen FIXED beräknas innan dimensionsfilter används.
    
    Du hittar mer information i [Skapa LOD-uttryck i Tableau](https://help.tableau.com/current/public/desktop/sv-se/calculations_calculatedfields_lod.htm).
8. LOD-uttrycket av typen FIXED måste dividera summan av Försäljning (för ett visst mätvärde) med den totala summan av Försäljning för vyn. Eftersom täljaren är aggregerad måste även nämnaren finnas, varför uttrycket du skriver är:
    
    `SUM([Sales])/SUM({FIXED : SUM([Sales])})`
9. Spara uttrycket som FixedSumOfSales och dra det sedan från rutan Data till kolumnernaoch släpp det till höger om det befintliga fältet SUMMA(försäljning) som använder tabellberäkningen. (Behåll dem båda i vyn i jämförelsesyfte.) Så här ser din vy ut nu:
    
    ![Ett stapeldiagram som visar försäljning av underkategorier i procent.](/tableau/current/sv-se/public/desktop/sv-se/Img/OrderOfOperations12.png)
    
    Procentsatserna i diagrammet till höger är nu konsekventa, oavsett vilka fält du markerar eller inte markerar med snabbfiltret. Allt som nu återstår är att formatera värdena för FixedSumOfSales så att de anges i procent.
10. Högerklicka på FixedSumOfSales i Kolumner och välj Format. I rutan Format väljer du Tal och sedan Procent:
    
    ![Rutan Nummer med alternativ för att ange decimaler för vetenskapliga tal.](/tableau/current/sv-se/public/desktop/sv-se/Img/OrderofOperations8.png)
    
    Detta ger dig den slutliga vyn:
    
    ![Ett stapeldiagram som visar procentandelen av den totala försäljningen för olika underkategorier.](/tableau/current/sv-se/public/desktop/sv-se/Img/OrderOfOperations9.png)
    
    När du markerar eller rensar objekt i snabbfiltret Underkategori ändras procentandelarna i stapeldiagrammet till vänster men inte procentandelarna i stapeldiagrammet till höger.