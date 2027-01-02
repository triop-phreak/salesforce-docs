---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 96f38592ef05cdb3c2cedcd8f34138d67dd20a15cdb426b71205d7c6b99d5392
title: Förbättra prestanda för korsdatabaskopplingar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/joins_xbd_perf.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/joins_xbd_perf.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2b4eeac446a6e12c675a969b1bd7e568ed976c94c8f7d05208f5f067a5fc057a
description: Improve performance for cross-database joins between databases and files.
---
[Hoppa till huvudinnehåll](#main-content)

# Förbättra prestanda för korsdatabaskopplingar

> [!IMPORTANT]
> 
> **Viktigt:** Med den här funktionen flyttas data tillfälligt utanför Tableau.Kontrollera att databasen du är ansluten till kommer från en tillförlitlig källa.

När du sammankopplar data mellan en enskild databas och en enskild fil kan Tableau förbättra prestandan genom att välja att utföra kopplingen med databasen istället för Hyper.Denna standardinställning gör att Tableau kan välja den snabbaste metoden (Hyper eller den anslutna databasen).Om Tableau använder den anslutna databasen flyttas data från filanslutningen till tillfälliga tabeller i databasen och kopplingen sker där.

### Funktionsvillkor

Alternativet att använda den anslutna databasen för kopplingen är endast tillgängligt om följande villkor är uppfyllda:

- Datakällan består av en eller flera filbaserade anslutningar och en enkel SQL-baserad anslutning.
- Filerna som ska sammankopplas måste vara en av följande filtyper: Microsoft Excel, PDF eller Text (.csv, .txt, .tsv eller .tab).
- Den anslutna databasen är någon av följande:
    - Microsoft SQL Server
    - Oracle
    - PostgreSQL
    - Vertica
    - Teradata
- I **webbredigering**: Alternativet Låt användare använda webbredigering har aktiverats.

## Ändra det föredragna alternativet för korsdatabaskopplingar

1. Ansluta till den första datakällan.
    - I **Tableau Desktop**: På startsidan, under Anslut, ansluter du till en filtyp eller databastyp som stöds.Det här steget skapar den första anslutningen i Tableau-datakällan.
    - I **webbredigering**: Från sidan Hem eller Utforska klickar du på Skapa\> Arbetsbok för att starta en ny arbetsbok och ansluter sedan till dina data.Det här steget skapar den första anslutningen i Tableau-datakällan.
2. Välj den fil eller databas som du vill ansluta till och dubbelklicka på eller dra en tabell till arbetsytan.
    
    ![Lägg till en tabell i en koppling.](/tableau/current/sv-se/pro/desktop/sv-se/Img/joins_addtable.gif)
3. I rutan till vänster, under Anslutningar, klickar du på knappen Lägg till (![Ikonen för att lägga till datakälla.](/tableau/current/sv-se/pro/desktop/sv-se/Img/add_web_datasource.png) i webbredigering) för att lägga till din andra anslutning till Tableau-datakällan.
    
    ![Menyn Lägg till en anslutning.](/tableau/current/sv-se/pro/desktop/sv-se/Img/cross_database_join4.png)
    
    Alternativet Korsdatabaskoppling visas.
    
    ![Knappen Redigera för att komma åt inställningen Korsdatabaskopplingar.](/tableau/current/sv-se/pro/desktop/sv-se/Img/cross_database_join.png)
    
    **Obs!** Om det här alternativet inte syns ska du kontrollera att endast datakällor som stöds används och att du har minst två datakällor (en databas och en eller flera filer av typer som stöds).
4. Du ändrar metoden för hur Tableau utför kopplingen genom att klicka på Redigera bredvid alternativet Korsdatabaskoppling.
5. Välj ett av följande alternativ i dialogrutan Korsdatabaskoppling och klicka sedan på OK:
    
    - Utför alltid kopplingar i databasen.Det här alternativet tvingar Tableau att använda livedatabasen för att utföra kopplingen.
    - Låt Tableau bestämma var kopplingen görs.Det här alternativet är standardalternativet och gör att Tableau kan välja den snabbaste metoden för att utföra kopplingen, antingen med Hyper eller med den databas som du är ansluten till.
        
        ![Inställningen Korsdatabaskoppling med alternativ för att använda Tableau eller befintliga databaser eller att endast använda Tableau.](/tableau/current/sv-se/pro/desktop/sv-se/Img/cross_database_join2.png)
    
    Alternativet Korsdatabaskopplingar på panelen Flera anslutningar uppdateras för att återspegla ditt val.
    
    ![Knappen Redigera för att komma åt inställningen Korsdatabaskopplingar.](/tableau/current/sv-se/pro/desktop/sv-se/Img/cross_database_join3.png)
    
    > [!IMPORTANT]
    > 
    > **Viktigt:** Om du väljer Låt Tableau bestämma var kopplingen görs väljer Tableau den snabbaste metoden för att utföra kopplingen.Det här beteendet fastställs på förhand av en uppsättning kriterier, däribland kopplingstyper.Tableau väljer till exempel alltid Hyper för andra kopplingar än inre kopplingar.
    
    Om Tableau använder Hyper för att utföra kopplingen sker den här processen i bakgrunden och ingen indikator visas för att identifiera var kopplingen utfördes.
6. Lägg till en eller flera kopplingssatser genom att välja ett fält från en datakälla, en kopplingsoperand och ett fält fån den tillagda tabellen.Inspektera kopplingssatsen för att säkerställa att den återspeglar hur du vill ansluta tabellerna.

## Om arbete med datakällor med flera anslutningar

Att arbeta med datakällor med flera anslutningar är precis som att arbeta med vilken annan datakälla som helst, med några undantag, som diskuteras i det här avsnittet.

### Förena data från en anslutning

För att förena data måste du använda texttabeller eller Excel-tabeller från samma anslutning.Det går alltså inte att förena tabeller från olika databaser.I Tableau Desktop kan tabeller förenas över olika Excel-arbetsböcker och -filer i olika kataloger.Mer information finns i [Förena tabeller med jokerteckensökning (Tableau Desktop)](https://help.tableau.com/current/pro/desktop/sv-se/union.htm#union_wildcard).

Om du behöver förena data från olika databaser använder du [Tableau Prep](https://www.tableau.com/sv-se/support/releases/prep).

### Sortering

Sortering följer reglerna för en databas som bestämmer hur strängvärden ska jämföras och sorteras.Vanligtvis hanteras sorteringen av databasen.När du arbetar med korsdatabaskopplingar kan du dock koppla kolumner som har olika sortering.

Anta till exempel att din korsdatabaskoppling använde en kopplingsnyckel som består av en skiftlägeskänslig kolumn från SQL Server och en skiftlägesokänslig kolumn från Oracle.I sådana här fall kartlägger Tableau vissa sorteringar till andra för att minimera feltolkning av värden.

Följande regler används i korsdatabaskopplingar:

- Om en kolumn använder sorteringstandarder för ICU (International Components for Unicode) använder Tableau sorteringen för den andra kolumnen.
- Om alla kolumner använder sorteringstandarder för ICU använder Tableau sorteringen för kolumnen i vänster tabell.
- Om inga kolumner använder sorteringsstandarder för ICU använder Tableau en binär sortering.En binär sortering innebär att platsen för databasen och datatypen för kolumnerna bestämmer hur strängvärden ska jämföras och sorteras.

#### Behåll skiftlägeskänslighet för Excel-data

Om data ska förbli skiftlägeskänsliga när en koppling utförs kan du aktivera alternativet Behåll skiftläge för tecken (Excel) i menyn Data.

![En Tableau-arbetsbok är öppen och menyn Data är expanderad.Alternativet Behåll skiftläge för tecken (Excel) är markerat i menyn Data.](/tableau/current/sv-se/pro/desktop/sv-se/Img/Excel_character_case.png)

När det här alternativet är valt bibehåller Tableau skiftläget och identifierar unika värden med olika skiftlägen istället för att kombinera dem. Detta ger upphov till olika antal rader.

Ett bra exempel är ett arbetsblad med ”Hus” och ett annat med ”hus” och ”HUS”.Som standard ignorerar Tableau skiftläget och betraktar alla tre varianterna av ”hus” som samma.Med alternativet Bevara skiftläge för tecken (Excel) aktiverat bevarar Tableau skillnader i skiftläge när tabeller kopplas.”Hus”, ”hus” och ”HUS” bearbetas som olika värden.

**Obs!** Det här alternativet är tillgängligt för alla språk som stöds av Tableau och är inte beroende av operativsystemets språkzon.Det här alternativet är endast tillgängligt för Microsoft Excel-datakällor.

### Beräkningar och datakällor med flera anslutningar

Endast en delmängd beräkningar kan användas i en datakälla med flera anslutningar.

- **I Tableau Desktop**: Du kan använda en specifik beräkning om den både:

- stöds av alla anslutningar i datakällan med flera anslutningar och
- stöds av Tableau-extrakt.

- **I webbredigering (Tableau Cloud och Tableau Server):** Du kan använda en specifik beräkning om den stöds av alla anslutningar i datakällan med flera anslutningar.

### Lagrade procedurer

Lagrade procedurer är inte tillgängliga för datakällor med flera anslutningar.

### Pivotera data från en anslutning

För att pivotera data måste du använda textkolumner eller Excel-kolumner från samma anslutning.Med andra ord kan du inte inkludera kolumner från olika databaser i en pivot.

### Göra extraktfiler till den första anslutningen (endast Tableau Desktop)

När du ansluter till extraktfiler i en datakälla med flera anslutningar ska du kontrollera att anslutningen till extraktfilen (.hyper) är den första anslutningen.Detta bevarar alla eventuella anpassningar som är del av extraktet, inklusive ändringar av standardegenskaper, beräknade fält, grupper och alias osv.

**Obs!** Om du behöver ansluta till flera extraktfiler i datakällan med flera anslutningar bevaras endast anpassningarna i extraktet i den första anslutningen.

### Extrakt av datakällor med flera anslutningar som innehåller anslutningar till filbaserade data (endast Tableau Desktop)

Om du publicerar ett extrakt av en datakälla med flera anslutningar med filbaserade data såsom Excel, kopieras filbaserade data som en del av datakällan när du väljer alternativet Inkludera externa filer.I det här fallet kan en kopia av filbaserade data laddas ner och dess innehåll kan öppnas av andra användare. Om det finns känslig information i de filbaserade data som avsiktligt har uteslutit från extraktet ska du _inte_ välja **Inkludera externa filer** när datakällan publiceras.

![Dialogrutan Publicera datakälla till Tableau Server med alternativet Inkludera externa filer markerat.](/tableau/current/sv-se/pro/desktop/sv-se/Img/join_multiconnection_include_external_files.png)

Mer information om publicering av datakällor finns i [Publicera en datakälla](https://help.tableau.com/current/pro/desktop/sv-se/publish_datasources.htm).

## Om frågor och korsdatabaskopplingar

För varje anslutning skickar Tableau separata frågor till databasen i kopplingen.Resultaten lagras i en tillfällig tabell, i form av en extraktfil.

> [!IMPORTANT]
> 
> **Viktig**: Korsdatabaskopplingar kan flytta data mellan databaser.Se till att databaserna som kopplas samman är betrodda källor.

Anta till exempel att du skapar anslutningar till två tabeller, dbo.listings och reviews$.Dessa tabeller lagras i två olika databaser, SQL Server och Excel.Tableau frågar databasen i varje anslutning separat.Databasen hanterar frågan och tillämpas anpassningar, såsom filter och beräkningar, och Tableau lagrar resultaten för varje anslutning i en tillfällig tabell.I det här exemplet är FQ\_Temp\_1 den tillfälliga tabellen för anslutningen till SQL Server och FQ\_Temp\_2 den tillfälliga tabellen för anslutningen till Excel.

<table><tbody><tr><td><p style="text-align: left;"><b>SQL Server-tabell</b></p><p style="text-align: left;"><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/join_query_temp1.png" alt="En SELECT-sats som frågar listtabellen från dbo-databasen."></p></td><td><p><b>Excel-tabell</b></p><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/join_query_temp2.png" alt="Ett dataflödesdiagram som visar processen att göra val i granskningstabellen."></td></tr></tbody></table>

När en korsdatabaskoppling utförs kopplas de tillfälliga tabellerna ihop av Tableau Desktop.Dessa tillfälliga tabeller är nödvändiga för att Tableau ska kunna utföra korsdatabaskopplingar.

När tabellerna har kopplats ihop tillämpas filtret Top N för att begränsa antalet värden som visas i datarutnätet till de första 1 000 raderna.Det här filtret tillämpas för att bibehålla svarstiden hos datarutnätet och den övergripande prestandan hos sidan Datakälla.

**Kopplade tabeller**

![Ett dataflödesdiagram som visar sekvensen av en koppling, följt av en topn och därefter ett val.](/tableau/current/sv-se/pro/desktop/sv-se/Img/join_query_join.png)