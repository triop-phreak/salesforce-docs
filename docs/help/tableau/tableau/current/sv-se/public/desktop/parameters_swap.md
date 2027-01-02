---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 97e730c8099caa1cbc949f93b40c8fcf9b26526dbe1f6c252ea2ea514c741a80
title: Exempel – Växla mätvärden med parametrar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/parameters_swap.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/parameters_swap.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b215275789afa767a534501a5de8516789ec9d153efa7481cb8305cd4141390
description: "example: swap measures in a view using parameters and calculated fields."
products:
  - Tableau Desktop
  - Tableau Public
---
[Hoppa till huvudinnehåll](#main-content)

# Exempel: Växla mätvärden med parametrar

Du kanske vill skapa en vy som visar hur värdena på två mätvärden jämförs mot varandra. Men tänk dig att du även vill ha möjlighet att välja vilka mätvärden som jämförs – eller till och med lägga till en kontroll till vyn som gör att vilken användare som helst kan välja de mätvärden som ska jämföras? En sådan vy kan skapas med hjälp av parametrar och beräknade fält. De beräknade fälten ersätter mätvärdena i vyn och användaren kan konfigurera dem interaktivt med hjälp av parameterkontroller eller parameteråtgärder. Att använda byta mätvärde låter dig även använda [Dynamiska titlar för axlar](https://help.tableau.com/current/online/sv-se/dynamic_axis_titles.htm).

## Allmänna steg

1. Skapa parametrarna.
2. Skapa beräknade fält för att ändra mätvärdena i vyn.
3. Konfigurera vyn.

Det finns ytterligare ett avsnitt i den här artikeln som du kan använda som ett alternativ till steg 2:

- Skapa beräknade fält så att du kan ändra mätvärden och ange aggregeringar

I följande avsnitt delas de här procedurerna upp i mer detaljerade anvisningar.

I det här scenariot används datakällan Urval - Superstore som ingår i Tableau Desktop.

## Skapa parametrarna

Följ de här stegen.

1. Klicka på listrutan i det övre högra hörnet av rutan Data och välj Skapa parameter.
2. Gör följande i dialogrutan Skapa parameter:
    
    1. Ge parametern namnet Väljare för platshållare 1.
    2. Ställ in Datatyp på Sträng.
    3. Hoppa ner till fältet Tillåtna värden och välj Lista.
    4. Skriv individuella mätvärdesnamn i området Lista över värden: Rabatt, Vinst, Antaloch Försäljning.
        
        Dialogrutan Skapa parameter ska nu se ut så här:
        
        ![Dialogrutan Skapa parameter](/tableau/current/sv-se/public/desktop/sv-se/Img/DPVparameters_swap.png)
    5. Klicka på OK för att stänga dialogrutan Redigera parameter.
3. Skapa en andra parameter, Väljare för platshållare 2, med exakt samma konfiguration.
    
    Det finns olika sätt att göra detta. Det enklaste sättet är att klicka på Väljare för platshållare 1 i rutan Data, välja Duplicera och sedan ändra namnet på den duplicerade parametern till Väljare för platshållare 2.

## Skapa beräknade fält för att ändra mätvärdena i vyn

Följ de här stegen.

1. Välj Analys > Skapa beräknat fält för att öppna beräkningsredigeraren. Ge beräkningen namnet Platshållare 1 och skriv eller klistra in följande i formelområdet:
    
    ```
    CASE [Placeholder 1 Selector]WHEN "Discount" THEN [Discount]WHEN "Profit" THEN [Profit]WHEN "Quantity" THEN [Quantity]WHEN "Sales" THEN [Sales]END
    ```
    
    **Obs!** Det beräknade fältet måste referera till posten Värde för en given rad, och inte till värdet Visa som.
2. Klicka på OK för att avsluta beräkningsredigeraren.
3. Skapa ett andra beräknat fält, Platshållare 2, med samma definition. Återigen är den enklaste metoden att klicka på Platshållare 1 i rutan Data, välja Duplicera och sedan ändra namnet på det duplicerade fältet till Platshållare 2. Byt sedan ut väljaren **Platshållare 1** mot **Platshållare 2**.

## Konfigurera vyn

Följ de här stegen.

1. Dra Platshållare 2 till Kolumner och Platshållare 1 till Rader.
    
    Eftersom mätvärden har dragits till båda hyllorna är standardvyn en punktdiagram. Mer information om varför Tableau gör detta finns i [Exempel: Punktdiagram, aggregering och detaljnivå](https://help.tableau.com/current/public/desktop/sv-se/calculations_aggregation.htm#ExampleScatter).
2. Dra Kundnamn till Detalj och Region till Färg.
3. I parameterområdet i rutan Data klickar du på varje Väljare för platshållare 1 och väljer Visa parameterkontroll. Gör sedan detsamma med Väljare för platshållare 2.
4. Tableau visar parameterkontrollerna utanför vyns högra sida som standard. Dra dem till vänster för att göra det lättare för användarna att se dem.

Vyn är nu komplett. Med parameterkontrollerna kan användarna välja de mätvärden som ska användas på X- och Y-axlarna. I vyn nedan till vänster visas till exempel Antal kontra Rabatt, och i vyn till höger har parameterkontrollen använts för att visa Vinst kontra Försäljning.

![Ett punktdiagram med två parametrar tillämpade för Antal och Rabatt.](/tableau/current/sv-se/public/desktop/sv-se/Img/parameters_swap2.png)

## Skapa beräknade fält så att du kan ändra mätvärden och ange aggregeringar

Som ett alternativ till avsnittet Skapa beräknade fält för att ändra mätvärden i vyn ovan kan du skapa beräknade fält som anger aggregeringar för enskilda mätvärden. Som redan nämnts anger de beräknade fälten inte aggregeringar. Observera Tableau, som visas i bilden ovan, automatiskt tilldelar en aggregering (SUM) till fälten Platshållare 1 och Platshållare 2. Du känner dock till dina data och kanske vill bestämma vilken aggregering Tableau använder för mätvärdena. Då kan du istället för den beräknade fältdefinitionen ovan använda en definition som denna:

```
CASE [Placeholder 1 Selector]WHEN "Discount" THEN SUM([Discount])WHEN "Profit" THEN AVG([Profit])WHEN "Quantity" THEN SUM([Quantity])WHEN "Sales" THEN AVG([Sales])END
```

Du bestämmer om du uttryckligen ska aggregera mätvärden i fältdefinitionerna. Det enda du inte kan göra är att blanda – det går med andra ord inte att definiera aggregeringar för vissa mätvärden, men inte för andra.

Så här ändras punktdiagrammet Vinst kontra Försäljning när du anger AVG som aggregering för dessa fält, jämfört med att inte ange en aggregering och låta Tableau andvända SUM som standrard:

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Vinst</span> kontra <span class="uicontrol">Försäljning</span> med standardaggregering</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Vinst</span> kontra <span class="uicontrol">Försäljning</span> med uttrycklig aggregering</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/parameters_swap3.png" alt="Ett punktdiagram med två parametrar tillämpade för Vinst och Försäljning."></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/parameters_swap4.png" alt="Ett punktdiagram med två parametrar tillämpade för Vinst och Försäljning."></td></tr></tbody></table>

Liknande, men inte detsamma.