---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 28f962b1923f9c5b44a9a582cfb9c9f9cd8964c099aa4373a62acd1c3173b180
title: Utforska instrumentpaneler med Tableau Agent
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/dashboard-narratives.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/dashboard-narratives.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e28b5570cb37869b73dec1f1c6842194c6ed5f5135ac19ede2f9ccdbf876f549
description: Create AI-generated dashboard narratives and insights with Tableau Agent (beta).
products:
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Utforska instrumentpaneler med Tableau Agent

Tableau Agent på instrumentpaneler är en AI-assistent som kan hjälpa företagsanvändare på följande sätt:

- Få en sammanfattning av vad instrumentpanelen handlar om
- Få insikter om visualiseringarna i instrumentpanelen
- Ställ djupgående frågor på naturligt språk

Som instrumentpanelsutvecklare kan du aktivera eller inaktivera varje funktion på instrumentpanelsnivå.Du kan även konfigurera instrumentpanelsinsikterna för att inkludera eller utesluta vissa arbetsblad, eller enbart fokusera på vissa typer av insikter.

För närvarande kan Tableau Agent på instrumentpaneler inte hjälpa dig att bygga en instrumentpanel.

## Komma igång

Du måste konfigurera ett antal saker innan du kan börja använda Tableau Agent på instrumentpaneler.

### Allmänna krav

