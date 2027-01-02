---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 10b5fdf76012aa2f323bec21b87941e4a7d3feb6ea13e59da3bbd0f6a1e2af39
title: Filtrera data från din datakälla
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/filtering_datasource.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/filtering_datasource.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 257eb1217eed4a09089d271a79c3bc1cf491226b9fa6636e8f634b834ed0b01d
description: Create data source filters to reduce data and restrict what users can see.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Filtrera data från datakällor

Du kan skapa filter på en datakälla och på så sätt minska mängden data i datakällan.

Filter för datakällor kan vara användbara för att begränsa vilka data användare kan se när du publicerar en arbetsbok eller datakälla. När du publicerar en datakälla i Tableau Cloud eller Tableau Server flyttas datakällan och eventuella relevanta filer eller extrakt till Cloud- eller Server-platsen. Genom att publicera en datakälla kan du ange behörigheter för datan, till exempel vem som kan se dem, ansluta till dem, ladda ner dem eller använda dem för att skapa analyser.

Användare som skapar analyser från den publicerade datakällan kan inte se eller ändra några datakällsfilter som användes för att bygga den publicerade datakällan, men alla data de frågar efter kommer att ha de här filtren tillämpade. Det här är ett bra sätt att erbjuda en begränsad delmängd av dina data, till exempel genom att filtrera dimensioner för specifika användare och grupper eller genom att definiera filter för datakällor baserat på ett fast eller relativt datumintervall. Det är ofta användbart för datasäkerhet och låter dig hantera dataprestanda. För system som är starkt beroende av uppdelningar eller indexering kan filter för datakällor ge omfattande kontroll över prestandan för frågor som utfärdas av Tableau.

## Typer av datakällsfilter

### Filter för datakällor

Det finns två typer av datakällsfilter, övergripande filter och filter per tabell.

Med hjälp av inställningen **Omfattning** kan du styra hur brett filtret tillämpas:

- **<Table> och alla relaterade tabeller** skapar ett övergripande filter. Filtret tillämpas på tabellen där det skapas och filtreringen tillämpas på alla relaterade tabeller.
    - Innan 2025.1 var detta standard. Beteendet att filtrera alla relaterade data behålls.
    - Resultatet blev att filtret tillämpades på [hela trädet med relaterade tabeller](https://help.tableau.com/current/pro/desktop/sv-se/datasource_mfr_multiple_base_tables.htm).
- **<Table>** skapade ett filter per tabell. Filtret tillämpas endast på tabellen där det skapades, vilket påminner om att filtrera tabellen innan den ansluts till resten av tabellerna i datakällan.
    - Detta kallas även för ett logiskt tabellfilter.
    - Om datakällsfiltrets omfattning ställs in till en logisk tabell ersätter det behovet av att använda anpassad SQL för att begränsa ett filter till en tabell.

### Extraktfilter

Ett extra filter kan ställas in för datakällor som är [extraherade, och inte livedatakällor](https://help.tableau.com/current/pro/desktop/sv-se/extracting_data.htm). Extraktfilter begränsar vilka data som hämtas in i extraktet. Huruvida ett extraktfilter tillämpas per tabell eller övergripande beror på datamodellens struktur.

- Om datakällan innehåller en enskild bastabell är extraktfilter övergripande. Det är det historiska beteendet för extraktfilter.
- Om datamodellen innehåller [flera bastabeller och använder relationer med flera fakta](https://help.tableau.com/current/pro/desktop/sv-se/datasource_mfr_multiple_base_tables.htm) tillämpas extraktfilter endast på en enskild tabell som logiska tabellfilter. Det här är standardinställningen för relationer med flera fakta.

Om du skapar ett extrakt från en datakälla som redan har datakällsfilter på plats rekommenderas de befintliga filtren automatiskt som extraktfilter och visas i dialogrutan Extrakt. De rekommenderade filtren behöver inte ingå i listan över extraktfilter och kan tas bort utan att det påverkar den befintliga uppsättningen datakällsfilter.

## Skapa ett filter för datakällor

1. Lägg till filtret:
    
    1. Välj Lägg till i avsnittet Filter högst upp till höger på sidan Datakälla.
        
        ![Kontext för länken Lägg till filter på sidan Datakälla.](/tableau/current/sv-se/public/desktop/sv-se/Img/filter_datasource1.png)
    2. Från redigeringsmiljön: Högerklicka (Ctrl-klicka på en Mac) på datakällan högst upp i rutan Data för att öppna dess snabbmeny och välj sedan Redigera filter för datakällor ....
    
    Dialogrutan Redigera filter för datakällor, som listar alla befintliga filter, visas oavsett om du börjar från sidan Datakälla eller från ett arbetsblad.
2. Välj Lägg till för att öppna dialogrutan Lägg till filter, som listar alla fält i datakällan kapslade i sina logiska tabeller.
3. Välj ett fält som ska filtreras och ange sedan hur fältet ska filtreras, precis som för ett fält på hyllan Filter, och välj OK.
4. Ställ in omfattningen:
    
    1. _Tabellnamn_ för att endast filtrera den aktiva tabellen. Den här omfattningen gör filtret till ett logiskt tabellfilter som inte påverkar hela datakällan.
    2. _Tabellnamn och relaterade tabeller_ för att filtrera den aktiva tabellen och alla tabeller som den är relaterad till. Det här är samma övergripande filterbeteende som i tidigare versioner.
    
    ![Dialogrutan Redigera filter för datakällor, som visar omfattningsalternativ i en listruta.](/tableau/current/sv-se/public/desktop/sv-se/Img/data_source_filter_logicaltable_scope.png)

Upprepa proceduren för att lägga till ytterligare ett datakällsfilter.

I vissa situationer kan det finnas ett filter som inte kan begränsas till ett enskilt logiskt tabellfilter. Det kan inträffa när filtret skapas utifrån ett beräknat fält som refererar till fält från flera olika tabeller eller om filtret refererar till ett fält från en annan tabell. Filtrering under de förhållandena måste ske för tabellen och relaterade tabeller, och kan inte begränsas till en enskild logisk tabell.

### Globala filter och filter för datakällor

När du skapar ett filter för datakällor visas alla globala filter som använder den datakällan automatiskt i dialogrutan Redigera filter för datakällor.

I Tableau Desktop kan du höja upp ett globalt filter till ett filter för datakällor. Klicka på OK för att höja upp det globala filtret till ett filter för datakällor.

![Dialogrutan Redigera filter för datakällor.](/tableau/current/sv-se/public/desktop/sv-se/Img/global_filter_dsfilter_autopromote.png)

Om du höjer upp ett globalt filter till ett filter för datakällor i Tableau Desktop blir det globala filtret inte längre synligt i arbetsblad i arbetsboken (eftersom det blir ett filter för datakällor).

**Viktigt:** Tänk på att du inte behöver välja ett globalt filter i dialogrutan Redigera filter för datakällor för att höja upp filtret. När du klickar på OK höjs alla globala filter i listan upp.  
  
Om du vill förhindra att ett globalt filter höjs upp till ett filter för datakällor, väljer du det globala filtret i dialogrutan Redigera filter för datakällor och klickar sedan på Ta bort.  
  
![En dialogruta med alternativ för att lägga till, redigera eller ta bort filter.](/tableau/current/sv-se/public/desktop/sv-se/Img/global_filter_dspromotion.png)