---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1750b8daf20d30f027ed1473697643777010dc898985db4f585cf5bad1a4d44c
title: Optimera data för Fråga data
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/ask_data_optimize.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/ask_data_optimize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b56be9d14f4ba992913774ccc233c39d93f0edadee3734e8b64b577d178cc3b
description: Viktiga ändringar för Fråga data och Mätvärden
products:
  - Tableau Server
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Optimera data för Fråga data

**Viktiga ändringar för Fråga data och Mätvärden**

Tableaus funktioner Fråga data och Mätvärden fasades ut Tableau Cloud i februari 2024 och i Tableau Server version 2024.2. Tack vare framsteg inom tekniken för naturligt språk kan vi utveckla ett förbättrat gränssnitt, där det är enklare att ställa frågor om data och hålla koll på förändringar. Mer information finns i blogginlägget [How Tableau AI and Tableau Pulse are reimagining the data experience](https://www.tableau.com/sv-se/blog/tableau-pulse-and-tableau-gpt) (på engelska).

Om du arbetar med och publicerar datakällor kan du dra nytta av några tips som vi har sammanställt för att underlätta användningen av Fråga data. Genom att lägga lite extra tid på den här processen kan du göra dataanalyser tillgängliga för fler personer i organisationen, så att de på egen hand kan få svar på frågor och få djupare insikter.

## Optimera data i Fråga data

I rutan Data till vänster i Fråga data-gränssnittet kan ägare till datakällor lägga till synonymer för fält och utesluta irrelevanta värden.

### Ändra inställningar på lins- eller datakällnivå

När du ändrar inställningar i rutan Data för Fråga data bör du vara uppmärksam på om du gör ändringarna på lins- eller datakällnivå. (Mer information finns i [Skapa linser som riktar in Fråga data mot specifika målgrupper](https://help.tableau.com/current/pro/desktop/sv-se/ask_data_lenses.htm).)

- På datakällnivån ser du den cylinderformade ikonen för datakällor längst upp till vänster i fönstret. På den här nivån tillämpas ändringar som du gör i rutan Data som standard på alla nya linser som skapas.
    
    **Obs!** För extrakt visas två cylindrar.
    
    ![En Superstore-instrumentpanel med datakällsikonen markerad.](/tableau/current/sv-se/server-linux/sv-se/Img/ask_data_edit_data_source.png)
- Om det rör sig om en enskild lins visas citatteckenikonen längst upp till vänster i fönstret. I detta fall tillämpas ändringar som du gör i rutan Data bara på just den här linsen.
    
    ![En Superstore-instrumentpanel med datalinsikonen markerad.](/tableau/current/sv-se/server-linux/sv-se/Img/ask_data_edit_data_lens.png)

### Lägga till synonymer för fältnamn och fältvärden

Eftersom andra kan använda annan terminologi än den som används i din datakälla har ägare av datakällor och Tableau-administratörer möjlighet att [lägga till synonymer för specifika namn och värden för datafält](https://help.tableau.com/current/pro/desktop/sv-se/ask_data_synonyms.htm). De synonymer du anger är tillgängliga i hela organisationen, så att dataanalysen går snabbare och smidigare för alla.

### Utesluta värden för specifika fält från sökresultat

För att göra resultaten i Fråga data mer användbara kan du utelämna värden för specifika fält från indexeringen. Även om Fråga data inte tar med icke-indexerade värden i sökresultatet, visas värdena fortfarande i visualiseringsresultatet då det är relevant. Om du till exempel inte indexerar värden från ett produktfält eftersom de inkluderar onödiga detaljer i sökresultatet, kan Fråga data fortfarande visa värden som till exempel ”iPhone 12” i resulterande datavisualiseringar. Användarna kan även manuellt lägga till icke-indexerade värden i frågor genom att omge dem med citattecken (t.ex. ”Försäljning för produkter som innehåller ’iPhone 12’”).

**Obs!** Den här inställningen på fältnivå ignoreras om [värdeindexeringsinställningen för datakällan](https://help.tableau.com/current/pro/desktop/sv-se/ask_data_enable.htm#Indexing) är inaktiverad. Fältnamn och relaterade synonymer indexeras alltid.

1. Gå till fliken Fråga data för en datakälla eller enskild lins.
2. Hovra över ett fält i datakällan till vänster och klicka på ikonen Redigera fältinformation (pennan).
    
    ![En lista över fält med redigeringsikonen bredvid ett värde.](/tableau/current/sv-se/server-linux/sv-se/Img/ask_data_synonyms.png)
3. Avmarkera Indexera fältvärden.

Klicka på textrutan som visas om du vill indexera om datakällan direkt, eller vänta tills den omindexeras enligt det vanliga indexeringsschemat.

## Optimera datakällor

Genom att optimera den ursprungliga datakällan kan du skapa bästa möjliga upplevelse för användarna av Fråga data.

**Obs!** Fråga data stöder inte flerdimensionella kubdatakällor eller icke-relationella datakällor som Google Analytics, eller datakällor med en virtuell anslutning.

### Optimera indexering för Fråga data

Ägare av datakällor kan optimera systemprestanda genom att ändra hur ofta fältvärden indexeras.

1. Klicka på informationsikonen längst upp på sidan Datakälla:
    
    ![Datakällan Globala indikatorers namn visas med informationsikonen markerad.](/tableau/current/sv-se/server-linux/sv-se/Img/ask_data_datasource_details.png)
2. Klicka på Redigera i avsnittet Fråga data.
3. Välj ett indexeringsalternativ för fältvärden:
    
    - Automatiskt söker efter ändringar en gång per dygn och analyserar datakällan om den är live, om ett av dess extrakt har uppdaterats eller om den har publicerats om. Välj det här alternativet för datakällor som ofta används med Fråga data, så att de är redo innan användarna kör frågor mot dem.
    - Manuellt analyserar bara datakällan om en Tableau Creator utlöser indexeringen manuellt på sidan för datakällan. Välj det här alternativet om datakällan ändras ofta men användarna relativt sällan kör frågor mot den med Fråga data.
        
        Du kan utlösa manuell indexering genom att gå till sidan för datakällan, klicka på symbolen med ett ”i” i en cirkel i rutan Data till vänster och sedan klicka på Återindexera datakälla.
        
        ![Avsnittet Indexerade data som visar datumet och tiden då data senast indexerades och en knapp för att omindexera datakällan.](/tableau/current/sv-se/server-linux/sv-se/Img/ask_data_reindex.png)
    - Inaktiverat analyserar endast fältnamn, inte värden.
4. Klicka på Spara

### Använda dataextrakt för snabbare prestanda

Om du vill öka prestanda och ge stöd för stora datauppsättningar bör du använda Fråga data med publicerade extrakt i stället för livedatakällor. Du hittar mer information i [Skapa ett extrakt](https://help.tableau.com/current/pro/desktop/sv-se/extracting_data.htm).

### Se till att användarna kan komma åt datakällan

För att kunna använda Fråga data måste användarna ha behörighet att ansluta till den enskilda datakällan. Om en datakälla har behörigheter på radnivå gäller behörigheterna även för Fråga data, som varken identifierar skyddade värden eller ger relaterade statistiska rekommendationer.

### Ha i åtanke att vissa datakällfunktioner inte stöds

Fråga data stöder alla Tableaus funktioner för datakällor förutom följande: Om en datakälla innehåller dessa funktioner kan användarna av Fråga data inte köra frågor mot relaterade fält.

- Uppsättningar
- Kombinerade fält
- Parametrar

### Förutse användarnas frågor

Förutse vilken typ av frågor användarna kommer att ställa och optimera datakällan för dessa frågor med hjälp av följande tekniker:

- Rensa och forma data [i Tableau Prep](https://help.tableau.com/current/prep/sv-se/prep_clean.htm) eller ett liknande verktyg.
- [Koppla data](https://help.tableau.com/current/pro/desktop/sv-se/joining_tables.htm) för att ta med alla fält som användarna kan ha frågor om i en tabell, vilket förbättrar prestanda.
- Lägg till [beräknade fält](https://help.tableau.com/current/pro/desktop/sv-se/calculations_calculatedfields.htm) som ger svar på vanliga användarfrågor.
- Skapa [klasser med lämpliga storlekar](https://help.tableau.com/current/pro/desktop/es-es/calculations_bins.htm) för kvantitativa variabler som användarna kan tänkas vilja se som ett histogram eller i någon annan klassbaserad form.

### Förenkla data

För att göra det enklare för både användarna och Fråga data att förstå data bör du förenkla datakällan så mycket som möjligt när du förbereder dina data.

1. Förbättra prestanda genom att ta bort fält som inte behövs.
2. Ge varje fält ett unikt och meningsfullt namn.
    - Om det till exempel finns fem fältnamn som börjar med ”Försäljning …” är det bättre att skilja dem åt så att det blir lättare för Fråga data att tolka termen ”försäljning”.
    - Byt namn på ”Antal poster” till något mer beskrivande. Använd till exempel ”Antal jordbävningar” i en datakälla där varje post representerar en jordbävning.
    - Undvik fältnamn som består av nummer, datum eller booleska värden (”sant” eller ”falskt”).
    - Undvik namn som påminner om analysuttryck som till exempel ”Försäljning under 2015” eller ”Genomsnittligt antal sålda produkter”.
3. Skapa meningsfulla [alias för fältvärden](https://help.tableau.com/current/pro/desktop/sv-se/datafields_fieldproperties_aliases_ex1editing.htm) med termer som används i dagligt tal.

### Ange lämpliga standardinställningar för fält

Se till att standardinställningarna för fält återspeglar innehållet i varje fält så att det blir lättare för Fråga data att analysera data.

- [Ange datatyper](https://help.tableau.com/current/pro/desktop/sv-se/datafields_typesandroles_datatypes.htm) för text, tid, datum, geografiska platser och andra värden.
- [Tilldela rätt dataroll](https://help.tableau.com/current/pro/desktop/sv-se/datafields_typesandroles.htm): dimension eller mätvärde, kontinuerlig eller diskret.
- [Tilldela lämpliga standardinställningar](https://help.tableau.com/current/pro/desktop/sv-se/datafields_fieldproperties.htm) för varje mätvärde i Tableau Desktop som till exempel färg, sorteringsordning, nummerformat (procent, valuta o.s.v.) och aggregeringsfunktion. Till exempel kan SUM passa bra för ”Försäljning”, men AVERAGE kan vara en bättre standardinställning för ”Testresultat”.
    
    **Tips:** Det är en bra idé att lägga till en standardkommentar för varje fält eftersom dessa kommentarer visas som beskrivningar när användarna hovrar över fält i Fråga data.

### Skapa hierarkier för fält med geografiska och kategoriska data

För tidsdata skapar Tableau automatiskt hierarkier, som gör att användarna snabbt kan gå uppåt och nedåt i visualiseringar (t.ex. från dag till vecka och sedan till månad). För geografiska och kategoriska data rekommenderar vi dock att du [skapar anpassade hierarkier](https://help.tableau.com/current/pro/desktop/sv-se/qs_hierarchies.htm), som gör det lättare för Fråga data att skapa visualiseringar som speglar relationerna mellan fält. Tänk på att Fråga data inte visar hierarkierna i rutan Data.

Fråga data indexerar inte hierarkinamn, utan endast namn på fält inuti hierarkier. Om du till exempel har en geografisk hierarki med namnet ”Plats” som innehåller fälten ”Land” och ”Ort” så behöver användarna ange ”Land” och ”Ort” i sina frågor i Fråga data.