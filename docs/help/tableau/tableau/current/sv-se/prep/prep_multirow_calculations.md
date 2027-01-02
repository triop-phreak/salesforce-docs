---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a3157caa0e7f9ffce9aac616b11fa3f1817d332a4c29d0ade7f40b208c3b7b59
title: Beräkna värden över flera rader
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/prep/prep_multirow_calculations.md
canonical_url: https://help.tableau.com/current/prep/sv-se/prep_multirow_calculations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0cdf973ea82417c0af3efb6ecf29c01eb5749f5aff6c33b21ec9403969c18a19
description: Create multi-row calculations such as moving average and running totals in Tableau Prep.
---
[Hoppa till huvudinnehåll](#main-content)

# Beräkna värden över flera rader

**Obs!** Från och med version 2020.4.1 kan du skapa och redigera flöden i Tableau Server och Tableau Cloud. Innehållet i det här avsnittet gäller alla plattformar, såvida inget annat anges. Mer information om hur du redigerar flöden på webben finns i **Tableau Prep på webben** i hjälpen för [Tableau Server](https://help.tableau.com/current/server/sv-se/prep_web_auth.htm) och [Tableau Cloud](https://help.tableau.com/current/online/sv-se/prep_web_auth.htm).

Beräkningar över flera rader ger dig möjlighet att beräkna värden mellan flera rader med data i ditt flöde. Även om det liknar tabellberäkningar i Tableau, gäller beräkningar över flera rader för hela datauppsättningen när du kör ditt flöde. Du kan också bygga på resultatet med andra typer av beräkningar.

**Obs!** Använd inte det reserverade namnet ”Antal poster” när du skapar ett beräknat fält. Om du gör det kommer det att resultera i ett behörighetsrelaterat fel.

I Tableau gäller tabellberäkningar endast för värden i din visualisering. Även om du kan bygga på resultatet måste du använda en annan tabellberäkning för att göra det. Mer information om hur du använder tabellberäkningar i Tableau finns under [Omvandla värden med tabellberäkningar](https://help.tableau.com/sv-se/current/pro/desktop/sv-se/calculations_tablecalculations.htm) i hjälpen för Tableau.

Att utföra tabellberäkningar medan du förbereder data kan ge större flexibilitet vid dataanalys i Tableau. Du kan enkelt återanvända beräkningen när du bygger din vy och den underliggande beräkningen påverkas inte av filtrering. Arbetsbokens laddningstider för stora datamängder kan vara snabbare eftersom tabellberäkningen inte räknas om efter att frågan har körts.

Tableau Prep stöder för närvarande följande beräkningar över flera rader:

- Skillnad från: Beräknar skillnaden mellan det aktuella radvärdet och ett annat värde.
- Procentuell skillnad från: Beräknar skillnaden mellan det aktuella radvärdet och ett annat värde i procent.
- Rörliga beräkningar: Ger summan eller medelvärdet av ett numeriskt fält inom en flexibel uppsättning rader.
- Fyll nedåt: Beräknar och fyller i data som saknas från raderna ovanför.
- Löpande beräkningar: Beräknar summan eller medelvärdet av värdena i en kolumn.

Använd den visuella beräkningsredigeraren för att snabbt generera beräkningen eller skriv en egen anpassad beräkning i beräkningsredigeraren.

## Beräkna skillnaden från

_Stöds i Tableau Prep Builder 2023.2 och senare samt på webben i Tableau Cloud. Stöds även i Tableau Server 2023.3 och senare._

En tabellberäkning av typen Skillnad från beräknar skillnaden mellan det aktuella värdet och ett värde N för rader före eller efter den aktuella raden.

#### Visuell beräkningsredigerare

Välj fält från en lista så skapar Tableau Prep beräkningen åt dig när du gör dina val. En förhandsgranskning av de nya fältresultaten visas i rutan till vänster och du kan granska beräkningsresultaten längst till höger i rutan.

1. På ett profilkort eller i en resultatruta klickar du på menyn Fler alternativ![Menyn Fler alternativ, som representeras av tre punkter.](/tableau/current/sv-se/prep/sv-se/Img/prep_moreoptions_icon.png) och väljer Skapa beräknade fält >Skillnad från.
    
    ![Undermenyn Skapa beräknat fält med menyalternativet Skillnad från markerat i ett flödessteg på profilkortet.](/tableau/current/sv-se/prep/sv-se/Img/prep_calc_diff_from_menu2.png)
2. I avsnittet Gruppera efter väljer du de fält med rader du vill inkludera i beräkningen. Detta delar upp din tabell när du utför beräkningen. Om du vill tillämpa beräkningen på alla rader i tabellen accepterar du standardvärdet Fullständig tabell.
    
    När du har valt ditt första fält klickar du på plusikonen ![En knapp med ett plustecken.](/tableau/current/sv-se/prep/sv-se/Img/prep_addicon.png) för att lägga till ytterligare Gruppera efter\-fält i uppdelningen. För att sortera fälten i en annan ordning eller för att ta bort fält kan du högerklicka eller Ctrl-klicka (MacOS) och välja en åtgärd från menyn.
    
    ![Menyn Ordna om i dialogrutan Skillnad från som används för att ändra ordningen på valda fält.](/tableau/current/sv-se/prep/sv-se/Img/prep_calc_diff_from_reorder_menu.png)
3. I avsnittet Sortera efter väljer du de fält du vill använda som sorteringsordning. Detta fält används för att ange hur funktionen `LOOKUP` ordnar raderna i din tabell.
    
    Om fältet där du valde menyalternativet Skapa beräknat fält >Skillnad från är ett datum- eller tidsfält läggs detta fält till som standard, men du kan ändra det.
    
    Klicka på plusikonen ![En knapp med ett plustecken.](/tableau/current/sv-se/prep/sv-se/Img/prep_addicon.png) för att lägga till ytterligare Sortera efter\-fält i beräkningen. Klicka på sorteringsikonen ![Sorteringsikonen. Ändrar ordningen efter fältordning från stigande (ASC) till fallande (DESC).](/tableau/current/sv-se/prep/sv-se/Img/prep_calc_diff_from_sort.png) för att ändra ordningen från stigande (ASC) till fallande (DESC). Du kan också högerklicka eller Ctrl-klicka (MacOS) och välja att ordna om eller ta bort fält i åtgärdsmenyn.
4. I avsnittet Beräkna med väljer du fältet med de värden du vill använda för att beräkna resultaten.
5. I avsnittet Skillnad från väljer du raderna som ska användas för att beräkna skillnaden. Välj till exempel Tidigare värde, 2 för att beräkna skillnaden mellan det aktuella värdet och ett värde 2 rader före det värdet. Kommentarer markerar vilka rader som används för att utföra beräkningen.
    
    Förhandsgranskningen av en beräkning visar som standard den första raden som inte är null. Du kan dock klicka på valfri rad i resultattabellen och se en uppdaterad förhandsvisning av det valda värdet.
    
    ![Dialogrutan Skillnad från som visar en förhandsgranskning av beräkningsresultatet.](/tableau/current/sv-se/prep/sv-se/Img/prep_calc_diff_from.png)
    
    Om beräkningen inte kan utföras med de aktuella inställningarna visas kommentaren Inte tillräckligt många värden. För att lösa det här problemet, välj antingen ett annat aktuellt värde eller ändra konfigurationen i sektionen Skillnad från.
    
    ![Dialogrutan Skillnad från som visar verktygstipset ”Inte tillräckligt många värden” när det inte finns tillräckligt med värden för att beräkna skillnaden mellan rader.](/tableau/current/sv-se/prep/sv-se/Img/prep_calc_diff_from_no_values.png)
6. Dubbelklicka i fältets rubrik i den vänstra rutan och ge beräkningen ett namn.
7. Lägg till det nya beräknade fältet genom att klicka på Klar. I rutan Ändringar ser du beräkningen som Tableau Prep genererade. Öppna den visuella beräkningsredigeraren genom att klicka på Redigera och gör eventuella ändringar.
    
    ![Rutan Ändringar i ett flöde som visar formeln för en Skillnad från-beräkning som genererats av Tableau Prep.](/tableau/current/sv-se/prep/sv-se/Img/prep_calc_diff_from_changes_pane.png)

#### Beräkningsredigerare

Om du vill skriva din egen beräkning för att beräkna skillnaden mellan två värden, använd funktionen `LOOKUP` i beräkningsredigeraren.

1. Klicka på Skapa beräknat fält i verktygsfältet i rutan Profil eller klicka på menyn Fler alternativ![Menyn Fler alternativ, som representeras av tre punkter.](/tableau/current/sv-se/prep/sv-se/Img/prep_moreoptions_icon.png) på ett profilkort eller i ett datarutnät och välj Skapa beräknat fält > Anpassad beräkning.
    
    ![Undermenyn Skapa beräknat fält med menyalternativet Anpassad beräkning markerat i ett flödessteg på profilkortet.](/tableau/current/sv-se/prep/sv-se/Img/prep_calc_diff_from_custom.png)
2. Ange uttrycket i beräkningsredigeraren. För att hitta skillnaden exempelvis mellan nuvarande försäljning och föregående dags försäljning per region kan du skapa en beräkning som den som visas här nedan.
    
    {PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],0)}}
    -
    { PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],1)}}
    
    ![Beräkningsredigeraren som visar syntaxen för att beräkna skillnad i daglig försäljning mellan regioner.](/tableau/current/sv-se/prep/sv-se/Img/prep_calc_diff_from_syntax.png)
