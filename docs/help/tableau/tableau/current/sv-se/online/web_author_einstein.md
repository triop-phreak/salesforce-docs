---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b29f93758a00163c4828dd8e374aba5e547a79739b620159d63d98a23f0627af
title: Utforska data med Tableau Agent
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/web_author_einstein.md
canonical_url: https://help.tableau.com/current/online/sv-se/web_author_einstein.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7ea68adde405ee9f0c819361c5fc365435bc5de61b0d574c71781617d50322c7
description: Explore your data with the generative AI Tableau Agent.
products:
  - Data Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Utforska data med Tableau Agent

> [!WARNING]
> 
> Data Cloud har bytt namn till Data 360 från och med den 14 oktober 2025. Under övergångstiden kan du se hänvisningar till Data Cloud i vårt program och i vår dokumentation. Även om namnet är nytt är funktionaliteten och innehållet oförändrat.

Tableau Agent är en generativ AI-funktion som gör det enklare att utforska data, skapa visualiseringar och identifiera insikter med hjälp av en konversationsassistent.Anslut till en arbetsbok eller datakälla och använd naturligt språk för att utföra visuella analyser.Använd Tableau Agent i kombination med Tableau för att hitta insikter snabbare.Med Tableau Agent slipper du sitta och stirra på en tom arbetsyta.

I Tableaus webbredigering kan du öppna konversationsrutan för Tableau Agent i ett arbetsblad.Använd Tableau Agent för att göra exempelvis följande:

- **Snabbt komma igång med analyser**: Tableau Agent kan föreslå analytiska frågor baserat på data
- **Bygga en visualisering**: ”Hur många actionfilmer har varje regissör gjort?”
- **Välja den bästa diagramtypen för en analys**: ”Visa hur elevernas betyg är fördelade”
- **Utföra tidsserieanalys**: ”Vilken månad visade störst tillväxt i antal givare jämfört med föregående månad?”
- **Skapa beräknade fält**: ”Skapa ett fält som beräknar skillnaden mellan när ett ärende öppnades och avslutades och runda av uppåt till veckor”
- **Förklara beräkningar**: ”Förklara beräkningen ”Antal faktiska leveransdagar””
- **Filtrera och sortera data**: ”Titta bara på saltvatten och visa fiskarna med de minsta akvariealternativen”

Tableau Agent skapar visualiseringar baserat på dina data, precis som Visa mig i Tableau.Diagramtyper som Tableau Agent för närvarande har stöd för:

- Text
- Färgdiagram
- Stapel
- Staplat stapeldiagram
- Linje
- Dubbel linje
- Område
- Gantt
- Låda och morrhår
- Punktdiagram
- Histogram
- Symbolkarta
- Fylld karta
- Trädkarta
- Cirkel
- Punkt
- Bubbla

