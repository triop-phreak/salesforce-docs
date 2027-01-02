---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9aa1a585fa146a6cd5f3778ff5686fa9ebeddea81359b2b025f872a1dfe5504a
title: Koppla dina data
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/joining_tables.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/joining_tables.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d052e4a40c547be6ce06b082818c0095a3f46407fa171fcc4df060ef892d73e8
description: Join data from multiple tables or data sources, including join types and clauses.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Koppla dina data

Det är ofta nödvändigt att kombinera data från flera platser – olika tabeller eller till och med datakällor – för att utföra en önskad analys. Beroende på datastrukturen och analysbehoven finns det flera olika sätt att kombinera tabellerna. Om du vill veta mer om olika sätt att sammanföra datauppsättningar kan du titta på utbildningsvideon [Kombinera data i Tableau Desktop](https://www.tableau.com/sv-se/learn/tutorials/on-demand/combining-data-tableau-desktop?playlist=509089) (4 minuter, på engelska).

## Relationer vs kopplingar

Standardmetoden i Tableau Desktop är att använda relationer. Relationer bevarar de ursprungliga tabellernas LOD (detaljnivå) när information kombineras. Relationer gör det även möjligt för kontextbaserade kopplingar att utföras blad för blad, vilket gör varje datakälla mer flexibel. Relationer är den rekommenderade metoden för att kombinera data i de flesta fall. Se [Skillnaden mellan relationer och kopplingar](https://help.tableau.com/current/pro/desktop/sv-se/datasource_relationships_learnmorepage.htm) för mer information.

Det finns dock tillfällen då en koppling måste upprättas direkt, antingen för kontroll eller för fördelarna med en koppling jämfört med en relation, såsom avsiktlig filtrering eller duplicering.

**Obs!** Relationer använder så småningom kopplingar (bakom kulisserna). Till exempel producera en relation mellan datakällor en korsdatabaskoppling när visualiseringen använder fält från tabeller i olika datakällor. Som sådan kan [Förbättra prestanda för korsdatabaskopplingar](https://help.tableau.com/current/pro/desktop/sv-se/joins_xbd_perf.htm) vara relevant.

## Vanliga problem

- För att se, redigera eller skapa kopplingar måste du öppna en logisk tabell på relationsarbetsytan – det område du ser när en datakälla först öppnas eller skapas – och komma åt funktionen koppla arbetsyta.
- **Det går inte att koppla publicerade Tableau-datakällor.** Använd relationer om du vill kombinera publicerade datakällor.
- När tabeller kopplas måste fälten som kopplas vara av samma datatyp. Om du ändrar datatypen efter att tabellerna har kopplats avbryts kopplingen.
- Fält som används i kopplingssatsen kan inte tas bort utan att avbryta kopplingen. Använd Tableau Prep Builder istället för Tableau Desktop för att koppla data och få möjlighet att rensa upp duplicerade fält

> [!TIP]
> 
> **Tips**: Det går att skapa kopplingar och utföra grundläggande dataformning i Tableau Desktop, men Tableau Prep Builder är konstruerat för dataförberedelse. Överväg att använda [Tableau Prep Builder](https://help.tableau.com/current/prep/sv-se/prep_combine.htm#join-your-data) om du behöver göra flera kopplingar, rensa fältnamn, ändra datatyper, utföra flera pivoter eller andra typer av involverade dataförberedelser.

## Skapa en koppling

1. Anslut till den, eller de, relevanta datakällorna för att skapa en koppling. Se [Ansluta till dina data](https://help.tableau.com/current/pro/desktop/sv-se/basicconnectoverview.htm).
    
    Dessa kan finnas i samma datakälla (såsom tabeller i en databas eller blad i ett Excel-kalkylblad) eller olika datakällor (detta kallas för en korsdatabaskoppling). Om du kombinerade tabeller med en korsdatabaskoppling färglägger Tableau tabellerna på arbetsytan och kolumnerna i datarutnätet för att visa vilken anslutning datan kommer ifrån.
    
    **Obs!** Alla datakällor har inte stöd för korsdatabaskopplingar, inklusive publicerade Tableau-datakällor. För att kombinera publicerade datakällor kan de ursprungliga datakällorna redigeras så att de innehåller kopplingen. Alternativt kan du använda en datakombination.
2. Dra den första tabellen till arbetsytan.
    
    ![En datamodell med en tabell.](/tableau/current/sv-se/pro/desktop/sv-se/Img/data_model_single_tablewjoin1.gif)
    
    Observera att om du drar ut en sekundär tabell vid denna tidpunkt bildas en relation.
3. Välj Öppna från menyn eller dubbelklicka på den första tabellen för att öppna den kopplade arbetsytan (fysiskt lager).
    
    ![Expandera tabellen för att visa alternativ.](/tableau/current/sv-se/pro/desktop/sv-se/Img/data_model_single_tablewjoin2.gif)
    
    Att dubbelklicka på en tabell på relationsarbetsytan öppnar den kopplade arbetsytan
4. Dubbelklicka eller dra en sekundär tabell till den kopplade arbetsytan.
    
    ![En datamodell med två kopplingar.](/tableau/current/sv-se/pro/desktop/sv-se/Img/data_model_single_tablewjoin3.gif)
    
    Om din nästa tabell helt och hållet kommer från en annan datakälla ska du klicka på knappen Lägg till under Anslutningar, i den vänstra rutan, (![Ikonen för att lägga till datakälla.](/tableau/current/sv-se/pro/desktop/sv-se/Img/add_web_datasource.png) i webbredigering) för att lägga till en ny anslutning till Tableau-datakällan. Dra önskad tabell till den kopplade arbetsytan med anslutningen vald.
5. Klicka på kopplingsikonen för att konfigurera kopplingen. Lägg till en eller flera kopplingssatser genom att välja ett fält från en av de tillgängliga tabellerna som används i datakällan. Välj sedan en kopplingsoperator och ett fält från den tillagda tabellen.
    
    ![Redigera en datakoppling.](/tableau/current/sv-se/pro/desktop/sv-se/Img/data_model_single_tablewjoin4.gif)
    
    **Obs!** Du kan ta bort en oönskad kopplingssats genom att klicka på ”x” som visas när du hovrar muspekaren över den högra sidan av kopplingssatsen.
6. Stäng dialogrutan koppling och kopplingsarbetsytan när du är klar.

[Koppla dina data](#results) när du har skapat en koppling. Se [Koppla dina data](#troubleshoot) för att felsöka kopplingen.

## Anatomin hos en koppling

Kopplingar definieras av deras typ såväl som kopplingssatsen.

### Typer av kopplingar

Generellt finns det fyra typer av kopplingar som kan användas i Tableau: inre, vänster, höger och helt yttre. Om du inte är säker på vilken typ av koppling som ska användas för att kombinera data från flera tabeller bör du använda relationer.

<table class="table--plain"><colgroup><col style="width: 10%;"><col></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Typ av koppling</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Resultat</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Inre</p><p><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/join_type_inner.png" alt="Ikonen för en inre koppling."></p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>När du använder en inre koppling för att kombinera tabeller resulterar det i en tabell som innehåller värden som har matchningar i båda tabellerna.</p><p>När ett värde inte matchar båda tabellerna tas det bort helt.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Vänster</p><p><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/join_type_left.png" alt="Ikonen för en vänsterkoppling."></p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>När du använder en vänster koppling för att kombinera tabeller resulterar det i en tabell som innehåller alla värden från den vänstra tabellen och motsvarande matchningar från den högra tabellen.</p><p>När ett värde i den vänstra tabellen inte har en motsvarande matchning i den högra tabellen ser du ett null-värde i datarutnätet.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Höger</p><p><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/join_type_right.png" alt="Ikonen för en högeranslutning."></p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>När du använder en höger koppling för att kombinera tabeller resulterar det i en tabell som innehåller alla värden från den högra tabellen och motsvarande matchningar från den vänstra tabellen.</p><p>När ett värde i den högra tabellen inte har en motsvarande matchning i den vänstra tabellen ser du ett null-värde i datarutnätet.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Helt yttre</p><p><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/join_type_fullouter.png" alt="Ikonen för en fullständig yttre koppling."></p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>När du använder en helt yttre koppling för att kombinera tabeller resulterar det i en tabell som innehåller alla värden från båda tabellerna.</p><p>När ett värde från endera tabell inte har en motsvarande matchning i den andra tabellen ser du ett null-värde i datarutnätet.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><i>Förena</i><p><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/join_type_union.png" alt="Ikonen för en förening."></p></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Även om en förening inte är en typ av koppling, är en förening en annan metod för att kombinera två eller flera tabeller genom att bifoga rader med data från en tabell till en annan. I bästa fall har tabellerna som du förenas samma antal fält, och de fälten har matchande namn och datatyper. Se <a href="https://help.tableau.com/current/pro/desktop/sv-se/union.htm" class="xref">Förena dina data</a> för mer information om förening.</p></td></tr></tbody></table>

Alla databaser har inte stöd för alla typer av kopplingar. Om ett alternativ inte är tillgängligt i dialogrutan koppling beror det troligen på en begränsning i datakällan.

### Kopplingssatser

En koppling utförs genom att ställa in en eller flera kopplingssatser. Kopplingssatsen informerar Tableau vilka fält som delas mellan tabellerna och hur de matchar motsvarande rader. Till exempel är rader med samma ID justerade i resultattabellen.

Kopplingssatser använder oftast likhetsoperatorn (=) som matchar rader med samma värden. Det är även möjligt att utföra non-equi-kopplingar såsom mindre än (<) och inte lika (<>).

En koppling kan även ha flera olika kopplingssatser. Om till exempel förnamn och efternamn lagras i separata kolumner kan det vara fördelaktigt att koppla endast om ”Förnamn = Förnamn” och ”Efternamn = Efternamn”. Båda villkoren måste vara sanna för att raderna ska kopplas. Om målet var att returnera resultat där efternamnet delas medan förnamnet inte delas, kan kopplingssatserna alternativt vara ”Förnamn <> Förnamn” och ”Efternamn = Efternamn”.

Kopplingssatser kan även innehålla beräkningar. Kopplingssatsen kan till exempel vara sammanlänkningen av namnfälten ”\[Förnamn\] + \[Efternamn\] = \[Förnamn\] + \[Efternamn\]”. Observera att inte alla kopplingar med datakällor har stöd för beräkningar i kopplingssatser.

### Om null-värden i kopplingsnycklar

Generellt utförs kopplingar på databasnivå. Om fälten som används för att koppla tabeller innehåller null-värden returnerar de flesta databaser data utan raderna som innehåller dem. För vissa datakällor med en enkel koppling tillhandahåller dock Tableau ytterligare ett alternativ som låter dig koppla fält som innehåller null-värden med andra fält som innehåller null-värden.

Välj Data > Koppla null-värden till null-värden efter att du har ställt in din datakälla på sidan Datakälla.

Om alternativet är gråtonat är det inte tillgängligt för din datakälla. Observera att om du lägger till en sekundär koppling till en datakälla som använder det här alternativet återgår den till standardbeteendet som exkluderar rader med null-värden.

## Korsdatabaskopplingar

Tableau tillåter kopplingar från tabeller i olika datakällor. Detta om än med vissa begränsningar från databassidan där plattformar är kompatibla. Korsdatabaskopplingar kräver en datakälla med flera anslutningar – det innebär att du måste skapa en ny _anslutning_ till varje databas innan du kopplar tabellerna.

1. Använd alternativet Lägg till i rutan Data, efter att du har anslutit till den första datakällan,för att lägga till ytterligare en anslutning.
    
    ![Knappen för att lägga till en anslutning på datakällans sida.](/tableau/current/sv-se/pro/desktop/sv-se/Img/add_connection.png)
    
    **Obs!** Om anslutaren du vill ha inte är tillgänglig från listan Anslut när du försöker lägga till en sekundär anslutning, stöds inte korsdatabaskopplingar för kombinationen av källor som du vill koppla. Detta inkluderar anslutningar till kubdata (t.ex. Microsoft Analysis Services), de flesta extrakt-data (t.ex. Google Analytics och OData) och publicerade Tableau Server-datakällor.
2. Detta skapar en sekundär anslutning snarare än en helt annan datakälla. Du kan växla mellan de två (eller flera) anslutningarna medan du befinner dig på fliken datakälla.
    
    ![Flera anslutningar i rutan Data.](/tableau/current/sv-se/pro/desktop/sv-se/Img/multiple_connections.png)
3. När du går över till ett arbetsblad och börjar analysera fungerar datakällan som en enda kombinerad datakälla. Detta skiljer sig från två oberoende datakällor som kan växlas mellan på ett arbetsblad.
    
    ![Rutan Data med två datakällor.](/tableau/current/sv-se/pro/desktop/sv-se/Img/multiple_datasources.png)
    
    Datakällan **Book+** innehåller två anslutningar med en korsdatabaskoppling. Den fungerar som en enda datakälla. Datakällan **Movie adaptations** är en oberoende datakälla.

**Obs!** Att koppla tabeller från samma databas ger vanligtvis bättre prestanda. Detta beror på att det går fortare att söka efter data som lagras i samma databas och utnyttjar databasens inbyggda funktion för att utföra kopplingen. Se [Förbättra prestanda för korsdatabaskopplingar](https://help.tableau.com/current/pro/desktop/sv-se/joins_xbd_perf.htm) för mer information om prestanda för korsdatabaskopplingar.

## Andra artiklar i det här avsnittet