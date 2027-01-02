---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c6f3d2b47603dba81f76f1ac741efbd47556b738d0000d3082d9e5621e770d2
title: Undersök dina data
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/prep/prep_explore.md
canonical_url: https://help.tableau.com/current/prep/sv-se/prep_explore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5c4917b694587510a338d12f087a99976e7b06195cba05a62322515b8198667c
description: Examine your data in Tableau Prep by reviewing data types, distributions, and values.
---
[Hoppa till huvudinnehåll](#main-content)

# Undersök dina data

**Obs!** Från och med version 2020.4.1 kan du nu skapa och redigera flöden i Tableau Server och Tableau Cloud.Innehållet i det här avsnittet gäller alla plattformar, såvida inget annat uttryckligen anges.Mer information om hur du redigerar flöden på webben finns i **Tableau Prep på webben** i hjälpen för [Tableau Server](https://help.tableau.com/current/server/sv-se/prep_web_auth.htm) och [Tableau Cloud](https://help.tableau.com/current/online/sv-se/prep_web_auth.htm).

Använd alternativen i detta ämne för att få en god förståelse för sammansättningen av dina data för att bättre förstå de ändringar du behöver göra och effekten av de åtgärder du inkluderar i flödet.

## Granska de datatyper som tilldelats dina data

Likt Tableau Desktop tolkar Tableau Prep data i dina fält när du drar en anslutning till flödesfönstret och automatiskt tilldelar en datatyp till det.Eftersom olika databaser kan hantera data på olika sätt kan det hända att Tableau Preps tolkning inte alltid är korrekt.

Om du vill ändra en datatyp klickar du på datatypikonen och väljer rätt datatyp i snabbmenyn.Du kan ändra datatyperna Sträng eller Heltal till Datum eller Datum och tid, och Tableau Prep utlöser Auto DateParse för att ändra dessa datatyper.Om ändringen inte lyckas kommer du, precis som med Tableau Desktop, att se Null-värden i fälten istället och kan då skapa en beräkning för att utföra ändringen.

Mer information om hur du använder DateParse finns i [Konvertera ett fält till ett datumfält](https://help.tableau.com/current/pro/desktop/sv-se/data_dateparse.htm) i hjälpen för Tableau Desktop och webbredigering.

![Menyn Datatyp med tillgängliga dataroller.](/tableau/current/sv-se/prep/sv-se/Img/prep_profiledatatype.png)

Du kan ändra datatypen i inmatningssteget efter att ha anslutit till data från följande datakällor:

- Microsoft Excel
- Textfiler
- PDF-filer
- Box
- Dropbox
- Google Drive
- OneDrive

För alla andra datakällor, lägg till ett rensningssteg eller ett annat stegtyp för att utföra denna ändring.För att se en lista över tillgängliga rensningsalternativ i de olika stegtyperna, se [Om rensningsåtgärder](https://help.tableau.com/current/prep/sv-se/prep_clean.htm#Edit).

## Se storleksinformation om dina data

När du har anslutit till dina data lägger du till en tabell i flödet och lägger sedan till ett steg.Du kan använda rutan Profil för att se det aktuella tillståndet och strukturen för dina data och upptäcka nollor och avvikelser.

- **Antal fält och rader**: I det övre vänstra hörnet av rutan Profil hittar du information som sammanfattar antalet fält och rader i data vid en viss punkt i flödet.Tableau Prep avrundar till närmaste tusental.I exemplet nedan finns 21 fält och 3 000 rader i datauppsättningen.
    
    ![Den övre delen av rutan Profil med en sammanfattning av antal fält och rader i datan vid en viss punkt i flödet.](/tableau/current/sv-se/prep/sv-se/Img/prep_fields.png)
    
    När du för muspekaren över antalet fält och rader kan du se det exakta antalet rader (i detta exempel 2 848).
    
    ![Hovra högst upp i rutan Profil för att visa det exakta antalet rader.](/tableau/current/sv-se/prep/sv-se/Img/prep_fields_exact.png)
- **Datauppsättningens storlek**: Arbeta med en delmängd av dina data genom att ange antalet rader som ska inkluderas i fliken Dataprov i rutan Indata.
- **Provtagning:**För att du ska kunna interagera direkt med dina data arbetar Tableau Prep med en delmängd av dina rådata.Antalet rader bestäms av datatyperna och antalet fält som återges.Strängfält tar mer lagringsutrymme än heltal, så om du har 10 strängfält i datauppsättningen kan du få färre rader än om du hade 10 heltalsfält.
    
    Ett samplat![Stämpeln Samplad, som anger att flödesdatauppsättningen endast är ett urval av den fullständiga datauppsättningen.](/tableau/current/sv-se/prep/sv-se/Img/prep_sampledbadge.png) märke visas bredvid storleksinformationen i rutan Profil för att indikera att detta är en delmängd av din datamängd.Du kan ändra mängden data som du inkluderar i flödet.När du skapar eller redigerar flöden på webben gäller ytterligare datagränser.Mer information finns i [Konfigurera storleken på dataurvalet](https://help.tableau.com/current/prep/sv-se/prep_configure_dastaset.htm#sample).
- **Antal unika värden**: Numret bredvid respektive fältrubrik representerar de distinkta värden som finns i fältet.Tableau Prep avrundar till närmaste tusental.I exemplet nedan finns 3 000 distinkta värden representerade i fältet Beskrivning, men om du håller muspekaren över värdet kan du se det exakta antalet unika värden.
    
    ![Hovra på ett profilkort som visar det exakta antalet värden för ett fält i flödet.](/tableau/current/sv-se/prep/sv-se/Img/prep_fields2.png)

## Se fördelningen av värden eller unika värden

Som standard grupperar Tableau Prep numeriska värden, datum och datum och tid i ett fält i grupper.Dessa grupper kallas även ”klasser”.Klasserna säkerställer att du kan se fördelningen av värden som en helhet och snabbt identifiera avvikande värden och nollvärden.Klasstorleken beräknas baserat på minimi- och maximivärdena i fältet, och nollvärden visas alltid högst upp i fördelningen.

Till exempel sammanfattas (eller ”klassificeras”) order- och leveransdatum per år.Varje klass representerar ett år från januari i början av året till januari följande år och etiketteras i enlighet med detta.Eftersom det finns försäljningsdatum och leveransdatum som faller under den senare delen av 2018 och 2019 skapas en klass för följande år för dessa värden.

![Tre stapeldiagram som visar orderdatum, leveransdatum och region.Ett verktygstips som visar datum och fältinformation.](/tableau/current/sv-se/prep/sv-se/Img/prep_profiletooltip.png)

Om ett diskret (eller kategoriskt) datafält innehåller många rader eller har en fördelning som är tillräckligt stor för att inte kunna visas i fältet utan rullning kan du se en sammanfattad fördelning till höger om fältet.Du kan klicka och rulla igenom distributionen för att rikta in dig på specifika värden.

![En lista med alfabetiskt sorterade kundnamn och ett litet vågrätt stapeldiagram.](/tableau/current/sv-se/prep/sv-se/Img/prep_minimap.png)

När dina data innehåller numeriska fält eller datumfält kan du växla mellan att visa den detaljerade (diskreta) versionen av värdena eller en sammanfattad (kontinuerlig) version av värdena.Den sammanfattande vyn visar intervallet av värden i ett fält och frekvensen med vilken vissa värden visas.

Denna växling kan hjälpa dig att isolera unika värden (som antalet ”3” poster i ett fält) eller fördelningen av värden (som summan av alla ”3”-poster i ett fält)

Så här växlar du vy:

1. I rutan Profil, resultatrutan eller datarutnätet klickar du på menyn Fler alternativ![Menyn Fler alternativ, som representeras av tre punkter.](/tableau/current/sv-se/prep/sv-se/Img/prep_moreoptions_icon.png)för ett numeriskt fält eller datumfält.
    
    ![Rutan Profil i menyn Fler alternativ, med alternativet att ändra visningstillståndet från Detalj till Sammanfattning.](/tableau/current/sv-se/prep/sv-se/Img/prep_fieldcontextmenu.png)
2. I snabbmenyn väljer du Detalj för att se den detaljerade versionen av värdena, eller Sammanfattning för att se den distribuerade versionen av värdena.

## Söka i ett flöde

När du arbetar med ett flöde kan du använda flera sökalternativ för att snabbt hitta specifika steg, fält eller beräkningar som du vill granska eller arbeta med.

### Söka i hela flödet

_Stöds i Tableau Prep Builder, Tableau Cloud och Tableau Server version 2026.3 och senare._

På den översta menyn kan du använda nyckelord för att söka i hela flödet efter steg, namn på beräknade fält, beskrivningar och formeluttryck.Matchningar visas med fetstilta sökord och information på en andra rad.

![Sökresultat för nyckelord vid sökning i ett flöde i Tableau Prep.](/tableau/current/sv-se/prep/sv-se/Img/prep_search_flow.png)

1. Öppna ett flöde.
2. Klicka på ikonen Sök ![Ikon med förstoringsglas som representerar ”sökning”.](/tableau/current/sv-se/prep/sv-se/Img/prep_searchicon.png) på den översta menyn eller klicka på Ctrl+K eller Kommando+K (MacOS).
3. I sökfältet skriver du ett nyckelord för att söka i hela flödet.
4. Klicka på sökresultatet så navigerar Tableau Prep till den posten i flödet.

### Söka efter fält och värden i ett steg

I rutan Profil eller Resultat kan du söka efter fält eller värden som är av särskilt intresse för dig och använda sökresultaten för att filtrera data.

Från och med version 2021.1.1 kommer, när du söker efter fält, en ny indikator att visa dig antalet fält som hittats så att du bättre kan förstå dina sökresultat.Om inga fält hittas, visas ytterligare meddelanden.

Om du vill söka efter fält, skriv in ett fullständigt sökord eller en del av ett sökord i sökrutan på verktygsraden.

![Sökfält i Tableau Prep.](/tableau/current/sv-se/prep/sv-se/Img/prep_searchfields.png)

Så här söker du efter ett värde i ett fält:

1. Klicka på ikonen Sök ![Sökikonen.](/tableau/current/sv-se/prep/sv-se/Img/prep_searchicon.png) för ett fält och ange ett värde.
    
    ![Filtret Sökalternativ med alternativet Innehåller valt.](/tableau/current/sv-se/prep/sv-se/Img/prep_highlighting2.png)
2. Om du vill använda avancerade sökalternativ klickar du på knappen Sökalternativ....
    
    ![En lista med sökalternativ och knappar för att skapa ett filter utifrån sökningen.](/tableau/current/sv-se/prep/sv-se/Img/prep_searchoptions.png)
3. Om du vill använda sökresultaten för att filtrera data väljer du Behåll endast eller Exkludera.
    
    I flödesfönstret visas en filterikon ovanför berörda steg.

## Kopiera fältvärden i datarutnätet

_Stöds i Tableau Prep Builder och Tableau Server version 2022.3 och senare och från och med version 2022.2 (augusti) av Tableau Cloud._

Kopiera enkelt en vald uppsättning värden från datarutnätet och klistra in den i ett valfritt dokument, såsom Microsoft Excel, textfiler (.csv) eller e-post.Du kan till och med kopiera och klistra in den i SQL-redigeraren för att snabbt köra en SQL-fråga.

1. Välj ett eller flera fältvärden att kopiera i datarutnätet.
2. Högerklicka eller cmd-klicka (MacOS) på de valda fältvärdena och välj sedan Kopiera på menyn.Du kan också använda kortkommandona Ctrl + C eller cmd + C (MacOS) eller välja Kopiera på verktygsmenyn ....
    
    ![Högerklicksmenyn i datarutnätet med alternativet Kopiera.](/tableau/current/sv-se/prep/sv-se/Img/prep_datagrid_copy.png)
3. Klistra in de kopierade fälten i dokumentet eller platsen.
    
    **Obs!**Redigera > Kopiera kopierar för närvarande inte fältvärden från datarutnätet.

## Sortera värden och fält

**Rutan Profil**

Med sorteringsalternativen på ett profilkort kan du sortera klasserna (antalet värden som representeras av distributionsfälten) i stigande eller fallande ordning, eller de enskilda fältvärdena i alfabetisk ordning.

![En sorteringsmeny med alternativ för att sortera fallande, stigande, A till Ö eller Ö till A.](/tableau/current/sv-se/prep/sv-se/Img/prep_sort.png)

**Datarutnät**

Sortera radnivådetaljerna för dina fält i stigande eller fallande ordning.

![](/tableau/current/sv-se/prep/sv-se/Img/prep_grid_sort_asc.png)![](/tableau/current/sv-se/prep/sv-se/Img/prep_grid_sort_desc.png)

### Sortera om fält

_Ändra ordning på fält med hjälp av listvyn stöds i version 2022.2.1 och senare._

Du kan ändra ordningen på fälten från rutan Profil, datarutnätet eller listvyn genom att dra och släppa dem till en ny position.

Så här ändrar du ordningen på fälten:

1. Välj ett eller flera profilkort eller fält i rutan Profil, rutan Resultat, datarutnätet eller **listvyn**.
2. Dra profilkortet eller fältet tills du ser den svarta mållinjen.
3. Släpp profilkortet eller fältet där du vill ha det.  
    Rutan Profil, datarutnätet och listvyn är synkroniserade så att fältet visas i samma ordning på alla platser.Den nya ordningen för fälten är samma för alla Tableau-produkter när flöden körs och schemaläggs.

**Omsortering av datarutnät**

<table><colgroup><col style="width: 814px;"><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/prep/sv-se/Img/prep_reorder1.png" alt="Sortera om fält med omsortering av datarutnät."></td><td><img src="https://help.tableau.com/current/prep/sv-se/Img/prep_reorder2.png" alt="Fält har omsorterats med omsorteringen av datarutnätet."></td></tr></tbody></table>

**Omsortering av listvy**

<table><tbody><tr><td><img src="https://help.tableau.com/current/prep/sv-se/Img/prep_list_view_move.png" alt="Rutan Profil i listvyn visar hur man drar och släpper ett fält för att ändra ordningen."></td><td><img src="https://help.tableau.com/current/prep/sv-se/Img/prep_list_view_move2.png" alt="Rutan Profil i listvyn visar resultaten av att dra ett fält för att ändra ordning på det."></td></tr></tbody></table>

## Markera fält och värden i ett flöde

Tableau Prep gör det enkelt att hitta fält och värden i dina flödesdata.Spåra var ett fält har sitt ursprung och var det används under hela flödet i rutan Flöde, eller klicka på enskilda värden i ett profilkort eller i datarutnätet för att markera relaterade eller identiska värden.

### Spåra fält i ett flöde

I Tableau Prep kan du markera överallt där ett fält används i ett flöde - även där det har sitt ursprung - för att hjälpa dig att spåra saknade värden eller felsöka ett flöde när du inte ser de resultat du förväntar dig.

Klicka på ett fält i rutan Profil i ett rensningssteg eller i rutan Resultat i någon annan stegtyp, så kommer rutan Flöde att markera sökvägen där fältet används.

**Obs!** Detta alternativ är inte tillgängligt för inmatnings- eller utmatningsstegtyper.

![Ett arbetsflödesdiagram som visar processen att koppla order- och returdata.](/tableau/current/sv-se/prep/sv-se/Img/prep_lineage.png)

### Se relaterade värden

Du kan använda markering för att hitta relaterade värden över fält.När du klickar på ett värde i kortet Profil i rutan Profil eller resultatfönstret, markeras alla relaterade värden i de andra fälten med blått.Den blå färgen visar relationens fördelning mellan det värde du valt och värdena i de andra fälten.

Om du till exempel vill markera relaterade värden klickar du på ett värde i ett fält i rutan Profil.De relaterade värdena i andra fält blir blå och den andel av stapeln som är markerad med blått representerar graden av associering.

![En datatabell med olika celler markerade.](/tableau/current/sv-se/prep/sv-se/Img/prep_highlighting.png)

### Markera identiska värden

När du väljer ett värde i datarutnätet markeras också alla identiska värden.Dessa markeringar hjälper dig att identifiera mönster eller oegentligheter i dina data.

![En datatabell över kundköp, med celler med samma värde markerade.](/tableau/current/sv-se/prep/sv-se/Img/prep_highlighting3.png)

## Andra artiklar i det här avsnittet