---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d59891060f71c42acdd22f1c9965c1c00bc49ce384cbd47656ec47307a3b0f76
title: Aggregera, koppla eller förena data
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/prep/prep_combine.md
canonical_url: https://help.tableau.com/current/prep/sv-se/prep_combine.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f01066dc194cec77bdf8a19c06284eb95c4e1fbc855865e5369ad01b3d28b638
description: Aggregate, join, or union data in Tableau Prep to combine for analysis.
---
[Hoppa till huvudinnehåll](#main-content)

# Aggregera, koppla eller förena data

Gruppera eller kombinera dina data för analys genom att aggregera, koppla eller förena dem.

**Obs!** Innehållet i det här avsnittet gäller alla plattformar, såvida inget annat uttryckligen anges. Mer information om hur du redigerar flöden på webben finns i **Tableau Prep på webben** i hjälpen för [Tableau Server](https://help.tableau.com/current/server/sv-se/prep_web_auth.htm) och [Tableau Cloud](https://help.tableau.com/current/online/sv-se/prep_web_auth.htm).

## Aggregera och gruppera värden

Ibland behöver du ändra detaljnivån för en del data, antingen för att minska mängden data som genereras från flödet, eller för att anpassa data till andra data som du kanske vill koppla eller förena. Till exempel kanske du vill aggregera försäljningsinformation baserat på kund innan du kopplar en försäljningstabell med en kundtabell.

Om du behöver ändra detaljnivån för data ska du använda alternativet Aggregera för att skapa ett steg för att gruppera och aggregera data. Huruvida data aggregeras eller grupperas beror på datatypen (sträng, numeriskt värde eller datum).

1. Klicka på plustecknet (![En knapp med ett plustecken.](/tableau/current/sv-se/prep/sv-se/Img/prep_addicon.png)) i rutan Flöde och välj Aggregera. Ett nytt aggregeringssteg visas i rutan Flöde och rutan Profil uppdateras med aggregerings- och grupprofilen.
2. Dra fält från den vänstra rutan till rutan Grupperade fält (fälten som utgör raden) eller till rutan Aggregerade fält (data som ska aggregeras och presenteras på nivån för de grupperade fälten).
    
    Du kan också:
    
    - Dra och släppa fält mellan de två rutorna.
    - Söka efter fält i listan och bara välja de fält som du vill lägga till i aggregeringen.
    - Dubbelklicka på ett fält för att lägga till det i den vänstra eller högra rutan.
    - Ändra funktionen för ett fält så att det automatiskt läggs till i rätt ruta.
    - Tillämpa eller ta bort flera fält samtidigt med kommandot Lägg till alla eller Ta bort alla.
    - Tillämpa vissa rensningsåtgärder på fält. Mer information om vilka rensningsåtgärder som är tillgängliga finns i [Om rensningsåtgärder](https://help.tableau.com/current/prep/sv-se/prep_clean.htm#Edit).
    
    Följande exempel visar den aggregerade summan av vinst och kvantitet samt genomsnittlig rabatt per region och försäljningsår.
    
    ![Ett exempel på ett aggregeringssteg i ett Tableau Prep-flöde som visar den aggregerade summan av vinst och antal samt genomsnittlig rabatt per region och försäljningsår.](/tableau/current/sv-se/prep/sv-se/Img/prep_aggregate.png)
    
    Fälten distribueras mellan kolumnerna Grupperade fält och Aggregerade fält baserat på deras datatyp. Klicka på rubrikerna för grupperings- eller aggregeringstypen (t.ex. AVG eller SUM) om du vill ändra grupp- eller aggregeringstypen.
    
    I datarutnäten under aggregerings- och grupprofilen kan du se ett urval av medlemmarna i gruppen eller aggregeringen.
    
    Eventuella rensningsåtgärder som tillämpas på fälten spåras i rutan Ändringar.

## Koppla dina data

Data som du vill analysera består ofta av en samling tabeller som är relaterade till varandra genom specifika fält. Koppling är ett sätt att kombinera relaterade data i de gemensamma fälten. När du kombinerar data med hjälp av en koppling skapas en tabell som vanligtvis utökas i vågrät riktning när datafält läggs till.

Om du behöver visualisera spatiala data kan du behöva skapa kopplingar på de geospatiala fälten. Från och med version 2026.1 kan du utföra de här åtgärderna i Tableau Prep i kopplingssteget. Spatiala kopplingar använder operatorn Korsningar och används för att koppla fält med typen geospatiala data. Även om de flesta kopplingsfunktioner gäller både spatiala och icke-spatiala data så finns det vissa skillnader. Mer information finns i [Skapa spatiala beräkningar och kopplingar](https://help.tableau.com/current/prep/sv-se/prep_spatial_calculations_and_joins.htm).

En koppling kan skapas var som helst i flödet. Om du kopplar tidigt i ett flöde blir det lättare att förstå datauppsättningarna och att upptäcka problem som måste åtgärdas direkt.

Tableau Prep stöder följande kopplingstyper:

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 90px;"><col></colgroup><tbody><tr><th>Typ av koppling</th><th>Beskrivning</th></tr><tr><td>Vänster <img src="https://help.tableau.com/current/prep/sv-se/Img/prep_leftjoin.png" alt="Två korsande cirklar, en i grått och en i gult, som representerar en datakoppling."></td><td>Tar för varje rad med alla värden från den vänstra tabellen och matchande värden från den högra tabellen. Om ett värde i den vänstra tabellen inte har något matchande värde i den högra tabellen visas ett null-värde i kopplingsresultatet.</td></tr><tr><td>Inre <img src="https://help.tableau.com/current/prep/sv-se/Img/prep_innerjoin.png" alt="Inre Tableau Prep-redigering."></td><td>Tar för varje rad med värden som har matchande värden i båda tabellerna.</td></tr><tr><td>Höger <img src="https://help.tableau.com/current/prep/sv-se/Img/prep_rightjoin.png" alt="En högerkoppling."></td><td>Tar för varje rad med alla värden från den högra tabellen och matchande värden från den vänstra tabellen. Om ett värde i den högra tabellen inte har något matchande värde i den vänstra tabellen visas ett null-värde i kopplingsresultatet.</td></tr><tr><td>leftOnly <img src="https://help.tableau.com/current/prep/sv-se/Img/prep_leftonlyjoin.png" alt="Ett venndiagram med två korsande cirklar som representerar en koppling till endast vänster."></td><td>Tar för varje rad endast med värden från den vänstra tabellen som inte matchar några värden i den högra tabellen. Fältvärden från den högra tabellen visas som null-värden i kopplingsresultatet.</td></tr><tr><td>rightOnly <img src="https://help.tableau.com/current/prep/sv-se/Img/prep_rightonlyjoin.png" alt="En koppling till endast höger."></td><td>Tar för varje rad endast med värden från den högra tabellen som inte matchar några värden i den vänstra tabellen. Fältvärden från den vänstra tabellen visas som null-värden i kopplingsresultatet.</td></tr><tr><td>notInner <img src="https://help.tableau.com/current/prep/sv-se/Img/prep_noninnerjoin.png" alt="Två överlappande cirklar, en rosa och en gul."></td><td>Tar för varje rad med alla värden från den högra och vänstra tabellen som inte matchar varandra.</td></tr><tr><td>Fullständig <img src="https://help.tableau.com/current/prep/sv-se/Img/prep_fulljoin.png" alt="Två cirklar som överlappar varandra."></td><td>Tar för varje rad med alla värden från båda tabellerna. Om ett värde i någon av tabellerna inte har något matchande värde i den andra tabellen visas ett null-värde i kopplingsresultatet.</td></tr></tbody></table>

Om du vill skapa en koppling gör du så här:

1. Koppla två tabeller med någon av följande metoder:
    
    - Lägg till minst två tabeller i rutan Flöde och markera och dra den relaterade tabellen till den andra tabellen tills alternativet Koppla visas.
        
        ![Ett flödessteg som dras till ett annat flödessteg för att slå samman eller koppla stegen.](/tableau/current/sv-se/prep/sv-se/Img/prep_addjoinorunion.png)
    - Klicka på plustecknet ![En knapp med ett plustecken.](/tableau/current/sv-se/prep/sv-se/Img/prep_addicon.png) och välj Koppla på menyn. Lägg sedan manuellt till den andra inmatningen i kopplingen och lägg till kopplingssatserna.
    
    **Obs!** Om du ansluter till en tabell som har definierade tabellrelationer och som innehåller relaterade fält kan du välja Koppla och välja i en lista med relaterade tabeller. Tableau Prep skapar kopplingen baserat på de fält som utgör förhållandet mellan de två tabellerna.  
      
    Mer information om kopplingar med tabellrelationer finns i [Koppla data i inmatningssteget](https://help.tableau.com/current/prep/sv-se/prep_add_input_data.htm#table_relations_joins).
    
    Ett nytt kopplingssteg läggs till i flödet och rutan Profil uppdateras med kopplingsprofilen.
2. Du kan granska och konfigurera kopplingen genom att göra följande:
    
    1. I Sammanfattning av kopplingsresultat ser du hur många fält som tagits med och uteslutits med den aktuella kopplingstypen och de angivna kopplingsvillkoren.
    2. Klicka i Venn-diagrammet under Kopplingstyp och ange vilken typ av koppling du vill använda.
    3. Klicka på plustecknet ![En knapp med ett plustecken.](/tableau/current/sv-se/prep/sv-se/Img/prep_addicon.png) under Tillämpade kopplingssatser eller ange eller redigera kopplingssatsen i det fält som valts för standardkopplingsvillkoret. Fälten som du valde i kopplingsvillkoret är de gemensamma fälten mellan tabellerna i kopplingen.
        
        ![Tableau Prep-tillämpade kopplingssatser.](/tableau/current/sv-se/prep/sv-se/Img/prep_joinclause.png)
    4. Du kan också klicka på de rekommenderade kopplingssatserna under Rekommendationer för kopplingssatser för att lägga till satsen i listan med tillämpade kopplingssatser.
        
        ![Rutan Koppling som visar resultatet av att länka två tabeller genom delade produkt- och beställnings-ID:n.](/tableau/current/sv-se/prep/sv-se/Img/prep_joinsummary.png)

### Inspektera resultatet av kopplingen

Sammanfattningen i kopplingsprofilen innehåller metadata om kopplingen som hjälper dig att bekräfta att kopplingen innehåller förväntade data.

- Tillämpade kopplingssatser: Som standard definierar Tableau Prep den första kopplingssatsen baserat på namnen på gemensamma fält i de tabeller som kopplas. Lägg till eller ta bort kopplingssatser efter behov.
- Kopplingstyp: När du skapar en koppling använder Tableau Prep en inre koppling mellan tabellerna som standard. Vilka kopplingar du kan använda – vänster, inre, höger, leftOnly, rightOnly, notInner eller fullständig – beror på vilka data du kopplar till.
- Sammanfattning av kopplingsresultat: Här ser du distributionen av värdena som tagits med eller utelämnats i tabellerna i kopplingen.
    
    - Klicka på varje stapel av typen Inkluderas för att isolera och visa sådana data i kopplingsprofilen som ingår i kopplingen.
    - Klicka på varje stapel av typen Uteslutet för att isolera och visa sådana data i kopplingsprofilen som inte ingår i kopplingen.
    - Klicka på valfri kombination av staplarna av typen Inkluderas och Uteslutet för att visa sammantagna data.
- Rekommendationer för kopplingssatser: Klicka på plustecknet (![En knapp med ett plustecken.](/tableau/current/sv-se/prep/sv-se/Img/prep_addicon.png)) bredvid den rekommenderade kopplingssatsen för att lägga till den i listan Tillämpade kopplingssatser.
- Rutan Kopplingssatser: I rutan Kopplingssatser kan du se värdena i varje fält i kopplingssatsen. Värden som inte uppfyller villkoren för kopplingssatsen visas i rött.
    
    ![Värdena i varje fält i kopplingssatsen. Värden som inte uppfyller villkoren för kopplingssatsen visas i rött.](/tableau/current/sv-se/prep/sv-se/Img/prep_join_clause_pane.png)
- Rutan Kopplingsresultat: Om du ser värden i rutan Kopplingsresultat som du vill ändra kan du redigera dem här.

### Vanliga kopplingsproblem

Om du inte ser de resultat som du förväntar dig när du har kopplat data kan du behöva rensa fältvärdena ytterligare. Följande problem gör att Tableau Prep inte tolkar värdena som matchande värden och därför utesluter dem från kopplingen:

- Olika skiftläge (versaler och gemener): Min försäljning och min försäljning.
- Olika stavning: Hawaii och Hawai'i.
- Felstavning eller fel i datapost: Min företagsstatus och Min företagsstats
- Namnändringar: Johan Johansson och Johan J. Johansson.
- Förkortningar: Mitt aktiebolag och Mitt AB.
- Förtydliganden: Honolulu och Honolulu (Hawaii)
- Extra blanksteg: Extra blanksteg mellan tecken, tabbsteg, inledande blanksteg, avslutande blanksteg o.s.v.
- Inkonsekvent användning av punkter: Returnerat, ej nödvändigt och Returnerat, ej nödvändigt.

Men oroa dig inte om något av detta finns i dina fältvärden. Du kan enkelt korrigera värdena direkt i Kopplingssatser eller arbeta med uteslutna värden genom att klicka på staplarna av typen Uteslutet i Sammanfattning av kopplingsresultat och använda rensningsåtgärden på profilkortsmenyn.

Mer information om de olika rensningsalternativen som är tillgängliga i kopplingssteget finns i [Om rensningsåtgärder](https://help.tableau.com/current/prep/sv-se/prep_clean.htm#Edit).

### Åtgärda felmatchade fält och mer

Du kan åtgärda felmatchade fält direkt i kopplingssatsen. Dubbelklicka eller högerklicka på värdet och välj Redigera värde på snabbmenyn för det fält som du vill åtgärda och ange ett nytt värde. Dina dataändringar spåras och läggs till i rutan Ändringar direkt i kopplingssteget.

![Tableau Prep som visar kopplingsklasser med Google BigQuery markerat.](/tableau/current/sv-se/prep/sv-se/Img/prep_joinreplace2.png)

Du kan också välja flera värden som du vill behålla, utesluta eller filtrera i rutorna för kopplingssatser, eller tillämpa andra rensningsåtgärder i rutan Kopplingsresultat. Beroende på vilka fält du ändrar och var de finns i kopplingsprocessen tillämpas ändringen antingen före eller efter kopplingen för att ge dig det uppdaterade resultatet.

![Ett Tableau Prep-exempel som visar ändringar som har gjorts i flera fält i ett kopplingssteg. Ändringen utförs före kopplingsåtgärden för att ge de korrigerade resultateten.](/tableau/current/sv-se/prep/sv-se/Img/prep_orderops.png)

Mer information om hur du rensar fält finns i [Tillämpa rensningsåtgärder](https://help.tableau.com/current/prep/sv-se/prep_clean.htm#clean_steps).

## Förena dina data

Förening är ett sätt att kombinera data genom att lägga till rader från en tabell i en annan tabell. Kanske vill du till exempel lägga till nya transaktioner i en tabell i en lista med tidigare transaktioner i en annan tabell. Se till att de tabeller som du förenar har samma antal fält, samma fältnamn och att fälten har samma datatyp.

> [!TIP]
> 
> **Tips:** För att maximera prestandan kan en enskild förening ha högst tio inmatningar. Om du behöver förena fler än tio filer eller tabeller provar du att förena filer i inmatningssteget. Mer information om den här typen av förening finns i [Förena filer och databastabeller i inmatningssteget](https://help.tableau.com/current/prep/sv-se/prep_add_input_data.htm#Union).

På samma sätt som med en koppling kan du använda föreningsåtgärden var du vill i flödet.

Om du vill skapa en förening gör du så här:

1. När du har lagt till minst två tabeller i rutan Flöde väljer du och drar en relaterad tabell till den andra tabellen tills alternativet Förena visas. Du kan också klicka på ![En knapp med ett plustecken.](/tableau/current/sv-se/prep/sv-se/Img/prep_addicon.png)\-ikonen och välja Förena på menyn. Ett nytt föreningssteg läggs till i rutan Flöde och rutan Profil uppdateras med föreningsprofilen.
    
    ![Ett nytt föreningssteg läggs till i rutan Flöde och rutan Profil uppdateras med föreningsprofilen.](/tableau/current/sv-se/prep/sv-se/Img/prep_unionprofile.png)
2. Lägg till fler tabeller i föreningen genom att dra tabeller mot de förenade tabellerna tills alternativet Lägg till visas.
    
    ![Ett arbetsflöde för dataomvandling som använder alternativen Förena, Lägg till och Koppla för datafiler.](/tableau/current/sv-se/prep/sv-se/Img/prep_joinunionplus.png)
3. Gå igenom föreningens metadata i föreningsprofilen. Du kan ta bort tabeller från föreningen och visa information om eventuella felmatchade fält.

### Inspektera resultatet av föreningen

När du har skapat en förening granskar du resultatet av föreningen för att bekräfta att alla data i föreningen stämmer. Kontrollera följande delar när du validerar förenade data:

- **Granska föreningens metadata**: Föreningsprofilen innehåller en del metadata om föreningen. Här kan du se de tabeller som ingår i föreningen, det resulterande antalet fält och eventuella felmatchade fält.
    
    ![Föreningsprofilen visar metadata om föreningen.](/tableau/current/sv-se/prep/sv-se/Img/prep_unionsummary.png)
- **Granska färgerna för varje fält**: Bredvid varje fält som visas i föreningssammanfattningen och ovanför varje fält i föreningsprofilen finns en uppsättning färger. Färgerna motsvarar varje tabell i föreningen.
    
    Om alla tabellfärger visas för ett fält betyder det att föreningen har skapats korrekt för fältet. Om en tabellfärg saknas betyder det att det finns felmatchade fält.
    
    ![Föreningsresultat för underkategori, produktnamn, retur, produkt och beställningsår.](/tableau/current/sv-se/prep/sv-se/Img/prep_unioncolors.png)
    
    Felmatchade fält är fält som kan ha liknande data men som skiljer sig åt på något sätt. Du kan se listan med fält som inte matchar varandra i föreningssammanfattningen och i tabellerna som de kommer från. Om du vill titta närmare på data i fälten markerar du kryssrutan Visa endast fält som inte stämmer överens för att isolera de felmatchade fälten i föreningsprofilen.
    
    ![Sidan Föreningsresultat med kryssrutan för Visa endast felmatchade fält markerad.](/tableau/current/sv-se/prep/sv-se/Img/prep_mimatchedfields.png)
    
    Du kan korrigera fälten genom att följa någon av rekommendationerna i avsnittet [Åtgärda fält som inte matchar varandra](#Fix_union) nedan.

### Åtgärda fält som inte matchar varandra

Om tabellerna i en förening inte matchar varandra skapas extra fält när föreningen skapas. De extra fälten är fält som utesluts trots att de innehåller giltiga data.

För att åtgärda problem med felmatchade fält måste du sammanfoga de felmatchade fälten.

Det finns flera orsaker till att fält inte matchar varandra.

- **Matchande fält har olika namn**: Om matchande fält mellan tabeller har olika namn kan du använda föreningsrekommendationer, slå samman fält manuellt i listan Fält som inte stämmer överens eller byta namn på fältet i föreningsprofilen för att sammanfoga de felmatchade fälten.
    
    Om du vill använda föreningsrekommendationer gör du så här:
    
    1. Klicka på ett felmatchat fält i listan Fält som inte stämmer överens. Om en föreslagen matchning finns visas det matchande fältet i gult.
        
        Matchningsförslagen baseras på fält med liknande datatyper och fältnamn.
    2. Hovra över det markerade fältet och slå samman fälten genom att klicka på knappen med plustecknet.
        
        ![En lista över felmatchade fält. Produkten är vald.](/tableau/current/sv-se/prep/sv-se/Img/prep_mismatchsuggestion.png)
    
    Om du vill slå samman fälten i listan Fält som inte stämmer överens manuellt gör du så här:
    
    1. Markera ett eller flera fält i listan.
    2. Högerklicka eller Ctrl-klicka (MacOS) på ett markerat fält så visas menyalternativet Slå samman fält om sammanslagningen är giltig.
        
        Om No options available (Det finns inga tillgängliga alternativ) visas när du högerklickar på fältet beror det på att fälten inte kan slås samman. Ett exempel är om du försöker slå samman två fält från samma inmatning.
    3. Slå samman de markerade fälten genom att klicka på Slå samman fält.
        
        ![En lista över motstridiga fält med alternativet att konsolidera dem.](/tableau/current/sv-se/prep/sv-se/Img/prep_union_merge_list.png)
    
    Om du vill byta namn på fältet i föreningsprofilen högerklickar du på fältnamnet och klickar sedan på Byt namn på fält.
    
    ![En stapel i ett diagram är vald och alternativet Byt namn på fält visas.](/tableau/current/sv-se/prep/sv-se/Img/prep_profilemenu.png)
- **Matchande fält har samma namn men olika datatyp:** Om namnet på matchande fält är samma men inte fältens datatyper ändrar Tableau Prep som standard datatypen för ett av fälten så att de blir kompatibla. Om den här typen av ändring görs visas ikonen Ändra datatyp överst i det sammanslagna fältet.
    
    ![Ikonen Ändra datatyp](/tableau/current/sv-se/prep/sv-se/Img/prep_profileicon.png)  
      
    Ibland kanske Tableau Prep väljer fel datatyp. Om det händer och du vill ångra sammanslagningen högerklickar du eller Ctrl-klickar (MacOS) på ikonen Ändra datatyp och väljer Separera indata med olika typer.
    
    ![Dela upp inmatningar med olika typer.](/tableau/current/sv-se/prep/sv-se/Img/prep_seperateinputs.png)  
    Sedan kan du slå samman fälten igen genom att först ändra datatypen för ett av fälten och sedan använda förslagen i [Fler alternativ för att slå samman fält](#merge_fields).
- **Matchande tabeller har olika antal fält**: För att förena tabeller måste varje tabell i föreningen innehålla samma antal fält. Om en förening resulterar i extra fält slår du samman fältet med ett befintligt fält.

### Fler alternativ för att slå samman fält

Förutom metoderna för fältsammanslagning som beskrivs i avsnittet ovan kan du slå samman fält med någon av följande metoder. Du kan slå samman fält i alla steg utom i utmatningssteget.

Information om hur du slår samman fält i samma fil finns i [Slå samman fält](https://help.tableau.com/current/prep/sv-se/prep_clean.htm#Merge).

Gör något av följande för att slå samman fält:

- Dra och släpp ett fält till ett annat. En indikator av typen Släpp för att slå samman fält visas.
- Markera flera fält och högerklicka i urvalet, så öppnas snabbmenyn. Klicka på Slå samman fält.
- Markera flera fält och klicka på Slå samman fält i det sammanhangsberoende verktygsfältet.