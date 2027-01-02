---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 61f5ca87bd8b94af041446fe8fe1f5db0c699247d1206a0b219304417e5b9b07
title: Skapa vyer automatiskt med Fråga data
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/ask_data.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/ask_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 960c6adf370d0f45bb2cb797b42ce88c6fb41ae9361e664f1ec33a6f5ddf91d5
description: Viktiga ändringar för Fråga data och Mätvärden
products:
  - Tableau Server
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa vyer automatiskt med Fråga data

**Viktiga ändringar för Fråga data och Mätvärden**

Tableaus funktioner Fråga data och Mätvärden fasades ut Tableau Cloud i februari 2024 och i Tableau Server version 2024.2. Tack vare framsteg inom tekniken för naturligt språk kan vi utveckla ett förbättrat gränssnitt, där det är enklare att ställa frågor om data och hålla koll på förändringar. Mer information finns i blogginlägget [How Tableau AI and Tableau Pulse are reimagining the data experience](https://www.tableau.com/sv-se/blog/tableau-pulse-and-tableau-gpt) (på engelska).

Fråga data låter dig skriva en fråga på vanligt språk och omedelbart få ett svar direkt i Tableau. Svaren kommer som automatiska datavisualiseringar, och du behöver inte dra och släppa fält manuellt eller förstå hur datastrukturen är uppbyggd.

Med Fråga data kan du ställa komplexa frågor på ett naturligt sätt, och det finns stöd för viktiga begrepp som tidsserieanalys och rumslig analys samt en förståelse för samtalsfraser som ”förra året” och ”mest populära”.  
  
![Skapa en visualisering med Fråga data](/tableau/current/sv-se/pro/desktop/sv-se/Img/askdata_1.gif)  

## Navigera till Fråga data-linser

Innan du kan fråga efter en datakälla med Fråga data [måste en Tableau-författare först skapa en lins](https://help.tableau.com/current/pro/desktop/sv-se/ask_data_lenses.htm) som anger den delmängd datafält som linsen använder.

Nedan anges alla platser där du kan komma åt en Fråga data-lins i Tableau:

- På sidan Alla linser på den översta nivån av din Tableau Cloud- eller Tableau Server-plats.
    
    ![Linserna Annonskampanjer och Fraktanalys för Fråga data.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_all_lenses.png)
- På fliken Fråga data hittar du en datakälla för vilken linser har skapats.
    
    ![Superstore-datakällans sida med tre alternativ för anslutna linser markerade.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_connected_lenses.png)
- I ett Fråga data-objekt på en instrumentpanel.
    
    ![En instrumentpanel med en karta, ett punktdiagram och en kundrankningslista.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_in_dashboard.png)

## Fråga data från en linsida eller ett instrumentpanelobjekt

### Navigera till en lins och lär dig mer om dess data

1. Navigera till en lins via sidan Alla linser för din Tableau-plats, fliken Fråga data för en datakälla eller ett Fråga data-objekt på en instrumentpanel.
2. (Valfritt) Under Rekommenderade visualiseringar klickar du på en post för att snabbt se visualiseringar som linsutvecklare har skapat för din organisation.
    
    Om rekommendationerna inte tillgodoser dina nuvarande dataanalysbehov kan du [bygga en sökning](#Build) för att skapa din egen fråga.
3. I rutan Data till vänster håller du muspekaren helt kort över varje fält för att lära dig mer om vilka data det innehåller.
    
    ![En visualisering där landssträngen är markerad i sidorutan och landsuppgifter visas, inklusive antalet unika landsvärden och en lista med landsnamn.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_tooltip.png)
    
    I ett smalare instrumentpanelsobjekt kan rutan Data vara dold, men du kan se samma information genom att klicka på rullgardinsmenyn Fält.
    
    ![En instrumentpanel med menyn Fält markerad.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_dashboard_fields.png)

### Bygg sökningar genom att skriva in text

1. Skriv i rutan Sök fält eller värden för att skapa en visualisering.
    
    ![Ett sökfält för att lägga till fält eller värden i en visualisering.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_ask_textbox.png)
2. När du skriver söker Fråga data efter datafält, funktioner och strängvärden och visar resultat i en rullgardinsmeny. Klicka på objekten i listan för att lägga till dem i din aktuella post, som visas ovanför sökrutan. För att automatiskt skapa en viz med den aktuella posten, tryck på Enter när som helst.
    
    ![Fråga data-användargränssnittet för sökning, med listrutemenyn för automatisk ifyllning.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_entity_search.png)
    
    Ändra en sökning genom att söka efter fält och analysfunktioner
    
    A. Aktuell post B. Aktuella filter C. Sökruta D. Returnerade fält E. Returnerade analysfunktioner F. Returnerade fältvärden

### Skapa frågor genom att lägga till föreslagna fraser

Tableau föreslår fraser baserat på de vanligaste frågorna som ställs i din lins och av andra inom organisationen. När du öppnar din lins er du förslag som hjälper dig att få snabba svar på vanliga frågor.

Du kan lägga till dessa förslag i din fråga genom att klicka på dem. När du lägger till fraser till frågan uppdateras förslagen dynamiskt med mer relevanta fraser. Vyn byggs automatiskt med varje val.  
  
![Skapa en visualisering med Fråga data](/tableau/current/sv-se/pro/desktop/sv-se/Img/askdata_2.gif)  

### Skapa frågor genom att lägga till fält och filter

1. Klicka på Lägg till fält eller Lägg till filter.
    
    ![Frasbyggaren för Fråga data, med alternativen Lägg till fält och Lägg till filter markerade.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_click_phrasebuilder.png)
2. Klicka på önskat fält. (Om du vill begränsa en lång lista skriver du först i rutan Sökfält.)
    
    ![Frasbyggaren för Fråga data, med mätvärdet Försäljning valt för visualisering.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_click_phrasebuilder_2.png)
3. Ange eventuella underalternativ, till exempel aggregeringstyp för ett numeriskt fält eller gruppering för sträng- och datumfält.
4. Om du vill lägga till fler fält eller filter klickar du på plustecknet.
    
    ![Frasbyggaren för Fråga data, med plusikonen markerad.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_click_phrasebuilder_3.png)

### Se hur element i din fråga tillämpas

Om du vill se hur elementen i sökningen används håller du muspekaren över dem i textrutan eller tolkningen ovanför. Ord som inte används är gråmarkerade, vilket hjälper dig att omformulera din fråga på ett sätt som är tydligare för Fråga data.

![Fråga data-mappning.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_mapping.gif)

## Omformulera din fråga

Du kan omformulera frågor genom att klicka på alternativ, datafält och filter i användargränssnittet.

### Ändra visualiseringstyp

Om standard viz inte helt visar dina data klickar du på menyn uppe till höger och väljer bland följande typer av viz som stöds:

- Stapeldiagram
- Gantt-stapel
- Färgdiagram
- Histogram
- Linjediagram
- Karta
- Cirkeldiagram
- Spridning
- Staplat stapeldiagram
- Texttabell
- Trädkarta

![En visualisering av en USA-karta som visar genomsnittlig vinst per ort och en listrutemeny som är markerad för att visa följande alternativ för att ändra visualiseringstyp: karta, stapeldiagram, texttabell, staplat stapeldiagram, färgdiagram och trädkarta.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_viz_change.png)

**Obs!** För att automatiskt skapa vissa typer av visualiseringar lägger Fråga data ibland till fält som ”Antal poster” till dina poster.

### Ändra fält, filter och visade data

Fråga data ger dig flera sätt att finjustera hur fältvärden visas.

- Om du vill växla de fält som används för de vertikala och horisontella axlarna klickar du på knappen Byt axlar ![Knappen Byt axlar.](/tableau/current/sv-se/pro/desktop/sv-se/Img/environ_swap.png) till vänster om menyn med visualiseringstyper:
    
    ![Ikonen för att byta axlar.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_swap_axes_context.png)
- Om du vill ändra ett fält klickar du först på det i din sökningspost och klickar sedan på fältnamnet nedan. (För att ändra fält som används i differensberäkningar, se [Jämför skillnader över tid](#Compare).)
    
    ![Mätvärdet Co2-utsläpp är markerat.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_change_field.png)
- Om du vill ändra ett fälts aggregering eller grupperingstyp (till exempel från genomsnitt till summa) klickar du på fältnamnet i textrutan och väljer sedan en annan aggregering eller gruppering.
    
    ![Alternativ för val av aggregeringsmetod visas för summa, medelvärde eller median, med medelvärde valt.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_aggtype_short.png)
- För kategoriska filter klickar du på värden (som ”exkludera USA” i exemplet nedan) för att ändra specifika värden eller ange jokerteckenparametrar.
    
    ![Filterjustering för Fråga data visas med ett landsvärde uteslutet.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_adjust_filter.png)
- För att justera ett numeriskt intervall klickar du på ord som ”hög” eller ”billig”.
    
    ![Filterjustering för Fråga data visas med justeringsalternativen för vinstintervall.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_adjust_range.png)
- Om du vill ta bort ett fält eller filter håller du muspekaren över det och klickar på X.

### Justera datumfilter

Om du vill justera ett datumfilter klickar du på ord som ”senaste” eller ”föregående”. Välj därefter ett av följande:

- Specifika datum för att ange en specifik tidsperiod eller datumvärde
- Relativa datum för att visa ett datumintervall i relation till dagens datum
- Datumintervall för att ange specifika start- och slutpunkter

Specifika datum erbjuder några unika alternativ i menyn Datuminformation:

- Alternativ för Tidsperiod visar ett enda kontinuerligt datumintervall
- Alternativ för Datumvärde visar intervall som kan upprepas under flera tidsperioder. Om du till exempel vill se kombinerade försäljningsresultat för Q1 under flera år, väljer du Kvartal under Datumvärde.

![En dialogruta för datumfiltrering av specifika datum. ](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_specific_date.png)

## Jämför skillnader över tid

Med Fråga data kan du jämföra tidsperioder med fraser som ”från år till år” eller ”från kvartal till kvartal”. Resultaten visas som differens eller procentuell differenstabellberäkning i arbetsböcker som du sparar från Fråga data.

![Ett linjediagram som visar skillnaden i försäljningssumma mellan olika beställningsdatum från år till år, med skillnaden mellan olika år markerad.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_yoy.png)

I textrutan klickar du på en differensberäkning för att välja andra fält, aggregeringsmetoder och tidsperioder.

![En dialogruta som visar alternativ för att beräkna skillnaden i genomsnittlig försäljning mellan olika orderdatum eller leveransdatum.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_yoy_revise.png)

## Använd enkla beräkningar

Fråga data stöder enkla beräkningar mellan två åtgärder, som du kan tillämpa med hjälp av följande symboler:

+ summerar mätvärden

\- producerar skillnaden mellan dem

\* multiplicerar

/ dividerar

I arbetsböcker som du sparar från fråga data blir dessa beräkningar inte beräknade fält utan istället ad hoc-beräkningar i kolumner, rader eller markeringshyllor. Du hittar mer information i [Ad hoc-beräkningar](https://help.tableau.com/current/pro/desktop/sv-se/calculations_calculatedfields_adhoc.htm).

![En visualisering med beräkningsalternativet för Fråga data markerat, som visar en ekvation där vinstsumman delas med försäljningssumman.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_calculations.png)

## Lägg till arbetsblad med andra visualiseringar

Om du snabbt vill skapa flera olika visualiseringar från en lins lägger du till arbetsblad i Fråga data.

Längst ner på webbsidan gör du något av följande:

- Klicka på ikonen Lägg till arbetsblad till höger om namngivna arbetsblad.
    
    ![Bladflikar som är märkta Blad 1 och Blad 2, med en knapp för att lägga till ett nytt blad.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_sheets.png)
- Högerklicka på ett arbetsbladsnamn och välj antingen Duplicera eller Ta bort.
    
    (Om du vill byta namn på arbetsblad från Fråga data måste du spara dem i en ny arbetsbok.)

## Dela Fråga data-visualiseringar via e-post, Slack eller en länk

Du snabbt dela Fråga data-visualiseringar med alla som har tillgång till en lins.

1. Klicka på ikonen Dela i webbläsarens övre högra hörn.
    
    ![Delningsikonen](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_link.png)
2. Gör något av följande:

- För att dela visualiseringar via e-post eller Slack ska du ange specifika användarnamn i textrutan. (Integrering av e-post och Slack måste ha konfigurerats tidigare av din Tableau-administratör.)
- Om du vill kopiera en webbadress som du kan klistra in i anpassade e-postmeddelanden och andra meddelanden klickar du på Kopiera länk.

**Tips:** För att hitta dina Slack-meddelanden, läs [Ta emot meddelanden, söka och dela med Tableau-appen för Slack](https://help.tableau.com/current/pro/desktop/sv-se/slack_tableau.htm).

## Skicka feedback till linsägaren

Om du har några frågor om strukturen för en lins eller det bästa sättet att använda den med Fråga data kan du skicka feedback direkt till den som utvecklat linsen. (Det här alternativet är aktiverat som standard, men linsförfattare kan inaktivera det.)

1. Till vänster om frågerutan för Fråga data klickar du på ikonen Tips för Fråga data.
    
    ![Markören hovrar över informationsikonen och Fråga data-verktygstipset visas.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_tips_button.png)
2. Längst ner i dialogrutan med tips klickar du på Kontakta linsutvecklaren.

## Tips för framgångsrika frågor

Tillämpa dessa tips för att få bättre resultat när du strukturerar frågor för Fråga data.

- **Använd nyckelord** – Istället för ”Jag vill se alla de länder som dessa flygplatser ligger i”, prova till exempel ”per flygplats och land”.
- **Använd exakt ordalydelse för fältnamn och värden** - Om din lins till exempel innehåller fälten Flygplatskod, Flygplatsnamn och Flygplatsregion ska du ange dem med namn.
- **Se en rankad lista** – Fråga data mappar termer som ”bäst” och ”sämst” till Topp 1 respektive Botten 1. Om du vill se bredare rankningar använder du ”hög” och ”låg” istället. Ange till exempel ”hus med låga försäljningspriser”.
- **Frågetabellberäkningar** – I frågeuttryck för tabellberäkningsfält kan du inte filtrera, begränsa eller inkludera ”skillnaden från år till år”.
- **Omge ovanligt långa värden med citationstecken** \- Om du vill analysera långa fältvärden som innehåller radreturer, flikar eller mer än tio ord, ska du omge dem med citationstecken. För att förbättra prestandan indexerar Fråga data inte fält med den längden eller något utöver de första 200 000 unika fältvärdena.

## Andra artiklar i det här avsnittet