3. Skriv ett namn på beräkningen och klicka på Spara.

## Beräkna procentuell skillnad från

_Stöds i Tableau Prep Builder 2023.2 och senare samt på webben i Tableau Cloud. Stöds även i Tableau Server 2023.3 och senare._

En tabellberäkning av typen Procentuell skillnad från beräknar skillnaden mellan det aktuella värdet och ett värde N rader före eller efter den aktuella raden i procent. Till exempel `Value1-Value2/Value2`.

#### Visuell beräkningsredigerare

Välj fält från en lista så skapar Tableau Prep beräkningen åt dig när du gör dina val. En förhandsgranskning av de nya fältresultaten visas i rutan till vänster och du kan granska beräkningsresultaten längst till höger i rutan.

1. På ett profilkort eller i en resultatruta klickar du på menyn Fler alternativ![Menyn Fler alternativ, som representeras av tre punkter.](/tableau/current/sv-se/prep/sv-se/Img/prep_moreoptions_icon.png) och väljer Skapa beräknade fält >Procentuell skillnad från.
    
    ![Undermenyn Skapa beräknat fält med menyalternativet Procentuell skillnad från markerat i ett flödessteg på profilkortet.](/tableau/current/sv-se/prep/sv-se/Img/prep_calc_pct_diff_from_menu.png)
