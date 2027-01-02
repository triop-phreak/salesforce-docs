---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eebde403ce78515d95bda31a88c371696fa2c4a88840de852d9932d3fa95c932
title: Kom igång med Förklara data
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/explain_data_basics.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/explain_data_basics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 811b8e3ee3aa2b233a9601965176508dda75bcaa736931de92a6108244430e1c
description: Get started running Explain Data on a dashboard, sheet, or mark.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Kom igång med Förklara data

Använd Förklara data i ditt analysflöde när du utforskar markeringarna i en visualisering. Förklara data körs automatiskt när rutan Dataguide är öppen och uppdateras baserat på det aktuella valet (instrumentpanel, blad eller markering).

<table style="margin-left: 0; margin-right: auto; width: 100%"><colgroup><col style="width: 350px;"><col style="width: 350px;"></colgroup><tbody><tr><td class="table--plain"><p style="font-weight: bold;">Använd Förklara data</p><ul><li><a href="#RunExD" class="xref">Köra Förklara data på en instrumentpanel, ett blad eller en markering</a>.</li><li><a href="#Drill" class="xref">Fördjupa dig i förklaringar</a></li><li><a href="#ViewFields" class="xref">Visa analyserade fält</a></li><li><a href="#TermsToKnow" class="xref">Termer och begrepp i förklaringar</a></li><li><a href="https://help.tableau.com/current/public/desktop/sv-se/explain_data_explanation_types.htm">Typer av förklaringar</a></li></ul></td><td class="table--plain"><p style="font-weight: bold;">Utveckla arbetsböcker och kontrollåtkomst</p><ul><li><a href="https://help.tableau.com/current/public/desktop/sv-se/explain_data_requirements.htm" target="_blank">Krav och överväganden vid användning av Förklara data</a></li><li><a href="https://help.tableau.com/current/public/desktop/sv-se/explain_data_control_access.htm" target="_blank">Ändra inställningar för Förklara data (endast utvecklare)</a></li><li><a href="https://help.tableau.com/current/public/desktop/sv-se/explain_data_control_access.htm" class="xref">Kontrollera åtkomst till Förklara data</a></li><li><a href="https://help.tableau.com/current/public/desktop/sv-se/explain_data_enable.htm" class="xref">Inaktivera eller aktivera Förklara data för en plats</a></li><li><a href="https://help.tableau.com/current/public/desktop/sv-se/explain_data_explained.htm" class="xref">Så fungerar Förklara data</a></li></ul></td></tr></tbody></table>

## Köra Förklara data på en instrumentpanel, ett blad eller en markering

Här följer de grundläggande stegen för att köra Förklara data i Tableau Desktop, Tableau Cloud och Tableau Server:

1. Öppna en instrumentpanel eller ett blad i en arbetsbok.
2. Välj Dataguide ![Ikon för dataguide](/tableau/current/sv-se/public/desktop/sv-se/Img/data_guide_icon.png) i visningsverktygsfältet för att öppna rutan Dataguide.
3. Om du öppnar en instrumentpanel kommer Förklara data att analysera den för att upptäcka utstickare.  
      
    ![Identifierade utstickare som visas i dataguiden för en instrumentpanel](/tableau/current/sv-se/public/desktop/sv-se/Img/explaindata_dg_dashboard.png)  
      
    Om du väljer ett blad på instrumentpanelen analyserar Förklara data markeringarna i bladet för att upptäcka utstickare.  
      
    ![En detaljerad Förklara data-förklaring för ett valt blad.](/tableau/current/sv-se/public/desktop/sv-se/Img/explaindata_dg_sheet.png)  
      
    Om du väljer en markering på instrumentpanelen analyserar Förklara data den markeringen specifikt för att leta efter förklaringar.  
      
    ![En detaljerad Förklara data-förklaring för en vald markering.](/tableau/current/sv-se/public/desktop/sv-se/Img/explaindata_dg_mark.png)  
      
    Markeringarna som förklaras framhävs i visualiseringen allt eftersom du väljer motsvarande förklaringar.

Alternativt kan du välja en markering i en visualisering och hovra markören över den. Välj **Dataguide** ![Ikon för dataguide](/tableau/current/sv-se/public/desktop/sv-se/Img/data_guide_icon.png) i verktygstipsmenyn.  
  
![Bild på markeringsverktygstips med ikonen för dataguide vald](/tableau/current/sv-se/public/desktop/sv-se/Img/explaindata_tooltip_dg2.png)

Välj glödlampan i verktygstipsmenyn i I Tableau Public för att köra Förklara data.  
  
