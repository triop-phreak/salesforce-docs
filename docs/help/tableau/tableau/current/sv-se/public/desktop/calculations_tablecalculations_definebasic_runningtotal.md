---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ee77858525969eb1e5d5b0a0ba4b02ff4be5a3346b53e5210e24b1dbfa7a9441
title: Olika sorters tabellberäkningar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/calculations_tablecalculations_definebasic_runningtotal.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/calculations_tablecalculations_definebasic_runningtotal.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 07614700befdd0411859c8b5a8964c311b7622b1fc89c20336266c6aa8f4cd6f
description: Reference of table calculation types like Difference From, Moving, and Percent of Total.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Olika sorters tabellberäkningar

Den här artikeln beskriver de olika typer av tabellberäkningar som är tillgängliga i Tableau och när de kan användas. Enkla exempel används för att visa hur de olika beräkningarna modifierar data i en tabell. Mer information om hur du skapar och konfigurerar tabellberäkningar finns i [Skapa en tabellberäkning](https://help.tableau.com/current/public/desktop/sv-se/calculations_tablecalculations.htm#Create).

## Beräkning av typen Skillnad från

En tabellberäkning av typen Skillnad från beräknar skillnaden mellan det aktuella värdet och ett annat värde i tabellen för varje markering i visualiseringen.

Med en beräkning av Skillnad från, Procentuell skillnad från eller Procent från, finns det alltid två värden att ta hänsyn till: det aktuella värdet och värdet från vilket skillnaden ska beräknas. I de flesta fall bör du beräkna skillnaden mellan det aktuella värdet och det föregående värdet. I vissa fall kanske du dock vill ha en annan beräkning.

För att ange från vilket värde skillnaden ska beräknas:

1. Högerklicka på ett mätvärde i vyn och välj Lägg till tabellberäkning.
2. Välj ett av dessa alternativ för **Relativt till** i dialogrutan Tabellberäkning:
    
    <table style="width: 100%;" class="table--plain"><colgroup><col style="width: 15%;"><col style="width: 85%;"></colgroup><tbody><tr><td>Föregående</td><td>Beräknar skillnaden mellan det aktuella värdet och det <i>föregående</i> värdet i partitionen. Detta är standardvärdet.</td></tr><tr><td>Nästa</td><td>Beräknar skillnaden mellan det aktuella värdet och <i>nästa</i> värde i partitionen.</td></tr><tr><td>Första</td><td>Beräknar skillnaden mellan det aktuella värdet och det <i>första</i> värdet i partitionen.</td></tr><tr><td>Sista</td><td>Beräknar skillnaden mellan det aktuella värdet och det <i>sista</i> värdet i partitionen.</td></tr></tbody></table>

  

### Exempel

Ta en titt på den här texttabellen. Den visar den totala försäljningen per månad för en stor butikskedja över fyra års tid.

![En tabell som visar försäljningssiffror per månad och kvartal från 2022 till 2014.](/tableau/current/sv-se/public/desktop/sv-se/Img/calcs_table_types1.png)

Använd tabellberäkningen Skillnad för att beräkna hur försäljningen varierat (hur mycket den ökar eller minskar) per månad från ett år till nästa.

![En tabell som visar försäljning per kvartal och månad. En rad är markerad och fönstret Tabellberäkning visar alternativ för att redigera beräkningstyp och beräkningsspecifikationer.](/tableau/current/sv-se/public/desktop/sv-se/Img/calcs_table_type2.png)

Du kan se att försäljningen för januari uppvisade en skillnad på 3 944 USD mellan 2022 och 2023.

> [!TIP]
> 
> **Tips:** När du beräknar den årliga ökningen finns det inget tidigare år att jämföra det första året med, och därför lämnas kolumnen tom. Dölj den kolumn som du inte vill visa så att beräkningen inte påverkas. Mer information finns i [Dölj rader och kolumner](https://help.tableau.com/current/public/desktop/sv-se/buildmanual_shelves.htm#HideRowCol).  
>   
> Varför? Om du tar bort det första året från vyn genom att filtrera bort det tas det också bort från beräkningen. Då har det andra året inget tidigare år att jämföras med, och lämnas tomt. Genom att dölja kolumnen i stället för att filtrera den undviker du att beräkningen påverkas.

## Rörlig beräkning

För varje markering i vyn beräknar en tabellberäkning av typen Rörlig beräkning (eller _rullande_ beräkning) markeringens värde genom att aggregera ett angivet antal värden runt omkring det aktuella värdet.

En rörlig beräkning används vanligtvis för att jämna ut kortsiktiga variationer i data så att du kan se trender på längre sikt. Värdepapper är ett exempel på data med så många variationer under en och samma dag att det blir svårt att större trender bland alla upp- och nedgångar. Genom att använda en rörlig beräkning kan du definiera ett intervall med värden och summera det med hjälp av valfri aggregering.

#### Exempel

Ta en titt på den här texttabellen. Den visar den totala försäljningen per månad för en stor butikskedja över fyra års tid.

![En tabell som visar försäljningssiffror per månad och kvartal från 2022 till 2014.](/tableau/current/sv-se/public/desktop/sv-se/Img/calcs_table_types1.png)

Använd en rörlig beräkning för att ta reda på hur försäljningstrenden ser ut över tid. Du kan göra det genom att omvandla försäljningen för varje månad så att den visar genomsnittet av månadens försäljning och av de två föregående månaderna över en viss tidsperiod.

![En texttabell och alternativmenyn för tabellberäkning som visar beräkning med hjälp av en tabell (nedför och sedan tvärs över).](/tableau/current/sv-se/public/desktop/sv-se/Img/table_calculations_moving4.png)

Du kan se den genomsnittliga försäljningen över tid. Till exempel motsvarar värdet som visas för december 2024 den genomsnittliga försäljningen för oktober, november och december 2024. Värdet som visas för januari 2025 är den genomsnittliga försäljningen för november och december 2025 och januari 2025.

### Lägg till sekundär beräkning

Med tabellberäkningar för Löpande totalsumma och Rörlig beräkning har du möjligheten att transformera värden två gånger för att få resultatet du vill ha – det innebär att du kan lägga till en sekundär tabellberäkning ovanpå den primära tabellberäkningen. Du kan till exempel lägga till en initial tabellberäkning för att beräkna den löpande totalsumman för försäljningen per månad inom varje enskilt år, och sedan en sekundär beräkning för att beräkna den procentuella skillnaden från år till år för, varje månad från ett år till nästa.

Ett exempel som visar hur du skapar en sekundär beräkning finns i [Beräkning av typen Löpande totalsumma](#Running).

## Beräkning av typen Procentuell skillnad från

En tabellberäkning av typen Procentuell skillnad från beräknar skillnaden mellan det aktuella värdet och ett annat värde uttryckt i procent för varje markering i visualiseringen.

Med en beräkning av Skillnad från, Procentuell skillnad från eller Procent från, finns det alltid två värden att ta hänsyn till: det aktuella värdet och värdet från vilket skillnaden ska beräknas. I de flesta fall bör du beräkna skillnaden mellan det aktuella värdet och det föregående värdet. I vissa fall kanske du dock vill ha en annan beräkning.

För att ange från vilket värde skillnaden ska beräknas:

1. Högerklicka på ett mätvärde i vyn och välj Lägg till tabellberäkning.
2. Välj ett av dessa alternativ för **Relativt till** i dialogrutan Tabellberäkning:
    
    <table style="width: 100%;" class="table--plain"><colgroup><col style="width: 15%;"><col style="width: 85%;"></colgroup><tbody><tr><td>Föregående</td><td>Beräknar skillnaden mellan det aktuella värdet och det <i>föregående</i> värdet i partitionen. Detta är standardvärdet.</td></tr><tr><td>Nästa</td><td>Beräknar skillnaden mellan det aktuella värdet och <i>nästa</i> värde i partitionen.</td></tr><tr><td>Första</td><td>Beräknar skillnaden mellan det aktuella värdet och det <i>första</i> värdet i partitionen.</td></tr><tr><td>Sista</td><td>Beräknar skillnaden mellan det aktuella värdet och det <i>sista</i> värdet i partitionen.</td></tr></tbody></table>

  
  

#### Exempel

Ta en titt på den här texttabellen. Den visar den totala försäljningen per månad för en stor butikskedja över fyra års tid.

![En tabell som visar försäljningssiffror per månad och kvartal från 2022 till 2014.](/tableau/current/sv-se/public/desktop/sv-se/Img/calcs_table_types1.png)

Använd tabellberäkningen Procentuell skillnad från för att beräkna hur försäljningen varierar (hur mycket den ökar eller minskar) per månad från ett år till nästa. Värdena beräknas i procent.

![En texttabell med en kolumn markerad och alternativmenyn för tabellberäkning som visar beräkning med hjälp av en tabell (nedför).](/tableau/current/sv-se/public/desktop/sv-se/Img/table_calculations_pctdifffrom1.png)

2022 var skillnaden i försäljningen -69 % mellan januari och februari, men mellan februari och mars var det en enorm ökning motsvarande 1 160 %.

## Beräkning av typen Procent från

En tabellberäkning av typen Procent från beräknar ett värde som en procentandel av ett annat värde – vanligtvis som en procent av det föregående värdet i tabellen – för varje markering i visualiseringen.

Med en beräkning av Skillnad från, Procentuell skillnad från eller Procent från, finns det alltid två värden att ta hänsyn till: det aktuella värdet och värdet från vilket skillnaden ska beräknas. I de flesta fall bör du beräkna skillnaden mellan det aktuella värdet och det föregående värdet. I vissa fall kanske du dock vill ha en annan beräkning.

För att ange från vilket värde skillnaden ska beräknas:

1. Högerklicka på ett mätvärde i vyn och välj Lägg till tabellberäkning.
2. Välj ett av dessa alternativ för **Relativt till** i dialogrutan Tabellberäkning:
    
    <table style="width: 100%;" class="table--plain"><colgroup><col style="width: 15%;"><col style="width: 85%;"></colgroup><tbody><tr><td>Föregående</td><td>Beräknar skillnaden mellan det aktuella värdet och det <i>föregående</i> värdet i partitionen. Detta är standardvärdet.</td></tr><tr><td>Nästa</td><td>Beräknar skillnaden mellan det aktuella värdet och <i>nästa</i> värde i partitionen.</td></tr><tr><td>Första</td><td>Beräknar skillnaden mellan det aktuella värdet och det <i>första</i> värdet i partitionen.</td></tr><tr><td>Sista</td><td>Beräknar skillnaden mellan det aktuella värdet och det <i>sista</i> värdet i partitionen.</td></tr></tbody></table>

  
  

#### Exempel

Ta en titt på den här texttabellen. Den visar den totala försäljningen per månad för en stor butikskedja över fyra års tid.

![En tabell som visar försäljningssiffror per månad och kvartal från 2022 till 2014.](/tableau/current/sv-se/public/desktop/sv-se/Img/calcs_table_types1.png)

Använd tabellberäkningen Procent från för att beräkna procentandelen av ett tidigare värde.

![En texttabell med en kolumn markerad och alternativmenyn för tabellberäkning som visar beräkning med hjälp av en tabell (nedför).](/tableau/current/sv-se/public/desktop/sv-se/Img/table_calculations_pctfrom1.png)

2022 uppnådde februari 31 % av januari månads försäljning, medan mars uppnådde 1 260 % av försäljningen i februari osv.

## Beräkning av typen Procent av totalvärde

För varje markering i vyn beräknar en tabellberäkning av typen Procent av totalvärde ett värde som en procentandel av alla värden i den aktuella partitionen.

#### Exempel

Ta en titt på den här texttabellen. Den visar den totala försäljningen per månad för en stor butikskedja över fyra års tid.

![En tabell som visar försäljningssiffror per månad och kvartal från 2022 till 2014.](/tableau/current/sv-se/public/desktop/sv-se/Img/calcs_table_types1.png)

Använd tabellberäkningen Procent av totalvärde för att beräkna procentandelen av ett totalbelopp. Du kan till exempel beräkna hur stor andel av kvartalsförsäljningen som kommer från varje månad med hjälp av Ruta (ned). År 2022 utgör januari 19,11 % av försäljningen under kvartal 1.

![En texttabell med skärningspunkten mellan en rad och en kolumn markerad och alternativmenyn för tabellberäkning som visar beräkning med hjälp av en ruta (nedför).](/tableau/current/sv-se/public/desktop/sv-se/Img/table_calculations_pctoftotal1.png)

Använd Tabell (ned) för att beräkna procentandelen av den totala försäljningen för varje månad under ett år. Du kan till exempel se att januari står för 2,94 % av försäljningen under 2022.

![En texttabell med en kolumn markerad och alternativmenyn för tabellberäkning som visar beräkning med hjälp av en tabell (nedför).](/tableau/current/sv-se/public/desktop/sv-se/Img/table_calculations_pctoftotal2.png)

## Beräkning av typen Percentil

För varje markering i vyn rankar en tabellberäkning av typen Percentil varje värde i en partition utifrån percentilen.

#### Exempel

Ta en titt på den här texttabellen. Den visar den totala försäljningen per månad för en stor butikskedja över fyra års tid.

![En tabell som visar försäljningssiffror per månad och kvartal från 2022 till 2014.](/tableau/current/sv-se/public/desktop/sv-se/Img/calcs_table_types1.png)

Använd tabellberäkningen Percentil för att ranka den totala försäljningen för varje månad under ett år som en procentandel, i stället för med ett ordningstal (t.ex. 1 till 12).

![En texttabell med en kolumn markerad och alternativmenyn för tabellberäkning som visar beräkning med hjälp av en tabell (nedför).](/tableau/current/sv-se/public/desktop/sv-se/Img/table_calculations_percentile1.png)

Eftersom försäljningen i februari 2022 var väldigt liten jämfört med totalsumman rankas februari som 0,0 % (eller som nummer 1 av 12). I det här exemplet används stigande ordning, vilket innebär att rankningen går från minst till störst. Försäljningen under januari var något större och januari rankas därför som 9,1 % (eller som nummer 2 av 12 månader). Eftersom försäljningen 2022 var störst i november rankas november som 100 % (eller som nummer 12 av 12).

### Fallande jämfört med stigande

Stigande ordning listar värdena från lägsta till högsta. Fallande ordning listar värdena från högsta till lägsta.

## Beräkning av typen Rankning

För varje markering i vyn rankar en tabellberäkning av typen Rankning varje värde i en partition.

#### Exempel

Ta en titt på den här texttabellen. Den visar den totala försäljningen per månad för en stor butikskedja över fyra års tid.

![En tabell som visar försäljningssiffror per månad och kvartal från 2022 till 2014.](/tableau/current/sv-se/public/desktop/sv-se/Img/calcs_table_types1.png)

Använd tabellberäkningen Rankning för att ranka varje månad under ett år.

![table\_calculations\_rank1.png](/tableau/current/sv-se/public/desktop/sv-se/Img/table_calculations_rank1.png)

Eftersom försäljningen var störst i september 2022 rankas den månaden som nummer 1. Rankningen anges i fallande ordning, vilket innebär att den sorteras från störst till minst. Eftersom försäljningen var minst i februari 2022 rankas februari som nummer 12.

### Fallande jämfört med stigande

Stigande ordning listar värdena från lägsta till högsta. Fallande ordning listar värdena från högsta till lägsta. Fallande ordning används som standard med en tabellberäkningar av typen Rankning.

### Beräkningstypen Rankning

Ett problem med beräkningar av typen Rankning är att flera markeringar kan ha samma värde. Vad skulle till exempel hända om försäljningen av Tables (Bord) i regionen Central (Centrala) och Appliances (Hushållsapparater) i regionen South (Södra) var exakt samma, t.ex. 36 729 USD? I Tableau kan du ange hur sådana fall ska hanteras genom att lägga till ett till ytterligare fält när du valt Rankning som Beräkningstyp.

De tillgängliga alternativen visas här. Nummerföljden i början visar hur varje alternativ skulle ranka en uppsättning med fyra värden, varav två är identiska:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 40%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 60%;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Alternativ</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Resultat</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Konkurrens (1, 2, 2, 4)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Identiska värden tilldelas identisk rankning. Det största värdet rankas som&nbsp;1 och de efterföljande två identiska värdena rankas båda som&nbsp;2. Det minsta värdet rankas som&nbsp;4.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ändrad konkurrens (1, 3, 3, 4)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Identiska värden tilldelas identisk rankning. Det största värdet rankas som&nbsp;1 och de efterföljande två identiska värdena rankas båda som&nbsp;3. Det minsta värdet rankas som&nbsp;4.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tät (1, 2, 2, 3)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Identiska värden tilldelas identisk rankning. Värdet som kommer efter de duplicerade värdena beräknas som om de duplicerade värdena var ett enda värde.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Unik (1, 2, 3, 4)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Duplicerade värden får unika rankningar, baserat på den riktning som används för att beräkna rankningen.</td></tr></tbody></table>

## Beräkning av typen Löpande totalsumma

För varje markering i vyn aggregerar en tabellberäkning av typen Löpande totalsumma värdena i en partition kumulativt. Det här kan göras genom att summera värden, beräkna ett medelvärde eller ersätta alla värden med antingen det minsta eller största faktiska värdet.

### Ett exempel att följa

Ta en titt på den här texttabellen. Den visar den totala försäljningen per månad för en stor butikskedja över fyra års tid.

![En tabell som visar försäljningssiffror per månad och kvartal från 2022 till 2014.](/tableau/current/sv-se/public/desktop/sv-se/Img/calcs_table_types1.png)

Du vill visa en löpande totalsumma av försäljningen för varje år, så att varje månads försäljning adderas till försäljningen för alla föregående månader.

### Skapa den grundläggande vyn

1. Anslut till datakällan Urval - Superstore.
2. Klicka och dra fältet Orderdatum i Datumfältet och dra det till hyllan Kolumner.
    
    Standardalternativet för datumnivå är YEAR(Orderdatum).
3. Klicka och dra Orderdatum igen och släpp det nu på hyllan Rader.
4. Klicka på höger sida av fältet för att öppna snabbmenyn. Välj sedan Kvartal.
    
    ![Ett datumfälts snabbmeny som visar den diskreta datumdelen kvartal.](/tableau/current/sv-se/public/desktop/sv-se/Img/table_calculations_base2.png)
    
    Två alternativ med namnet Kvartal visas. Se till att du väljer det första.
    
    Fältet visar nu QUARTER(Orderdatum).
    
    **Obs!** Om du skapar vyn på webben ser menyn lite annorlunda ut.
5. Klicka och dra Orderdatum en tredje gång och släpp det på hyllan Rader till höger om QUARTER(Orderdatum).
6. Klicka på höger sida av fältet för att öppna snabbmenyn. Välj Månad (återigen väljer du det första av två visade alternativ med namnet Månad). Fältet visar nu MONTH(Orderdatum).
7. Dra Försäljning från Datumfältet och släpp det på kortet Markeringar.

Nu har du skapat en grundläggande vyn som visar försäljning för en fyraårsperiod per månad, kvartal och år.

### Lägga till en tabellberäkning av typen Löpande totalsumma i basvyn

1. Klicka på fältet SUM(Försäljning) på kortet Markeringar och välj Lägg till tabellberäkning....
2. Välj Löpande totalsumma som Beräkningstyp i dialogrutan Tabellberäkning.
3. Välj Tabell (ned) i listan Beräkna med.
    
    Den markerade delen i vyn visar hur värdet för Bearbeta med definierar omfattningen av beräkningen i vyn:
    
    ![En tabell över månadssummor för order med ett års kolumn markerad.](/tableau/current/sv-se/public/desktop/sv-se/Img/table_calculations_running1.png)
    
    När värdena i den ursprungliga textvyn jämförs med värdena i den här vyn ser vi att resultatet stämmer. Månadsvärdena stiger stadigt. Värdet för december (494 040) är samma värde som du ser om du visar slutsummorna för kolumnen (öppna menyn Analys, välj Totalsummor > Visa slutsummor för kolumn).
4. Klicka på krysset i det övre högra hörnet av dialogrutan Tabellberäkning för att stänga den.

### Den löpande totalsumman kan vara en annan aggregering

Värdena i en tabellberäkning av typen Löpande totalsumma kan uppdateras med andra aggregeringar än summering. Välj något av följande alternativ i listrutan strax under fältet Beräkningstyp:

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><span class="uicontrol">Aggregering</span></td><td><span class="uicontrol">Betydelse</span></td></tr><tr><td>Summa</td><td>Varje värde adderas till det föregående värdet.</td></tr><tr><td>Genomsnitt</td><td>Den löpande totalsumman är ett genomsnitt av det aktuella och alla föregående värden.</td></tr><tr><td>Minimum</td><td>Alla värden ersätts med det lägsta värdet i den ursprungliga partitionen.</td></tr><tr><td>Max</td><td>Alla värden ersätts med det högsta värdet i den ursprungliga partitionen.</td></tr></tbody></table>

### Starta om alla alternativ

Alternativet Starta om alla är bara tillgängligt när du väljer Specifika dimensioner i dialogrutan Tabellberäkningar och när fler än en dimension har valts i fältet direkt under alternativen Beräkna med – det vill säga när fler än en dimension har definierats som ett adresseringsfält.

![Avsnittet Beräkna med i ett tabellberäkningsfönster med specifika dimensioner valda](/tableau/current/sv-se/public/desktop/sv-se/Img/table_calculations_restartingevery.png)

Starta om varje är inte tillgängligt när du definierar en tabellberäkning med något annat av alternativen Beräkna med.

Du kan använda den här inställningen för att ange en brytpunkt (en omstart av beräkningen) i vyn baserat på en viss dimension.

#### Starta om alla kan vara användbart i följande situationer:

- Med datum eller andra hierarkier, om du startar om varje månad, när du tar in år eller kvartal, kan Tableau att partitionera automatiskt.
- Med icke-hierarkier påverkas sorteringen av Starta om alla. Om du vill ha adressen på Produkter och partitionera per Län, men även vill att produkterna sorteras efter SUM(Sales) inom varje län, måste du inkludera Län som ett adresseringsfält under Specifika dimensioner, men sedan starta om alla län. Annars skulle sorteringen per SUM(Sales) baseras på varje produkts summa av försäljning i alla län.

Om du till exempel använder resultatet från beräkningen av Löpande totalsumma kan du se effekten av Starta om varje genom att göra följande:

1. Klicka på fältet SUM(Försäljning) på kortet Markeringar och välj Redigera tabellberäkning.
2. Välj Specifika dimensioner i dialogrutan Tabellberäkning.
    
    Observera att de två dimensionerna nu är markerade i listrutan för dimensioner: Kvartal för orderdatum och Månad för orderdatum. Dessa fält är adresseringsfälten, och eftersom mer än ett fält används för adressering så är Starta om varje tillgängligt.
    
    I listrutan **Starta om varje** kan du välja följande alternativ:
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Inget</span></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Anger att beräkningen ska utföras på den mest detaljerade nivån. Det här är standardalternativet. Vyn ändras inte med det här alternativet.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><span class="uicontrol">Kvartal för orderdatum</span></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Anger att beräkningen ska utföras på kvartalsnivå.</td></tr></tbody></table>
3. Om du väljer Kvartal för Orderdatum uppdateras vyn så att du ser ändringens effekter:
    
    ![En texttabell med skärningspunkten mellan en rad och en kolumn markerad.](/tableau/current/sv-se/public/desktop/sv-se/Img/table_calculations_running2.png)
    
    Nu startar beräkningen om varje kvartal. Klicka bort dialogrutan Tabellberäkning (så att färgmarkeringen försvinner), så ser du allt tydligare.
4. Klicka på krysset i det övre högra hörnet av dialogrutan Tabellberäkning för att stänga den.

### Lägg till sekundär beräkning

Med tabellberäkningar för Löpande totalsumma och Rörlig beräkning har du möjligheten att transformera värden två gånger för att få resultatet du vill ha – det innebär att du kan lägga till en sekundär tabellberäkning ovanpå den primära tabellberäkningen. Du kan till exempel lägga till en initial tabellberäkning för att beräkna den löpande totalsumman för försäljningen per månad inom varje enskilt år, och sedan en sekundär beräkning för att beräkna den procentuella skillnaden från år till år för, varje månad från ett år till nästa.

Gör det genom att först lägga till den primära tabellberäkningen, på det sätt som beskrevs tidigare. Gör sedan följande:

1. Klicka på fältet SUM(Försäljning) på kortet Markeringar och välj Redigera tabellberäkning.
2. Klicka på Lägg till sekundär beräkning i dialogrutan Tabellberäkning.
3. I den andra rutan väljer du Procentuell skillnad från under Sekundär beräkningstyp.
4. Du behöver inte ändra något under Beräkna med: Tabell (över) är rätt alternativ.
    
    ![Ett tabellberäkningsfönster där du kan anpassa beräkningar.](/tableau/current/sv-se/public/desktop/sv-se/Img/table_calculations_running3.png)
5. Stäng dialogrutan Tabellberäkning genom att klicka på krysset i det övre högra hörnet.
    
    Nu visar vyn det du behöver – den årliga procentuella skillnaden av en löpande totalsumma:
    
    ![En tabell som visar beställningskvantiteter per månad och år.](/tableau/current/sv-se/public/desktop/sv-se/Img/table_calculations_running4.png)
    
    ## Se även
    
    [Skapa en tabellberäkning](https://help.tableau.com/current/public/desktop/sv-se/calculations_tablecalculations.htm#Create)
    
    [Grunderna: adressering och partitionering](https://help.tableau.com/current/public/desktop/sv-se/calculations_tablecalculations.htm#Basics)