2. I avsnittet Gruppera efter väljer du de fält med rader du vill inkludera i beräkningen. Detta delar upp din tabell när du utför beräkningen. Om du vill tillämpa beräkningen på alla rader i tabellen accepterar du standardvärdet Fullständig tabell.
    
    När du har valt ditt första fält klickar du på plusikonen ![En knapp med ett plustecken.](/tableau/current/sv-se/prep/sv-se/Img/prep_addicon.png) för att lägga till ytterligare Gruppera efter\-fält i uppdelningen. För att sortera fälten i en annan ordning eller för att ta bort fält kan du högerklicka eller Ctrl-klicka (MacOS) och välja en åtgärd från menyn.
    
    ![Menyn Ordna om i dialogrutan Skillnad från som används för att ändra ordningen på valda fält.](/tableau/current/sv-se/prep/sv-se/Img/prep_calc_diff_from_reorder_menu.png)
3. I avsnittet Sortera efter väljer du de fält du vill använda som sorteringsordning. Detta fält används för att ange hur funktionen `LOOKUP` ordnar raderna i din tabell.
    
    Om fältet där du valde menyalternativet Skapa beräknat fält > Procentuell skillnad från är ett datum- eller tidsfält, då läggs detta fält till som standard, men du kan ändra det.
    
    Klicka på plusikonen ![En knapp med ett plustecken.](/tableau/current/sv-se/prep/sv-se/Img/prep_addicon.png) för att lägga till ytterligare Sortera efter\-fält i beräkningen. Klicka på sorteringsikonen ![Sorteringsikonen. Ändrar ordningen efter fältordning från stigande (ASC) till fallande (DESC).](/tableau/current/sv-se/prep/sv-se/Img/prep_calc_diff_from_sort.png) för att ändra ordningen från stigande (ASC) till fallande (DESC). Du kan också högerklicka eller Ctrl-klicka (MacOS) och välja att ordna om eller ta bort fält i åtgärdsmenyn.
4. I avsnittet Beräkna med väljer du fältet med de värden du vill använda för att beräkna resultaten.
5. I avsnittet Procentuell skillnad från väljer du raderna som ska användas för att beräkna ditt resultat. Välj till exempel Tidigare värde, 2 för att beräkna den procentuella skillnaden mellan det aktuella värdet och ett värde 2 rader före det värdet. Kommentarer markerar vilka rader som används för att utföra beräkningen.
    
    Förhandsgranskningen av en beräkning visar som standard den första raden som inte är null. Du kan dock klicka på valfri rad i resultattabellen och se en uppdaterad förhandsvisning av det valda värdet.
    
    ![Dialogrutan Procentuell skillnad från som visar en förhandsgranskning av resultatet för beräkning av procentuell skillnad mellan två rader.](/tableau/current/sv-se/prep/sv-se/Img/prep_calc_pct_diff_from_visual_calc.png)
    
    Om beräkningen inte kan utföras med de aktuella inställningarna visas kommentaren Inte tillräckligt många värden. För att lösa detta, välj antingen ett annat aktuellt värde eller ändra konfigurationen i sektionen Procentuell skillnad från.
    
    ![Dialogrutan Procentuell skillnad från som visar verktygstipset ”Inte tillräckligt många värden” när det inte finns tillräckligt med värden för att beräkna den procentuella skillnaden mellan rader.](/tableau/current/sv-se/prep/sv-se/Img/prep_calc_pct_diff_from_no_values.png)
