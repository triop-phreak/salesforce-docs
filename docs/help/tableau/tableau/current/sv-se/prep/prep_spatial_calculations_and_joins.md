---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2854a88d24f24a425b3420ea06d1fa52fae0d34f6dbe4a20d38345a9feb12b16
title: Skapa spatiala beräkningar och kopplingar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/prep/prep_spatial_calculations_and_joins.md
canonical_url: https://help.tableau.com/current/prep/sv-se/prep_spatial_calculations_and_joins.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2c8bdd35565ab607235ab3776d395ae47ae7e3c7a2e946f12453a0ef84523740
description: Create spatial calculations and spatial joins in Tableau Prep.
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa spatiala beräkningar och kopplingar

_Stöds i Tableau Prep Builder version 2026.1 och senare samt på webben._

Nu kan du ansluta till spatiala filer och spatiala datakällor i Tableau Prep Builder och Tableau Prep på webben.Från och med version 2026.1 kan du även rensa och omvandla dina spatiala data med hjälp av spatiala funktioner för beräknade fält.Du kan också skapa spatiala kopplingar i steget Koppla.Det innebär att du kan utföra komplexa spatiala uppgifter i Tableau Prep, vilket gör spatialdataanalysen i Tableau mer tillgänglig och effektiv.Information om vilka spatiala filformat och databaser du kan ansluta till finns under ”Anslut till spatiala filer och databaser” i avsnittet [Anslut till data](https://help.tableau.com/current/prep/sv-se/prep_connect.htm#connect-via-builtin-connectors-for-popular-data-types).

Tableau Prep har stöd för många av de spatiala beräkningsfunktioner som finns i Tableau Desktop.Du kan till exempel använda funktionen MAKEPOINT för att konvertera latitud- och longitudfältdata till Tableau-punktvärden i textfiler.Använd funktionen VALIDATE för att bekräfta punkt-, polygon- eller linjefältvärdens topologiska korrekthet.Du kan till och med be Tableau Agent att skapa dessa beräkningar åt dig.

Att koppla spatiala data i Tableau kan förbruka värdefulla resurser och inverka negativt på övergripande prestanda.Genom att utföra spatiala kopplingar i Tableau Prep kan du hantera den här processen i förväg och effektivisera visualiseringsredigeringen genom att ta fram rena spatiala data innan du påbörjar den spatiala analysen.

## Begränsningar

Även om Tableau Prep har stöd för många av de spatiala egenskaper och funktioner som finns i Tableau Desktop, så finns det vissa begränsningar.

- Tableau Agent kan skapa spatiala beräkningar, men kan ännu inte skapa spatiala kopplingar.
- Det går inte att ladda upp .mif- och SHP-filer till webbredigering.
- Tableau Prep kan inte översätta spatiala värden i Tableau till WKT (well known text format), GeoJSON eller något annat format för spatiala datatyper.
- Funktionen saknar stöd för avancerad spatial bearbetning, som att ta bort hål från polygoner eller konvertera polygoner till polylinjer.
- Spatiala kopplingar i Tableau Prep har endast stöd för kopplingar på spatiala fälttyper.Om du vill koppla rumsliga data till icke-spatiala data, som longitud- och latitudfält i en textfil, skapar du först ett beräknat fält med hjälp av de spatiala funktionerna för dessa data.Du ska till exempel använda spatialfunktionen MAKEPOINT om du vill konvertera latitud- och longitudfältdata till ett punktfält.
- Utdata från flöden som innehåller spatiala data är begränsade till .hyper-filer och publicerade datakällor.För närvarande stöds inga andra utdatatyper.
- Spatiala föreningar kan utföras i beräknade fält med hjälp av den spatiala funktionen UNION (Tableau Prep version 2026.3 och senare), men direkta spatiala föreningar i steget Förena stöds inte just nu.

## Skapa spatiala beräkningar

Du kan använda spatial funktion till att konvertera longitud- och latitudfält, eller andra fält som representerar platser (exempelvis postnummer eller landsnamn), till spatiala fälttyper.Tableau Prep har stöd för följande spatiala funktioner.Mer information om de här funktionerna och den syntax som ska användas med dem finns i [Spatiala funktioner](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_spatial.htm) i hjälpen för Tableau Desktop och Webbredigering.

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><td><b>Funktion</b></td><td><b>Syntax</b></td><td><b>När funktionen ska användas</b></td></tr><tr><td>AREA</td><td><code>AREA(Spatial Polygon, 'units')</code></td><td><p>Beräkning av markvärde</p><p>Exempel: Bestäm den totala arealen för en fastighet för att beräkna priset per kvadratmeter.</p></td></tr><tr><td>BUFFER</td><td><code>BUFFER(Spatial point, distance, 'units')</code></td><td><p>Analys av handelsområden</p><p>Exempel: Skapa ett ”upptagningsområde” om 10 mil runt en ny butiksplats för att identifiera kunder som bor inom köravstånd.</p></td></tr><tr><td>DIFFERENCE</td><td><code>DIFFERENCE(Spatial, Spatial)</code></td><td><p>Utesluta zoner</p><p>Exempel: Ta en polygon för ett försäljningsområde och ”klipp ut” ett skyddat skogsområde eller en konkurrents zon för att få fram det faktiska skattepliktiga området.</p></td></tr><tr><td>DISTANCE</td><td><code>DISTANCE(SpatialPoint1, SpatialPoint2, 'units')</code></td><td><p>Optimering av leveranser</p><p>Exempel: Beräkna hur långt ett lagerställe ligger från ett transportnav för att flagga alla leveranser som ligger utom området för ”lokal” fraktavgift.</p></td></tr><tr><td>INTERSECTION</td><td><code>INTERSECTION (spatial, spatial)</code></td><td><p>Hitta gemensamma ytor</p><p>Exempel: Identifiera det område där två olika vilda djurs livsmiljöer överlappar, så att du kan studera artinteraktioner där.</p></td></tr><tr><td>INTERSECTS</td><td><code>INTERSECTS (geometry1, geometry2)</code></td><td><p>Filtrera data</p><p>Exempel: Returnerar sant eller falskt.Använd det här som ett filter för att endast inkludera de butiksplatser som ligger inom specifika skoldistrikt som kategoriserats som områden med hög tillväxt.</p></td></tr><tr><td>LENGTH</td><td><code>LENGTH (geometry,'units')</code></td><td><p>Planering av infrastruktur</p><p>Exempel: Mät den totala sträckan för en fiberoptisk kabeldragning, så att du kan uppskatta materialkostnaderna för en nätverksutbyggnad.</p></td></tr><tr><td>MAKELINE</td><td><code>MAKELINE(SpatialPoint1, SpatialPoint2)</code></td><td><p>Transportplanering</p><p>Exempel: Skapa det förkortade avståndet mellan en avgångsflygplats och en destination för att visualisera globala flygvägar.</p></td></tr><tr><td>MAKEPOINT</td><td><code>MAKEPOINT(latitude, longitude, [SRID])</code></td><td><p>Geokodning av rådata</p><p>Exempel: Omvandla ett kalkylblad med latitud- och longitudkoordinater till faktiska geografiska punkter som Tableau kan kartlägga.</p></td></tr><tr><td>OUTLINE</td><td><code>OUTLINE(spatial polygon)</code></td><td><p>Markera gränser</p><p>Exempel: Extrahera kantlinjen för en komplex stadsform och skapa en ren ”gränslinje” för ett kartöverlägg.</p></td></tr><tr><td>SHAPETYPE</td><td><code>SHAPETYPE(geometry)</code></td><td><p>Granska data</p><p>Exempel: Identifiera om en spatial kolumn innehåller punkter, linjer eller polygoner för att säkerställa att datauppsättningen är konsekvent innan du kopplar den till andra data.</p></td></tr><tr><td>SYMDIFFERENCE</td><td><code>SYMDIFFERENCE(spatial, spatial)</code></td><td><p>Identifiera ändringar</p><p>Exempel: Jämför kartor över ett översvämningsområde från 2020 och 2024 för att hitta endast de områden som översvämmades under ett år, men inte båda.</p></td></tr><tr><td>PARSE_WKT (version 2026.3 och senare)</td><td>PARSE_WKT(wkt_string)</td><td><p>Konvertera en WKT-representation (Well-Known Text) till ett giltigt spatialt geometriskt objekt.</p><p>Exempel: Konvertera gränskoordinater för dagliga GPS-fordonsloggar i en CSV-fil till ett spatialt objekt.</p></td></tr><tr><td>UNION (version 2026.3 och senare)</td><td><p>UNION(geometri1,geometri2)</p><p>ELLER</p><p>UNION(UNION(geometri1, geometri2),geometri3)</p></td><td><p>Kombinera två spatiala geometrier till ett enda sammanslaget spatialt geometriobjekt.Om du vill kombinera tre eller fler spatiala geometrier kapslar du funktionen.</p><p>Exempel: Slå samman separata fält med områdespolygoner till en kontinuerlig geometri för att få en enhetlig yttre gräns, vilket eliminerar inre dubblettgränser så att du kan köra spatiala kopplingar nedströms eller beräkna den totala arean.</p></td></tr><tr><td>VALIDATE</td><td><code>VALIDATE(spatial geometry)</code></td><td><p>Datarensning</p><p>Exempel: Kontrollera om punkter, radsträngar och polygoner (t.ex. postnummer, stad, delstat, o.s.v.) är giltiga eller ogiltiga.Använd den här funktionen för att filtrera bort korrupta former som skulle kunna krascha ditt flöde.Den här beräkningen kan ta en stund att slutföra.</p></td></tr></tbody></table>

### Skapa ett beräknat fält för spatiala data

1. Anslut till en datakälla som innehåller spatiala data.
2. Klicka på Skapa beräknat fält i verktygsfältet i rutan Profil eller klicka på menyn Fler alternativ![Menyn Fler alternativ, som representeras av tre punkter.](/tableau/current/sv-se/prep/sv-se/Img/prep_moreoptions_icon.png) på ett profilkort eller i ett datarutnät och välj Skapa beräknat fält > Anpassad beräkning.
3. Ge beräkningen ett namn i beräkningsredigeraren och välj Spatiali listrutemenyn Referens.
    
    ![Dialogrutan Beräkningsredigerare som visar alternativ för spatiala beräkningar.](/tableau/current/sv-se/prep/sv-se/Img/prep_spatial_calc_editor_264.png)
4. Välj den spatiala funktion som du vill använda för beräkningen och ange sedan ditt uttryck.

Om du till exempel har en fil som innehåller latitud- och longitudvärden och vill beräkna antalet personer som bor inom 5 miles från en butik kan du skapa ett beräknat fält med hjälp av funktionen BUFFER och syntaxen som visas nedan.

![Beräkningsredigeraren i Tableau Prep som visar spatialfunktionen BUFFER och ett exempel på syntax.](/tableau/current/sv-se/prep/sv-se/Img/prep_spatial_calc_editor_example_264.png)

## Skapa spatiala kopplingar

Du utför kopplingar på spatiala data i steget Koppla, precis som för andra kopplingstyper.När dina datakällor innehåller spatiala data, där fälten har tilldelats en geospatial datatyp ![En globikon som anger en geologisk eller geografisk datatyp.](/tableau/current/sv-se/prep/sv-se/Img/prep_spatial_geo_data_type_icon.png), visas nu en ny operator i kopplingssatsen för Korsningar.För spatiala kopplingar har Tableau Prep stöd för de kopplingsfunktioner som redan fanns, samt en del ytterligare funktioner.Mer information om hur du kan koppla data i Tableau Prep finns under [Koppla dina data](https://help.tableau.com/current/prep/sv-se/prep_combine.htm#join-your-data).

När Tableau Prep identifierar geospatiala fält i datauppsättningar tillämpas som standard kopplingstypen Korsningar på de matchande fälten.Eventuella ytterligare geospatiala fältmatchningar visas i avsnittet Rekommendationer för kopplingssatser, där du kan klicka på de kopplingar som du vill lägga till.

För spatiala kopplingar kan du hovra med muspekaren över operatorn Korsningar, så visas ett visuellt verktygstips om kopplingen.Kontrollera resultatet i Tableau Desktop genom att klicka på knappen Förhandsgranska i Tableau Desktop som visas i avsnittet Sammanfattning av kopplingsresultat.

![Rutan Kopplingsinställningar i Tableau Prep som visar kopplingssatser och resultat, visuella verktygstips samt knappen Förhandsgranska i Tableau Desktop.](/tableau/current/sv-se/prep/sv-se/Img/prep_spatial_join_clause.png)

Det går endast att skapa kopplingar för spatiala fälttyper.Om du behöver koppla icke-spatiala data till spatiala data kan du skapa ett beräknat fält för icke-spatiala data (t.ex. longitud- eller latitudfält) med hjälp av någon av de spatiala funktionerna, och sedan skapa kopplingen.

Här är några exempel på spatiala kopplingar som stöds:

- Punkt till punkt
- Punkt till linje
- Punkt till polygon
- Rad till rad
- Linje till polygon
- Polygon till polygon

### Vilken kopplingstyp behöver jag?

Vilken kopplingstyp du väljer beror på syftet med visualiseringen.

- **Inre koppling**: Välj den här kopplingstypen om du vill filtrera båda datauppsättningar och endast visualisera geometrier som datauppsättningarna har gemensamt.
- **Vänster eller höger koppling**: Välj den här kopplingstypen om du vill filtrera data från den ena datakällan och visualisera alla geometrier från den andra datakällan plus de punkter som de har gemensamt.
- **Yttre koppling**: Välj den här kopplingstypen för att visualisera alla geometrier från båda datakällorna.

Spatiala kopplingar har stöd för alla typer av kopplingar i Tableau Prep.Mer information om kopplingstyper finns i [Koppla dina data](https://help.tableau.com/current/prep/sv-se/prep_combine.htm).

### Koppla spatiala data

Gör följande för att skapa en spatial koppling:

1. Lägg till minst två tabeller i rutan Flöde och markera och dra den relaterade tabellen till den andra tabellen tills alternativet Koppla visas.Ett nytt steg, Koppla, läggs till i flödet.
    
    ![Arbetsytan Flöde i Tableau Prep som visar dra och släpp för att koppla datakällor.](/tableau/current/sv-se/prep/sv-se/Img/prep_spatial_join_drag_drop.png)
2. Granska Tillämpade kopplingssatser på fliken Inställningar i steget Koppla.Som standard skapar Tableau Prep en kopplingssats som använder operatorn Korsningar för matchande geospatiala fält.Du kan redigera kopplingssatsen genom att klicka på fälten eller operatorn.Hovra med muspekaren över operatorn Korsningar, så visas ett visuellt verktygstips om kopplingen.
    
    ![Alternativ i listrutan Tillämpade kopplingssatser i Tableau Prep som kan användas för att redigera en kopplingssats.](/tableau/current/sv-se/prep/sv-se/Img/prep_spatial_join_clause_dropdown.png)
3. I avsnittet Kopplingstyp kan du klicka i Venn-diagrammet om du vill ändra kopplingstypen.
4. I avsnittet Sammanfattning av kopplingsresultat ser du hur många fält som inkluderats och uteslutits med den aktuella kopplingstypen och de angivna kopplingsvillkoren.I rutan Kopplingssatser kan du se värdena i varje fält i kopplingssatsen.Värden som inte uppfyller villkoren för kopplingssatsen visas i rött.Du kan även klicka på Förhandsgranska i Tableau Desktop om du vill testa dina resultat i Tableau.
    
    ![Sammanfattningsresultat för spatiala kopplingar i Tableau Prep.](/tableau/current/sv-se/prep/sv-se/Img/prep_spatial_summary_join_results.png)
5. I avsnittet Rekommendationer för kopplingssatser kan du visa och lägga till alla rekommenderade matchningar av kopplingssatser i listan Tillämpade kopplingssatser .