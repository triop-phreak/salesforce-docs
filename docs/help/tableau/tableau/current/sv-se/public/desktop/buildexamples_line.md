---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 70b7c2da59fa90cfc33ff51a7f1d58b5a18818b94b48af49f9878ad09eef170e
title: Skapa linjediagram
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/buildexamples_line.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/buildexamples_line.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7c648cd220c8865c280d5b4be8409f8af9688b71d604efc61d3f1eac5c95a4e0
description: Build a line chart to visualize a sequence of values and trends over time.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa linjediagram

Linjediagram används för att ansluta individuella datapunkter i vyerna. Detta är ett enkelt sätt att visualisera värdesekvenser och ger dig översikt över trender över tid och möjlighet att förutspå framtida värden. Mer information om linjemarkeringstyper finns i [Linjemarkering](https://help.tableau.com/current/public/desktop/sv-se/viewparts_marks_marktypes.htm#LineMark).

**Obs!** I vyer där markeringstypen Linje används kan du använda egenskapen Bana på kortet Markeringar för att ändra typen av linjemarkering (linjär, steg eller hopp) eller för att koda data genom att sammankoppla markeringar i en viss ritordning. Du hittar mer information i avsnittet om [egenskapen Bana](https://help.tableau.com/current/public/desktop/sv-se/viewparts_marks_markproperties.htm#PathProp) i [Kontrollera utseendet på markeringar i vyn](https://help.tableau.com/current/public/desktop/sv-se/viewparts_marks_markproperties.htm).

Följ de här stegen för att skapa en vy med försäljningssumman och vinstsumman genom åren och för att förutspå trender:

1. Anslut till Superstore\-datakällan (om det behövs kan du ladda ner den från [Tableau Public-sidan med exempeldata](https://public.tableau.com/app/learn/sample-data)).
2. Dra dimensionen Leveransdatum till Kolumner. Tableau aggregerar datumet årsvis och skapar kolumnrubriker.
3. Dra mätvärdet Försäljning till Rader. I Tableau aggregeras Försäljning som SUMMA och ett enkelt linjediagram visas.
4. Dra mätvärdet Vinst till Rader och släpp det till höger om mätvärdet Försäljning. I Tableau skapas separata axlar längs den vänstra marginalen för Försäljning och Vinst.
    
    ![Linjediagram med separata axlar för försäljning och vinst i den vänstra marginalen.](/tableau/current/sv-se/public/desktop/sv-se/Img/line_1.png)

Lägg märke till skillnaden i skala mellan de två axlarna. Axeln Försäljning har ett intervall mellan 0 och 700 000 USD medan Vinst har ett intervall mellan 0 och 100 000 USD. Detta kan göra det svårt att avgöra hur mycket större försäljningsvärdena är gentemot vinstvärdena.

Du kan skapa ett linjediagram med diskreta eller kontinuerliga dimensioner.

- _Kontinuerliga_ dimensioner visualiserar data med en linjär, kontinuerlig axel. De här diagrammen är praktiska om du vill visa trender och proportionella förändringar, särskilt när datapunkterna inte är jämnt fördelade.
- _Diskreta_ dimensioner visualiserar data med diskreta, kategoriska rubriker. De här diagrammen är praktiska när du vill visa inkrementella data, till exempel räkenskapsperioder.

Mer information om diskreta och kontinuerliga datatyper finns i [Dimensioner och mätvärden, blått och grönt](https://help.tableau.com/current/pro/desktop/sv-se/datafields_typesandroles.htm).

Det går att justera eller slå samman axlarna för att underlätta värdejämförelsen om du använder flera mätvärden i linjediagrammet.

- Mer information om axeljustering finns i [Jämföra två mätvärden med hjälp av dubbla axlar](https://help.tableau.com/current/public/desktop/sv-se/multiple_measures.htm#Dual).
- Mer information om framtvingande av enkla axlar för flera mätvärden finns i [Kombinera axlar för flera mätvärden på samma axel](https://help.tableau.com/current/public/desktop/sv-se/multiple_measures.htm#Blended).

I båda alternativen går det att skapa kombinationsdiagram för att ändra markeringstyp för ett av mätvärdena. Mer information finns i [Skapa ett kombinationsdiagram (tilldela mätvärden olika markeringstyper)](https://help.tableau.com/current/public/desktop/sv-se/multiple_measures.htm#Combo).

1. Skapa en blandad axel genom att dra fältet SUMMA (Vinst) från Rader till axeln Försäljning. De två ljusgröna parallella staplarna indikerar att en blandad axel kommer att användas för Vinst och Försäljning när du släpper musknappen.
    
    ![Två ljusgröna parallella staplar som anger att en kombinerad axel kommer att användas för Vinst och Försäljning i visualiseringen.](/tableau/current/sv-se/public/desktop/sv-se/Img/line_8.png)
    
    Vyn uppdateras och ser ut så här:
    
    ![Linjediagram med vinst och försäljning på en kombinerad axel.](/tableau/current/sv-se/public/desktop/sv-se/Img/line_9.png)
    
    Den här vyn innehåller inte så mycket information eftersom vi tittar på en värdesummering på årsbasis. Dessutom verkar trenden vara nedåtgående i slutet eftersom det finns begränsade data för 2025.
2. Klicka på pilen i listrutan i YEAR(\[Orderdatum\]) på hyllan Kolumner och välj Månad längst ned i snabbmenyn för att visa ett kontinuerligt värdeintervall för fyraårsperioden.
    
    ![Snabbmeny för mätvärdet YEAR(\[Orderdatum\]) med alternativet Månad markerat.](Img/line_10.png)
    
    Information i resultatvyn är betydligt mer utförlig än i den ursprungliga vyn.
    
    ![Linjediagram som visar ett kontinuerligt värdeintervall under en fyraårsperiod för vinst och försäljning för beställningen.](/tableau/current/sv-se/public/desktop/sv-se/Img/line_11.png)
    
    Lägg märke till hur värdena verkar stiga avsevärt i slutet av varje år. Detta mönster kallas för _säsongbundenhet_. Genom att aktivera prognostiseringsfunktionen kan du se om den säsongsbundna trenden kommer att hålla i sig.
3. Dra modellen Prognos till vyn och släpp den på Prognos för att lägga till prognoser i rutan Analys.
    
    ![Prognosmodell som dras från rutan Analys till en vy.](/tableau/current/sv-se/public/desktop/sv-se/Img/line_13.png)
    
    Enligt Tableau-prognostiseringen kan vi se att den säsongsbundna trenden kommer att hålla i sig.
    
    ![Linjediagram som visar ett kontinuerligt värdeintervall under en fyraårsperiod för vinst och försäljning för beställningen med prognostisering som visar en säsongsbunden trend för framtiden.](/tableau/current/sv-se/public/desktop/sv-se/Img/line_12.png)