6. Dubbelklicka i fältets rubrik i den vänstra rutan och ge beräkningen ett namn.
7. Lägg till det nya beräknade fältet genom att klicka på Klar. I rutan Ändringar ser du beräkningen som Tableau Prep genererade. Öppna den visuella beräkningsredigeraren genom att klicka på Redigera och gör eventuella ändringar.
    
    ![Rutan Ändringar som visar den formel som genererats av Tableau Prep för att beräkna den procentuella skillnaden från en tidigare period för försäljningsdata.](/tableau/current/sv-se/prep/sv-se/Img/prep_calc_pct_diff_from_changes_pane.png)

#### Beräkningsredigerare

Om du vill skriva din egen beräkning för att beräkna den procentuella skillnaden mellan två värden, använd funktionen `LOOKUP` i beräkningsredigeraren.

1. Klicka på Skapa beräknat fält i verktygsfältet i rutan Profil eller klicka på menyn Fler alternativ![Menyn Fler alternativ, som representeras av tre punkter.](/tableau/current/sv-se/prep/sv-se/Img/prep_moreoptions_icon.png) på ett profilkort eller i ett datarutnät och välj Skapa beräknat fält > Anpassad beräkning.
    
    ![Undermenyn Skapa beräknat fält med menyalternativet Anpassad beräkning markerat i ett flödessteg på profilkortet.](/tableau/current/sv-se/prep/sv-se/Img/prep_calc_diff_from_custom.png)
2. Ange uttrycket i beräkningsredigeraren. För att hitta den procentuella skillnaden exempelvis mellan nuvarande försäljning och tidigare dagars försäljning per region, skapa en beräkning som den som visas nedan.
    
    { PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],0)}}
    -
    { PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],-1)}}
    /
    { PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],-1)}}
    
    ![Beräkningsredigeraren som visar beräkningssyntaxen för att hitta den procentuella skillnaden mellan nuvarande försäljning och tidigare dagars försäljning efter region.](/tableau/current/sv-se/prep/sv-se/Img/prep_calc_pct_diff_from_syntax.png)
3. Skriv ett namn på beräkningen och klicka på Spara.

## Beräkna glidande medelvärde eller summa

_Stöds i Tableau Prep Builder 2023.2 och senare samt på webben i Tableau Cloud. Stöds även i Tableau Server 2023.3 och senare._

Skapa en rörlig beräkning för att bättre förstå trender i din data och minska övergripande variationer. I Tableau Prep kan du beräkna ett glidande medelvärde eller summa över ett specificerat antal värden före eller efter aktuellt värde. Spåra exempelvis tre månaders glidande medelvärde av försäljning per region.

#### Visuell beräkningsredigerare

Välj fält från en lista så skapar Tableau Prep beräkningen åt dig när du gör dina val. En förhandsgranskning av de nya fältresultaten visas i rutan till vänster och du kan granska beräkningsresultaten längst till höger i rutan.

1. På ett profilkort eller i en resultatruta klickar du på menyn Fler alternativ![Menyn Fler alternativ, som representeras av tre punkter.](/tableau/current/sv-se/prep/sv-se/Img/prep_moreoptions_icon.png) och väljer Skapa beräknade fält >Rörlig beräkning.
    
    ![Undermenyn Skapa beräknat fält med menyalternativet Rörlig beräkning markerat i ett flödessteg på profilkortet.](/tableau/current/sv-se/prep/sv-se/Img/prep_calc_moving_avg_menu.png)
2. I avsnittet Gruppera efter väljer du de fält med rader du vill inkludera i beräkningen. Detta delar upp din tabell när du utför beräkningen. Om du vill tillämpa beräkningen på alla rader i tabellen accepterar du standardvärdet Fullständig tabell
    
    När du har valt ditt första fält klickar du på plusikonen ![En knapp med ett plustecken.](/tableau/current/sv-se/prep/sv-se/Img/prep_addicon.png) för att lägga till ytterligare Gruppera efter\-fält i beräkningen. För att sortera fälten i en annan ordning eller för att ta bort fält kan du högerklicka eller Ctrl-klicka (MacOS) och välja en åtgärd från menyn.
    
    ![Menyn Ordna om i dialogrutan Skillnad från som används för att ändra ordningen på valda fält.](/tableau/current/sv-se/prep/sv-se/Img/prep_calc_diff_from_reorder_menu.png)
