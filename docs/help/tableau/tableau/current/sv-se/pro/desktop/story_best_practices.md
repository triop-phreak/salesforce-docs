---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 96a77551caa7269fc3318ff51e8ee3f28bd6abe89446402eeca45c2f68e1e5dc
title: Bästa praxis för att berätta bra berättelser
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/story_best_practices.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/story_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 48190265b253a89813db75859fd383e1ee5a19bc411f9efea372a080afa5f72f
description: Best practices for telling great data stories in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Bästa praxis för att berätta bra berättelser

En bra databerättelse väcker data och fakta till liv. Använd den här artikeln för tips om bästa praxis som ska användas med Tableaus funktion Berättelsepunkter.

## Vad är syftet med din berättelse?

Innan du börjar bygga din berättelse bör du ta dig tid att tänka på syftet med den och hur du vill att dina tittares resa ska se ut. Är det en uppmaning till handling, en enkel berättelse eller presenterar du ett fall?

Om du presenterar ett fall ska du bestämma om du vill presentera datapunkter som leder fram till en slutsats eller börja med en slutsats och sedan visa datapunkterna som stödjer den. Det senare tillvägagångssättet fungerar bra för en upptagen publik.

Att först skissa upp berättelsen på papper eller en whiteboardtavla kan dessutom låta dig snabbt identifiera problem med sekvensen.

## De sju typerna av databerättelser

När du använder berättelsefunktionen skapar du en sekvens med punkter. Varje punkt kan innehålla en vy, instrumentpanel eller till och med bara text. Vissa berättelser visar samma vy över hela berättelsen, med textkommentarer och olika filter tillämpade på olika punkter för att stödja berättelsebågen.