![Klicka på glödlampsikonen i en markeringsverktygstipsmeny för att köra Förklara data.](/tableau/current/sv-se/public/desktop/sv-se/Img/explaindata_tooltip_button.png)  
  
Möjliga förklaringar till värdet för den analyserade markeringen visas i rutan Dataguide. Välj olika förklaringsnamn för att expandera detaljerna och börja utforska.

### Förklara Data-behörigheter som krävs för att se förklaringar

Om du ser Identifierade utstickare med en anteckning om att kontakta ägaren av visualiseringen, beror det på att du behöver tillstånd för att se dessa typer av förklaringar. Välj ägarens namn för att gå till dess Tableau-innehållssida med dennes e-postadress. Kontakta ägaren för att be honom/henne att ge dig Förklara data-behörigheter för arbetsboken eller vyn.

Om du är ägaren till arbetsboken finns det mer information om hur du ställer in behörigheter i [Kontrollera vem som kan använda Förklara data och vad de kan se](https://help.tableau.com/current/public/desktop/sv-se/explain_data_control_access.htm#Control).

### Tips för att använda Förklara data

- Flera markeringar kan inte väljas för att jämföras med varandra.
- Vyn måste innehålla markeringar som aggregeras med SUM, AVG, COUNT, COUNTD eller AGG (ett beräknat fält).
- När Förklara data inte kan analysera den valda typen av markering visas ett meddelande som indikerar varför. Mer information finns i [Situationer där Förklara data inte är tillgängligt](https://help.tableau.com/current/public/desktop/sv-se/explain_data_requirements.htm#NotAvailable).
- De data du analyserar måste hämtas från en enda primär datakälla. Förklara data fungerar inte med kombinerade eller flerdimensionella datakällor.
- Mer information om vilka egenskaper som gör en datakälla mer intressant att använda med Förklara data finns i [Krav och överväganden vid användning av Förklara data](https://help.tableau.com/current/public/desktop/sv-se/explain_data_requirements.htm).

## Fördjupa dig i förklaringar

1. Välj ett förklaringsnamn i rutan Dataguide för att se mer information.
    
    Välj en förklaring för att expandera eller dölja detaljerna.
2. Bläddra för att se fler förklaringsdetaljer.
3. Hovra över diagrammen i förklaringarna för att se detaljer om olika datapunkter. Klicka på ikonen Öppna ![Ikonen för att öppna vyer.](/tableau/current/sv-se/public/desktop/sv-se/Img/explaindata_openviewicon.png) för att se en större version av visualiseringen.
    
    Användarna Creators eller Explorers som öppnar vyn för redigering kan välja ikonen Öppna ![Ikonen för att öppna vyer.](/tableau/current/sv-se/public/desktop/sv-se/Img/explaindata_openviewicon.png) för att öppna visualiseringen som ett nytt arbetsblad och utforska data ytterligare.
    
    **Obs!** Creators och Explorers som har redigeringsbehörighet kan också styra inställningar för Förklara data. Mer information finns i [Kontrollera åtkomst till Förklara data](https://help.tableau.com/current/public/desktop/sv-se/explain_data_control_access.htm).
4. För muspekaren över en hjälpikon ![Hjälpikonen för Förklara data.](/tableau/current/sv-se/public/desktop/sv-se/Img/explaindata_helpicon.png) för att se hjälpen i verktygstipset för en förklaring. Välj ikonen Hjälp ![Hjälpikonen för Förklara data.](/tableau/current/sv-se/public/desktop/sv-se/Img/explaindata_helpicon.png) för att hålla verktygstipset öppet. Välj en **Läs mer**\-länk för att öppna det relaterade hjälpavsnittet.

## Visa analyserade fält

1. [Köra Förklara data på en instrumentpanel, ett blad eller en markering](#RunExD).
2. Välj önskat mätvärdesnamn i rutan Dataguide under **Utforska underliggande värden för**.  
    ![Förklara data-information om en analyserad markering, med en text om ett summavärde på 8 800 som är högre än förväntat markerad.](/tableau/current/sv-se/public/desktop/sv-se/Img/explaindata_viewfields1.png)
3. Välj _antal-fält_\-länken längst ned i rutan.  
    ![Förklara data-information om en analyserad markering, med texten ”14 av 23 fält” markerad.](/tableau/current/sv-se/public/desktop/sv-se/Img/explaindata_viewfields2.png)

Utvecklare har möjlighet att öppna inställningarna för Förklara data om du vill styra vilka fält som ingår i analysen. Mer information finns i [Ändra de fält som används för statistisk analys](https://help.tableau.com/current/public/desktop/sv-se/explain_data_lm_status.htm#IncludeExcludeFields).

## Termer och begrepp i förklaringar

Följande termer och begrepp förekommer ofta i förklaringar. Det kan vara praktiskt att bekanta dig med deras innebörd i samband med användning av Förklara data.

Vad är en markering?

En markering är en valbar datapunkt som sammanfattar vissa underliggande postvärden i dina data. En markering kan göras av en enda post eller flera poster som aggregerats tillsammans. Markeringar i Tableau kan komma att visas på många olika sätt, till exempel linjer, former, staplar och celltext.

Tableau får de poster som utgör markeringen baserat på skärningspunkten mellan fälten i vyn.

Den **analyserade markeringen** refererar till en markering i en instrumentpanel eller ett blad som analyserades av Förklara Data.

Mer information om markeringar finns i [Markeringar](https://help.tableau.com/current/pro/desktop/sv-se/view_parts.htm#Marks).

Vad betyder ”förväntad”?

Det förväntade värdet för en markering är medianvärdet i det förväntade värdeintervallet i underliggande data i visualiseringen. Det förväntade intervallet är värdeintervallet mellan den 15:e och 85:e percentilen som den statistiska modellen förutser för den analyserade markeringen. Tableau fastställer det förväntade intervallet varje gång det kör en statistisk analys på en vald markering.

Om en sammanfattning av förväntat värde säger att markeringen är _lägre än väntat_ eller _högre än väntat_ innebär det att det aggregerade markeringsvärdet ligger utanför det värdeintervall som en statistisk modell förutser för markeringen. Om en sammanfattning av förväntat värde säger att markeringen är _något lägre_ eller _något högre_ än förväntat eller _inom intervallet för naturlig variation_, betyder det att det aggregerade markeringsvärdet ligger inom intervallet för förutsedda markeringsvärden, men är lägre eller högre än medianvärdet.

För mer information, se [Vad är ett förväntat intervall?](https://help.tableau.com/current/pro/desktop/sv-se/explain_data_explained.htm#ExpectedRangeLM)

Vad är dimensioner och mätvärden?

Varje kolumnnamn i en databas är ett fält. Till exempel är Produktnamn och Försäljning fält. I Tableau kallas fält som Produktnamn som kategoriserar data för ”dimensioner”; fält med kvantifierbara data som Försäljning kallas ”mätvärden”. Tableau aggregerar mätvärden som standard när du drar dem till en vy.

Vissa förklaringar beskriver hur de underliggande postvärdena och aggregeringarna av dessa värden kan bidra till värdet på den analyserade markeringen. Andra förklaringar kan nämna fördelningen av värden över en dimension för den analyserade markeringen.

När du kör Förklara data på en markering tar analysen hänsyn till dimensioner och mätvärden i datakällan som inte finns representerade i vyn. Dessa fält kallas ”osynliga dimensioner” och ”osynliga mätvärden”.

För mer information om dimensioner och mätvärden, se [Dimensioner och mätvärden](https://help.tableau.com/current/pro/desktop/sv-se/datafields_typesandroles.htm).

Vad är ett aggregat eller en aggregering?

Ett aggregat är ett värde som är en sammanfattning eller en summa. Tableau använder automatiskt aggregeringar som SUMMA eller medelvärde när du drar ett mätvärde till Rader, Kolumner, ett kortalternativ för Markering, eller vyn. Exempelvis visas åtgärder som SUMMA(Försäljning) eller medelvärde (Försäljning) för att indikera hur mätvärdet aggregeras.

För att använda Förklara data måste din visualisering använda ett mätvärde som är aggregerat med SUMMA, genomsnitt, ANTAL, ANTAL eller AGG.

Mer information om aggregering finns i [Data-aggregering i Tableau](https://help.tableau.com/current/pro/desktop/sv-se/calculations_aggregation.htm).

Vad är ett postvärde?

En post är en rad i en databastabell. En rad innehåller värden som motsvarar varje fält. I det här exemplet är Kategori, Produktnamn och Försäljning fält (eller kolumner). Möbler, Golvlampa och $ 96 är värdena.

<table class="table--plain" style="width: 360px"><colgroup><col style="width: 120px;"><col style="width: 120px;"><col style="width: 120px;"></colgroup><tbody><tr><td style="font-weight: bold;">Kategori</td><td style="font-weight: bold;">Produktnamn</td><td style="font-weight: bold;">Försäljning</td></tr><tr><td>Möbler</td><td>Golvlampa</td><td>$ 96,00</td></tr></tbody></table>

Vad är en distribution?

En distribution är en lista över alla möjliga värden (eller intervall) för data. Den anger också hur ofta varje värde inträffar (förekomstfrekvens).