3. I avsnittet Sortera efter väljer du de fält du vill använda som sorteringsordning. Detta fält används för att ange hur funktionen `LOOKUP` ordnar raderna i din tabell.
    
    Om fältet där du valde menyalternativet Skapa beräknat fält > Rörlig beräkning är ett datum- eller tidsfält, då läggs detta fält till som standard, men du kan ändra det.
    
    Klicka på plusikonen ![En knapp med ett plustecken.](/tableau/current/sv-se/prep/sv-se/Img/prep_addicon.png) för att lägga till ytterligare Sortera efter\-fält i beräkningen. Klicka på sorteringsikonen ![Sorteringsikonen. Ändrar ordningen efter fältordning från stigande (ASC) till fallande (DESC).](/tableau/current/sv-se/prep/sv-se/Img/prep_calc_diff_from_sort.png) för att ändra ordningen från stigande (ASC) till fallande (DESC). Du kan också högerklicka eller Ctrl-klicka (MacOS) och välja att ordna om eller ta bort fält i åtgärdsmenyn.
4. I avsnittet Beräkna med väljer du fältet med de värden du vill använda för att beräkna resultaten.
5. I avsnittet Resultat väljer du den aggregering du vill utföra (summa eller genomsnitt), antalet rader som ska inkluderas i beräkningen och om du vill inkludera den aktuella raden eller exkludera den.
    
    För att ändra resultatinställningen klickar du på rullgardinsmenyn i fältet Värden. Om du till exempel vill beräkna det glidande medelvärdet för försäljningen under innevarande månad och de två föregående månaderna ställer du in Föregående värden på 2 och stänger dialogrutan.
    
    ![Dialogrutan Rörlig beräkning som visar inställningsmenyn där du kan ändra antalet värden som används i beräkningen.](/tableau/current/sv-se/prep/sv-se/Img/prep_calc_moving_avg_settings.png)
6. Förhandsgranskningen av beräkningen visar som standard den första raden som inte är null. Du kan dock klicka på valfri rad i resultattabellen och se en uppdaterad förhandsvisning av det valda värdet. Kommentarer markerar vilka rader som används för att utföra beräkningen.
    
    ![Dialogrutan Rörlig beräkning som visar en förhandsgranskning av resultatet för ett tre månaders glidande medelvärde för försäljningsdata.](/tableau/current/sv-se/prep/sv-se/Img/prep_calc_moving_avg.png)
    
    Om beräkningen inte kan utföras med de aktuella inställningarna visas kommentaren Inte tillräckligt många värden. För att lösa detta klickar på rullgardinsmenyn i fältet Värden för att ändra konfigurationen i Resultatinställningar.
    
    ![Dialogrutan Rörlig beräkning som visar verktygstipset ”Inte tillräckligt många värden” när det inte finns tillräckligt med värden för att beräkna det glidande medelvärdet.](/tableau/current/sv-se/prep/sv-se/Img/prep_calc_moving_avg_no_values.png)
7. Dubbelklicka i fältets rubrik i den vänstra rutan och ge beräkningen ett namn.
8. Lägg till det nya beräknade fältet genom att klicka på Klar. I rutan Ändringar ser du beräkningen som Tableau Prep genererade. Öppna den visuella beräkningsredigeraren genom att klicka på Redigera och gör eventuella ändringar.
    
    ![Rutan Ändringar som visar formeln för ett tre månaders glidande medelvärde som genererats av Tableau Prep.](/tableau/current/sv-se/prep/sv-se/Img/prep_calc_moving_avg_changes_pane.png)

#### Beräkningsredigerare

Om du vill skriva din egen beräkning för att beräkna det glidande medelvärdet eller summan, använd funktionen `LOOKUP` i beräkningsredigeraren.

1. Klicka på Skapa beräknat fält i verktygsfältet i rutan Profil eller klicka på menyn Fler alternativ![Menyn Fler alternativ, som representeras av tre punkter.](/tableau/current/sv-se/prep/sv-se/Img/prep_moreoptions_icon.png) på ett profilkort eller i ett datarutnät och välj Skapa beräknat fält > Anpassad beräkning.
    
    ![Undermenyn Skapa beräknat fält med menyalternativet Anpassad beräkning markerat i ett flödessteg på profilkortet.](/tableau/current/sv-se/prep/sv-se/Img/prep_calc_diff_from_custom.png)
2. Ange uttrycket i beräkningsredigeraren. För till exempel det glidande medelvärdet över tre månaders försäljning per region skapar du en beräkning som den som visas nedan.
    
    **Obs!** Exemplet förutsätter att datauppsättningen är på rätt detaljnivå, en rad för varje månad. Om din datamängd inte har rätt detaljnivå kan du överväga att använda ett aggregeringssteg för att ändra detta innan du använder beräkningen.
    
    { PARTITION \[Region\]:{ ORDERBY \[Year of Sale\]ASC,\[Order Month\]ASC:LOOKUP(\[Sales\],-2)}}
    +
    { PARTITION \[Region\]:{ ORDERBY \[Year of Sale\]ASC,\[Order Month\]ASC:LOOKUP(\[Sales\],-1)}}
    +
    { PARTITION \[Region\]:{ ORDERBY \[Year of Sale\]ASC,\[Order Month\]ASC:LOOKUP(\[Sales\],-0)}}
    /
    3
    
    ![Beräkningsredigeraren som visar beräkningssyntaxen för att hitta tre månaders glidande medelvärde för försäljning efter region.](/tableau/current/sv-se/prep/sv-se/Img/prep_calc_moving_avg_syntax.png)