- Kontrollera att datakällor och arbetsböcker är optimerade för AI-användning.Mer information finns i [Bästa praxis för Tableau Agent](https://help.tableau.com/current/online/sv-se/web_author_einstein_best_practice.htm).
- Aktivera Tableau Agent på instrumentpaneler för platsen.
    
    - **Tableau Cloud**: Kräver Tableau Cloud+, Tableau+ eller en plats med en provversion av Tableau Cloud.Mer information finns i [Aktivera AI för Tableau på din Cloud-plats](https://help.tableau.com/current/online/sv-se/setup_tabAI_site_setting.htm).
    - **Tableau Server** (version 2026.3 och senare): för närvarande i betaversion.Du måste välja att delta och ha Tableau Server+.Om du använder en anpassad gateway med OAuth-autentisering är Tableau Agent på instrumentpaneler inte tillgängligt.Mer information finns i [Aktivera AI på en Tableau Server-plats](https://help.tableau.com/current/server/sv-se/sites_gai_server.htm).
- Bevilja behörigheterna AI-åtkomst och Fullständig datafråga för dina instrumentpanelsanvändare.Mer information finns i [Förutsättningar](https://help.tableau.com/current/pro/desktop/sv-se/dashboard_narratives_overview.htm#prerequisites).

### Krav för instrumentpanelskonsumenter

Följande måste vara sant för att en instrumentpanelskonsument ska få tillgång till Tableau Agent på instrumentpaneler:

- Du måste vara på en instrumentpanel.Funktionerna i Tableau Agent på instrumentpaneler är inte tillgängliga i arbetsblad eller berättelser.
- Du måste vara inloggad på en Tableau Cloud-plats med Tableau Cloud+, Tableau+, en plats med en provversion av Tableau Cloud eller en Tableau Server-plats (version 2026.3 eller senare) med Tableau Server+.Tableau Agent på instrumentpaneler måste vara aktiverat.
- Du måste ha behörigheterna AI-åtkomst och Fullständig datafråga för varje arbetsbok där du vill använda Tableau Agent på instrumentpaneler.I Tableau Cloud kan du från och med version 2026.3.1 begära åtkomst om du öppnar en instrumentpanel och inte har åtkomst (om administratören har aktiverat detta).Ett mejl skickas direkt till arbetsboksutvecklaren för att ge dig åtkomst.
- Instrumentpanelen måste innehålla minst en visualisering och den visualiseringen får inte vara tom.

**Obs!** Varje funktion (Instrumentpanelsöversikt, Instrumentpanelsinsikter och Frågor och svar för instrumentpaneler) kan aktiveras eller inaktiveras av instrumentpanelsutvecklaren.Vilka funktioner som är aktiverade avgör vad du har tillgång till på din instrumentpanel.

## Instrumentpanelskonsumenter

Som instrumentpanelskonsument kan du använda de här funktionerna för att få en sammanfattning av dina instrumentpaneler, få insikter och fördjupa dig i data genom att ställa egna frågor.

### Instrumentpanelsöversikt

Funktionen Instrumentpanelsöversikt hjälper dig att förstå vad instrumentpanelen handlar om.I princip besvarar den här funktionen frågan ”Är den här instrumentpanelen det jag behöver för min analysfråga?”.

I allmänhet är den här funktionen mer användbar för nya instrumentpanelsanvändare och de som letar efter en övergripande sammanfattning av dess innehåll.Sammanfattningen kan ändras när underliggande data uppdateras.

![En Tableau-instrumentpanel med Tableau Agent öppen och som visar en instrumentpanelssammanfattning](/tableau/current/sv-se/public/desktop/sv-se/Img/tab_gai_dashboard_overview_264.1.png)

#### Hämta Instrumentpanelsöversikt

1. Klicka på Tableau Agent-ikonen ![Ikon för Tableau Agent.](/tableau/current/sv-se/public/desktop/sv-se/Img/tab_gai_desktop_agent_icon.png) i en instrumentpanel för att öppna Tableau Agent-rutan och klicka därefter på Jag förstår.
2. Välj Hämta Instrumentpanelsöversikt i Tableau Agent-rutan.Från och med version 2026.3.1 kan du även be om en översikt genom att skriva i textrutan.
    
    ![Tableau Agents välkomstskärm för instrumentpanelskonsumenter.](/tableau/current/sv-se/public/desktop/sv-se/Img/tab_gai_dashboards_consumer_welcome_screen_264.1.png)
3. Du kan uppdatera översikten genom att klicka på + i textrutan och därefter välja Hämta Instrumentpanelsöversikt på menyn Åtgärder eller be om en ny översikt genom att skriva i textrutan.
    
    ![Tableau Agent-rutan som visar menyn Åtgärder.](/tableau/current/sv-se/public/desktop/sv-se/Img/tab_gai_dashboard_actions_menu_264.1.png)

### Instrumentpanelsinsikter

Med hjälp av instrumentpanelsinsikter är det enklare att förstå analysen på en instrumentpanel.Den här funktionen tittar på de specifika visualiseringarna på instrumentpanelen och tar fram datainsikter på naturligt språk, visualisering för visualisering. Instrumentpanelsinsikter är användbara för den som vill få en djupare förståelse för analysberättelsen på instrumentpanelen.Insikterna kan ändras när underliggande data uppdateras.

**Obs!** Instrumentpanelsinsikter har bara tillgång till de data som används på instrumentpanelen (de som är tillgängliga när du laddar ner instrumentpanelen).Oanvända fält i datakällan är inte tillgängliga för Tableau Agent och ingår inte i de insikter som skapas.

![En instrumentpanel med Tableau Agent öppen och som visar en lista över insikter.](/tableau/current/sv-se/public/desktop/sv-se/Img/tab_gai_dashboard_insights_264.1.png)

#### Hämta Instrumentpanelsinsikter

1. Om du öppnar Tableau Agent-rutan för första gången klickar du på Tableau Agent-ikonen ![Ikon för Tableau Agent.](/tableau/current/sv-se/public/desktop/sv-se/Img/tab_gai_desktop_agent_icon.png) i en instrumentpanel.Klicka därefter på Jag förstår.
2. Välj Hämta Instrumentpanelsinsikter.Från och med version 2026.3.1 kan du även be om insikter genom att skriva i textrutan.
    
    ![Tableau Agents välkomstskärm för instrumentpanelskonsumenter.](/tableau/current/sv-se/public/desktop/sv-se/Img/tab_gai_dashboards_consumer_welcome_screen_264.1.png)
3. Om du är på en befintlig instrumentpanel och redan har begärt en instrumentpanelsöversikt gör du något av följande:
    
    - Klicka på + och välj sedan Hämta Instrumentpanelsinsikter på menyn Åtgärder.
    - Be om instrumentpanelsinsikter genom att skriva i textrutan.
        
        ![Tableau Agent-rutan som visar menyn Åtgärder.](/tableau/current/sv-se/public/desktop/sv-se/Img/tab_gai_dashboard_actions_menu_264.1.png)

### Frågor och svar för instrumentpaneler

Med Dashboard Q&A kan du fördjupa dig i data på instrumentpanelen och i den underliggande datakällan.Med hjälp av textrutan kan du ställa frågor om dina data på naturligt språk.

#### Frågetyper som stöds

Det finns flera huvudsakliga åtgärder tillgängliga för Tableau Agent för att stödja användarförfrågningar och frågor, inklusive följande:

- **Dela upp fritt med dimensioner**: ”Visa mig fördelningen av inläggningar på akutmottagningen efter specialistområde och allvarlighetsgrad.”
- **Filtrera efter dimensioner eller mätvärden**: ”Hur många av de här besöken var för patienter under 18 år som lades in?”
- **Arbeta med datum**: ”Vilken var den genomsnittliga väntetiden under den första veckan i juni 2025?”
- **Jämför flera mätvärden och dimensioner**: ”Hur var våra CSAT-poäng per plats jämfört med våra väntetider för maj, juni och juli i år jämfört med förra året?”
- **Få databaserade hypoteser om varför något hände**: ”Vad påverkade de förbättrade CSAT-poängen på Meadowbrook i maj?”
- **Utöka detaljnivån**: ”Hur många av de höga CSAT-poängen kom från skift när en terapihund var närvarande?”

Undvik att fråga om allmän kunskap eller faktorer utanför instrumentpanelen.Tableau Agent skulle till exempel inte kunna svara rätt på frågan ”påverkas min vinst av aktiemarknaden?” om du inte har aktiedata i datakällan.

![En Tableau-instrumentpanel med Tableau Agent öppen och som visar text och tabellresultat som svar på en fråga om datan.](/tableau/current/sv-se/public/desktop/sv-se/Img/tab_gai_dashboard_Q_A_264.1.png)

#### Urval av datavärden

För att förbättra svaren behöver Tableau Agent förstå fältnamnen i datauppsättningen, men även de specifika textvärden som finns i dessa fält.Från och med version 2026.3.1 gör Tableau Agent automatiskt ett dataurval när du startar programmet.

**Så här fungerar urval**

1. **Automatisk bakgrundsskanning**: När du öppnar Tableau Agent i en panelsession börjar Tableau Agent göra ett urval av textfält i bakgrunden.När urvalet är klart cachelagras datumvärdena och återanvänds i efterföljande sessioner för att optimera prestanda, och en ny skanning körs automatiskt efter 24 timmar (eller när datakällans struktur ändras).
2. **Statusmeddelanden**: Tableau Agent visar en indikator när skanning pågår.När det är klart stängs den här indikatorn automatiskt.
3. **Omedelbar interaktion**: Du behöver inte vänta på att urvalet ska slutföras innan du ställer en fråga.Men om du väntar tills skanningen är klar kan svaren bli bättre.

**Vilka data ingår i urvalet?**

- **Textdimensioner**: Upp till 50 kategoriska dimensioner/textdimensioner per datakälla.
- **Värdegräns**: Upp till 100 distinkta urvalsvärden per textfält.
- **Uteslutna fält**: Dolda fält, ID-/nyckelkolumner (till exempel fält som slutar på \_id eller \_uuid), numeriska mätvärden och datum utesluts.
- **Säkerhet och säkerhet på radnivå (RLS)**: Urval körs enbart med dina aktiva inloggningsuppgifter, vilket garanterar säkerheten.Obehöriga värden används aldrig för urval och exponeras aldrig.

#### Filter

Från och med version 2026.3 kan Tableau Agent föreslå relevanta instrumentpanelsfilter, som visas som filterfält, vilket ger ytterligare sammanhang när du ställer en fråga i textrutan.

**Det här ingår i ett filterfält**:

- **Ingår**: Filter med en synlig kontroll på instrumentpanelen (inklusive parameterkontroller som påverkar eller styr ett visualiseringsfilter) eller filter som delas mellan instrumentpanelsblad.
- **Ingår inte**: Visualiseringsspecifika filter som inte har någon synlig gränssnittskontroll eller som inte delas mellan blad.Visualiseringsspecifika filter skickas emellertid fortfarande i bakgrunden som sammanhang till AI-motorn.

**Obs!** Tableau Agent använder alla filter som ingår på instrumentpanelen när översikter eller insikter skapas för panelen.

![Tableau Agent-rutan som visar filterfältet i textrutan.](/tableau/current/sv-se/public/desktop/sv-se/Img/tab_gai_dashboard_qa_filter_chip.png)

- I textrutan klickar du på Filterfält för att visa en lista över de filter som ingår.
- Du kan åsidosätta kontextfilter för instrumentpaneler om frågan hänvisar till ett fält för den specifika visualiseringen.
- Kontextfilter hämtas från en ögonblicksbild av arbetsbokens status när du skickar frågan och uppdateras inte live.Om du ändrar ett filter efter att du har ställt en fråga, men innan du fått ett svar, speglar svaret filtrets status vid frågetillfället, och fältet bör ange detta.
- Klicka på X på filterfältet om du inte vill inkludera de här filtren som sammanhang för frågan.

#### Ställa frågor om data

1. Om du öppnar Tableau Agent-rutan för första gången klickar du på Tableau Agent-ikonen ![Ikon för Tableau Agent.](/tableau/current/sv-se/public/desktop/sv-se/Img/tab_gai_desktop_agent_icon.png) i en instrumentpanel.Klicka därefter på Jag förstår.
2. Skriv din fråga på naturligt språk i textrutan.
    
    **Obs!** Dashboard Q&A kräver att du har båda behörigheterna AI-åtkomst och Fullständig datafråga för att använda den här funktionen.Från och med version 2026.3.1 kan du begära åtkomst direkt i Tableau Agent-rutan, om administratören har aktiverat detta.Ett mejl skickas automatiskt till arbetsboksutvecklaren för att ge dig åtkomst.Mer information finns i [Behörigheter](https://help.tableau.com/current/online/sv-se/permissions.htm#DashboardAgent).

Tableau Agent returnerar ett svar i tabellformat eller till och med en visualisering (version 2026.3 och senare) som du kan hovra över för att visa verktygstips för markeringarna.

![Tableau Agent-rutan som visar en visualisering i svarsfönstret.](/tableau/current/sv-se/public/desktop/sv-se/Img/tab_gai_dashboard_qa_viz_response_264.1.png)

- Använd popout-alternativet ![Popout-ikonen för Tableau Agent-rutan.](/tableau/current/sv-se/public/desktop/sv-se/Img/tab_gai_dashboard_qa_popout_icon.png) (version 2026.3 och senare) överst i Tableau Agent-rutan för att öppna rutan i ett flytande fönster.
    
    ![Tableau Agent-rutan visas fristående från rutan i ett flytande fönster.](/tableau/current/sv-se/public/desktop/sv-se/Img/tab_gai_dashboard_qa_popout.png)
- Om svaret tar för lång tid kan du klicka på alternativet Stoppa begäran (version 2026.3 och senare) i textrutan och försöka ställa frågan igen.
    
    ![Tableau Agent-rutan som visar alternativet Stoppa begäran i textrutan.](/tableau/current/sv-se/public/desktop/sv-se/Img/tab_gai_dashboard_qa_stop_request.png)
- Om svaret är felaktigt och du vill felsöka det kan du kopiera den tekniska informationen och skicka den till administratören.Mer information finns i [Felsöka Tableau Agent-resultat](#Troubleshoot-results).

## Instrumentpanelsutvecklare

**Tips**: Du får bäst resultat med Tableau Agent om data är optimerade för LLM-användning.Mer information finns i [Förbättra svarskvaliteten för Frågor och svar för instrumentpaneler](#improve_response) och [Bästa praxis för Tableau Agent](https://help.tableau.com/current/online/sv-se/web_author_einstein_best_practice.htm).

Som instrumentpanelsutvecklare måste du använda Tableau Agent på en befintlig instrumentpanel – funktionen kan inte hjälpa dig att skapa en instrumentpanel.Du kommer åt Tableau Agent på instrumentpaneler genom att gå till en instrumentpanelsflik i redigeringsmiljön för en arbetsbok och klicka på Tableau Agent-ikonen ![Ikon för Tableau Agent.](/tableau/current/sv-se/public/desktop/sv-se/Img/tab_gai_desktop_agent_icon.png) i verktygsfältet.Detta öppnar rutan.Godkänn ansvarsfriskrivningen för att fortsätta.

Du har flera alternativ att välja mellan med Tableau Agent-rutan öppen på en instrumentpanel.Du kan göra följande:

- Klicka på en knapp för att visa instrumentpanelsöversikten eller insikter
- Be om en översikt eller insikter (version 2026.3.1 och senare) eller ställ frågor om data med hjälp av textrutan
- Konfigurera inställningarna för Tableau Agent

### Aktivera Tableau Agent på instrumentpaneler för konsumenter

Du måste ge dina instrumentpanelsanvändare behörigheterna AI-åtkomst och Fullständig datafråga för att ge dem åtkomst till funktionerna Instrumentpanelsöversikt, Instrumentpanelsinsikter och Frågor och svar för instrumentpaneler.Genom att bevilja användarna de här behörigheterna aktiveras alla funktioner som standard och är tillgängliga på instrumentpanelen.

Från och med version 2026.3.1 av Tableau Cloud kan användare begära åtkomst direkt i Tableau Agent-rutan, om administratören har aktiverat detta.När de klickar på knappen Begär åtkomst skickas automatiskt ett mejl till instrumentpanelsutvecklaren om det här alternativet är konfigurerat för platsen.Mer information finns i [Konfigurera AI i Tableau](https://help.tableau.com/current/online/sv-se/setup_tabAI_site_setting.htm#configure-ai-in-tableau).

Du kan anpassa Tableau Agent-funktioner efter instrumentpanel och aktivera och inaktivera dem efter behov.

1. Klicka på Tableau Agent-ikonen ![Ikon för Tableau Agent.](/tableau/current/sv-se/public/desktop/sv-se/Img/tab_gai_desktop_agent_icon.png) i redigeringsläget på en instrumentpanel för att öppna Tableau Agent.Om det är första gången du öppnar rutan klickar du på Jag förstår.
2. Klicka på Konfigurera inställningar längst ner i Tableau Agent-rutan.
    
    ![Tableau Agent-rutan som visar välkomstmeddelandet och två knappar för att hämta Instrumentpanelsöversikt och Instrumentpanelsinsikter.](/tableau/current/sv-se/public/desktop/sv-se/Img/tab_gai_dashboard_welcome_screen_auth_264.1.png)
3. Välj knappen bredvid Visa på den här instrumentpanelen för varje funktion.
    
    ![Tableau Agent-rutan Konfigurera inställningar när den öppnas från en instrumentpanel.](/tableau/current/sv-se/public/desktop/sv-se/Img/tab_gai_dashboard_configure_settings_264.1.png)

### Förbättra svarskvaliteten för Frågor och svar för instrumentpaneler

_Stöds i Tableau Cloud (Tableau Cloud+ eller Tableau+) version 2026.2.6 och senare_

För att hjälpa Tableau Agent att ge mer korrekta, organisationsspecifika svar i Frågor och svar för instrumentpaneler kan du konfigurera företagsinställningar för att sammanställa datakällans metadata för agenten.

Med hjälp av företagsinställningarna kan du ange regler, instruktioner eller standardbeteenden som hjälper Tableau Agent att besvara verksamhetsspecifika frågor om datakällorna (som ”produkter finns i lager när quantity\_on\_hand är positivt” eller ”använd räkenskapsår som standardår”).Företagsinställningarna förklarar hur en verksamhet använder data.

Företagsinställningarna gäller på arbetsboksnivå.När du laddar upp företagsinställningar till en arbetsbok hänvisar Tableau Agent till dokumentet med företagsinställningar för alla instrumentpaneler som är kopplade till den arbetsboken.

**Obs!** Från och med version 2026.3.1 kan du ladda upp, visa fel i och redigera företagsinställningar på arbetsboksnivå direkt i en arbetsbok.

#### Nivåer för företagsinställningar

Från och med version 2026.3 kan Tableau Agent på instrumentpaneler integreras med Tableau Knowledge för att hämta in globala företagsinställningar.Tableau Knowledge är en företagslösning för kunskapshantering som hjälper AI-agenter att förstå organisationsdata och affärssammanhang genom att koppla Tableau Cloud-innehåll och affärskunskap till kunskapsgrafer (live).Mer information finns i [Om Tableau Knowledge](https://help.tableau.com/current/online/sv-se/tableau_knowledge_about.htm).

**Obs!** För att Tableau Agent på instrumentpaneler ska kunna hämta in globala företagsinställningar som definierats i Tableau Knowledge måste Tableau Knowledge vara aktiverat i platsinställningarna.Tableau Knowledge är bara tillgängligt i Tableau Cloud.Mer information finns i [Aktivera AI på din Tableau Cloud-plats](https://help.tableau.com/current/online/sv-se/setup_tabAI_site_setting.htm).

Företagsinställningar kan användas antingen på global nivå (via Tableau Knowledge) eller på arbetsboksnivå:

**Globala företagsinställningar** (Tableau Knowledge):

- Skapas och hanteras direkt i Tableau Knowledge för att användas i en hel kunskapsgraf.
- Tableau Agent använder globala företagsinställningar när användarförfrågningar bearbetas och besvaras, om arbetsboken ingår som en nod i kunskapsgrafen och den grafen är standardgraf.
    
    Globala inställningar som definieras i Tableau Knowledge används av Tableau Agent vid dirigering och körning av frågor, men de visas inte när du hämtar eller visar listan över företagsinställningar på arbetsboksnivå i Tableau.

**Företagsinställningar på arbetsboksnivå**:

- Laddas upp direkt till en specifik arbetsbok från Tableau Agent i Konfigurera inställningar för instrumentpaneler.
- Tableau Agent använder de här inställningarna för att svara på frågor på den arbetsbokens instrumentpaneler.
- Arbetsbokens företagsinställningar är synliga och tillgängliga när du begär eller hanterar listan över inställningar i arbetsboksinställningarna.
- När du laddar upp företagsinställningar till en arbetsbok hänvisar Tableau Agent till det dokumentet med företagsinställningar för alla instrumentpaneler som är kopplade till den arbetsboken.
- Om platsen använder Tableau Knowledge hämtar Tableau Knowledge automatiskt företagsinställningar på arbetsboksnivå när arbetsboken publiceras och inkluderar dem i arbetsboksnoden om den ingår i kunskapsgrafen.

#### Krav på filen med företagsinställningar

**Obs!** Om du vill ladda upp en fil med företagsinställningar måste du ha behörigheten AI-åtkomst för arbetsboken samt skriv-/redigeringsbehörighet för den underliggande arbetsboken eller publicerade datakällan.

När du skapar en fil med företagsinställningar försäkrar du dig om att den uppfyller följande krav:

- **Filformat**: Filtyper som stöds är textfiler (.txt) och markdown-filer (.md).
    
    **Obs!** Uppladdning av globala dokument i Tableau Knowledge har även stöd för PDF-, DOCX- och CSV-filer.
- **Struktur**: Börja varje inställningsobjekt på en ny rad som börjar med #.Tableau Agent tolkar den här raden som rubrik.All text efter rubriken fram till nästa #-tecken behandlas som en del av den inställningen och räknas som en inställning.
- **Objektgräns**: Har stöd för upp till 50 inställningar (eller upp till 8 000 tecken).
    
    **Obs!** Gränsen på 8 000 tecken börjar på den första giltiga inställningsrubriken och inkluderar blanksteg (s.k. ”frontmatter” utesluts).Om en fil överstiger 8 000 tecken läses inställningarna in i ordningsföljd upp till den gränsen.Dessutom får den totala filstorleken (inklusive s.k. ”frontmatter”) inte överstiga 500 kB.
- **Metadatarubrik** (valfritt): Du kan inkludera ett block av typen YAML frontmatter mellan tre bindestreck (---) överst i filen för att beskriva användningen.Det här blocket sparas som en del av filen, men ignoreras av Tableau Agent.

Om du vill ha lite hjälp med att skapa en fil med företagsinställningar kan du ladda ner en exempelfil. Använd sedan den som mall och ersätt det föreslagna innehållet med eget innehåll.

![Exempel på en markdown-fil med exempel på företagsinställningar som används av Tableau Agent i Frågor och svar för instrumentpaneler.](/tableau/current/sv-se/public/desktop/sv-se/Img/tab_gai_dashboard_business_preferences_sample.png)

#### Tips för att skapa företagsinställningar

Följ de här riktlinjerna när du skapar dokumentet med företagsinställningar:

- **Fatta dig kort**: Skriv kortfattade och enkla instruktioner för att undvika att förvirra agenten.
- **Inkludera verksamhetsspecifik kunskap**: Definiera domänspecifika regler, unik terminologi eller anpassade mätvärden (till exempel ”använd räkenskapsår som standardår”).
- **Var tydlig och specifik**: Beskriv unik domänlogik på ett tydligt sätt.Hänvisa till exakta fältnamn och ange hur beräkningar ska användas så att Tableau Agent inte behöver göra gissningar om schemat eller den semantiska modellen.
- **Undvik konflikter**: Om du skapar företagsinställningar på arbetsboksnivå som står i konflikt med globala företagsinställningar som definierats i Tableau Knowledge kan det förvirra agenten.
- **Undvik tvetydighet**: Ta bort duplicerade eller överlappande regler.Se till att varje enskilt radobjekt är distinkt så att Tableau Agent kan använda dem konsekvent.
- **Dela upp komplexa instruktioner**: Dela upp invecklad logik eller logik med flera steg i separata, punktvisa inställningar för att förbättra svaren.

Du hittar fler tips och beprövade metoder i ”Skapa företagsinställningar” i [Bästa praxis för Tableau Agent](https://help.tableau.com/current/online/sv-se/web_author_einstein_best_practice.htm#create-business-preferences).

#### Överväganden och begränsningar

- Publicera arbetsboken för att spara det uppladdade dokumentet med företagsinställningar som en del av konfigurationsinställningarna.Om arbetsboksnoden även finns i Tableau Knowledge uppdateras företagsinställningarna på arbetsboksnivå även där.Uppladdade filer sparas inte när du stänger ett utkast.
- Om du publicerar en ny uppdatering till Tableau Cloud från Tableau Desktop tas filen med företagsinställningar bort.Ladda först ner filen med företagsinställningar innan du publicerar några uppdateringar och ladda sedan upp den igen.
- Ångra och Gör om stöds inte just nu.Om du laddar upp fel fil kan du inte använda Ångra för att återgå till föregående version.Du måste avbryta redigeringssessionen och öppna den igen för att ladda upp en annan fil.
- Dokument med företagsinställningar gäller för tillfället bara för funktionen Frågor och svar för instrumentpaneler.

#### Ladda upp eller hantera företagsinställningar

1. Klicka på Tableau Agent-ikonen ![Ikon för Tableau Agent.](/tableau/current/sv-se/public/desktop/sv-se/Img/tab_gai_desktop_agent_icon.png) i redigeringsläget på en instrumentpanel för att öppna Tableau Agent.Om det är första gången du öppnar rutan klickar du på Jag förstår.
2. Klicka på Konfigurera inställningar längst ner i Tableau Agent-rutan.
3. Under Frågor och svar för instrumentpaneler kontrollerar du att inställningen Visa på den här instrumentpanelen är aktiverad.
    
    ![Rutan Konfigurera inställningar i Tableau Agent med konfigurationsalternativen för Frågor och svar för instrumentpaneler för företagsinställningar.](/tableau/current/sv-se/public/desktop/sv-se/Img/tab_gai_dashboard_business_preferences_config_264.1.png)
4. Under Konfigurera företagsinställningar klickar du på Redigera.
5. I dialogrutan Företagsinställningar för arbetsbok gör du något av följande:
    
    - **Ladda ner ett exempel**: Klicka på listrutepilen bredvid Ladda upp fil och välj Ladda ner ett exempel för att få en mall som visar hur du strukturerar inställningsfilen.
    - **Ladda upp en fil**: Välj Ladda upp fil, välj önskad .txt- eller .md-fil och klicka på Öppna.
    - **Ladda ner fil**: Klicka på listrutepilen bredvid Ladda upp fil och välj Ladda ner fil.
    - **Ersätt en befintlig fil**: Klicka på Ladda upp fil för att ersätta den befintliga filen.
    - **Ta bort företagsinställningar**: Klicka på borttagningsikonen för att ta bort den uppladdade inställningsfilen.
        
        ![Dialogrutan med företagsinställningar för arbetsbok som visar uppladdade företagsinställningar med fel.](/tableau/current/sv-se/public/desktop/sv-se/Img/tab_gai_dashboard_business_preferences_config_errors_264.1.png)
6. Publicera instrumentpanelen för att spara den uppladdade filen i arbetsboken.

### Konfigurera insiktsinställningar

Om du vill ändra standardinställningarna för Instrumentpanelsinsikter klickar du på Konfigurera inställningar längst ner i rutan för att öppna rutan Konfigurera.

**Arbetsblad**

I området Inkluderade visualiseringar visas alla arbetsblad på instrumentpanelen.Avmarkera kryssrutan för de visualiseringar som du inte vill att funktion Instrumentpanelsinsikter ska omfatta.

![Tableau Agents konfigurationsruta för insikter som visar avsnittet för inkluderade visualiseringar.](/tableau/current/sv-se/public/desktop/sv-se/Img/tab_gai_dashboard_narratives_config_included_visualizations.png)

**Insiktstyper**

Tableau Agent har stöd för flera insiktstyper.Om Tableau Pulse har aktiverats på Tableau Cloud-platsen finns det ytterligare insiktstyper.Alla insiktstyper utvärderas inte för alla visualiseringar.Tidsjämförelser är till exempel inte tillgängliga om det inte finns en dimension med kontinuerligt datum.

I delen Insiktstyper visas de beskrivande analyser som Tableau Agent söker efter i varje visualisering. Om du inte vill att en viss insikt ska inkluderas i utdata avmarkerar du kryssrutan för den insiktstypen.När du avmarkerar en kryssruta för en insiktstyp utvärderas den inte alls för instrumentpanelen.Du kan inte konfigurera insiktstyper för en specifik visualisering.

![Tableau Agents konfigurationsruta för instrumentpanelsberättelser som visar inkluderade insiktstyper.](/tableau/current/sv-se/public/desktop/sv-se/Img/tab_gai_dashboard_narratives_config_included_insights.png)

Om du vill veta mer om vad de olika insiktstyperna gör klickar du på informationsikonen i användargränssnittet eller läser avsnittet ”Instrumentpanelsinsikter” i [Tableau Agent på instrumentpaneler](https://help.tableau.com/current/pro/desktop/sv-se/dashboard_narratives_overview.htm).

### Testa dina utdata

Som instrumentpanelsutvecklare kan du använda Tableau Agent på instrumentpaneler i redigeringsmiljön.Detta kan vara praktiskt för att kontrollera att en instrumentpanel presenterar den analys du väntar dig och har en tydlig databerättelse.

Det är också viktigt att testa utdata om du planerar att aktivera den här funktionen för konsumenter för att säkerställa att allt ser ut som det ska.

## Tips för att få bästa möjliga resultat

- Använd checklistan [Bästa praxis för Tableau Agent](https://help.tableau.com/current/online/sv-se/web_author_einstein_best_practice.htm) för att säkerställa att datakällan, arbetsböckerna och instrumentpanelen är optimerade för Tableau Agent.
- Ladda upp företagsinställningar för att förbättra svarskvaliteten för Frågor och svar för instrumentpaneler.
- Undvik duplicerade fältnamn.Duplicerade fältnamn eller namn som liknar varandra för mycket kan förvirra Tableau Agent så att den inte vet till vilket fält frågorna ska skickas.Se till att fältnamnen är unika, distinkta och beskrivande.
- Undvik alltför komplicerade instrumentpaneler.En enkel rutnätsdesign är bäst.Om det till exempel finns många överlappande flytande objekt kan det hända att Tableau Agent inte kan förstå instrumentpanelslayouten korrekt.
- Ge alla visualiseringar en titel.Tableau Agent gör sitt bästa för att tolka det den ser, men det är bättre att vara tydlig.
- Relativa datum: Tableau Agent hanterar specifika datumintervall mer tillförlitligt än relativa datum (som ”förra kvartalet” eller ”i år”).När du ställer en fråga är det därför bättre att till exempel använda ”Visa försäljningen från 1 april 2026 till 30 juni 2026” eller ”Filtrera till Kv2 2026”.
- Diagram som skapats genom manipulation av underliggande data kan skicka vilseledande information till språkmodellen.För att minska påverkan på instrumentpanelskonsumenterna bör du överväga att inte inkludera diagram som byggts med diagramspecifika ändringar av data.
    - Vattenfallsdiagram konstrueras till exempel med en Gantt-markeringstyp med ett negativt mätvärde för att få rätt längd på stapeln.Språkmodellen tar emot det negativa mätvärdet och kommer därför att misstolka markeringens riktning.

## Granska och vidareutbilda

Precis som med all AI är det viktigt att granska resultatet du får när du använder Tableau Agent.Tableau Agent gör sitt bästa för att förstå dina data, men det kanske inte alltid blir rätt.När du granskar insikter bör du alltid kontrollera att utdata är korrekta.Det är du som vet vad det är för data, glöm inte det.

Om Tableau Agent misstolkar något kan du försöka få insikter igen.Du kan även när som helst lämna feedback om resultatet med tummen upp- eller tummen ned-knapparna som visas med alla Tableau Agent-svar.

![Tableau Agent som visar en klickbar tumme upp och en tumme ned, så att du kan ge feedback om agentens svar.](/tableau/current/sv-se/public/desktop/sv-se/Img/tab_gai_dashboard_feedback_264.1.png)

### Felsöka Tableau Agent-resultat

Ibland när Tableau Agent gör fel räcker det kanske inte att ge feedback.Om du behöver hjälp med att undersöka vad som gick snett är det från och med Tableau Agent version 2026.3.1 enkelt att samla in all teknisk information som behövs för att samarbeta med administratören eller Tableaus supportagent för att felsöka problemet.

1. Längst ner i det svar som du vill felsöka klickar du på ikonen Kopiera information![Ikonen Kopiera information i Tableau Agent på instrumentpaneler för att kopiera spårnings-ID:t för ett konversationssvar.](/tableau/current/sv-se/public/desktop/sv-se/Img/tab_gai_dashboard_copy_details_troubleshooting_icon.png) för att öppna rutan Kopiera information.
2. Klicka på Kopiera information.Detta kopierar spårnings-ID:t för sessionen.Tableau kan använda spårnings-ID:t för att felsöka problemet.
    
    **Obs!** Det finns inget feedbackmeddelande som visar att du har kopierat spårnings-ID:t, men det finns där när du klistrar in det i dokumentet.
    
    ![Rutan Kopiera information i Tableau Agent på instrumentpaneler för att kopiera spårnings-ID:t för en konversation.](/tableau/current/sv-se/public/desktop/sv-se/Img/tab_gai_dashboard_copy_details_troubleshooting_popover.png)
3. Klistra in spårnings-ID:t i dokumentet.

## Begränsningar hos Tableau Agent på instrumentpaneler

Tableau Agent på instrumentpaneler har följande begränsningar:

- **Nivåövergripande mätvärden**: Kan inte jämföra mätvärden från olika detaljnivåer (t.ex. jämföra lokala lånebelopp direkt mot ett globalt genomsnitt).
- **Parameteranvändning**: Det går för närvarande inte att skicka parametervärden till frågor.
- **Räkenskapsårsformat**: Identifierar inte automatiskt räkenskapsdatum som ställts in via standardegenskaperna för datum.
    - _Lösning_: Skapa ett beräknat fält med en datumförskjutning och dölj sedan det ursprungliga fältet eller lägg till en detaljerad beskrivning (t.ex. ”_Fält med räkenskapskalenderdatum för intäktsredovisning_”).
- **Namnfiltrering**: Specifika frågor som ”kunder med efternamnet \[X\]” misslyckas.
    - _Lösning_: Ställ frågor med ”börjar med …” eller dela upp fullständiga namn i separata fält för kundens förnamn och kundens efternamn.
- **Virtuella anslutningar**: För tillfället förstår Tableau Agent inte fältnamn om datakällan använder en virtuell anslutning.I stället returneras värdet ”fieldNames” som ett LUID, vilket medför att Tableau Agent väljer fel fält.
- **Användarfilter**: Även om Tableau Agent respekterar användarfilter som tillämpas vid datakällan, kommer Tableau Agent på instrumentpaneler inte att svara på frågor om användarfilter tillämpas på arbetsboks- eller vynivå för att upprätthålla säkerhet och styrning på radnivå.
- **Personlig anpassning (”Mina data”)**: Tableau Agent har inget koncept för aktuell användaridentitet.Frågan ”Hur stor är min försäljning?” kommer att misslyckas.
    
    - _Lösning_: Ange användaren uttryckligen (till exempel ”Hur stor är försäljningen för säljaren = Anders Andersson?”).
- **Företagsinställningar**: Företagsinställningar stöds inte i rutan Konfigurera inställningar i Tableau Desktop.Om du publicerar en arbetsbok med Tableau Desktop, och den befintliga publicerade arbetsboken på Tableau Cloud har företagsinställningar, kommer den nyligen publicerade versionen från Tableau Desktop att skriva över och ta bort de befintliga företagsinställningarna.
    
    - _Lösning_: Använd webbredigering eller ladda ner företagsinställningarna och ladda sedan upp dem igen innan du publicerar till Tableau Cloud.
- **Tableau Desktop**: Tableau Agent på instrumentpaneler är inte tillgängligt när du är ansluten till Tableau Server.Du kan konfigurera inställningar för Tableau Agent på instrumentpaneler när du är ansluten till en Tableau Cloud-plats med Tableau Cloud+, Tableau+ eller en plats med en provversion av Tableau Cloud som har Tableau Agent på instrumentpaneler aktiverat.Funktionerna i Tableau Agent på instrumentpaneler för att få en översikt, insikter eller ställa frågor med hjälp av Frågor och svar för instrumentpaneler stöds inte.