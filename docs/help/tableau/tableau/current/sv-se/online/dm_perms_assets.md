---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c9d4b1618d566f63c85794766d2673efeb78fa9019524aa14c7be234030b09fd
title: Hantera behörigheter för externa resurser
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/dm_perms_assets.md
canonical_url: https://help.tableau.com/current/online/sv-se/dm_perms_assets.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ec1a462d1c4ef169acad4b2f48c7a4c1a4db922591e91c02734d914d94279c5e
description: Manage permissions for external assets indexed by Tableau Catalog.
products:
  - Tableau Server
  - Tableau Cloud
  - Tableau Data Management
---
[Hoppa till huvudinnehåll](#main-content)

# Hantera behörigheter för externa resurser

I Tableau Cloud och Tableau Server finns ett utrymme för åtkomst till och hantering av publicerat innehåll.När Tableau Cloud eller Tableau Server har licensierats med Data Management får du tillgång till Tableau Catalog.I Tableau Catalog finns ett extra utrymme och en uppsättning funktioner för spårning och hantering av metadata samt ursprunget för externa resurser som används av innehåll som publicerats på platsen.

## Tableau Catalog indexerar innehåll och resurser

Catalog identifierar, spårar och lagrar metadata från innehåll som du publicerar på Tableau Cloud eller Tableau Server.

Catalog indexerar metadata för följande:

- **Tableau-innehåll**: arbetsböcker, datakällor, flöden, projekt, mätvärden, virtuella anslutningar, tabeller i virtuella anslutningar, användare och platser.(Den gamla funktionen Mätvärden fasade ut i februari 2024 för Tableau Cloud och i Tableau Server version 2024.2. Mer information finns i [Skapa och felsöka mätvärden (utfasad)](https://help.tableau.com/current/online/sv-se/metrics_create.htm).)
- **Externa resurser:** databaser (inklusive datafiler) och tabeller (inklusive tabelliknande objekt) som är associerade med Tableau-innehåll.
    
    Catalog klassificerar metadata för externa resurser som kommer från utanför Tableau-miljön.Externa resurser kan lagras i flera olika format, till exempel som en databasserver eller en lokal .json-fil.
    
    Catalog spårar endast metadata för externa data och spårar inte underliggande data i någon form (som rådata eller aggregerade).

Catalog-metadata inbegriper följande: 

- **Information om ursprung** eller relationen mellan objekt.Till exempel har tabellen Försäljning en relation med både datakällan Superstore och arbetsboken Superstore Sample.
- **Schemainformation.**Här är några exempel:
    - Tabellnamn, kolumnnamn och kolumntyper.Till exempel innehåller Tabell A kolumnerna A, B och C, som är av typerna INT, VARCHAR och VARCHAR.
    - Databasnamn och serverplats.Till exempel är Databas\_1 en SQL Server-databas på http://example.net.
    - Datakällans namn samt namn på och typer av fält som datakällan innehåller.Till exempel har datakällan Superstore fälten AA, BB och CC.Fältet CC är ett beräknat fält som refererar till både AA och BB.
- **Information som granskas, läggs till eller hanteras av användaren**Till exempel objektbeskrivningar, certifieringar, användarkontakter och datakvalitetsvarningar.

### Hur fungerar Tableau Catalog?

Tableau Catalog indexerar allt innehåll som publiceras på Tableau Cloud eller Tableau Server för att spåra metadata om ursprung och schema.Metadata kommer till exempel från arbetsböcker, paketerade arbetsböcker, datakällor samt Tableau Server- eller Tableau Cloud-lagringsplatsen.

Som en del av indexeringsprocessen indexeras även metadata om ursprung och schema för externa resurser (databaser, tabeller och andra objekt) som används av det publicerade innehållet.

När Catalog har indexerat resursmetadata kommer du åt dessa metadata med Tableau Cloud eller Tableau Server.Du kommer även åt indexerade metadata från Tableaus metadata-API och Tableau REST API.Mer information om metadata-API:et och metadatametoderna i REST API finns i [Tableaus metadata-API](https://help.tableau.com/current/api/metadata_api/sv-se/index.html) och [Metadatametoder i Tableau REST API](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_metadata.htm).

**Obs!** Tableau Cloud kräver Data Management för att komma åt Tableaus metadata-API, men det gör inte Tableau Server.Detta krav infördes i Tableau Cloud i oktober 2026.Om du använde metadata-API:et utan Data Management vid den tidpunkten kan du fortsätta göra det fram till juni 2027.

## Behörigheter för metadata

Behörigheter styr vem som kan se och hantera externa resurser och vilka metadata som visas genom ursprung.

### Komma åt metadata

Behörigheter som används för att komma åt metadata med Catalog (eller metadata-API:et) fungerar ungefär som behörigheter för att komma åt innehåll med Tableau Cloud eller Tableau Server, men med ytterligare hänsyn till känsliga data som kan exponeras via ursprung och kapaciteter som beviljas för externa resurser.

#### Behörigheter för Tableau-innehåll

Catalog följer visnings- och hanteringskapaciteter som redan finns i Tableau-innehåll för att kontrollera vilka metadata du kan se och hantera i Tableau-innehåll.Mer information om denna kapacitet finns i [Behörigheter](https://help.tableau.com/current/online/sv-se/permissions.htm#permissioncapabilities).

#### Behörigheter för externa resurser som använder _härledda behörigheter_

När Tableau Cloud eller Tableau Server har licensierats med Data Management använder Catalog som standard _härledda behörigheter_ för att automatiskt bevilja kapaciteter till externa resurser.Härledda behörigheter är behörigheter för externa resurser som härleds från det Tableau-innehåll de är associerade med.

Kapaciteten Visa:

- Om du äger en arbetsbok, en datakälla eller ett flöde kan du se databas- och tabell-metadata som används _direkt_ av arbetsboken, datakällan eller flödet.Läs mer i [Ytterligare anmärkningar om ursprung](#addnotes).
- Om du är en projektägare eller projektledare kan du se alla databas- och tabell-metadata som används av innehållet som publicerats i projektet.
- Inbäddade filer använder behörigheter för källinnehållet (såsom arbetsboken, datakällan eller flödet) i stället för de härledda behörigheterna för den externa resursen (databasen eller tabellen).Om du till exempel kan se en arbetsbok med en inbäddad fil kan du se den inbäddade filen och metadata som används av den arbetsboken.

Kapaciteterna Skriv över och Ange behörigheter:

- Om du äger ett flöde kan du redigera och hantera behörigheter för databas- och tabell-metadata som används av flödesutdata.

**Obs!** Vad avser flöden gäller de ovan nämnda kapaciteterna endast efter att flödet har körts framgångsrikt minst en gång under den nuvarande ägaren av flödet.

**Kontrollera behörigheter**

Som administratör eller någon som har beviljats kapacitet att ange behörigheter för en resurs kan du validera vilka som har fått behörigheter genom att följa nedanstående steg.

1. Logga in på Tableau Cloud eller Tableau Server.
2. Klicka på Externa resurser i den vänstra navigeringsrutan.
3. Välj Databaser och filer eller Tabeller och objekt på listrutemenyn.  
    **Obs!** Lokala filer som till exempel JSON- och CSV-filer grupperas som externa resurser under Databaser.
4. Markera kryssrutan bredvid databasen eller tabellen vars behörigheter du vill ändra och välj sedan Åtgärder > Behörigheter.
5. Klicka på + Lägg till regel för grupp/användare i dialogrutan Behörigheter och börja skriva för att söka efter en grupp eller användare.
6. Kontrollera behörigheterna genom att klicka på ett gruppnamn eller användarnamn i behörighetsreglerna för att visa gällande behörigheter nedan.
    
    ![Dialogrutan Behörigheter som visar en användares aktiva behörigheter.](/tableau/current/sv-se/online/sv-se/Img/dm_perms_derived.png)

**Prioritetsordning för härledda behörigheter för externa resurser**

När härledda behörigheter konfigureras för Tableau Cloud-platsen eller Tableau Server beror varje användares nivå av åtkomst till externa resurser på det associerade Tableau-innehållet och prioritetsordningen för regler som Tableau använder för innehållet.

Tableau följer reglerna nedan och går inte vidare till nästa regel förrän den aktuella regeln utvärderas till ”nekad”.Om någon regel utvärderas till ”tillåten” tillåts kapaciteten och Tableau avbryter utvärderingen.Den här regellistan baseras på [Behörigheter](https://help.tableau.com/current/online/sv-se/permissions.htm#EvaluatePermRules).

För att kunna visa:

1. Administratörsroll
2. Licens
3. Projektledare (Tableau-innehåll)
4. Projektägare (Tableau-innehåll)
5. Innehållsägare (Tableau-innehåll)
6. _Härledda behörigheter_ (gäller endast externa resurser och kapaciteten Visa).
    1. Administratörsroll
    2. Licens
    3. Projektledare (externa resurser)
    4. Projektägare (externa resurser)
    5. Innehållsägare (externa resurser)
7. Uttryckliga behörigheter

För Skriva över och Ange behörigheter: 

1. Administratörsroll
2. Licens
3. Projektledare (Tableau-innehåll)
4. Projektägare (Tableau-innehåll)
5. Innehållsägare (Tableau-innehåll)
6. Uttryckliga behörigheter (Tableau-innehåll)
7. _Härledda behörigheter_ (gäller endast externa resurser samt Skriva över och Ange behörigheter för flödesutdata)
    1. Administratörsroll
    2. Licens
    3. Projektledare (externa resurser)
    4. Projektägare (externa resurser)
    5. Innehållsägare (externa resurser)

**Inaktivera härledda behörigheter**

Som administratör kan du inaktivera standardinställningen för härledda behörigheter för en plats för att i stället bevilja uttryckliga behörigheter till databaser och tabeller manuellt.

1. Logga in i Tableau Cloud eller Tableau Server som administratör.
2. Klicka på Inställningar i den vänstra navigeringsrutan.
3. På fliken Allmänt under Automatisk åtkomst till metadata om databaser och tabeller avmarkerar du kryssrutan Bevilja auktoriserade användare åtkomst till metadata om databaser och tabeller automatiskt.
    
    **Obs!** Datakvalitetsvarningar i databaser och tabeller som är synliga för användare genom härledda behörigheter förblir synliga för dessa användare även om kryssrutan inte har markerats.

### Ange behörigheter för enskilda externa resurser

För att bevilja ytterligare användarbehörigheter för visning, redigering (skriva över) och hantering av externa resurser kan en administratör bevilja dessa kapaciteter uttryckligen på enskilda databaser eller tabeller för användare eller grupper.

Från och med Tableau Server 2022.3 och Tableau Cloud september 2022 kan du organisera externa resurser i projekt.Arv av behörigheter för externa resurser fungerar på samma sätt som det gör för andra resurser i Tableau-innehåll, såsom beskrivs i ämnet [Behörigheter](https://help.tableau.com/current/online/sv-se/permissions.htm#permissionfundamentals), och kan förenkla behörighetshanteringen.

**Sammanfattning av behörighetskapacitet**

I följande tabell visas de kapaciteter du anger för externa resurser:

<table class="table--plain"><colgroup><col style="width: 25%;"><col><col style="width: 25%;"></colgroup><tbody><tr><th>Behörighet</th><th>Beskrivning</th><th>Mall</th></tr><tr><td><p><img src="https://help.tableau.com/current/online/sv-se/Img/perms_view_icon.png" alt="Vyikonen.">Vy<br></p></td><td><p>Se databas- eller tabellresursen.</p></td><td>Vy</td></tr><tr><td><p><img src="https://help.tableau.com/current/online/sv-se/Img/perms_save_icon.png" alt="Ikonen för att spara.">Skriva över</p></td><td><p>Lägg till eller redigera datakvalitetsvarningar och beskrivningar av databas- eller tabellresursen.Före version 2020.1 kallades Skriva över för Spara.</p></td><td>Publicera</td></tr><tr><td><p><img src="https://help.tableau.com/current/online/sv-se/Img/perms_move_icon.png" alt="Ikonen för att flytta.">Flytta</p></td><td>Flytta databasen eller tabellresursen.</td><td>Administrera</td></tr><tr><td><p><img src="https://help.tableau.com/current/online/sv-se/Img/perms_setperms_icon.png" alt="Ikonen för att ange behörigheter.">Ange behörigheter</p></td><td><p>Bevilja eller neka behörigheter för databas- eller tabellresursen.</p></td><td>Administrera</td></tr></tbody></table>

**Ange behörigheter för en databas eller tabell**

Du anger behörigheter för databaser eller tabeller genom följande procedur.

1. Logga in i Tableau Cloud eller Tableau Server som administratör eller som någon med behörigheten ”Ange behörigheter”.
2. Hitta databasen eller tabellen.Du kan göra detta via Utforska (från och med Tableau Server 2022.3 och Tableau Cloud september 2022) om du känner till den aktuella platsen för databasen eller tabellen, eller via Externa Assets för att se en lista över alla databaser, tabeller och filer.
    
    - Utforska – från den vänstra navigeringsrutan klickar du på Utforska och letar sedan reda på projektet som databasen eller tabellen är i.
    - Externa resurser – klicka på Externa resurser i den vänstra navigeringsrutan.Från listrutemenyn väljer du Databaser och filer eller Tabeller och objekt (Obs! Lokala filer, som .json- eller .csv-filer, grupperas som externa resurser under Databaser.)
3. Markera kryssrutan bredvid databasen eller tabellen vars behörigheter du vill ändra och välj sedan Åtgärder > Behörigheter.
4. Klicka på + Lägg till regel för grupp/användare i dialogrutan Behörigheter och börja skriva för att söka efter en grupp eller användare.
5. Välj en mall för behörighetsroller för att tilldela gruppen eller användaren en första uppsättning funktioner och klicka sedan på Spara.Tillgängliga mallar: Visa, Publicera, Administrera, Inget och Nekad.
6. Om du vill anpassa regeln ytterligare klickar du på en funktion i regeln och ställer in den på Beviljad eller Nekad, eller så lämnar du inställningen ospecificerad.Klicka på Spara när du är klar.
7. Konfigurera eventuella ytterligare regler som du vill ha för andra grupper eller användare.
8. Kontrollera behörigheterna genom att klicka på ett gruppnamn eller användarnamn i behörighetsreglerna för att visa gällande behörigheter nedan.
    
    ![Användarbehörigheter för AdventureWorks-databaser.](/tableau/current/sv-se/online/sv-se/Img/dm_perms_set.png)

**Externa resurser som inte finns i projekt för**

Det finns några scenarier där en extern resurs inte ingår i ett projekt:

- Externa resurser som Catalog upptäckte innan Standardprojekt för externa resurser fanns (Tableau Cloud december 2022/Server 2023.1) kommer inte att dyka upp i projekt om de inte har flyttats till ett sedan dess.
- Externa resurser vars projekt togs bort innan Standardprojekt för externa resurser fanns (Tableau Cloud december 2022/Server 2023.1) kommer inte att dyka upp i projekt om de inte har flyttats till ett sedan dess.
- I Tableau Server 2022.1 och tidigare kan externa resurser inte flyttas till projekt alls.

Om en extern resurs inte finns i ett projekt fungerar behörigheter för externa resurser så som de gjorde i Tableau Server 2022.1 och Tableau Cloud juni 2022 och tidigare versioner.Det vill säga att databas- och tabellbehörigheter styrs oberoende av innehåll i projekt, och tabellbehörigheter kan hanteras genom databasbehörigheter.När behörigheter har angetts på databasnivå på detta sätt kan de fungera som en mall för nyligen identifierade och indexerade underordnade tabeller för den databasen.Vidare kan databasbehörigheter låsas, så att de underordnade tabellerna alltid använder de behörigheter som angetts på databasnivån.

Obs! Du kan inte låsa (eller låsa upp) behörigheter till en databas om databasen är i ett projekt.

Du låser (eller låser upp) behörigheter för databasen på följande sätt:

1. Logga in i Tableau Cloud eller Tableau Server som administratör eller som någon med behörigheten ”Ange behörigheter”.
2. Klicka på Externa resurser i den vänstra navigeringsrutan.Som standard visas en lista över databaser och filer på sidan Externa resurser.
3. Markera kryssrutan bredvid databasen vars behörigheter du vill låsa, välj Åtgärder > Behörigheter och klicka sedan på länken Redigera för tabellbehörigheter.
4. Under Tabellbehörigheter i dialogrutan Databas väljer du Låst och klickar på Spara.
5. Du låser upp behörigheter genom att klicka på Redigera igen och sedan välja Anpassad.

### Öppna information om ursprung

Catalog (och metadata-API) kan exponera metadata om relationer och underlydande delar (även kallat _ursprung_) i Tableau-innehållet och externa resurser i Tableau Cloud eller Tableau Server.Ursprung visar tre primära saker:

- Hur objekt relaterar till varandra, antingen direkt eller indirekt
- Hur många av objekten som relaterar till varandra
- Med rätt behörigheter visas känsliga data om objekt i ursprunget

**Känsliga ursprungsdata**

I vissa fall kan ursprung innehålla känsliga data, som till exempel datakvalitetsvarningar, innehålls- eller resursnamn eller relaterade objekt och metadata.

Som standard visas fullständig ursprungsinformation för alla användare, medan känsliga data blockeras från specifika användare som inte har kapaciteten Visa.Konceptet att blockera känsliga data kallas döljande.

Genom döljande kan alla metadata i ursprunget vara synliga samtidigt som känsliga data blockeras från specifika användare som inte har rätt visningsbehörighet.Detta möjliggör arbetsflöden som är beroende av en fullständig effektutvärdering.

Om det inte räcker att dölja känsliga data kan vissa delar av ursprunget, inklusive känsliga data, filtreras.

Genom filtrering utelämnas vissa delar av ursprunget (och ursprungsrelaterade områden som datainformation) för specifika användare som inte har kapaciteten Visa för känsliga data.Eftersom filtrering utelämnar delar av ursprunget förhindras arbetsflöden som är beroende av en fullständig effektutvärdering.

Du kan ändra hur känsliga data hanteras genom att göra följande:

1. Logga in i Tableau Cloud eller Tableau Server som administratör.
2. Klicka på Inställningar i den vänstra navigeringsrutan.
3. På fliken Allmänt, under Känslig information om ursprung, väljer du alternativknappen som bäst hanterar ursprungsinformation för alla användare på Tableau Cloud-platsen eller Tableau Server.

**Ytterligare anmärkningar om ursprung**

- **Om du har kapaciteten Visa för relaterade resurser** kan du se när och vilka resurser och vilket innehåll som relaterar till varandra samt känsliga metadata.
    
    Till exempel kan du se 1) namn, datakvalitetsvarningar och det totala antalet relaterade databaser och tabeller uppströms och 2) det sammanlagda antalet blad (synliga och dolda) i ursprunget för arbetsboken nedströms för resursen du utvärderar.
- **Om du _inte_ har kapaciteten Visa för relaterade resurser** kan du alltid se när resurser relaterar till varandra.
    
    Till exempel kan du se 1) om det finns relaterade databaser och tabeller uppströms i ursprunget och 2) det totala antalet databaser eller det totala antalet tabeller som relaterar till resursen du utvärderar.
    
    Du kan dock inte se metadata som är associerad med resurserna om du inte har kapaciteten Visa för dem.När metadata blockeras på grund av begränsade behörigheter, eller om resursen finns i ett personligt utrymme, visas Behörighet krävs.
    
    ![Ett exempel på en resurs där behörighet krävs.](/tableau/current/sv-se/online/sv-se/Img/dm_perms_required_related.png)
- **Om du _inte_ har kapaciteten Visa för relaterade resurser** kan du alltid se om resurser har certifierats.
    
    Men om du inte har kapaciteten Visa kan du inte se känslig information relaterad till certifieringen, såsom namnen på de relaterade databaserna och tabellerna.När metadata blockeras på grund av begränsade behörigheter, eller om resursen finns i ett personligt utrymme, visas **Behörighet krävs**.
    
    ![Ett exempel på en resurs där behörighet krävs.](/tableau/current/sv-se/online/sv-se/Img/dm_perms_required_cert_message.png)
    
    Mer information om ursprung finns i [Använda ursprung för effektanalys](https://help.tableau.com/current/online/sv-se/dm_lineage.htm).

**Ytterligare anmärkningar om taggar som kan identifieras genom ursprungsdata**

Utöver Tableau-innehåll kan även externa resurser taggas.Även om taggar alltid är synliga kan taggade objekt som du ser genom ursprungsdata antingen döljas (standard) eller filtreras enligt beskrivningen tidigare i detta avsnitt.

När taggade objekt är dolda:

- **Om du har kapaciteten Visa för taggade objekt** kan du se taggade objekt och relaterade taggade objekt samt alla metadata.
- **Om du inte har kapaciteten Visa för taggade objekt**:
    
    - Du kan se typen av taggade och relaterade taggade objekt, men du kan inte se känsliga metadata om objekten.Anta till exempel att du använder ett taggfilter för att se objekt med taggen ”Anmärkningsvärt”.Även om du kan se att det finns databasobjekt med taggen ”Anmärkningsvärt” kan du inte se namnen på de taggade databaserna.
    - Du kan se hur många relaterade taggade objekt det finns.Anta till exempel att du skapar en taggfråga på ”Anmärkningsvärt”.Frågan returnerar fem taggade databaser.

När taggade objekt filtreras är de taggade och relaterade taggade objekt du ser begränsade till de objekt som du har kapaciteten Visa för.

Mer information om taggar finns i [Taggade objekt](https://help.tableau.com/current/pro/desktop/sv-se/tags.htm) i användarhjälpen för Tableau.

Potentiellt matchningsfel mellan resursresultat och innehållsresultat

När Catalog visar ursprungsinformation ges information om Tableau-innehåll och externa resurser.Catalog-ursprung visar alltid det faktiska antalet eller resultatet för associerade objekt.I andra delar av platsen kanske du emellertid ser färre objekt.Detta kan bero på dina kapaciteter under Visa.Utanför Catalog ser du bara det innehåll som tillåts av dina behörigheter.

Anta till exempel att du tittat på datakällan Superstore.Ursprunget för datakällan Superstore visar hur många underliggande tabeller uppströms som datakällan ansluter till och hur många arbetsböcker nedströms som är beroende av datakällan.Men eftersom du kanske inte har behörighet att se alla dessa arbetsböcker nedströms, kan antalet relaterade arbetsböcker i Catalog-ursprunget (totalt egentligen) vara större än antalet arbetsböcker på fliken Anslutna arbetsböcker (vad du har behörighet att se).

Det kan finnas andra anledningar, som inte är kopplade till behörigheter, till varför det finns en felmatchning mellan resursantal och innehållsantal.Mer information finns i [Använda ursprung för effektanalys](https://help.tableau.com/current/online/sv-se/dm_lineage.htm).

## Vem kan göra detta?

Nedan sammanfattas de typer av användare som kan utföra de uppgifter som beskrivs i det här avsnittet.

Administratör för Tableau Cloud-platsen eller Tableau Server

<table style="width: 100%;" class="simple-table"><colgroup><col width="20%"><col width="30%"><col width="50%"></colgroup><thead><tr><th><span class="mc-variable Variables.DM_sku variable">Data Management</span></th><th>Behörighet</th><th>Krav</th></tr></thead><tbody><tr><td rowspan="6"><b>Licensierat</b></td><td>Visa resurser och deras metadata</td><td>Inget</td></tr><tr><td>Redigera resurser och deras metadata</td><td>Inget</td></tr><tr><td>Ändra behörighet för resurser och deras metadata</td><td>Inget</td></tr><tr><td>Ge användare behörighet att visa resurser och deras metadata</td><td><p><b>Standard</b>: När ”härledda behörigheter” har aktiverats kan användare se metadata på externa resurser för det innehåll de äger eller för det innehåll som publiceras till ett projekt som de är projektledare eller projektägare för.</p><p><b>Ad hoc</b>: Du kan konfigurera uttryckliga <span class="uicontrol">Visa</span>-behörigheter på en specifik extern resurs.</p></td></tr><tr><td>Ge användare behörighet att redigera resurser och deras metadata</td><td>Du kan konfigurera uttrycklig skrivbehörighet eller <span class="uicontrol">Skriv över</span>-behörighet på en specifik extern resurs (om det inte beviljas automatiskt då användaren är en flödesägare).</td></tr><tr><td>Ge användare behörighet att ändra behörigheter för resurser och deras metadata</td><td>Du kan konfigurera uttrycklig redigeringsbehörighet eller så kan du <span class="uicontrol">Ange behörigheter</span> för en specifik extern resurs (om det inte beviljas automatiskt då användaren är en flödesägare).</td></tr><tr><td rowspan="6"><b>Ej licensierat</b></td><td>Visa alla resurser och deras metadata</td><td><p>Kräver <span class="mc-variable Variables.DM_sku variable">Data Management</span></p><p><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> kräver <span class="mc-variable Variables.DM_sku variable">Data Management</span> för att komma åt metadata-API:et, men det gör inte <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>.Detta krav infördes i Tableau Cloud i oktober&nbsp;2026.Om du använde metadata-API:et utan <span class="mc-variable Variables.DM_sku variable">Data Management</span> vid den tidpunkten kan du fortsätta göra det fram till juni&nbsp;2027.</p></td></tr><tr><td>Redigera resurser och deras metadata</td><td rowspan="5" style="vertical-align: middle;"><p>Kräver <span class="mc-variable Variables.DM_sku variable">Data Management</span></p></td></tr><tr><td>Ändra behörighet för resurser och deras metadata</td></tr><tr><td>Ge användare behörighet att visa resurser och deras metadata</td></tr><tr><td>Ge användare behörighet att redigera resurser och deras metadata</td></tr><tr><td>Ge användare behörighet att ändra behörigheter för resurser och deras metadata</td></tr></tbody></table>

Användare med Creator- eller Explorer-licens

<table style="width: 100%;" class="simple-table"><colgroup><col width="20%"><col width="30%"><col width="50%"></colgroup><thead><tr><th><span class="mc-variable Variables.DM_sku variable">Data Management</span></th><th>Behörighet</th><th>Krav</th></tr></thead><tbody><tr><td rowspan="4"><b>Licensierat</b></td><td>Visa resurser och deras metadata</td><td><p><b>Standard</b>: När ”härledda behörigheter” har aktiverats av administratören för Tableau Cloud-platsen eller Tableau Server kan du se metadata för externa resurser för det innehåll du äger eller för det innehåll som publiceras till ett projekt som du är projektledare eller projektägare för.</p><p><b>Ad hoc</b>: Du kan se metadata på externa resurser som du har beviljats uttryckliga <span class="uicontrol">Visa</span>-behörigheter för.</p></td></tr><tr><td>Redigera resurser och deras metadata</td><td>Du kan redigera metadata för en extern resurs som du har beviljats uttrycklig skrivbehörighet eller <span class="uicontrol">Skriv över</span>-behörighet för (om det inte beviljas automatiskt då användaren är en flödesägare).</td></tr><tr><td>Ändra behörigheter för resurser och deras metadata</td><td>Du kan ändra behörigheter för en extern resurs för vilken du har beviljats uttrycklig redigeringsbehörighet eller behörigheten <span class="uicontrol">Ange behörigheter</span> (om det inte beviljas automatiskt då användaren är en flödesägare).</td></tr><tr><td>Ge andra användare behörighet att visa resurser och deras metadata</td><td>Du kan ändra behörigheter för en extern resurs för vilken du har beviljats uttrycklig redigeringsbehörighet eller behörigheten <span class="uicontrol">Ange behörigheter</span> (om det inte beviljas automatiskt då användaren är en flödesägare).</td></tr><tr><td rowspan="4"><b>Ej licensierat</b></td><td>Visa resurser och deras metadata</td><td><p>Kräver <span class="mc-variable Variables.DM_sku variable">Data Management</span></p><p><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> kräver <span class="mc-variable Variables.DM_sku variable">Data Management</span> för att komma åt metadata-API:et, men det gör inte <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>.Detta krav infördes i Tableau Cloud i oktober&nbsp;2026.Om du använde metadata-API:et utan <span class="mc-variable Variables.DM_sku variable">Data Management</span> vid den tidpunkten kan du fortsätta göra det fram till juni&nbsp;2027.</p></td></tr><tr><td>Redigera resurser och deras metadata</td><td rowspan="3" style="vertical-align: middle;"><p>Kräver <span class="mc-variable Variables.DM_sku variable">Data Management</span></p></td></tr><tr><td>Ändra behörigheter för resurser och deras metadata</td></tr><tr><td>Ge andra användare behörighet att visa resurser och deras metadata</td></tr></tbody></table>