3. Skriv ett namn på beräkningen och klicka på Spara.

## Få tidigare värde

_Stöds i Tableau Prep Builder 2023.2 och senare samt på webben i Tableau Cloud. Stöds även i Tableau Server 2023.3 och senare._

Om du behöver skapa ett fält med värdet från en föregående rad kan du skapa en anpassad beräkning med hjälp av funktionen`LOOKUP`.

1. Klicka på Skapa beräknat fält i verktygsfältet i rutan Profil eller klicka på menyn Fler alternativ![Menyn Fler alternativ, som representeras av tre punkter.](/tableau/current/sv-se/prep/sv-se/Img/prep_moreoptions_icon.png) på ett profilkort eller i ett datarutnät och välj Skapa beräknat fält > Anpassad beräkning.
    
    ![Undermenyn Skapa beräknat fält med menyalternativet Anpassad beräkning markerat i ett flödessteg på profilkortet.](/tableau/current/sv-se/prep/sv-se/Img/prep_calc_diff_from_custom.png)
2. Ange uttrycket i beräkningsredigeraren. Exempel: Om du vill hitta tidigare försäljningsvärde per orderdatum skapar du en beräkning som den nedan.
    
    **Obs!** Exemplet förutsätter att datauppsättningen är på rätt detaljnivå, en rad för varje dag. Om din datamängd inte har rätt detaljnivå kan du överväga att använda ett aggregeringssteg för att ändra detta innan du använder beräkningen.
    
    { ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],-1)}
    
    ![Beräkningsredigeraren som visar beräkningssyntaxen för att hitta det tidigare försäljningsvärdet efter orderdatum med hjälp av uttrycket LOOKUP.](/tableau/current/sv-se/prep/sv-se/Img/prep_calc_LOOKUP.png)
3. Skriv ett namn på beräkningen och klicka på Spara.

## Beräkning med Fyll nedåt

_Stöds i Tableau Prep Builder 2023.3 och senare, Tableau Server 2023.3 och senare samt på webben i Tableau Cloud._

En beräkning med Fyll nedåt beräknar och fyller i data som saknas, så att null-värden ersätts med värdena från raderna ovanför, vilket innebär att data enkelt kan visualiseras. Exemplet nedan visar resultatet av en beräkning med Fyll nedåt, där null-värdena från fältet Student ersätts med värden som baseras på raderna ovanför.

![Två tabeller som visar elevernas betyg, där den andra tabellen grupperar gemensamma elever.](/tableau/current/sv-se/prep/sv-se/Img/prep_fillDown_int.png)

#### Visuell beräkningsredigerare i Prep

1. På ett profilkort eller i en resultatruta klickar du på menyn Fler alternativ![Menyn Fler alternativ, som representeras av tre punkter.](/tableau/current/sv-se/prep/sv-se/Img/prep_moreoptions_icon.png) och väljer Skapa beräknat fält >Fyll nedåt.

![Menyalternativet Fyll nedåt på menyn Skapa beräknat fält.](/tableau/current/sv-se/prep/sv-se/Img/prep_fillDown_create.png)

3. I avsnittet Gruppera efter kan du välja fält för att partitionera data när beräkningen utförs. Om du inte vill att data ska partitioneras accepterar du standardvärdet Komplett tabell.

När du har valt det första fältet kan du lägga till ytterligare Gruppera efter-fält i partitionen genom att klicka på plustecknet ![En knapp med ett plustecken.](/tableau/current/sv-se/prep/sv-se/Img/prep_addicon.png). För att sortera fälten i en annan ordning eller för att ta bort fält kan du högerklicka eller Ctrl-klicka (MacOS) och välja en åtgärd från menyn.

![Högerklicksmenyn för att ordna om eller ta bort fält.](/tableau/current/sv-se/prep/sv-se/Img/prep_filldown_reorder_menu.png)

6. I avsnittet Sortera efter väljer du ett eller flera fält som du vill använda som sorteringsordning. Det här fältet används för att ange hur raderna i tabellen ska sorteras.

Du kan också lägga till ett källradnummer i inmatningssteget för text-, CSV- eller Excel-filer om du vill sortera data i datakällordningen.

