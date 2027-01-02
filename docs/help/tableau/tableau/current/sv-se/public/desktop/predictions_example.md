---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 99a247118a3c0f826baadc2e59c56bd5e6a9beafd46e16b487e5bcf6d0977f31
title: Exempel – analysera den förväntade livslängden för kvinnor med funktioner för prediktiv modellering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/predictions_example.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/predictions_example.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d5c09d761b65d1c9498aa2f491519598585e39330bff7baf5d8d1627ced78edf
description: "example: explore female life expectancy with MODEL_PERCENTILE and MODEL_QUANTILE."
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Exempel – analysera den förväntade livslängden för kvinnor med funktioner för prediktiv modellering

I det här exemplet använder vi den sparade datakällan Globala indikatorer, som medföljer Tableau. Vi använder två [funktioner för prediktiv modellering](https://help.tableau.com/current/pro/desktop/sv-se/predictions_overview.htm) – MODEL\_QUANTILE och MODEL\_PERCENTILE – för att analysera relationen mellan hälso- och sjukvårdsutgifter per capita, förväntad livslängd för kvinnor och födelsetal (nativitet).

Vi börjar med en visualisering som jämför de olika ländernas hälso- och sjukvårdsutgifter med den förväntade livslängden för kvinnor i respektive land. Om du vill utföra stegen i genomgången och använda de färdiga vyerna och instrumentpanelerna, eller om du vill titta på lösningen, laddar du ner följande arbetsbok från Tableau Public: [Predictive Modeling of Female Life Expectancy](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/PredictiveModelingofFemaleLifeExpectancy/PercentileStarter) (Prediktiv modellering av den förväntade livslängden för kvinnor).

![punktdiagram över den förväntade livslängden för kvinnor](/tableau/current/sv-se/public/desktop/sv-se/Img/life-expect1.png)

## Använda MODEL\_PERCENTILE

Vi börjar med att titta på den förväntade livslängden och hälso- och sjukvårdsutgifterna för alla markeringar som visas. På så vis kan Tableau skapa en modell baserat på markeringarna och returnera percentilen för var och en inom modellen.

### Steg 1: Skapa förutsägelseberäkningen

Om du även har Tableau Server eller Tableau Cloud och vill göra redigeringen på webben istället för i Tableau Desktop kan du publicerar arbetsboken på din Tableau Server, klicka på Arbetsböcker, välja arbetsboken och sedan välja Redigera arbetsbok under Åtgärder.

När du öppnar arbetsboken ser du att den innehåller flera blad. Du ska använda dessa blad för att skapa vyerna.

1. Klicka på bladet **Percentile Starter** (Percentilmall) i startarbetsboken.
2. Öppna menyn Analys längst upp och välj sedan Skapa beräknat fält.
3. Gör följande i beräkningsredigeraren:

- Ge beräkningen namnet **Percentile Expectancy vs Spending** (Percentil – förväntad livslängd i relation till utgifter)

**Obs!** Om du följer med i mallarbetsboken ser du andra namn på beräkningarna som används i det här exemplet. Detta är för att du ska kunna namnge fälten på det sätt som beskrivs här, utan att skapa dubbletter. Din lösning kan ha andra namn, men visualiseringarna bör se likadana ut.

- Ange följande formel:
    
    `MODEL_PERCENTILE(AVG([Life Expectancy Female]), LOG(MEDIAN([Health Exp/Capita])))`

I den här beräkningen används den förväntade medellivslängden som måluttryck och medianen för hälso- och sjukvårdsutgifter som prediktor. I detta fall har vi använt en logaritmisk transformering på axeln för hälso- och sjukvårdsutgifter, och även för prediktorn.

**Obs!** Eftersom det finns en skevhet i datauppsättningen mot mycket stora värden transformerade vi data med hjälp av en [logaritmisk skala](https://www.dataclaritycorp.com/the-power-of-logarithmic-scale/). Detta är en bra metod i analyser av data där ett fåtal värden är betydligt större än resten eftersom det blir enklare att identifiera trender och relationer i datauppsättningen.

5. Klicka på OK.
    
    Prognosberäkningen läggs nu till som ett beräknat fält i rutan Data.

### Steg 2: Lägga till förutsägelseberäkningen i vyn

I visualiseringen ovan kan du se varje lands hälso- och sjukvårdsutgifter i relation till den förväntade livslängden för kvinnor, filtrerat efter år 2012.

Nu ska vi lägga till MODEL\_PERCENTILE-beräkningen i vyn och se vad mer vi kan få reda på.

1. Dra **Percentile Expectancy vs Spending** (Percentil – förväntad livslängd i relation till utgifter) till Färg på kortet Markeringar.
2. Klicka på pilen i listrutan för fältet och välj Beräkna med > Land/region.
3. Klicka på Färg på kortet Markeringar och klicka sedan på Redigera färger.

- Välj Divergerande orange-blått under Palett.
- Markera kryssrutan Stegad färg.
- Markera kryssrutan Omvänt.

5. Klicka på OK.

![diagram som visar den förväntade livslängden för kvinnor i relation till utgifter](/tableau/current/sv-se/public/desktop/sv-se/Img/life-expect2.png)

Du kan se fördelningen av länder där den förväntade livslängden är både högre och lägre än förväntat baserat på storleken på hälso- och sjukvårdsutgifterna. Som du ser indikerar de mörkröda markeringarna oftast att den förväntade livslängden är hög i relation till hälso- och sjukvårdsutgifterna, de mörkblå markeringarna att den förväntade livslängden är låg i förhållande till hälso- och sjukvårdsutgifterna och grått att den förväntade livslängden ligger nära modellens antagande, utifrån hälso- och sjukvårdsutgifternas storlek.

### Steg 3: Gruppera resultatet efter färg

Nu ska vi förenkla analysen genom att använda förutsägelseberäkningen inuti en ny beräkning för att gruppera resultaten. Vi skapar grupper så att markeringar över den 90:e percentilen och under den 10:e percentilen grupperas, så att markeringar i intervallet mellan den 80:e och 90:e percentilen samt mellan den 10:e och 20:e percentilen grupperas och så vidare. Vi märker också ut markeringar med ett null-värde och tar hand om dem senare med den andra funktionen för prediktiv modellering, MODEL\_QUANTILE.

1. Gör följande i beräkningsredigeraren:

- Ge beräkningen namnet **Percentile by Color** (Percentil efter färg).
- Ange följande formel:
    
    `IF   ISNULL([Percentile Expectancy vs Spending])   THEN "Null"   ELSEIF [Percentile Expectancy vs Spending] >=0.9 OR   [Percentile Expectancy vs Spending] <=0.1   THEN "<10th & >90th percentile"   ELSEIF [Percentile Expectancy vs Spending] >=0.8 OR   [Percentile Expectancy vs Spending] <=0.2   THEN "<20th & >80th percentile"   ELSEIF [Percentile Expectancy vs Spending] >=0.7 OR   [Percentile Expectancy vs Spending] <=0.3   THEN "<30th & >70th percentile"   ELSEIF [Percentile Expectancy vs Spending] >=0.6 OR   [Percentile Expectancy vs Spending] <=0.4   THEN "<40th & >60th percentile"   ELSE "50th percentile +-10"   END`

3. Lägg till den nya beräkningen i Färg på kortet Markeringar.
4. Klicka på pilen i listrutan för fältet och välj Beräkna med > Land/region.
5. Klicka på Färg på kortet Markeringar och klicka sedan på Redigera färger.

- Justera färgerna så att trenden blir tydligare. I det här exemplet använder vi paletten Trafikljus och använder grå för null-värden.

7. Klicka på OK.
    
    ![diagram som visar resultatet grupperat efter färg](/tableau/current/sv-se/public/desktop/sv-se/Img/life-expect-fix1.png)
    
    Om vi tittar på den orangefärgade markeringen i hörnet ser vi att USA spenderar 8 895 USD per kvinna, med en förväntad livslängd på 81 år. Om vi förflyttar oss längs X-axeln ser vi att andra länder spenderar mindre, men visar samma förväntade livslängd.
    
    Modellen utvärderar hur stark relationen är vid varje punkt, där USA återfinns nära den övre änden i modellens förväntade intervall.

### Steg 4: Jämföra förväntad livslängd med födelsetal

Nu ska vi titta på en visualisering som jämför den förväntade livslängden för kvinnor med födelsetal Observera att det finns en negativ korrelation mellan födelsetal och den förväntade livslängden för kvinnor. Det betyder dock inte att det högre födelsetalet är orsaken till den lägre förväntade livslängden för kvinnor. Troligen finns det andra faktorer som påverkar både födelsetalet och den förväntade livslängden för kvinnor, som inte framgår i den här vyn av data. Men låt oss lägga till modellen och se var den förväntade livslängden för kvinnor antas vara högre eller lägre beroende på hälso- och sjukvårdsutgifterna.

![förväntad livslängd efter födelsetal](/tableau/current/sv-se/public/desktop/sv-se/Img/birth-rate1.png)

1. Lägg till förutsägelseberäkningen **Percentile by Color** (Percentil efter färg) på bladet **Birth Rate** (Födelsetal) i Färg på kortet Markeringar så att det visas i vyn.
2. Klicka på pilen i listrutan för fältet och välj Beräkna med > Land/region.
3. Klicka på Färg på kortet Markeringar och klicka sedan på Redigera färger. Redigera färgerna på samma sätt som förut och använd paletten Trafikljus och grått för null-värden.
4. Klicka på OK.
    
    ![diagram som visar resultaten i Albanien och Armenien](/tableau/current/sv-se/public/desktop/sv-se/Img/birth-rate2.png)
    
    Nu är våra data mycket mer fördelade. Det röda bandet nere till höger representerar platser där den förväntade livslängden är lägst, men där födelsetalet är högst och hälso- och sjukvårdsutgifterna i relation till den förväntade livslängden låg. Om vi väljer ut de två röda markeringarna i den övre vänstra kvadranten, där Albanien och Armenien återfinns, ser vi att båda länderna har hög medellängd för kvinnor, låga födelsetal och låga hälso- och sjukvårdsutgifter.
    
    Som du ser kunde vi använda MODEL\_PERCENTILE för att se att dessa två länder avviker från resten. Trots att båda har relativt låga hälso- och sjukvårdsutgifter har de relativt hög förväntad livslängd, sett utifrån nativitetsperspektiv.
    
    ![verktygstips som visar att Albanien har hög medellivslängd trots låga hälso- och sjukvårdsutgifter](/tableau/current/sv-se/public/desktop/sv-se/Img/birth-rate3.png)

Nu ska vi vidareutveckla analysen genom att använda en annan funktion för prediktiv modellering, nämligen MODEL\_QUANTILE.

## Använda MODEL\_QUANTILE

MODEL\_QUANTILE används för att generera numeriska förutsägelser utifrån en målpercentil, ett måluttryck och prediktorer. Det är inversen (motsatsfunktionen) till MODEL\_PERCENTILE.

Som du kanske minns innehåller våra resultat flera null-värden, vilket betyder att det saknas data om hälso- och sjukvårdsutgifter för vissa länder. Vi ska använda MODEL\_QUANTILE för att göra en uppskattning av dessa värden.

### Steg 1: Skapa förutsägelseberäkningarna

Vi har arbetat med den här beräkningen:

`MODEL_PERCENTILE(AVG([Life Expectancy Female]), LOG(MEDIAN([Health Exp/Capita])))`

Först vill vi invertera den här funktionen för att ta fram en förutsägelse för hälso- och sjukvårdsutgifterna baserat på medellivslängden för kvinnor.

1. Klicka på bladet **Quantile Starter** (Kvantilmall) i mallarbetsboken.
2. Öppna menyn Analys längst upp och välj sedan Skapa beräknat fält.
3. Gör följande i beräkningsredigeraren:
    
    - Ge beräkningen namnet **Quantile of Life Expectancy vs Spending** (Kvantil – medellivslängd i relation till utgifter)
    - Ange följande formel:
        
        `POWER(10, MODEL_QUANTILE(0.5, LOG(MEDIAN([Health Exp/Capita])), AVG([Life Expectancy Female])))`
        
        Vi går igenom beräkningen steg för steg så att vi förstår vad den gör.
        
        - Vi börjar med MODEL\_QUANTILE, där det första argumentet är 0,5, som anger vilken percentil som förutsägelsen ska göras för.
        - Måluttrycket är medianen för hälso- och sjukvårdsutgifter per capita.
        - Prediktorn är den förväntade medellivslängden för kvinnor.
        - Dessutom placerade vi funktionen inuti en POWER-funktion för att konvertera det logaritmiskt transformerade måluttrycket till dollar.
4. Klicka på OK.
    
    Prognosberäkningen läggs nu till som ett beräknat fält i rutan Data.

### Steg 2: Lägga till förutsägelseberäkningen i vyn

1. Dra Quantile of Life Expectancy vs Spending (Kvantil – medellivslängd i relation till utgifter) till Verktygstips på kortet Markeringar.
2. Klicka på pilen i listrutan för fältet och välj Beräkna med > Land/region.
3. Klicka på Verktygstips på kortet Markeringar och lägg till en rad för MODEL\_QUANTILE-förutsägelsen:
    
    - Ge raden för verktygstipset namnet **Predicted Health Spend from Female Life Expectancy** (Predicerade hälso- och sjukvårdsutgifter i relation till förväntad livslängd för kvinnor)
    
    - Klicka på Infoga och välj beräkningen. Nu kommer verktygstipset att visa markeringens specifika förutsägelse dynamiskt när du interagerar med visualiseringen.
4. Klicka på OK.
    
    ![verktygstips för Indonesien](/tableau/current/sv-se/public/desktop/sv-se/Img/quantile1.png)

Just nu har vår MODEL\_QUANTILE-beräkning bara en prediktor: förväntad livslängd för kvinnor. När du rör dig från vänster till höger och tittar på verktygstipset för markeringar som visar samma förväntade livslängd kan du se att alla har samma predicerade hälso- och sjukvårdsutgifter. Indonesiens predicerade hälso- och sjukvårdsutgifter i relation till förväntad livslängd är 336 USD, men även i Fiji, Egypten och andra länder som har samma förväntade livslängd för kvinnor.

Det beror på att modellen visar samma uppskattade utgifter för varje markering. Eftersom vi bara använder en prediktor (förväntad livslängd för kvinnor) returnerar modellen samma resultat för alla markeringar där prediktorn har samma värde. Du kan justera modellen genom att lägga till prediktorer.

### Steg 3: Lägga till en förutsägelse med en andra prediktor

När du skapar förutsägelser bör du tänka igenom vilka fält som är bra prediktorer för dina målvärden och använda dem i beräkningarna. Du kan kombinera valfritt antal dimensioner och mätvärden. Vi skulle till exempel kunna förbättra våra förutsägelser genom att lägga till BNP, befolkning och andra fält som prediktorer. I det här exemplet lägger vi till Region.

1. Gör följande i beräkningsredigeraren:
    
    - Ge beräkningen namnet **Quantile Spend vs Expectancy & Region** (Kvantil – Utgifter i relation till förväntad livslängd och region)
    - Ange följande formel, som är samma som i föregående beräkning, men med Region som prediktor:
        
        `POWER(10, MODEL_QUANTILE(0.5, LOG(MEDIAN([Health Exp/Capita])), AVG([Life Expectancy Female]), ATTR([Region])))`
2. Klicka på OK.
3. Lägg nu till den nya beräkningen i Verktygstips på kortet Markeringar.
4. Klicka på Verktygstips och lägg till en till rad som beskriver den nya förutsägelsen, t.ex. **Predicted Health Spend from Female Life Expectancy & Region** (Predicerade hälso- och sjukvårdsutgifter i relation till förväntad livslängd för kvinnor samt region).
    
    ![verktygstips för Indonesien](/tableau/current/sv-se/public/desktop/sv-se/Img/quantile2.png)
    
    Nu visas båda förutsägelserna i verktygstipset.

### Steg 4: Jämföra faktiska värden med predicerade värden

Som ett sista steg i analysen kan du även skapa förutsägelseberäkningar som kombinerar faktiska och predicerade värden. I vårt exempel kan vi visa de faktiska hälso- och sjukvårdsutgifterna om de är tillgängliga, och i annat fall de uppskattade utgifterna.

1. Gör följande i beräkningsredigeraren:
    
    - Ge beräkningen namnet **Health Spend Actual vs Prediction Value** (Hälso- och sjukvårdsutgifter – faktiskt värde jämfört med predicerat värde)
    - Ange följande formel, som returnerar förutsägelsens numeriska värde:
        
        `ROUND(IFNULL(AVG([Health Exp/Capita]),[Quantile_HE/Cap_LEF,Region]),0)`
2. Klicka på OK.
3. Skapa en till beräkning:
    
    - Ge beräkningen namnet **Health Spend Actual vs Prediction Tag** (Tagg för hälso- och sjukvårdsutgifter – faktiskt jämfört med predicerat)
    - Ange följande formel, som fungerar som en etikett för beräkningen ovan:
        
        `STR(IF ISNULL(AVG([Health Exp/Capita])) THEN "(Estimate)" ELSE "(Actual)" END)`
4. Klicka på OK.
5. Lägg till båda beräkningarna i Verktygstips på kortet Markeringar.
6. Klicka på Verktygstips och lägg till en till rad som beskriver de nya beräkningarna:
    
    - **Per Capita Health Expenditure (Actual or Estimated) (Hälso- och sjukvårdsutgifter per capita (faktiska eller uppskattade)):**
    
    - Infoga de nya beräkningarna, den ena efter den andra.
7. Klicka på OK.
    
    ![verktygstips för Bermuda](/tableau/current/sv-se/public/desktop/sv-se/Img/quantile-estimated.png)
    
    Nu när du interagerar med visualiseringen kan du se varje lands hälso- och sjukvårdsutgifter per capita, eller visa en uppskattning om det faktiska värdet saknas (null) i datauppsättningen.
    
    Nu vet du hur du kan använda funktioner för prediktiv modellering i Tableau för att få insikter om data.