Mer information om diagramtyper i Tableau finns i [Välja rätt diagramtyp för data](https://help.tableau.com/current/pro/desktop/sv-se/what_chart_example.htm).

**Obs!** Du måste logga in på en Tableau Cloud-plats som har Tableau+ och AI i Tableau aktiverade i platsinställningarna för att du ska kunna använda den här funktionen.Om du inte har Tableau+ men vill prova Tableau Agent-funktioner kan du registrera dig för en kostnadsfri provversion av Tableau Cloud, som nu inkluderar Tableau Agent-funktioner.Fyll i det här [formuläret](https://www.tableau.com/sv-se/products/trial) eller kontakta din kontoansvariga för att inleda din provversion.Mer information about the free trial or to configure AI in Tableau, finns i [Aktivera AI i Tableau för en plats](https://help.tableau.com/current/online/sv-se/setup_tabAI_site_setting.htm).  
  
Från och med version 2025.3 kan du även använda Tableau Agent om du är inloggad på en Tableau Server-plats med AI i Tableau aktiverat.Mer information finns i [Aktivera AI på en Tableau Server-plats](https://help.tableau.com/current/server/sv-se/sites_gai_server.htm).  

## Tableau Agent och förtroende

Tableau Agent i Tableau Cloud bygger på [Einstein Förtroendelager](https://help.tableau.com/current/tableau/sv-se/tableau_gai_einstein_trust_layer.htm) och ärver alla dess funktioner för säkerhet, styrning och förtroende.När du interagerar med Tableau Agent sparas varken data eller konversationer som skickas till den stora språkmodellen (LLM) i modellen, och inga kunddata används någonsin för att träna modellen.

Tableau Agent använder bara de datakällor som arbetsboken är ansluten till.Funktionen känner inte till några andra Tableau-datakällor, så den kan inte föreslå relevant innehåll, svara på frågor om dataursprung eller svara på allmänna frågor.Användardefinierade policyer för säkerhet på rad- och kolumnnivå respekteras.Data som en användare har åtkomst till när han eller hon använder Tableau Agent uppfyller alla säkerhetspolicyer på rad- eller kolumnnivå som används.

Första gången du öppnar Tableau Agent indexerar den data för att förstå sammanhanget.Det hjälper Tableau Agent att returnera relevanta resultat baserat på dina frågor och din datakälla.Den information som indexeras inkluderar fältmetadata som fältbildtexter, fältbeskrivningar från kommentarer (de första 150 tecknen) i Tableau Desktop eller från Tableau Catalog, dataroller och datatyper.Den gör också ett urval med upp till 1 000 unika fältvärden om datatypen är sträng (text).

Tableau Agent använder fältbildtexten eller aliaset, inte det ursprungliga fältnamnet.Om du till exempel byter namn på ”Värd” till ”Ägare” känner Tableau Agent igen ”Ägare” men kanske inte ”Värd”.Om du [skapar ett alias](https://help.tableau.com/current/pro/desktop/sv-se/datafields_fieldproperties_aliases_ex1editing.htm) som ”Grupp” för ”Sessionstyp1” känner programmet igen ”Grupp” men inte ”Sessionstyp”.Tableau Agent kan indexera fältbeskrivningar som ingår som kommentarer.Information om hur du lägger till kommentarer finns i [Lägga till standardkommentarer för specifika fält](https://help.tableau.com/current/pro/desktop/sv-se/datafields_fieldproperties.htm?#add-default-comments-for-specific-fields).

Einstein Förtroendelager kan användas för att maskera personligt identifierande information (PII) med hjälp av mönsterbaserad datamaskering innan den skickas till språkmodellen.Med hjälp av maskininlärning och mönstermatchningstekniker ersätts PII med generiska token i promptar och avmaskeras sedan med de ursprungliga värdena i svaret.Mer information om hur du konfigurerar datamaskering finns i [Välja vilka data som ska maskeras](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5) och [Datamaskering med stor språkmodell](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_data.htm&type=5) i Salesforce-hjälpen (på engelska).

Som ett extra skyddslager garanterar Einstein Förtroendelager att språkmodellen glömmer prompten såväl som svaret när prompten och svaret har behandlats av språkmodellen.

Om du använder Tableau Agent i Tableau Server (version 2025.3 och senare) används inte Einstein Förtroendelager.Istället ansluter du direkt till leverantören av den stora språkmodellen.Mer information finns i [AI i Tableau och förtroende](https://help.tableau.com/current/tableau/sv-se/tableau_gai_einstein_trust.htm).

## Faktureringsöverväganden för Tableau Agent

**Obs!** Från och med oktober 2025 förbrukar AI i Tableau inte längre krediter för Einstein-förfrågningar vid AI-användning.Andra tjänster, till exempel Data 360-tjänster, kan fortfarande förbruka andra typer av krediter.Data 360-krediter omfattar Data Services-krediter och Flex-krediter.Typen av krediter och vilket antal som förbrukas varierar beroende på vilken kreditmodell du har valt för din Salesforce-organisation.Mer information finns i [Vanliga frågor om Einstein-förfrågningar och uppdaterad prislista för Flex-krediter](https://help.salesforce.com/s/articleView?id=005197697&type=1) och [Att tänka på vad gäller fakturering för granskning och feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) i Salesforces hjälpcenter (på engelska).

När du använder funktioner för generativ AI när du är ansluten till Tableau Cloud kan det förbruka Data 360-krediter om datainsamling och datalagring med Einstein (kallas även spårningslogg) ingår i konfigurationen av AI i Tableau.Mer information finns i [Användning av AI i Tableau](https://help.tableau.com/current/tableau/sv-se/tableau_gai_usage.htm).

Du kan se kreditförbrukningen för din Salesforce-organisation med hjälp av förbyggda instrumentpaneler och Digital Wallet (Digital plånbok), eller genom att ansluta till dina Data 360-data från Tableau och skapa visualiseringar med hjälp av data från Digital Wallet-tabeller (Digital plånbok-tabeller). Mer information finns i [Visa kreditförbrukning](https://help.tableau.com/current/tableau/sv-se/tableau_gai_usage_view.htm).

## Komma igång med Tableau Agent

**Obs!** Tableau Agent stöds inte om du använder en Salesforce Government Cloud-organisation.

Tableau Agent finns i en konversationsruta i webbredigeringsmiljön när AI i Tableau är aktiverat för platsen.I Tableau Cloud kan du välja att aktivera det för en enskild grupp användare eller för alla användare på platsen.Mer information finns i [Konfigurera AI i Tableau](https://help.tableau.com/current/online/sv-se/setup_tabAI_site_setting.htm#configure-ai-in-tableau).

Använd Tableau Agent i:

- Tableau Cloud (kräver Tableau+)
- Tableau Server (version 2025.3 och senare)
- Tableau Desktop (version 2025.1 och senare) när du är inloggad på en Tableau Cloud- eller Tableau Server-plats med AI i Tableau aktiverat för webbredigering

I Tableau Cloud måste du även ha platsrollen Creator eller Explorer för att använda den här funktionen.

Tableau Agent är nu även tillgängligt för instrumentpaneler.Den här funktionen möjliggör följande med Tableau Agent:

- Granska dina instrumentpaneler och sammanfatta dem snabbt för att förklara vad instrumentpanelen handlar om för användarna.
- Skapa insikter baserat på diagrammen i instrumentpanelen
- Gör det möjligt för dig att gräva djupare i dina data genom att ställa frågor på naturligt språk
    
    Mer information finns i [Tableau Agent på instrumentpaneler](https://help.tableau.com/current/pro/sv-se/dashboard_narratives_overview.htm).

Från och med version 2025.1 har Tableau Agent stöd för engelska (en\_US) och ett antal andra språk.Om din Cloud-plats, din Server-plats eller ditt Tableau Desktop\-program är inställt på ett språk som inte stöds svarar Tableau Agent på engelska (en\_US).Mer information om vilka språk som stöds finns i [Språk och språkzoner som stöds med AI i Tableau](https://help.tableau.com/current/tableau/sv-se/tableau_gai_einstein_trust.htm#supported_language).

Börja med att skapa en ny arbetsbok eller öppna en befintlig.För nya arbetsböcker börjar du med att ansluta till data.Vi rekommenderar att använda Tableau Agent med extrakt för snabbare resultat.Men du kan också använda Tableau Agent med livedatabasanslutningar och uppladdade filer i följande format:

- .hyper
- .csv
- .txt
- .xlsx

Tableau Agent har inte stöd för kuber.Om du dessutom använder datakombination kan Tableau Agent endast användas med den primära datakällan.

### Starta Tableau Agent

Så här öppnar du Tableau Agent-konversationsrutan:

1. Välj Tableau Agent-ikonen i verktygsfältet bredvid Visa mig.
    
    ![Ett tomt Tableau-arbetsblad med Tableau Agent-knappen markerad](/tableau/current/sv-se/online/sv-se/Img/tab_gai_einstein_icon_webauth.png)
2. När rutan öppnas väljer du Jag förstår för att bekräfta ansvarsfriskrivningen och komma igång.
    
    ![Ett tomt arbetsblad med Tableau Agent-konversationsrutan öppen med friskrivningstext och knappen Jag förstår](/tableau/current/sv-se/online/sv-se/Img/tab_gai_einstein_gotit.png)

### Bygga och ändra en visualisering

Tableau Agent är ingen öppen chattrobot.Funktionen kan bara jobba med din datauppsättning och utföra en specifik uppsättning åtgärder som rör analys och visualiseringsframtagning.För att förstå data börjar Tableau Agent med att indexera den datauppsättning du är ansluten till.Om du är ansluten till fler än en datauppsättning arbetar Einstein med den valda datauppsättningen som visas i rutan Data.Tableau Agent arbetar bara med den primära datakällan i en datakombination.

**Obs!** Om du växlar till en annan datakälla medan Tableau Agent bearbetar din begäran kan det orsaka ett fel.Vänta tills Tableau Agent svarar innan du byter datakälla. Gör sedan en ny begäran med den datakällan.

Indexering läser av fältnamn, datatyper (som datum, text eller nummerfält) och ett urval med 1 000 unika fältvärden för att få en bild av vilken typ av data som finns i fälten.Omindexering sker med jämna mellanrum när en ändring görs, till exempel om namnet på ett fält ändras eller ett nytt beräknat fält skapas.

När indexeringen är klar ger Tableau Agent några förslag på frågor som du kan ställa om dina data för att hjälpa dig komma igång. Du kan även ange egna frågor i textrutan med naturligt språk för att beskriva det du vill ha.

![Ett arbetsblad som visar en visualisering som byggts av Tableau Agent.Konversationsrutan är öppen och visar markerade frågor.](/tableau/current/sv-se/online/sv-se/Img/tab_gai_einstein_web_auth_questions.png)

När Tableau Agent har skapat visualiseringen kan du interagera med och ändra den på samma sätt som när en analytiker bygger och delar en visualisering med dig.Ställ fler frågor med Tableau Agent för att upprepa och utforska data vidare, använd Förslag för att få fler idéer om frågor som du kan ställa eller fortsätt analysera på egen hand direkt i Tableau-gränssnittet.

Om visualiseringen som Tableau Agent skapade inte är vad du förväntade dig kan du antingen ange ytterligare information genom att beskriva det du vill ha i textrutan eller prova att välja Försök igen med Tableau Agent![Knapp med en böjd pil för att generera om föreslagna frågor](/tableau/current/sv-se/online/sv-se/Img/tab_gai_einstein_retry_button.png), så kommer Tableau Agent att fråga språkmodellen igen och tillhandahålla ett nytt svar på din begäran.

### Använda förslag för att komma igång med analyser

Oavsett om du står inför en tom arbetsyta eller redan har kommit längre i din analys kan Tableau Agent hjälpa till genom att föreslå frågor som du kan ställa för att gräva djupare i dina data.Innan du börjar kan du välja knappen Förslag, så skapar Tableau Agent frågor som du kan ställa baserat på din datakälla.Välj Försök igen med Tableau Agent![Knapp med en böjd pil för att generera om föreslagna frågor](/tableau/current/sv-se/online/sv-se/Img/tab_gai_einstein_retry_button.png) för att visa fler frågor.

Välj en fråga, så skapar Tableau Agent motsvarande visualisering åt dig.

![En tom arbetsyta med Tableau Agent-rutan öppen, som visar knappen Förslag.](/tableau/current/sv-se/online/sv-se/Img/tab_gai_blank_slate.png)

Använd förslag för att gräva djupare i din analys när du interagerar med visualiseringar som Tableau Agent har skapat.

När du använder Tableau Agent för att skapa eller ändra en beräkning och accepterar beräkningen ger Tableau Agent från och med version 2025.1 förslag på hur du kan använda beräkningen i din analys.

Längst ner i bekräftelsesvaret från Tableau Agent kan du välja knappen Förslag, så föreslår Tableau Agent några åtgärder som du kan vidta för att upptäcka fler insikter om dina data.När du gör det ändras knappen Förslag till knappen Återskapa, så att du kan gå tillbaka och återskapa föregående visualisering om det behövs.

Välj ett alternativ för att tillämpa den föreslagna åtgärden för visualiseringen. Om du inte gillar förslagen är det bara att välja Försök igen med Tableau Agent![Knapp med en böjd pil för att generera om föreslagna frågor](/tableau/current/sv-se/online/sv-se/Img/tab_gai_einstein_retry_button.png) för att visa fler alternativ.

![En visualisering med Tableau Agent-rutan öppen, som visar förslag på nästa steg för analys.](/tableau/current/sv-se/online/sv-se/Img/tab_gai_viz_suggestions.png)

### Skapa beräkningar

Det kan ibland vara knepigt att bygga beräkningar i Tableau.Om du är nybörjare på Tableau kanske du inte vet vilken syntax du ska använda eller hur du ska formatera beräkningen korrekt.Tableau Agent kan sköta det åt dig så att du kan koncentrera dig på själva analysen.

Du ber helt enkelt Tableau Agent att skapa en beräkning med naturligt språk för att beskriva vad du vill göra. Tableau Agent:

- öppnar beräkningsredigeraren
- lägger till den föreslagna syntaxen
- namnger beräkningen
- tillhandahåller en förklaring av beräkningen i Tableau Agent-rutan så att du kan utvärdera dess precision och bli bättre

granskar beräkningen, redigerar den vid behov och godkänner den.Tableau Agent lägger till det nya beräknade fältet i rutan Data och du kan nu använda det i analyser.

Det finns två sätt att få hjälp med beräkningar:

1. **I konversationsrutan**: Be Tableau Agent att skapa beräkningar åt dig som en del av konversationsflödet.Beskriv beräkningen med naturligt språk, så gör Tableau Agent resten.
    
    ![Ett arbetsblad med ett stapeldiagram och dialogrutan för beräkningsredigeraren öppen med en beräkning som skapats av Tableau Agent.](/tableau/current/sv-se/online/sv-se/Img/tab_gai_einstein_calc.png)
2. **I beräkningsredigeraren**: Öppna beräkningsredigeraren och välj Tableau Agent\-ikonen ![Ikon för Tableau Agent](/tableau/current/sv-se/online/sv-se/Img/tab_gai_desktop_agent_icon.png).Detta öppnar konversationsrutan om den inte redan är öppen.Om konversationsrutan är öppen är anger du bara beräkningsbeskrivningen i textrutan, så lägger Tableau Agent till den föreslagna syntaxen direkt i den öppna beräkningsredigeraren.
    
    ![Dialogrutan Beräkningsredigerare med ikonen Einstein markerad](/tableau/current/sv-se/online/sv-se/Img/tab_gai_einstein_calc_editor.png)

#### Tips för att skapa beräkningar

Du får bäst resultat om du är precis när du ber Tableau Agent om hjälp med att skapa beräkningar.Om du vill att Tableau Agent ska skriva en beräkning åt dig, säger du precis det.Till exempel: ”Skapa en beräkning ...”, ”Skriv en beräkning ...”, ”Skapa ett beräknat fält ...” eller helt enkelt ”Beräkna ...”.

Det är också viktigt att du inte uttrycker dig alltför allmänt.I stället för att till exempel säga ”Identifiera de mest lönsamma produkterna” kan du prova med ”Beräkna vinstkvot efter produktnamn”.

Då är det enklare för Tableau Agent att förstå både din avsikt (att skapa en beräkning) och vilka fält du vill beräkna.

#### Beräkningsbeskrivningar

Det är lika viktigt att förstå vad en beräkning gör som att skapa själva beräkningen.Tableau Agent kan hjälpa till med det.

Oavsett om det är en beräkning som Tableau Agent skapat åt dig eller en som ingår i datauppsättningen kan du be Tableau Agent att förklara beräkningen.Till exempel: ”Förklara beräkningen av arbetsdagar mellan beställning och leverans.”

Detta hjälper dig att kontrollera att beräkningen gör det du vill att den ska, men funktionen kan också hjälpa dig att bli duktigare på att använda beräknade fält i Tableau-analyser.

![Tableau Agent-konversationsrutan med en beräkningsbeskrivning.](/tableau/current/sv-se/online/sv-se/Img/tab_gai_einstein_calc_description_extended.png)

#### Redigera beräkningar

Du kan när som helst redigera valfri beräkning som Tableau Agent har skapat åt dig.Du kan redigera en beräkning manuellt eller be Tableau Agent att hjälpa dig.

Om du vill redigera en beräkning gör du så här:

1. Leta upp den beräkning du vill redigera i konversationsrutan.
2. Klicka på Redigera.
3. Gör dina ändringar manuellt i beräkningsredigeraren och klicka på OK eller beskriv de ändringar som du vill göra i Tableau Agent-konversationsrutan och låt Tableau Agent göra ändringarna åt dig.
    
    ![En visualisering med ett stapeldiagram och beräkningsredigeraren och konversationsrutan i Tableau Agent öppen.Knappen Redigera är markerad i konversationsrutan.](/tableau/current/sv-se/online/sv-se/Img/tab_gai_einstein_calc_edit.png)

Om du vill be Tableau Agent att uppdatera en befintlig beräkning i rutan Data öppnar du beräkningen i Beräkningsredigeraren först.

1. Högerklicka eller Cmd-klicka (MacOS) på fältet i rutan Data.
2. Välj Redigera ….
3. Gör dina ändringar manuellt i beräkningsredigeraren och klicka på OK eller beskriv de ändringar som du vill göra i Tableau Agent-konversationsrutan och låt Tableau Agent göra ändringarna åt dig.

#### Beräkningsbegränsningar

Följande funktioner stöds för tillfället inte när du skapar beräkningar med Tableau Agent:

- Tableau Agent kan ännu inte ställa följdfrågor när du skapar en beräkning.Du kan behöva vara precis eller upprepa dig, till exempel genom att ange ”ändra fältet FÖRNAMN till korrekta versaler” om det finns fler än ett fält med ordet ”namn” i namnet.
- Tillgängliga beräkningar kan variera beroende på anslutningstyp.Vissa datumfunktioner, som [DATEPARSE](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_date.htm#dateparse), stöds till exempel endast av dataextrakt och en delmängd möjliga kopplingar.
    
    Om din begäran involverar en funktion som inte stöds av din livedataanslutning kan Tableau Agent skapa beräkningen åt dig, men den kommer att vara i ett feltillstånd.Om du vill använda beräkningen måste du ta ett extrakt av datakällan först.I vissa fall kan det finnas alternativa funktioner som du kan begära, som att använda DATE istället för DATEPARSE.Mer information om de här alternativen finns i [funktionsdokumentationen](https://help.tableau.com/current/pro/desktop/sv-se/functions_all_categories.htm).
- Tableau Agent kan inte skapa en beräkning och sedan automatiskt använda den i en visualisering. Hantera det i stället som en tvåstegsprocess.Be om beräkningen och lägg till den i rutan Data. Be sedan om visualiseringen och hänvisa till det nya beräknade fältet med namnet.

### Arbeta med filter

Du kan be Tableau Agent att filtrera din visualisering med naturligt språk.Även om Tableau Agent gör sitt bästa för att förstå din begäran och returnera en lösning kan den ibland behöva hjälp för att returnera det svar som du letar efter.Om du till exempel har fält med hög kardinalitet, dvs. fält med många värden, kan Tableau Agent be dig välja de värden som du vill ha.

I ett sådant fall kan du välja Lägg till filter i Tableau Agent-rutan, så öppnar Tableau Agent dialogrutan Filter åt dig.Välj de värden som du vill ha och därefter OK för att tillämpa ditt filter i visualiseringen.

![En visualiseringsarbetsyta med Tableau Agent-rutan med en beskrivning av hur du lägger till ett filter och en öppen filterdialogruta.](/tableau/current/sv-se/online/sv-se/Img/tab_gai_einstein_filter.png)

### Konversationshistorik och att återskapa visualiseringar

Du interagerar med Tableau Agent i konversationsrutan.I den här rutan visar Tableau Agent förslag på analyser och underhåller konversationshistoriken för sessionen.Om du ställer en ny fråga uppdateras själva visualiseringen, men konversationsrutan sparar historiken över alla förfrågningar samt Tableau Agents svar.

Rutan innehåller också interaktiva element, som Försök igen med Tableau Agent![Knapp med en böjd pil för att generera om föreslagna frågor](/tableau/current/sv-se/online/sv-se/Img/tab_gai_einstein_retry_button.png) för att be Tableau Agent att skicka samma fråga till språkmodellen igen och skapa en ny version av visualiseringen eller Återskapa![Knappen Återskapa](/tableau/current/sv-se/online/sv-se/Img/tab_gai_recreate_button.png) för att gå tillbaka till en tidigare visualisering utan att fråga språkmodellen, så att samma resultat bibehålls.

Om du stänger och öppnar konversationsrutan igen i samma session finns konversationshistoriken kvar.Om du stänger arbetsboken rensas konversationen med Tableau Agent.Konversationshistoriken sparas inte och visas inte nästa gång du öppnar den publicerade och sparade arbetsboken.

Tableau Agent fungerar på arbetsbladnivå.Einstein Copilot har ingen kännedom om några andra arbetsblad i arbetsboken och du kan inte dela konversationer mellan arbetsblad.Om du växlar till ett nytt blad startar detta en ny konversation.

Om du vill att Tableau Agent ska glömma sammanhanget för det du har gjort hittills börjar du på ett nytt blad så att det inte finns någon historik i konversationsrutan.

## Tips för att få bästa möjliga resultat med Tableau Agent

Tableau Agent gör sitt bästa för att förstå din avsikt och dina data.Men det är en pågående inlärningsprocess.Använd följande tips för att få bästa möjliga resultat med Tableau Agent.

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><th>Tips</th><th>Problem</th><th>Åtgärd</th></tr><tr><td><b>Använd rena data</b></td><td>Smutsiga data är svåra att analysera och Tableau Agent kan inte rensa och förbereda data åt dig.</td><td><ul><li><p>Använd <a href="https://help.tableau.com/current/pro/desktop/sv-se/datasource_recommended.htm" target="_blank">certifierade datakällor</a>.Ju bättre datakvalitet, desto bättre resultat från Tableau Agent.</p></li><li><p>Rensa och förbered data före analys.</p></li><li><p>Se till att fältnamnen är beskrivande och unika.</p></li></ul></td></tr><tr><td><b>Dölj irrelevanta fält</b></td><td>Om fälten i en datauppsättning har likartade namn kan det förvirra Tableau Agent.</td><td>Dölj fält som du inte behöver – Tableau Agent kommer inte att använda dolda fält.</td></tr><tr><td><b>Var försiktig med synonymer</b></td><td>Tableau Agent är bra på att förstå vanliga synonymer.Till exempel skulle Einstein veta att ”jobb” och ”arbete” kan gälla för ett fält som kallas ”anställning”.Däremot känner Einstein inte till någon företagsspecifik terminologi eller akronymer som du kanske använder.</td><td>Hänvisa till de specifika fält du är intresserad av för att hjälpa Tableau Agent att vara mer exakt.</td></tr><tr><td><b>Var tydlig med din avsikt</b></td><td>Tableau Agent gör sitt bästa för att förstå din avsikt, men det kanske inte alltid blir rätt.</td><td>Om du vill att Tableau Agent ska generera en visualisering använder du termer som ”visa mig”, ”skapa en visualisering” eller ”bygg ett stapeldiagram”.Om du vill att Tableau Agent ska skapa en beräkning kan du också prova med att inleda begäran med frasen ”Skapa en beräkning som&nbsp;...”.</td></tr><tr><td><b>Specificera hur toppvärden ska utvärderas</b></td><td>Frågor som ”främsta produkter”, ”bästa säljare” och ”högsta kvartal” kan vara tvetydiga för Tableau Agent och funktionen kanske inte kan utvärdera vad ”främsta”, ”bästa” eller ”högsta” är.</td><td>Specificera hur toppvärden ska mätas och visas.Prova till exempel att be Tableau Agent visa ”de 10 främsta produkterna baserat på vinst” eller ”de 3 främsta produkterna baserat på försäljningsvolym”.</td></tr><tr><td><b>Använd exakt terminologi i begäranden</b></td><td>Tableau Agent kan skanna datakällan efter fältnamn och data i de fälten, men förstår inte data på det sätt som en människa gör.</td><td>Ju mer beskrivande du är i din fråga, desto bättre är Tableau Agent på att ta fram en relevant visualisering.Om du vet att data ska utvärderas med en MEDIAN-aggregering i&nbsp;stället för AVERAGE så specificerar du det.</td></tr><tr><td><b>Dela upp komplexa uppgifter</b></td><td>Tableau Agent kan inte uppdatera datamodellen och generera en visualisering i ett och samma steg.</td><td><p>Dela upp uppgifterna och upprepa.Exempel:</p><ul><li><p>&lt;Uppgift 1&gt; ”Skapa en beräkning som heter vinst”</p></li><li><p>&lt;Uppgift&nbsp;2&gt; ”Visa hur vinsten har varierat över tid”</p></li></ul></td></tr><tr><td><b>Ställ bara frågor om dina data</b></td><td>Tableau Agent är ingen allmän chattrobot.Funktionen kan inte svara på frågor där du ber om råd, som ”Hur ska jag analysera mina data?” eller allmänna frågor som ”Vilken kattras passar bäst som husdjur?”.</td><td>Ställ frågor som är inriktade på att analysera data, upprepa och gräva djupare i visualiseringsresultaten.</td></tr></tbody></table>

## Granska och vidareutbilda

Precis som med all AI är det viktigt att granska resultatet du får när du använder Tableau Agent.Tableau Agent gör sitt bästa för att förstå dina data och din avsikt när du ställer frågor, men det kanske inte alltid blir rätt.

Till exempel försöker Tableau Agent välja en standard för saker som detaljerad datumnivå (som år, månad eller dag) eller aggregering (som median eller genomsnitt).Om du vet vilken aggregering du vill ha är det bättre att specificera detta i frågan.

Om Tableau Agent missförstår kan du antingen upprepa frågan och förtydliga vad du är ute efter eller så kan du interagera direkt med visualiseringen. Du använder ju faktiskt den vanliga redigeringsmiljön och har tillgång till alla Tableaus funktioner.

Du kan även när som helst lämna feedback om resultatet med tummen upp- eller tummen ned-knapparna som visas med alla Tableau Agent-svar.

![Konversationsrutan i Einstein Copilot med feedbackknapparna markerade](/tableau/current/sv-se/online/sv-se/Img/tab_gai_feedback1.png)

Om du klickar på tummen ned ser vi gärna att du lämnar ytterligare feedback för att förbättra Tableau Agents svar.

![Dialogruta som visar feedbackalternativen för Einstein Copilot](/tableau/current/sv-se/online/sv-se/Img/tab_gai_feedback2.png)

## Begränsningar för Tableau Agent

Tableau erbjuder kraftfulla verktyg för den mänskliga analytikern, och det gör Tableau Agent också.AI i Tableau är inte tänkt att ersätta analytiker och datautforskare, utan utgör ett komplement.Det är avgörande att du som användare deltar i processen.

### Olika typer av analys

Tableau Agent kan ännu inte hantera frågor där du ber om råd, som ”Hur ska jag analysera data?” eller ”Finns det säsongsvariationer i dessa data?”.Du måste i stället uppge precis vad du vill se, till exempel ”Hur stor är försäljningen över tid?”.

### Funktioner som inte stöds

Tableau Agent har inte tillgång till alla Tableaus redigeringsfunktioner – än.De är för närvarande tillgängliga i webbredigering och Tableau Desktop (från och med version 2025.1) om du är ansluten till en Tableau Cloud-plats med Tableau+ och AI i Tableau aktiverade i platsinställningarna eller om du är ansluten till en Tableau Server-plats (version 2025.3 och senare) med AI i Tableau aktiverat.

Exempel på saker som Tableau Agent för närvarande inte kan göra:

- Välja en datakälla åt dig eller utföra datamodellering (som att skapa kopplingar eller relationer).
- Ändra datatyper, fältroller eller bildtextnamn.
- Formatera en visualisering, som att lägga till fält i egenskaperna för kortet Markeringar.Till exempel information eller verktygstips.
- Lägga till referenslinjer.
- Ordna eller anpassa fält med hjälp av grupper, uppsättningar eller parametrar.
- Skapa interaktivitet med element som filterkontroller, parametrar och åtgärder.
- Bygga instrumentpaneler.
- Analysera stora datauppsättningar.Tableau Agent fungerar inte lika bra om du har hundratals eller tusentals fält i datauppsättningen, särskilt om fälten har likartade namn.Om du försöker filtrera mot fält som har hög kardinalitet (många distinkta värden för ett enskilt fält) kan du behöva utföra filteroperationerna manuellt.
- Blockera indexeringsuppdateringar efter datamodelländringar.
- Stöd för alla språk.Tableau Agent har stöd för engelska (en\_US) och ett antal andra språk.Om fältnamn och värden i din datakälla inte är på samma språk som dina språkinställningar eller som språket du interagerar med Agent på ska du använda exakta fältnamn och värden i dina begäranden.Mer information om vilka språk som Tableau Agent för närvarande har stöd för finns i [Språk och språkzoner som stöds med AI i Tableau](https://help.tableau.com/current/tableau/sv-se/tableau_gai_einstein_trust.htm#supported_language).

## Andra artiklar i det här avsnittet