8. Klicka på plusikonen ![En knapp med ett plustecken.](/tableau/current/sv-se/prep/sv-se/Img/prep_addicon.png) för att lägga till ytterligare Sortera efter-fält i beräkningen. Du måste välja minst ett fält. Klicka på sorteringsikonen ![Sorteringsikonen. Ändrar ordningen efter fältordning från stigande (ASC) till fallande (DESC).](/tableau/current/sv-se/prep/sv-se/Img/prep_calc_diff_from_sort.png) för att ändra ordningen från stigande (ASC) till fallande (DESC). Du kan också högerklicka eller Ctrl-klicka (MacOS) och välja att ordna om eller ta bort fält i åtgärdsmenyn.
9. I avsnittet Beräkna med väljer du fältet med de värden du vill använda för att fylla nedåt. I fältet Resultat visas de värden som fyllts i nedåt i fetstil.
    
    ![Den visuella beräkningsredigeraren som visar resultatet av Fyll nedåt-beräkningen.](/tableau/current/sv-se/prep/sv-se/Img/prep_fillDown_results.png)
10. Dubbelklicka i fältets rubrik i den vänstra rutan och ge beräkningen ett namn.
11. Lägg till det nya beräknade fältet genom att klicka på Klar. I rutan Ändringar ser du beräkningen som Tableau Prep genererade. Öppna den visuella beräkningsredigeraren genom att klicka på Redigera och gör eventuella ändringar.

![Rutan Ändringar som visar beräkningssyntaxen för Fyll nedåt.](/tableau/current/sv-se/prep/sv-se/Img/prep_fillDown_syntaxCalc.png)

#### Beräkningsredigerare

1. Klicka på Skapa beräknat fält i verktygsfältet i rutan Profil eller klicka på menyn Fler alternativ![Menyn Fler alternativ, som representeras av tre punkter.](/tableau/current/sv-se/prep/sv-se/Img/prep_moreoptions_icon.png) på ett profilkort eller i ett datarutnät och välj Skapa beräknat fält > Anpassad beräkning.
2. Ange uttrycket i beräkningsredigeraren.
3. Skriv ett namn på beräkningen och klicka på Spara.

#### Exempel

Exempel på Fyll nedåt med en partition: Baserat på följande data kan du fylla i de saknade värdena nedåt i fältet Sensor Category (Givarkategori) med hjälp av funktionen `LAST_VALUE`. I det här exemplet används _Sensor-ID_ (Givar-ID) för att partitionera data, _Time Stamp_ (Tidsstämpel) för att ordna data och _Sensor Category_ (Givarkategori) för att beräkna data.

![En tabell över sensor-ID, tidsstämpel, sensorkategori och observation visas.](/tableau/current/sv-se/prep/sv-se/Img/prep_fillDown_sensorId.png)

![Dialogrutan Beräkningsredigerare som visar hur du använder funktionen Last\_Value för att göra en Fyll nedåt-beräkning med en partition.](/tableau/current/sv-se/prep/sv-se/Img/prep_fillDown_lastValue.png)

Resultatet för Fyll nedåt är markerat i beräkningsrutan.

![En tabell över sensordata, med värden för bland annat tidsstämpel, sensorkategori och observation med tomma rader ifyllda.](/tableau/current/sv-se/prep/sv-se/Img/prep_fillDown_syntaxResults.png)

Exempel på Fyll nedåt utan en partition: Baserat på följande data kan du fylla i de saknade värdena nedåt i fältet _Student_. Fältet _Källradsnummer_ har lagts till i ett inmatningssteg och används för att ordna data i källordningen. _Student_ används för att beräkna data.

![En tabell över elever, deras ämnen och betyg.](/tableau/current/sv-se/prep/sv-se/Img/prep_fillDown_int1.png)

![Dialogrutan Beräkningsredigerare som visar hur du använder funktionen Last\_Value för att göra en Fyll nedåt-beräkning utan någon partition.](/tableau/current/sv-se/prep/sv-se/Img/prep_fillDown_withoutPart.png)

Resultatet för Fyll nedåt är markerat i beräkningsrutan.

![Fyll nedåt-resultat som fyller i de saknade värdena i fältet Student](/tableau/current/sv-se/prep/sv-se/Img/prep_fillDown_calcResults.png)

## Löpande beräkning

_Stöds i Tableau Prep Builder 2023.3 och senare, Tableau Server 2023.3 och senare samt på webben i Tableau Cloud._

En löpande beräkning beräknar den kumulativa summan eller medelvärdet för ett värde och alla tidigare värden i kolumnen. Exemplet nedan visar resultatet för en löpande beräkning för summan av försäljning över tid.

![En tabell med summan av försäljningen.](/tableau/current/sv-se/prep/sv-se/Img/prep_runnngSum_int1.png)

