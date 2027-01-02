---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b1267cfaf9a0f76a269408daa19ccff7fc114dc3f3fe29d49e132e78c9128d04
title: Kapacitet som anges på platsen
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/cloud_manager_capacity_site.md
canonical_url: https://help.tableau.com/current/online/sv-se/cloud_manager_capacity_site.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 79c4c5df33390e56ffdedd9ce14775b8f072728a9256f3f5b1ace089fdca2b9a
description: Understand the fixed site-level capacity limits for storage, extracts, flows, and visualizations.
---
[Hoppa till huvudinnehåll](#main-content)

# Kapacitet som anges på platsen

En Tableau-plats skapas med kapacitetsgränser som är avsedda att optimera för lagring, visualiseringsåtergivning och systemrespons.

Det här ämnet omfattar kapaciteter som är fasta på platsnivå.De kapaciteter som omfattas täcker inte alla produktgränser.Information om kapaciteter på klientnivå som kan fördelas mellan platserna på klienten finns i [Kapacitet som hanteras i Tableau Cloud Manager](https://help.tableau.com/current/online/sv-se/cloud_manager_capacity.htm).

## Kapacitet som anges på platsnivå

Följande kapacitetstyper fastställs på platsnivå:

- [Lagring](#storage)
- [Extrakt – daglig användning, körtid och minnesanvändning](#extracts)
- [Prenumerationer – körtid och e-poststorlek](#subscriptions)
- [Flöden – användarförfrågningar, dagligen, körtid och minnesanvändning](#flows)
- [Visualiseringar – tidsgräns, förfrågningsfrekvens, minnesanvändning](#visualizations)
- [Ytterligare API- och kommandoradsanrop](#apis)

### Lagring

En plats levereras med en viss kapacitet för lagring av platsinnehåll och individuellt innehåll.

- **Platslagring**: En plats levereras med 1 TB lagringskapacitet.Arbetsböcker, publicerade datakällor och flöden räknas in i denna lagringskapacitet.
    
    **Obs!**
    
    - Platser med Enterprise eller Tableau+ eller befintliga platser med tillägget Advanced Management får 5 TB platslagring.
    - Extrakt som genereras av Tableau Bridge har en inverkan på platslagringen.Mer information om vilka kapacitetstyper som påverkas av Tableau Bridge finns i [Kapacitet för Bridge-plats](https://help.tableau.com/current/online/sv-se/to_bridge_site_capacity.htm).
- **Storlek på arbetsbok, publicerad datakälla och flöde**: En enskild arbetsbok, en enskild datakälla (live eller extrakt) eller ett enskilt flöde som publiceras på platsen bör inte överstiga 25 GB i storlek.Innehållet bör inte överskrida den storleken för optimal prestanda och för att undvika andra begränsningar, som frågeanvändning och körtidsgränser.
    
    **Obs!**
    
    - Om extraktdatakällan överstiger 10 GB bör du överväga att använda liveanslutning till databasen, aggregera data i extraktet för att minska storleken eller använda inkrementell extraktuppdatering.Att ofta publicera om eller uppdatera stora fullständig extrakt kan vara tidskrävande och tyder vanligtvis på att en effektivare dataaktualitetsmetod bör övervägas.
    - Extrakt som genereras av Tableau Bridge omfattas av storleksgränsen.Mer information om vilka kapacitetstyper som påverkas av Tableau Bridge finns i [Kapacitet för Bridge-plats](https://help.tableau.com/current/online/sv-se/to_bridge_site_capacity.htm).

### Extrakt – daglig användning, körtid och minnesanvändning

En plats levereras med en viss kapacitet för dagliga extraktuppdateringsjobb, körtid och minnesanvändning.

**Obs!** Tableau Bridge-uppdateringar av inbäddade extrakt och virtuella anslutningar påverkar en plats dagliga kapacitet, körtidskapacitet och minnesanvändningskapacitet för extrakt.Mer information om vilka kapacitetstyper som påverkas av Tableau Bridge finns i [Kapacitet för Bridge-plats](https://help.tableau.com/current/online/sv-se/to_bridge_site_capacity.htm).

- **Dagligen**: Den dagliga jobbkapaciteten är antalet delade timmar som varje plats kan spendera per Creator-licens och dag för att utföra alla jobb på platsen.En serverprocess, kallad bakgrundsprocessor, initierar och utför dessa jobb.En plats med fler Creator-licenser får högre daglig jobbkapacitet (bakgrundsprocessor) för att kunna tillgodose behoven för en större platspopulation.
    
    Exempel:
    
    | Om platsen har … | multiplicerat med standardtiden | Daglig jobbkapacitet |
    | --- | --- | --- |
    | 10 Creator-licenser | 8 timmar | Upp till **80 timmar/dag** |
    | 50 Creator-licenser | 8 timmar | Upp till **400 timmar/dag** |
    
    Den dagliga jobbkapaciteten återställs varje dag kl. 24:00:00 (koordinerad universal tid).
    
    #### Om extraktuppdateringar
    
    Uppdateringsjobb som räknas in i den dagliga jobbkapaciteten är bland andra fullständiga och inkrementella uppdateringar och extraktskapande, som kan initieras av schemalagda uppdateringar, manuella uppdateringar och vissa kommandorader eller API-anrop.
    
    **Obs!**
    
    - Ett uppdateringsjobb kommer att starta så länge din plats har tid kvar i sin dagliga uppdateringskapacitet.
    - Platsadministratörer får e-postaviseringar när en plats når 70 %, 90 % och 100 % av den dagliga uppdateringskapaciteten.
    - Om en plats använder hela den dagliga uppdateringskapaciteten avbryts alla eventuella framtida extraktuppdateringar och e-postaviseringar om de avbrutna uppdateringarna skickas till innehållsägarna.
- **Jobbkörtid**: Varje typ av extraktuppdateringsjobb har en maximal körtid på två timmar (120 minuter eller 7 200 sekunder).Om ett uppdateringsjobb når den maximala körtiden visas ett timeoutfel.Mer information om felet och om hur du kan ändra extrakt så att uppdateringsjobb håller sig inom körtidskapaciteten finns i [Tidsgräns för extraktuppdateringar](https://help.tableau.com/current/online/sv-se/schedule_add.htm#timeout).
- **Minnesanvändning för uppdatering**: En plats har kapacitet att använda högst 20 GB minne för att uppdatera ett extrakt.Hur mycket minne som krävs för att uppdatera extrakt kan variera beroende på extraktets storlek och andra faktorer.

#### Tips för att optimera kapaciteten för extraktuppdateringar

Om du hanterar en extraktintensiv miljö rekommenderar Tableau att du följer bästa praxis för att utnyttja extraktuppdateringskapaciteten på bästa sätt.

- **Sluta uppdatera oanvända extrakt**Ett av de bästa sätten att utöka kapaciteten för platsen är att stoppa automatiska uppdateringar, antingen genom scheman på Tableau Cloud eller genom skript av extrakt som inte används.Mer information om hur du tar bort ett uppdateringsschema finns i [Hantera uppgifter](https://help.tableau.com/current/online/sv-se/task.htm).
- **Minska frekvensen för uppdateringar**.En annan metod för att utöka kapaciteten för platsen är att minska frekvensen för extraktuppdateringar.Exempel: I stället för att uppdatera ett extrakt varje timme kan du överväga att uppdatera ett extrakt varje dag eller endast under arbetstid, då nya data är mest användbara.Mer information om hur du ändrar ett uppdateringsschema finns i [Hantera uppgifter](https://help.tableau.com/current/online/sv-se/task.htm).
- **Använd inkrementella uppdateringar i stället för fullständiga uppdateringar**Om du vill minska den tid det tar att uppdatera ett extrakt kan du överväga att utföra en inkrementell uppdatering av extraktet i stället för en fullständig uppdatering.Mer information finns i [Schemalägga uppdateringar på Tableau Cloud](https://help.tableau.com/current/online/sv-se/schedule_add.htm).
    
    **Obs!** Du kan ändra från en fullständig till en inkrementell uppdatering från Tableau Cloud, men endast om extraktet konfigurerades för inkrementell uppdatering i Tableau Desktop innan extraktet publicerades.Mer information om inkrementella uppdateringar finns i [Konfigurera inkrementell extraktuppdatering](https://help.tableau.com/current/pro/desktop/sv-se/extracting_refresh.htm#incremental) i användarhjälpen för Tableau.
- **Använd liveanslutningar i stället för extraktanslutningar**För vyer, instrumentpaneler och arbetsböcker vars data måste uppdateras ofta bör du överväga att konfigurera datakällan till att använda en liveanslutning i stället för en extraktanslutning.
- **Optimera data i extraktet**Att förbättra prestandan för ett extrakt kan även bidra till att ett extrakt uppdateras snabbare.Det finns ett antal ändringar du kan göra av extraktets data för att förbättra den övergripande prestandan. Till exempel kan du ta bort oanvända fält, använda filter för att ta bort oanvända rader och ändra datumintervall.

### Prenumerationer – körtid och e-poststorlek

En plats levereras med en viss kapacitet för körtid och e-poststorlek för prenumerationer.

- **Jobbkörtid**: Varje prenumerationsjobb har en maximal körtid på 30 minuter (1 800 sekunder).
- **E-poststorlek**: Ett prenumerationsmejl kan ha en maximal storlek på 2 MB.

### Flöden – användarförfrågningar, dagligen, körtid och minnesanvändning

En plats levereras med en viss kapacitet för användarförfrågningar, körtid och minnesanvändning för flöden.

- **Frekvens för användarförfrågningar**: Varje användare kan ha högst 4 aktiva webbredigeringssessioner för flöden åt gången.Om fler sessioner öppnas stängs den äldsta sessionen.
- **Dagliga jobb:** Användare kan köra flöden i upp till 24 timmar om dagen per resursblock.Varje resursblock representerar antalet samtidiga flödesjobb som kan köras på platsen.Ytterligare kapacitet för samtidigt flödande jobb kan köpas.Mer information finns i [Resursblock](https://help.tableau.com/current/online/sv-se/to_resource_blocks.htm).Mer information om hur flödeskapacitet mäts finns i [Samtidighet för flöden](https://help.tableau.com/current/online/sv-se/cloud_manager_capacity.htm#flows).
- **Körtid för jobb**: Utöver den dagliga platskapaciteten begränsas körtiden för varje enskilt flödesjobb till högst 6 timmar.Om en enskild flödeskörning överskrider tröskelvärdet på 6 timmar kommer jobbet automatiskt att avbrytas och misslyckas.
- **Minnesanvändning för flöden**: En plats har kapacitet att använda högst 19,5 GB minne för ett flödesjobb.

### Visualiseringar – tidsgräns, förfrågningsfrekvens, minnesanvändning

En plats levereras med en viss kapacitet för att skicka frågor till enskilda visualiseringar, som även kallas vyer.Mer information om varje kapacitetstyp finns nedan.

- **Timeout efter inaktivitet:** Om användaren inte har interagerat med eller redigerat en vy på 120 minuter i följd måste användaren läsa in (uppdatera sidan eller klicka på knappen Återanslut om en banner visas) vyn eller det sparade utkastet på nytt för att kunna interagera med den igen.
- **Frekvens för användarförfrågningar:** Varje användare på en plats har kapacitet att göra upp till 600 förfrågningar per timme för att läsa in och uppdatera vyer.När denna kapacitet har uppnåtts kan användaren inte interagera med, redigera eller spara vyn.Efter en timme kan vyn uppdateras och nya vyer läsas in.
    
    **Obs!**
    
    - Om det kumulativa antalet användarförfrågningar överstiger förfrågningsfrekvensen på platsnivå kan användarna inte interagera med, redigera eller spara vyer.
    - Medan förfrågningsfrekvensen per användare gäller för alla licenstyper lägger den kapacitetsbaserade modellen till en klientomfattande kapacitet för förfrågningar som kan konfigureras i Tableau Cloud Manager (TCM).Mer information finns i [Visualiseringar](https://help.tableau.com/current/online/sv-se/cloud_manager_capacity.htm#visualizations).
- **Minnesstorlek för frågor**: En plats har kapacitet att använda upp till 40 GB minne för att fråga en vy som använder en extraktdatakälla.Mängden minne som krävs för att fråga en vy kan variera beroende på hur komplicerade datamanipulationerna är som Tableau behöver utföra för att generera markeringarna i vyn.

Vyer som överstiger dessa kapacitetstyper kan stängas för att säkerställa att tillräckliga systemresurser finns tillgängliga, så att andra vyer på platsen kan läsas in.

#### Tips för optimering av visualiseringskapacitet

Vyer som överstiger visualiseringskapaciteten kan ge en indikation på att de frågor som Tableau måste köra för att generera vyn är för komplicerade.I sådant fall kan du använda följande tips för att optimera frågor och därmed minimera den tid det tar att läsa in vyer på Tableau Cloud.De flesta tips kräver att du redigerar datakällan eller arbetsboken och publicerar Tableau Cloud på nytt för att ändringarna ska tillämpas.

Fler tips finns i avsnittet [Arbetsbokens prestanda](https://help.tableau.com/current/pro/desktop/sv-se/performance_tips.htm) i Tableau-hjälpen.

- **Använda datakällsfilter**: När du lägger till ett filter på en datakälla minskar du mängden data som behöver genereras i vyn.Om du minskar mängden data kan det hjälpa att minska inläsningstider för vyer.Läs mer i [Filtrera data från datakällor](https://help.tableau.com/current/pro/desktop/sv-se/filtering_datasource.htm) i Tableau-hjälpen.
- **Använda kontextfilter**: Ungefär som med datakällsfilter minskar kontextfilter mängden data i datakällan, men på bladnivå.Kontextfilter fungerar oberoende av andra filter och kan minska mängden data som behöver genereras i vyn betydligt.Om du minskar mängden data kan det hjälpa att minska inläsningstider för vyer.Mer information finns i [Förbättra vyprestanda med kontextfilter](https://help.tableau.com/current/pro/desktop/sv-se/filtering_context.htm) i Tableau-hjälpen.
- **Förkorta datumintervall**: I regel kräver datum mer beräkningskraft än andra typer av data, som tal och booleska värden.Om vyn innehåller datumfilter kan du korta datumintervallen eller antalet datum som ska genereras, för att minska inläsningstiden för vyerna.
- **Minska antalet markeringar**: Eftersom Tableau måste beräkna markeringarna för att generera vyn kan antalet markeringar ha en inverkan på hur snabbt vyn kan läsas in.Du kan minska antalet markeringar på ett flera olika sätt, bland annat genom att använda något av filtren som anges ovan, filtrera med hjälp av uppsättningar eller aggregera data med hjälp av anpassad SQL.Mer information finns i [Minska antalet markeringar i vyn](https://help.tableau.com/current/pro/desktop/sv-se/perf_visualization.htm#reduce-the-number-of-marks-on-the-view).

### Ytterligare API- och kommandoradsanrop

En plats levereras med en viss kapacitet för API- och kommandoradsanrop.Platsen är utrustad med kapacitet för följande:

- **[Fråga jobb](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref.htm#query_job) och [Avbryta jobb](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref.htm#cancel_job) (Tableau REST API) och [Bibliotek för Tableau-klienten (Python)](https://tableau.github.io/server-client-python/docs/)**: En plats tillåter 20 000 anrop per 24-timmarsperiod.
- [Hämta användare på plats](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_users_and_groups.htm#get_users_on_site) **(Tableau REST API):** En plats tillåter 5 000 anrop per minut.
- [Ta bort användare från plats](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_users_and_groups.htm#remove_user_from_site) **(Tableau REST API):** En plats tillåter 1 600 anrop per minut.

**Obs!** Om antalet anrop överskrider den för API- och kommandoradsanrop som beskrivs ovan visas ett av följande felmeddelanden: _Unknown 429_ eller _ApiCallError: 429000: Too Many Requests – Too many requests for <job type> ‘api.rest.refresh\_extracts’_._Please retry after 146 second(s)_.

## Övervaka kapacitet

Som platsadministratör kan du övervaka platsens kapacitet på ett antal olika sätt.

### Administratörsverktyg

Det finns olika administratörsverktyg du kan använda för att övervaka olika typer av aktiviteter på en plats.Mer information om kapacitetsanvändning per funktion finns nedan.

- **Lagring**: Du kan övervaka platsens lagringskapacitet och kontrollera vilka arbetsböcker, datakällor och flöden som tar upp mest plats med hjälp av Admin Insights-instrumentpanelen ”Statistik för utrymmesanvändning”.Välj Utforska > Admin Insights > Admin Insights Starter > Statistik för utrymmesanvändning.
    
    Mer information om Admin Insights finns i [Använda Admin Insights för att skapa anpassade vyer](https://help.tableau.com/current/online/sv-se/adminview_insights.htm).
- **Flöden**: Du kan övervaka prestandan hos flödeskörningar.Välj Platsstatus > Historik över flödesprestanda.Under Flödeshistorik på instrumentpanelen klickar du på en markering för att visa mer information om flödesjobben.
    
    Mer information om den här administratörsvyn finns i [Administratörsvyer för flöden](https://help.tableau.com/current/online/sv-se/prep_conductor_admin_views.htm).
- **Mätvärden**: Du kan övervaka platsens mätvärdesjobb med hjälp av administratörsvyn ”Bakgrundsaktiviteter för icke-extrakt”.Välj Platsstatus > Bakgrundsaktiviteter för icke-extrakt, och markera sedan kryssrutan Uppdatera alla mätvärden i en vy i filterlistrutan Uppgifter.
    
    Mer information om den här administratörsvyn finns i [Bakgrundsaktiviteter för icke-extrakt](https://help.tableau.com/current/online/sv-se/adminview_backgrnd_nonextract.htm).

### Aktivitetsloggar

För platser med tillägget Advanced Management kan du använda aktivitetsloggen för att samla in händelsedata och spåra specifika åtgärder, som inläsningstider för vyer, som påverkar visualiseringen och jobbkapaciteten.

Mer information finns i [Aktivitetslogg](https://help.tableau.com/current/online/sv-se/activity_log_overview.htm).