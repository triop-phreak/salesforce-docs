---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 43e3938fdf035ed0b6faa0a94a1684abfe29ad5b946560db765780d171d1bfa9
title: Skapa och använd parametrar i flöden
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/prep/prep_parameters.md
canonical_url: https://help.tableau.com/current/prep/sv-se/prep_parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 03da427248fb9e484cafc673ccf0d59a294994327bb9a2d9a0d53ce1d58376e5
description: Create and use parameters in Tableau Prep flows.
products:
  - Tableau Prep
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa och använd parametrar i flöden

_Stöds i Tableau Prep Builder version 2021.4.1 och senare och på webben i Tableau Cloud och Tableau Server version 2021.4.0 och senare_

**Obs!** Innehållet i detta ämne gäller för att skriva flöden i Tableau Prep Builder och på webben, såvida inte annat uttryckligen anges. Mer information om hur du redigerar flöden på webben finns i Tableau Prep på webben i hjälpen för [Tableau Server](https://help.tableau.com/current/server/sv-se/prep_web_auth.htm) och [Tableau Cloud](https://help.tableau.com/current/online/sv-se/prep_web_auth.htm).

Om du återanvänder flöden ofta med olika data med samma schema kan du skapa och tillämpa användarparametrar på dina flöden för att enkelt växla mellan scenarier. En parameter är ett globalt platshållarvärde, till exempel en siffra, ett textvärde eller ett booleskt värde som kan ersätta ett konstant värde i ett flöde.

Istället för att bygga och underhålla flera flöden kan du nu bygga ett flöde och använda parametrar för att köra flödet med dina olika datauppsättningar. Du kan till exempel skapa en parameter för olika försäljningsregioner och sedan tillämpa ett parametervärde för inmatningsfilens sökväg och köra flödet med bara den regionens data.

![Tableau Prep Builder med dialogrutan Skapa parameter öppen. En parameter som heter Regioner skapas.](/tableau/current/sv-se/prep/sv-se/Img/prep_parameters_add.png)

Från och med Tableau Prep Builder- och Tableau Cloud-version 2023.2 kan du också lägga till systemparametrar till filens eller den publicerade datakällans utdatanamn för att automatiskt lägga till en tidsstämpel varje gång du kör flödet.

![Lägg till systemparametrar i filens eller den publicerade datakällans utdatanamn för att automatiskt lägga till en tidsstämpel varje gång du kör flödet.](/tableau/current/sv-se/prep/sv-se/Img/prep_system_parameters.png)

## Var kan jag tillämpa parametrar?

Du kan tillämpa användarparametrar på filnamn, sökvägar, tabellnamn, filteruttryck och beräknade fält, beroende på stegtyp. Från och med version 2022.1.1 kan du även inkludera värden för åsidosättning av parametrar när du kör flöden med hjälp av REST API. Mer information finns i [Flödesmetoder](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_flow.htm) i Tableau REST API-hjälpen.

Du kan tillämpa systemparametrar (version 2023.2 och senare) på utdatanamn för filer och publicerade datakällor.

I följande tabell anges de platser där du kan tillämpa parametrar för varje stegtyp.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Stegtyp</th><th>Parameterplats</th></tr><tr><td>Indata</td><td><p>Användarparametrar:</p><ul><li>Anslut till fil: Använd parametrar i filnamnet eller filsökvägen</li><li>Anslut till databas: Använd parametrar för tabellnamnet och i Anpassad SQL</li><li>Uttrycksredigerare: filter</li></ul></td></tr><tr><td>Utdata</td><td><p>Användar- eller systemparametrar:</p><ul><li>Utmatning till fil: Tillämpa användarparametrar på filnamnet eller filsökvägen och, från och med version 2022.1.1, på Microsoft Excel-kalkylbladsnamn. Tillämpa systemparametrar på filnamnet.</li><li>Utmatning till server: Tillämpa användar- eller systemparametrar på namnet på den publicerade datakällan</li><li>Utmatning till databas: Tillämpa användarparametrar på tabellnamnet och, från och med version 2022.1.1, på SQL-skript som du kör före eller efter att ha skrivit flödesutmatningen till en databas.</li></ul></td></tr><tr><td>Rensa, Nya rader, Pivotera, Koppla, Förena</td><td><p>Användarparametrar:</p><ul><li>Uttrycksredigerare: filter och beräknade fältvärden</li></ul></td></tr><tr><td>Aggregera</td><td><p>Användarparametrar:</p><ul><li>Uttrycksredigerare: filter</li></ul></td></tr><tr><td>Skript</td><td><p>Användarparametrar:</p><ul><li>Uttrycksredigerare: filter och beräknade fältvärden</li></ul></td></tr><tr><td>Prognos</td><td><p>Användarparametrar:</p><ul><li>Uttrycksredigerare: filter och beräknade fältvärden</li></ul></td></tr></tbody></table>

## Skapa användarparametrar

Användarparametrar är specifika för flödet där de används. Skapa parametrar från den översta menyn och definiera sedan de värden som gäller för dem. Du kan även definiera parametrar som accepterar alla värden, vilket innebär att alla flödesanvändare kan ange valfritt värde när de kör flödet.

Du kan göra parametervärden för flöden obligatoriska eller valfria. När du kör flödet uppmanas användarna att ange parametervärdena. Obligatoriska parametervärden måste anges innan användaren kan köra flödet. Valfria parametervärden kan anges eller så kan du acceptera det aktuella (standard) värdet. Parametervärdena tillämpas sedan på flödeskörningen överallt där parametern används.

**Obs!** För att köra eller schemalägga flöden som inkluderar parametrar på Tableau Server eller Tableau Cloud måste din administratör aktivera inställningen Flödesparametrar på din server. Mer information finns i **Skapa och interagera med flöden på webben** i [Tableau Server](https://help.tableau.com/current/server/sv-se/web_author_flows.htm#flow-parameters)\- eller [Tableau Cloud](https://help.tableau.com/current/online/sv-se/web_author_flows.htm#flow-parameters)\-hjälpen.

1. Klicka på ikonen Parameter![Ikonen för Tableau Prep-parametrar.](/tableau/current/sv-se/prep/sv-se/Img/prep_parameter_icon.png) på den översta menyn och klicka sedan på Skapa parameter.
    
    ![Dialogrutan Skapa en parameter med beskrivningen ”Definiera variabler som användare kan specificera när flöden körs i Tableau Prep Builder eller på webben”. Knappen Skapa parameter är vald.](/tableau/current/sv-se/prep/sv-se/Img/prep_parameters_create.png)
2. I dialogrutan Skapa parameter anger du ett namn och en beskrivning (valfritt). Parameternamnet måste vara unikt. Detta är värdet som visas i användargränssnittet när du lägger till en parameter.
    
    Om du inkluderar en beskrivning kan användarna se denna information genom att hålla muspekaren över (från och med version 2022.1.1) parameterlistan och var parametrarna används.
    
    ![Dialogrutan Skapa parameter är öppen och en parameter med namnet Regioner skapas. Beskrivningen är Försäljningsregioner, datatypen är Sträng och det aktuella värdet är Söder. De tillåtna värdena är inställda på Lista. Rutan Kräv val vid körningstid är markerad. ](/tableau/current/sv-se/prep/sv-se/Img/prep_parameters_create2.png)
3. Välj en av följande datatyper. Parametervärdena måste matcha datatypen som du väljer.
    - Antal (heltal eller decimal)
    - Sträng
    - Booleskt
4. Ange Tillåtna värden. Dessa är de värden som användarna kan ange i parametern.
    - Alla: Med det här alternativet kan användare skriva in valfritt värde för parametern, även när flödet körs.
        
        **Obs!** Det kan utgöra en säkerhetsrisk att använda detta alternativ för parametrar som kan användas i in- och utmatningssteg. Anpassade SQL-frågor som tillåter att något värde matas in kan till exempel utsätta dina datatillgångar för SQL-injektionsattacker.
    - Lista: Ange en lista över värden som användare kan välja mellan när de använder parametern. Om du vill ange flera värden trycker du på **Retur** efter varje post.
5. (valfritt) Välj Kräv val vid körningstid (Fråga efter värde vid körningstid i tidigare versioner). Detta gör att parametern krävs. Användaren måste ange ett värde när flödet körs eller schemaläggs.
6. Ange ett Aktuellt värde. Detta är ett obligatoriskt värde och fungerar som ett standardvärde för parametern.
    - Alla: Ange ett värde.
    - Lista: Tableau använder det första värdet i din lista. Använd alternativen i listrutan för att ändra det.
    - Boolesk: Välj Sant eller Falskt.
7. Klicka på OK för att spara parametern.

### Ändra användarparameterns standardvärde

När du skapar en användarparameter måste du ange ett aktuellt (standard) värde. Om en parameter ingår i ett flöde används detta värde för att:

- Köra anpassade SQL-frågor som definierats i ett inmatningssteg.
- Fylla i valfria parametrar som inte specificeras vid körningstid.
- Ersätt parametern som ett statiskt värde i sparade steg (version 2022.1.1 och senare).
- Ersätt parametern som ett statiskt värde i filsökvägar vid publicering av flöden med paketerade datauppsättningar.

Du kan ändra värdet när du vill. Du kan redigera parametern eller använda knappen Ställ in i parameterlistan på den översta menyn. Du kan använda knappen Ställ in i flödet var som helst där parametern tillämpas. När du gör detta återställer den parameterns aktuella (standard) värde överallt där parametern används, även i anpassade SQL-frågor.

#### Redigera användarparametrar

1. Klicka på ikonen Parameter![Ikonen för Tableau Prep-parametrar.](/tableau/current/sv-se/prep/sv-se/Img/prep_parameter_icon.png) på den översta menyn.
2. Klicka på Redigera parameter.
3. I dialogrutan Redigera parameter gör du eventuella ändringar och klickar sedan på OK.
    
    ![Dialogrutan Skapa parameter är öppen och en parameter med namnet Regioner håller på att redigeras. Beskrivningen är Försäljningsregioner, datatypen är Sträng och det aktuella värdet är Central. De tillåtna värdena är inställda på Lista. Rutan Kräv val vid körningstid är markerad.](/tableau/current/sv-se/prep/sv-se/Img/prep_parameters_edit2.jpg)

#### Återställ standardvärden för användarparameter

För att snabbt återställa parameterns standardvärde, använd knappen Ställ in. Knappen visar en räkning som anger antalet platser i flödet där parametern används.

Om du vill markera vilka steg i flödet som använder parametern klickar du på Visa i flöde i dialogrutan Parameter. Du går direkt till det steget om det bara finns en plats där parametern används med rutan Profil öppen.

1. Gör något av följande:
    - Välj ikonen Parameter ![Ikonen för Tableau Prep-parametrar.](/tableau/current/sv-se/prep/sv-se/Img/prep_parameter_icon.png) i den översta menyn. Använd det här alternativet för att återställa parametervärden som används var som helst i flödet, eller när de används i filter och i beräknade fält.
        
        ![Dialogrutan Parameter är öppen och beskrivningen för Valfri sträng är CoffeeChain. Alternativet Visa i flöde visar att det finns i fyra flöden. Beskrivningen för Stränglista är Norr och alternativet Visa i flöde visar att det finns i fem flöden.](/tableau/current/sv-se/prep/sv-se/Img/prep_parameters_edit3.jpg)
    - Välj parametern där den tillämpas i flödet. Du kan använda det här alternativet för parametrar som används i filnamn, filsökvägar, tabellnamn, anpassad SQL och före och efter SQL-skript.
        
        ![En dialogruta med Region inställt på Central.](/tableau/current/sv-se/prep/sv-se/Img/prep_parameters_set2.png)
2. Välj eller ange parametervärdet.
3. Välj Ställ in för att tillämpa ändringen.

## Tillämpa parametrar på ditt flöde

När du har skapat användarparametrar kan du tillämpa dem på olika platser under hela flödet, beroende på stegtypen. När flödet körs tillämpas parametervärdena på det flödet för att producera utdata för det specifika datascenariot.

Systemparametrar (version 2023.2 och senare) genereras automatiskt när du kör flödet. Tillämpa dem helt enkelt på namnet på utmatningssteget så uppdateras parametern dynamiskt med datum och tid för flödets körstart, varje gång flödet körs.

### Tillämpa parametrar på inmatningssteg

Du kan använda användarparametrar för att ersätta ett filnamn, delar av filsökvägen, ett databastabellnamn eller när du använder Anpassad SQL i ett inmatningssteg.

#### Filnamn eller filsökväg

_Det här alternativet är inte tillgängligt när du redigerar flöden på webben._

Du kan inkludera användarparametrar i din filsökväg, med vissa undantag. Från och med version 2022.1.1 kan du även se en förhandsgranskning av parametervärdena.

**Undantag**

- Från och med version 2022.1.1 kan du schemalägga och köra flöden på webben som innehåller parametrar i sökvägen till indatafilen. Om du använder en tidigare version kör du flöden i Tableau Prep Builder eller från kommandoraden.
- Det kräver att du har en direkt filanslutning om du ska kunna inkludera parametrar i filsökvägen vid publicering av flöden till webben. Annars konverteras parametern till ett statiskt värde med Aktuellt värde.
    
    **Obs!** Direkta filanslutningar kräver att filplatserna är inkluderade i organisationens säkerhetslista. Mer information finns i [Godkännandelista med in- och utdataplatser](https://help.tableau.com/current/server/sv-se/prep_conductor_configure_network_shares.htm) i Tableau Server-hjälpen.

**Tillämpa en användarparameter på ett filnamn eller en sökväg**

1. På fliken Inställningar i filsökvägen placerar du markören på den plats där du vill lägga till parametern.
2. Välj parameterikonen ![Ikonen för Tableau Prep-parametrar.](/tableau/current/sv-se/prep/sv-se/Img/prep_parameter_icon.png) och välj din parameter.
    
    ![Fliken Inställningar är vald och ikonen Parameter är vald. De tillgängliga alternativen är Regioner och Försäljningsår.](/tableau/current/sv-se/prep/sv-se/Img/prep_parameters_file2.png)
3. Visa en förhandsgranskning av parametervärdet. Aktuellt (standard) värde visas i förhandsgranskningen. Du uppmanas att välja eller ange parametervärdet när du kör flödet.
    
    ![Fliken Inställningar är vald och Anslutningsinformation, inklusive filplatsen, visas.](/tableau/current/sv-se/prep/sv-se/Img/prep_parameters_file_preview.jpg)

#### Databastabell

När användarparametrar används i tabellnamn måste hela tabellnamnet vara parametern. För närvarande stöds inte användning av parametrar för delar av ett tabellnamn.

**Obs!** Det finns ännu inte något stöd för användning av en parameter för ett tabellnamn i en Google BigQuery-inmatningsanslutning.

1. Klicka på listrutan i fältet Tabell på fliken Inställningar.
2. Välj Använd parameter och välj sedan parametern i listan.
    
    ![Fältet Tabell listar möjliga returer.](/tableau/current/sv-se/prep/sv-se/Img/prep_parameters_table.png)

#### Anpassad SQL

1. Klicka på Anpassad SQL i rutan Anslutningar.
2. Skriv eller klistra in frågan i textrutan på fliken Anpassad SQL.
3. Välj parameterikonen ![Ikonen för Tableau Prep-parametrar.](/tableau/current/sv-se/prep/sv-se/Img/prep_parameter_icon.png) och välj din parameter.
    
    ![Fliken Anpassad SQL är vald och visar en SQL-frågeredigerare med frågan ”SELECT \* FROM \[dbo\]. \[order\] WHERE \[order\].” ](Img/prep_parameters_CustomSQL.png)
4. Välj Kör för att köra din fråga. Du kommer inte att uppmanas att ange ett parametervärde tills du kör flödet. Frågan körs istället initialt med parametern Aktuellt värde.
    
    **Obs!** Om parametern används någon annanstans i flödet och Aktuellt värde återställs kan den ändringen påverka din fråga.

### Tillämpa användarparametrar på utmatningssteg

I ett utmatningssteg kan du tillämpa användarparametrar på följande platser:

- Filnamn
- Avsnitt av din filsökväg
- Publicerat datakällsnamn
- Databastabellens namn
- Microsoft Excel-kalkylbladsnamn (version 2022.1.1 och senare)
- Anpassade SQL-skript som körs före eller efter att flödesdata skrivs till en databas (version 2022.1.1 och senare)

#### Filnamn eller filsökväg

_Det här utmatningsalternativet är inte tillgängligt när du skapar eller redigerar flöden på webben._

1. Välj Fil i listrutan Spara utdata till i rutan Utdata.
2. Klicka på parameterikonen i fältet Namn eller Plats och ![Ikonen för Tableau Prep-parametrar.](/tableau/current/sv-se/prep/sv-se/Img/prep_parameter_icon.png) välj din parameter.
    
    För filsökvägen placerar du markören på den plats där du vill lägga till parametern.
    
    ![Dialogrutan Spara utdata till är inställd på Arkiv.](/tableau/current/sv-se/prep/sv-se/Img/prep_parameters_output_file_name2.png)
    
    När du kör flödet uppmanas du att ange parametervärden.

#### Publicerat datakällsnamn

1. Välj Publicerad datakälla i rutan Utdata i listrutan Spara utdata till.
2. Klicka på parameterikonen ![Ikonen för Tableau Prep-parametrar.](/tableau/current/sv-se/prep/sv-se/Img/prep_parameter_icon.png) och välj din parameter i fältet Namn.
    
    ![Dialogrutan Spara utdata till är öppen. Parameterikonen har valts och en meny för att välja parameter är öppen. ](/tableau/current/sv-se/prep/sv-se/Img/prep_parameters_output_pds_name.png)
    
    När du kör flödet uppmanas du att ange parametervärden.

#### Databastabell och före och efter anpassad SQL

1. Välj Databastabell i listrutan Spara utdata till på fliken Utdata.
2. Välj Använd parameter i fältet Tabell och välj sedan parametern i listan.
    
    ![Dialogrutan Spara utdata till är inställd på Databastabell. Alternativet Tabell är öppet och Använd parameter är valt.](/tableau/current/sv-se/prep/sv-se/Img/prep_parameters_output_table_name.png)
3. (Valfritt) Klicka på fliken Anpassad SQL. Från och med version 2022.1.1 kan du ange ett SQL-skript med parametrar att köra Före och Efter att data skrivs till tabellen. Om du vill inkludera en parameter klickar du på Infoga parameter och väljer din parameter.
    
    Mer information om hur du använder SQL-skript när du skriver utdata till en databas finns i [Spara flödesutdata till externa databaser](https://help.tableau.com/current/prep/sv-se/prep_save_share.htm#write_to_DB).
    
    **Obs!** Du måste manuellt ta bort parametrar som används i SQL-skript. Mer information finns i [Ta bort användarparametrar manuellt](#delete_earlier_version).
    
    ![Alternativet Spara utdata till är inställt på Databastabell. Fliken Anpassad SQL är vald och en parameter infogas.](/tableau/current/sv-se/prep/sv-se/Img/prep_parameters_before_after_sql.jpg)
    
    När du kör flödet uppmanas du att ange parametervärden.

### Tillämpa systemparametrar på utmatningssteg

I ett utmatningssteg kan du tillämpa systemparametrar för datum och tid på följande platser:

- Filnamn
- Publicerat datakällsnamn

#### Filnamn

_Det här utmatningsalternativet är inte tillgängligt när du skapar eller redigerar flöden på webben._

1. Välj Fil i listrutan Spara utdata till i rutan Utdata.
2. I fältet Namn klickar du på parameterikonen ![Ikonen för Tableau Prep-parametrar.](/tableau/current/sv-se/prep/sv-se/Img/prep_parameter_icon.png) och väljer bland följande kördatums- eller körtidsparametrar. Du kan kombinera flera systemparametrar för att skapa vilken tidsstämpel du än behöver.
    
    **Kördatum**
    
    - Datum: ÅÅÅÅ-MM-DD, ÅÅÅMMDD, DD-MM-ÅÅÅÅ
    - Månad: månadsnamn, månadsnummer
    - Veckonummer
    - Kvartalsnummer
    - Årsnummer
    
    Körtid
    
    - ÅÅÅÅ-MM-DD\_HH-MM-SS (24 timmar)
    - ÅÅÅÅMMDD\_HHMMSS (24 timmar)
    
    När du kör flödet tillämpar Tableau Prep flödesstarttiden med din lokala tidszon eller serverns tidszon.

#### Publicerat datakällsnamn

1. Välj Publicerad datakälla i rutan Utdata i listrutan Spara utdata till.
2. I fältet Namn klickar du på parameterikonen ![Ikonen för Tableau Prep-parametrar.](/tableau/current/sv-se/prep/sv-se/Img/prep_parameter_icon.png) och väljer bland följande kördatums- eller körtidsparametrar. Du kan kombinera flera systemparametrar för att skapa vilken tidsstämpel du än behöver.
    
    **Kördatum**
    
    - Datum: ÅÅÅÅ-MM-DD, ÅÅÅMMDD, DD-MM-ÅÅÅÅ
    - Månad: månadsnamn, månadsnummer
    - Veckonummer
    - Kvartalsnummer
    - Årsnummer
    
    Körtid
    
    - ÅÅÅÅ-MM-DD\_HH-MM-SS (24 timmar)
    - ÅÅÅÅMMDD\_HHMMSS (24 timmar)
    
    När du kör flödet tillämpar Tableau Prep flödesstarttiden med din lokala tidszon eller serverns tidszon.

### Tillämpa användarparametrar på filterberäkningar

Använd användarparametrar för att filtrera data under hela flödet. Filtrera datauppsättningen i inmatningssteget eller använd filterparametrar på steg- eller fältvärdesnivån. Använd till exempel en filterparameter för att endast mata in data för en specifik region eller filterdata i ett steg till en specifik avdelning.

**Obs!** Från och med version 2022.1 kan du använda Kopiera och Klistra in för att återanvända filterberäkningar med parametrar i andra flöden när samma parameter finns med samma namn och datatyp.

1. Från inmatningssteget eller verktygsfältet i rutan Profil väljer du Filtrera värden. Om du vill lägga till ett parameterfilter i ett fält väljer du menyn Fler alternativ![Menyn Fler alternativ, som representeras av tre punkter.](/tableau/current/sv-se/prep/sv-se/Img/prep_moreoptions_icon.png) och sedan Filter > Beräkning.
2. I beräkningsredigeraren Lägg till skriver du in namnet på parametern för att välja den i listan (parametern visas i lila) och klickar sedan på Spara för att spara filtret.
    
    ![Dialogrutan Lägg till filter, med beräkningen \[region\]=\[regioner\].](Img/prep_parameters_filter.png)
    
    När du kör flödet uppmanas du att ange parametervärden.

### Tillämpa användarparametrar på beräknade fält

Använd användarparametrar för att ersätta konstanta värden i beräkningar som du använder under hela flödet. Du kan tillämpa beräkningsparametrar på steg- eller fältvärdesnivå.

**Obs!** Från och med version 2022.1 kan du använda Kopiera och Klistra in för att återanvända beräkningar med parametrar i andra flöden när samma parameter finns med samma namn och datatyp.

1. Klicka på Skapa beräknat fält från verktygsfältet i rutan Profil. Om du vill lägga till en parameter i en beräkning på ett fält väljer du menyn Fler alternativ![Menyn Fler alternativ, som representeras av tre punkter.](/tableau/current/sv-se/prep/sv-se/Img/prep_moreoptions_icon.png) och sedan Skapa beräknat fält > Anpassad beräkning.
2. I beräkningsredigeraren Lägg till fält, ange din beräkning och skriv in namnet på parametern för att välja den i listan och klicka sedan på Spara för att spara beräkningen.
    
    ![Dialogrutan Lägg till fält är öppen. Fältnamn är I försäljningsår?. Beräkningsområdet visar formeln YEAR(\[orderdatum\]) = \[försäljningsår\]. Dialogrutan bekräftar att beräkningen är giltig och den här beräkningen returnerar året för ett givet datum som ett heltal. ](Img/prep_parameters_calc.png)
    
    När du kör flödet uppmanas du att ange parametervärden.

## Ta bort användarparametrar

Om du vill ta bort användarparametrar som du inte längre behöver klickar du på Ta bort parameter i dialogrutan Redigera parameter. Detta tar bort varje instans av parametern som används under hela flödet och ersätter den med parameterns aktuella värde. Åtgärden kan inte ångras.

**Obs!** Alternativen för att ta bort parametrar i ett flöde varierar beroende på din version. Använd instruktionerna nedan för version 2022.1 och senare. Använd [Ta bort användarparametrar manuellt](#delete_earlier_version) för tidigare versioner och för att ta bort parametrar som används i anpassade SQL-skript som körs före eller efter att utdata skrivs till en databas.

1. Klicka på listrutan för parameterikonen ![Ikonen för Tableau Prep-parametrar.](/tableau/current/sv-se/prep/sv-se/Img/prep_parameter_icon.png) på den översta menyn och sedan på Redigera parameter för den parameter du vill ta bort.
2. Klicka på Ta bort parameter i dialogrutan Redigera parameter.
    
    ![Dialogrutan Redigera parameter är öppen och knappen Radera parameter är vald. ](/tableau/current/sv-se/prep/sv-se/Img/prep_parameters_delete.png)
3. Klicka på Ta bort parameter igen i bekräftelsedialogrutan. Innan du tar bort parametern kan du klicka på Visa i flöde för att markera stegen och undersöka var den används.
    
    ![Bekräftelsedialogrutan Ta bort parameter är öppen och beskrivningen är ”Är du säker på att du vill ta bort parametern? Två instanser av parametern kommer att tas bort från flödet och ersättas med det aktuella värdet Syd.”. Dialogrutan visar parameternamnet Region och alternativet att visa de två instanserna av parametern är valt.](/tableau/current/sv-se/prep/sv-se/Img/prep_parameters_delete3.jpg)

Ta bort användarparametrar manuellt

_Gäller version 2021.4.4 och tidigare och för parametrar som används före och efter anpassade SQL-skript._

Innan du kan ta bort en användarparameter från din parameterlista måste du först hitta och ta bort alla instanser av parametrarna från flödet, även från rutan Ändringar.

1. Klicka på parameterikonens listruta ![Ikonen för Tableau Prep-parametrar.](/tableau/current/sv-se/prep/sv-se/Img/prep_parameter_icon.png) på den översta menyn.
2. Klicka på Visa i flöde för den parameter du vill ta bort för att hitta alla instanser där parametern används i flödet.
    
    Om parametern inte används någonstans i flödet går du till steg 4.
3. Ta bort parametern för varje steg där parametern används. Ta även bort alla ändringar som anges i rutan Ändringar .
4. Klicka på listrutan för parameterikonen ![Ikonen för Tableau Prep-parametrar.](/tableau/current/sv-se/prep/sv-se/Img/prep_parameter_icon.png) på den översta menyn och för parametern du vill ta bort klickar du på Redigera parameter.
5. Klicka på Ta bort parameter i dialogrutan Redigera parameter.
    
    ![Dialogrutan Redigera parameter är öppen och knappen Radera parameter är vald. ](/tableau/current/sv-se/prep/sv-se/Img/prep_parameters_delete.png)
    
    Parametern ersätts med parameterns Aktuella värde.

## Kör flöden med parametrar

Att köra flöden som inkluderar parametrar görs på samma sätt som att köra flöden som inte har dem, förutom att användarna uppmanas att ange användarparametervärden vid körning eller när de lägger till flödet i ett schema i Tableau Server eller Tableau Cloud.

Systemparametrar tillämpas automatiskt när flödet körs.

Om en användarparameter markeras som obligatorisk måste användarna ange ett värde innan de kan köra flödet. Om en parameter är valfri kan användaren som standard ange ett värde eller acceptera parameterns aktuella värde.

Obligatoriska parametrar har kryssrutan Kräv val vid körningstid (Fråga efter värde vid körningstid i tidigare versioner) markerad.

![Tableau-dialogrutan Redigera parameter med alternativ för att definiera parametern Region. Rutan Kräv val vid körningstid är markerad.](/tableau/current/sv-se/prep/sv-se/Img/prep_parameter_required.png)

Om du kör flöden med kommandoradsgränssnittet och vill åsidosätta de aktuella (förvalda) parametervärdena, skapar du en parameter som åsidosätter .json-filen och inkluderar syntaxen -p --parametrar i kommandoraden. Mer information finns i [Uppdatera flödesutdatafiler från kommandoraden](https://help.tableau.com/current/prep/sv-se/prep_run_commandline.htm).

### Kör flöden manuellt

När du kör ett flöde från Tableau Prep Builder eller manuellt i Tableau Server eller Tableau Cloud öppnas dialogrutan Parametrar när du klickar på Kör.

1. Ange eller välj användarparametervärden. Om det finns valfria parametrar i flödet kan du ange värdena vid denna tidpunkt eller acceptera det aktuella (standard) parametervärdet.
2. Klicka på Kör flöde för att köra flödet.

![Dialogrutan Parametrar med två nödvändiga parametrar: Regioner och År.](/tableau/current/sv-se/prep/sv-se/Img/prep_parameters_required_run.png)

Mer information om hur man kör flöden finns i [Publicera ett flöde i Tableau Server eller Tableau Cloud](https://help.tableau.com/current/prep/sv-se/prep_conductor_publish_flow.htm#run_flows).

### Kör flöden enligt ett schema

När du schemalägger flöden som ska köras på Tableau Server eller Tableau Cloud måste du ange obligatoriska användarparametervärden när du schemalägger flödena.

1. Ange eller välj parametervärdena på fliken Nya uppgifter eller Länkade uppgifter i avsnittet Ställ in parametrar. Om det finns valfria parametrar i flödet kan du ange värdena vid denna tidpunkt eller lämna fältet tomt för att använda det aktuella (standard) parametervärdet.
2. Klicka på Skapa uppgifter för att schemalägga ditt flöde.