![En löpande beräkning av försäljningssumman.](/tableau/current/sv-se/prep/sv-se/Img/prep_runningSum_int2.png)

#### Visuell beräkningsredigerare i Prep

1. På ett profilkort eller i en resultatruta klickar du på menyn Fler alternativ![Menyn Fler alternativ, som representeras av tre punkter.](/tableau/current/sv-se/prep/sv-se/Img/prep_moreoptions_icon.png) och väljer Skapa beräknat fält >Fyll nedåt.

![Skapa en löpande beräkning.](/tableau/current/sv-se/prep/sv-se/Img/prep_runningCalc_create.png)

3. I avsnittet Gruppera efter kan du välja fält för att partitionera data när beräkningen utförs. Om du inte vill att data ska partitioneras accepterar du standardvärdet Komplett tabell.

När du har valt det första fältet kan du lägga till ytterligare Gruppera efter-fält i partitionen genom att klicka på plustecknet ![En knapp med ett plustecken.](/tableau/current/sv-se/prep/sv-se/Img/prep_addicon.png). För att sortera fälten i en annan ordning eller för att ta bort fält kan du högerklicka eller Ctrl-klicka (MacOS) och välja en åtgärd från menyn.

![Högerklicksmenyn för att ordna om eller ta bort fält.](/tableau/current/sv-se/prep/sv-se/Img/prep_filldown_reorder_menu.png)

6. I avsnittet Sortera efter väljer du ett eller flera fält som du vill använda som sorteringsordning. Det här fältet används för att ange hur raderna i tabellen ska sorteras.

Du kan också lägga till ett källradnummer i inmatningssteget för text-, CSV- eller Excel-filer om du vill sortera data i datakällordningen.

8. Klicka på plusikonen ![En knapp med ett plustecken.](/tableau/current/sv-se/prep/sv-se/Img/prep_addicon.png) för att lägga till ytterligare Sortera efter-fält i beräkningen. Du måste välja minst ett fält. Klicka på sorteringsikonen ![Sorteringsikonen. Ändrar ordningen efter fältordning från stigande (ASC) till fallande (DESC).](/tableau/current/sv-se/prep/sv-se/Img/prep_calc_diff_from_sort.png) för att ändra ordningen från stigande (ASC) till fallande (DESC). Du kan också högerklicka eller Ctrl-klicka (MacOS) och välja att ordna om eller ta bort fält i åtgärdsmenyn.
9. I avsnittet Resultat väljer du den aggregering du vill utföra (SUM eller AVG) för en löpande summa eller ett glidande medelvärde.
10. Klicka på raderna i resultattabellen om du vill visa en uppdaterad förhandsvisning av det valda värdet. Kommentarer markerar vilka rader som används för att utföra beräkningen.
    
    ![Summan av en löpande beräkning för försäljningen.](/tableau/current/sv-se/prep/sv-se/Img/prep_runningCalc_sum.png)
11. Dubbelklicka i fältets rubrik i den vänstra rutan och ge beräkningen ett namn.
12. Lägg till det nya beräknade fältet genom att klicka på Klar. I rutan Ändringar ser du beräkningen som Tableau Prep genererade. Öppna den visuella beräkningsredigeraren genom att klicka på Redigera och gör eventuella ändringar.

![En redigerare för löpande beräkningar som visar beräkningar.](/tableau/current/sv-se/prep/sv-se/Img/prep_runningCalc_syntax.png)

#### Beräkningsredigerare

1. Klicka på Skapa beräknat fält i verktygsfältet i rutan Profil eller klicka på menyn Fler alternativ![Menyn Fler alternativ, som representeras av tre punkter.](/tableau/current/sv-se/prep/sv-se/Img/prep_moreoptions_icon.png) på ett profilkort eller i ett datarutnät och välj Skapa beräknat fält > Anpassad beräkning.
2. Ange uttrycket i beräkningsredigeraren. Baserat på följande data kan du till exempel beräkna totalsumman för _Försäljning_ över tid med hjälp av funktionen `RUNNING_SUM`. Data partitioneras inte och grupperas med hjälp av Komplett tabell. Fältet _Sortera_ används för att sortera i kronologisk ordning och _Försäljning_ används för att beräkna data.
    
    ![En tabell med summan av försäljningen.](/tableau/current/sv-se/prep/sv-se/Img/prep_runnngSum_int1.png)
    
    ![En beräkning med löpande summa.](/tableau/current/sv-se/prep/sv-se/Img/prep_runningCalc_withOutPart.png)
3. Skriv ett namn på beräkningen och klicka på Spara.
    
    Resultatet för löpande summa är markerat i beräkningsrutan.
    
    ![En löpande beräkning av försäljningssumman.](/tableau/current/sv-se/prep/sv-se/Img/prep_runningCalc_sumOfSales.png)