Följande tabell beskriver sju olika tillvägagångssätt för att skapa databerättelser som du kan använda och erbjuder ett exempel för var och en. Varje typ av databerättelse illustreras också i [Arbetsboken med exempel på databerättelser](http://public.tableau.com/profile/ben.jones#!/vizhome/WorldPopulationDay/1_ChangeOverTime?:embed=y&amp;:display_count=yes) på Tableau Public. En specifik berättelse kan även använda mer än ett tillvägagångssätt – se [Exempel – en berättelse som undersöker en trend](https://help.tableau.com/current/pro/desktop/sv-se/story_example.htm).

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>Typer av databerättelser</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Beskrivning</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/story_best_practices_changeovertime.png" alt="En databerättelsetyp som förändras över tid."></p><p style="text-align: center;">Förändringar över tid</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Vad den gör</b>: Använder en kronologi för att illustrera en trend.</p><p><b>Diskussioner som skapas</b>: Varför hände detta eller varför fortsätter det att hända? Vad kan vi göra för att förebygga eller få detta att hända?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/story_best_practices_drilldown.png" alt="En detaljerad databerättelsetyp."></p><p style="text-align: center;">Gå nedåt</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Vad den gör</b>: Skapar sammanhang som gör att publiken bättre förstår vad som händer i en viss kategori.</p><p><b>Diskussioner som skapas</b>: Varför är denna person, plats eller sak annorlunda? Hur kan den här personens, platsens eller sakens prestanda jämföras?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/story_best_practices_zoomout.png" alt="En utzoomad databerättelsetyp."></p><p style="text-align: center;">Zooma ut</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Vad den gör</b>: Beskriver hur något publiken bryr sig om relaterat till ett större sammanhang.</p><p><b>Diskussioner som skapas</b>: Hur är något du bryr dig om relaterat till ett större sammanhang? Vilken effekt har ett område på det större sammanhanget?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/story_best_practices_contrast.png" alt="En databerättelse som visar skillnaden mellan två ämnen."></p><p style="text-align: center;">Kontrast</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Vad den gör</b>: Visar hur två eller flera ämnen skiljer sig åt.</p><p><b>Diskussioner som skapas</b>: Varför är dessa föremål olika? Hur kan vi få A att prestera precis som B? Vilket område ska vi fokusera på och vilket område gör bra ifrån sig?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/story_best_practices_intersections.png" alt="En databerättelsetyp för korsningar."></p><p style="text-align: center;">Korsningar</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Vad den gör</b>: Visar på viktiga förändringar när en kategori går förbi en annan.</p><p><b>Diskussioner som skapas</b>: Vad orsakar dessa förändringar? Är dessa förändringar bra eller dåliga? Hur påverkar dessa förändringar andra aspekter av vår plan?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/story_best_practices_factors.png" alt="En databerättelsetyp för faktorer."></p><p style="text-align: center;">Faktorer</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Vad den gör</b>: Förklarar ett ämne genom att dela upp det i typer eller kategorier.</p><p><b>Diskussioner som skapas</b>: Finns det någon speciell kategori vi bör fokusera mer på? Hur mycket påverkar dessa objekt det mätvärden vi tycker är viktiga?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/story_best_practices_outliers.png" alt="En databerättelsetyp för utstickare."></p><p style="text-align: center;">Utstickare</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><b>Vad den gör</b>: Visar oregelbundenheter eller där saker är exceptionellt annorlunda.</p><p><b>Diskussioner som skapas</b>: Varför är det här objektet annorlunda?</p></td></tr></tbody></table>

## Håll det enkelt

Ett vanligt fel är att försöka använda sig av för många vyer och instrumentpaneler i en enda berättelse. Resultatet är för många punkter som är svårt för tittare att förstå.

Att varje berättelsepunkt är tydlig är också viktigt. Ta ett steg tillbaka och betrakta berättelsen som du aldrig har sett den innan. Varje element bör tjäna ett syfte. Om bildtexter, titlar, förklaringar eller rutnätslinjer inte är nödvändiga ska du ta bort dem!

<table class="table--plain"><tbody><tr><th style="text-align: center;">Före</th><th style="text-align: center;">Efter</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/story_best_practices_declutter_before.png" alt="En rörig databerättelse."></td><td><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/story_best_practices_declutter_after.png" alt="En rensad databerättelse."></td></tr></tbody></table>

## Använd ”Anpassa till” i dina instrumentpaneler

Instrumentpaneler är en vanlig del av Tableau-berättelser. Du kan använda alternativet Anpassa till under Storlek, på instrumentpanelen, för instrumentpaneler som du planerar att inkludera i berättelsen. Detta ändrar storleken på instrumentpanelen så att den har rätt storlek för berättelsen som skapas.

![En listrutemeny med fasta storlekar för instrumentpanelsvisning.](/tableau/current/sv-se/pro/desktop/sv-se/Img/story_fit_to_story.png)

## Planera för snabba laddningstider

Den mest underbara historien har inte någon större inverkan om den tar för lång tid att ladda när den har publicerats. Människor känner att långa väntetider är frustrerande.

Filtrering är en vanlig anledning till långsamma laddningstider. Filter är effektiva för att begränsa mängden data som analyseras men de påverkar även frågeprestandan. Filtret Utesluta brukar t.ex. vara långsammare än Behåll endast. Detta händer då filtret Utesluta läser in alla data för en dimension istället för bara de du vill behålla. Att känna till [Tableaus åtgärdsordning](https://help.tableau.com/current/pro/desktop/sv-se/order_of_operations.htm) kan även sänka laddningstiderna.

Vissa av de mest kritiska prestandabesluten du fattar som författare börjar i dataförberedelsen, innan du ens har skapat din första vy eller berättelse. Ta en stund och bekanta dig med den data du arbetar med. Se [Förstå dina data på databasnivå](https://help.tableau.com/current/pro/desktop/sv-se/perf_data.htm) och [Testa dina data och använd extrakt](https://help.tableau.com/current/pro/desktop/sv-se/perf_extracts.htm) i onlinehjälpen för Tableau Desktop. Här kan du hitta tips om vad du ska leta efter och smarta sätt att arbeta med dina data.