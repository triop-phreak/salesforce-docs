---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d2d18edff9c585e455bc1a2585ee9aa18f81ecd1168b3a4e86c5a6a2e0c4020
title: Vanliga frågor om Tableau Agent
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/web_author_einstein_faq.md
canonical_url: https://help.tableau.com/current/online/sv-se/web_author_einstein_faq.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6101b4ef5317f6fada092cabb61a5f868188fa376c8ea85e5b693e33d53c6d02
description: Frequently asked questions about using Tableau Agent.
---
[Hoppa till huvudinnehåll](#main-content)

# Vanliga frågor om Tableau Agent

Hitta svar på vanliga frågor om att använda Tableau Agent i Tableau Desktop, Tableau Cloud och Tableau Server-webbredigering.Läs mer om Tableau Agent i Tableau Prep eller Tableau Catalog i [Skapa Tableau Prep-flöden med Tableau Agent](https://help.tableau.com/current/prep/sv-se/prep_einstein.htm) eller [Beskriv projekt, arbetsböcker och datakällor](https://help.tableau.com/current/pro/desktop/sv-se/qs_content_page.htm#gen-ai-description).

## Allmän information

### Vad är Tableau Agent?

Tableau Agent är en generativ AI-funktion i Tableau som kan göra det enklare att utforska data, skapa visualiseringar och identifiera insikter med hjälp av en konversationsassistent.Den gör att du kan interagera med dina data med hjälp av naturligt språk i Tableau Desktop, Tableau Prep och när du använder webbredigering i Tableau Cloud och Tableau Server.

### Finns det en kostnadsfri provversion?

Ja.Du kan registrera dig för en kostnadsfri provversion av Tableau Cloud, som nu inkluderar Tableau Agent-funktioner.Det är bara att fylla i det här [formuläret](https://www.tableau.com/sv-se/products/trial) eller kontakta din kontoansvariga.Du kan för närvarande testa Tableau Agent i Tableau Desktop (från och med 2025.1), Tableau Cloud-webbredigering, Tableau Prep Builder (från och med 2025.2) och Tableau Prep på webben som en del av en begränsad provversion.

Från och med juli 2026 kan du även testa Tableau Agent på instrumentpaneler.Med den här funktionen kan du få en översikt över din panel, få en sammanfattning av insikter, visualisering för visualisering, och ställa frågor om dina data på naturligt språk.Mer information finns i [Tableau Agent på instrumentpaneler](https://help.tableau.com/current/online/sv-se/dashboard_narratives_overview.htm).

Provversionen ger dig fullständig tillgång till Tableau Agent-funktionerna, men det finns vissa begränsningar för den övergripande upplevelsen.

- Du kan bara använda provversionen för en ny plats, dvs. inte lägga till en provversion av Tableau Agent för din befintliga produktionsplats.
- Tableau Agent i Tableau Catalog ingår inte i provversionen.
- Tableau Agent i Tableau Desktop stöds för visualiseringsredigering eller konfigurering av inställningar för Tableau Agent på instrumentpaneler.
- Tableau Agent är kostnadsfritt att använda under provversionen, men gränser för antalet förfrågningar som du kan göra per timme kan gälla.

### Finns det något annat sätt att prova Tableau Agent kostnadsfritt?

Ja, om du har en befintlig Tableau Cloud-plats men inte har Tableau+ kan du få en 60-dagars kostnadsfri provversion av Tableau Agent i Pulse (tidigare kallat Enhanced Q&A (Upptäck)) och Tableau Agent i Tableau Prep.Om du vill prova andra Tableau Agent-funktioner kan du registrera dig för en kostnadsfri provversion av Tableau Cloud.Mer information finns i [Prova Tableau Agent på en befintlig plats](https://help.tableau.com/current/online/sv-se/setup_tabAI_site_setting.htm#try-tableau-agent-on-an-existing-site).

### Hur kommer jag åt Tableau Agent?

Du kan komma åt Tableau Agent genom att klicka på Tableau Agent-ikonen i verktygsfältet bredvid Visa mig eller längst upp i verktygsfältet när du är ansluten till en datakälla.Tillgängligheten beror på programmet, platsens anslutningstyp, funktionsinställningarna och behörigheterna:

![Tomt arbetsblad med Einstein-ikonen markerad](/tableau/current/sv-se/online/sv-se/Img/tab_gai_einstein_icon_webauth.png)

- **Tableau Desktop**: Tillgängligt i arbetsblad när du är inloggad på:
    
    - En Tableau Cloud-plats med Tableau+ eller Tableau Cloud+ (eller en kostnadsfri provversion av Tableau Cloud) med AI i Tableau aktiverat för webbredigering.
    - En Tableau Server-plats med AI i Tableau aktiverat för webbredigering.
- **Tableau Prep**: Tillgängligt i Prep-flöden (på webben eller i Prep Builder) när du är inloggad på:
    
    - En Tableau Cloud-plats med Tableau+ eller Tableau Cloud+ (eller en kostnadsfri provversion av Tableau Cloud) med AI i Tableau aktiverat för Tableau Prep.
    - En Tableau Server-plats med AI i Tableau aktiverat för Tableau Prep.
- **Tableau-webbredigering**: Tillgängligt när AI i Tableau är aktiverat för din plats och du har rollen Creator eller Explorer tilldelad:
    
    - Arbetsbladsflikar: Stöds på både Tableau Cloud och Tableau Server.Kräver Tableau+ eller Tableau Cloud+, (eller en kostnadsfri provversion av Tableau Cloud).
    - Panelflikar: Stöds i både Tableau Cloud och Tableau Server version 2026.3 och senare (för närvarande i beta i Tableau Server och kräver Tableau Server+)
        
        **Obs!** Om Tableau Server ansluter via en anpassad gateway med OAuth-autentisering stöds inte Tableau Agent på instrumentpaneler.
- **Viewer-användare av instrumentpaneler (webb)**: Viewer-användare kan komma åt Tableau Agent på instrumentpaneler (Tableau Cloud version 2026.2.4 och senare samt Tableau Server version 2026.3 och senare).Tableau Agent på instrumentpaneler måste vara aktiverat i platsinställningarna, funktionerna måste vara aktiverade för instrumentpanelen och användaren måste beviljas behörigheterna AI-åtkomst och Fullständig datafråga.

**Mer information**:

- [Utforska data med Tableau Agent](https://help.tableau.com/current/online/sv-se/web_author_einstein.htm)
- [Skapa Tableau Prep-flöden med Tableau Agent](https://help.tableau.com/current/prep/sv-se/prep_einstein.htm)
- [Skapa vyer och utforska data med Tableau Agent](https://help.tableau.com/current/pro/desktop/sv-se/desktop_einstein.htm)
- [Tableau Agent på instrumentpaneler](https://help.tableau.com/current/online/sv-se/dashboard_narratives_overview.htm)

- [Aktivera AI på din Tableau Cloud-plats](https://help.tableau.com/current/online/sv-se/setup_tabAI_site_setting.htm)
- [Aktivera AI på en Tableau Server-plats](https://help.tableau.com/current/server/sv-se/sites_gai_server.htm)

### Kan jag begränsa användarnas åtkomst till Tableau Agent?

Ja.Du kan aktivera AI i Tableau-funktioner för antingen en enskild grupp användare eller för alla användare på platsen.För närvarande är det här alternativet bara tillgängligt när du konfigurerar AI i Tableau i Tableau Cloud för visualiseringsredigering och Tableau Prep.Det här alternativet är för närvarande inte tillgängligt när du aktiverar AI i Tableau i Tableau Server.Mer information finns i [Konfigurera AI i Tableau](https://help.tableau.com/current/online/sv-se/setup_tabAI_site_setting.htm#configure-ai-in-tableau).

För Tableau Agent på instrumentpaneler kan du styra åtkomsten med hjälp av behörighetsinställningarna.Mer information finns i [Behörigheter](https://help.tableau.com/current/online/sv-se/permissions.htm#DashboardAgent).

### Varför är Tableau Agent-knappen inte tillgänglig?

**Obs!** Tableau Agent stöds inte om du använder en Salesforce Government Cloud-organisation.

Följande måste vara sant för att du ska kunna använda Tableau Agent:

- Du måste vara ansluten till en Tableau Cloud-plats som har Tableau Cloud+ eller Tableau+ och AI i Tableau aktiverat eller en Tableau Server-plats (version 2025.3 eller senare) med AI i Tableau aktiverat.
- Om du använder Tableau Desktop måste du vara inloggad på en Tableau Cloud- eller Tableau Server-plats.I Tableau Desktop är endast Tableau Agent i utveckling tillgängligt.
- Du måste vara på ett arbetsblad eller en instrumentpanel.
    
    - För Tableau Agent på instrumentpaneler måste du vara ansluten till en Tableau Cloud-plats och ha aktiverat Tableau Agent på instrumentpaneler.Som Viewer-användare måste du även beviljas behörigheterna AI-åtkomst och Fullständig datafråga.
    - Från och med version 2026.3 är Tableau Agent på instrumentpaneler även tillgängligt som betaversion i Tableau Server vid webbredigering.Som administratör måste du registrera dig för betaversionen och aktivera funktionen.Viewer-användare måste beviljas behörigheterna AI-åtkomst och Fullständig datafråga.Mer information finns i [Aktivera AI på en Tableau Server-plats](https://help.tableau.com/current/server/sv-se/sites_gai_server.htm).
- Du måste vara ansluten till en datakälla.
    
    - Tableau Agent på instrumentpaneler har stöd för anslutning till både publicerade och inbäddade datakällor.
- AI i Tableau måste vara aktiverat för platsen och för användning i webbläsaren måste alternativet för Tableau-webbredigering vara aktiverat.

## Användning och funktioner

### Kan jag använda Tableau Agent med alla typer av data?

Tableau Agent ger bäst resultat om funktionen används med dataextrakt eller filbaserade data, men Tableau Agent för visualiseringsredigering fungerar även med liveanslutningar eller uppladdade filer i formaten .hyper, .csv, .txt och .xlsx.

Tableau Agent på instrumentpaneler fungerar med både publicerade datakällor och inbäddade datakällor.I version 2026.3 och tidigare kunde funktionerna Instrumentpanelsöversikt och Instrumentpanelsinsikter i Tableau Agent på instrumentpaneler endast användas med publicerade datakällor.

Kuber stöds inte.Om du dessutom använder datakombination kan Tableau Agent endast användas med den primära datakällan.

### Kan jag använda Tableau Agent på mitt språk?

Från och med version 2025.1 har Tableau Agent stöd för engelska (en\_US) och ett antal andra språk.Funktionen Tableau Agent i Frågor och svar för instrumentpaneler har bara stöd för engelska (en\_US).Om din Cloud-plats, din Server-plats eller ditt Tableau Desktop\-program är inställt på ett språk som inte stöds svarar Tableau Agent på engelska (en\_US).Mer information om vilka språk som stöds finns i [Språk och språkzoner som stöds med AI i Tableau](https://help.tableau.com/current/tableau/sv-se/tableau_gai_einstein_trust.htm#supported_language).

**Obs!** Om fältnamn och värden i dina datakälla inte är på samma språk som dina språkinställningar eller som språket du använder för att interagera med Agent, så ska du ange exakta fältnamn och värden i dina förfrågningar.

### Kan jag välja vilken stor språkmodell (LLM) jag vill använda i Tableau Cloud?

Nej, för närvarande stöds inte valet av en Salesforce-hanterad stor språkmodell (LLM) med Tableau Agent.I stället testar och väljer Tableau den bästa modellen baserat på prestanda, precision och kostnad.Mer information finns i [Geomedveten dirigering av LLM-förfrågningar](https://help.tableau.com/current/tableau/sv-se/tableau_gai_einstein_trust.htm#geoaware-llm-request-routing).

### Kan jag välja vilken stor språkmodell (LLM) jag vill använda i Tableau Server?

Ja, från och med Tableau Server version 2026.2 kan du välja antingen OpenAI eller Azure OpenAI.Från och med version 2026.3 kan du även ansluta via en anpassad gateway (beta) för att ansluta till en valfri LLM-leverantör.Mer information finns i [Aktivera AI på en Tableau Server-plats](https://help.tableau.com/current/server/sv-se/sites_gai_server.htm).

### Vad kan jag be Tableau Agent att göra?

Tableau Agent har flera funktioner.Funktionen kan skapa visualiseringar och hjälpa dig att skapa och förstå beräkningar.Tableau Agent på instrumentpaneler kan analysera din instrumentpanel och skapa översikter och insiktssammanfattningar för panelens användare.Instrumentpanelsanvändarna kan även gräva djupare i sina data och ställa frågor på naturligt språk.Mer information finns i [Tableau Agent på instrumentpaneler](https://help.tableau.com/current/pro/desktop/sv-se/dashboard_narratives_overview.htm).

Tableau Agent kan hjälpa dig att bygga visualiseringar, välja de bästa diagramtyperna för dina data, utföra datumbaserade analyser och hantera datafiltrering och -sortering.Du kan till exempel be Einstein att ”visa försäljningsdata för en specifik region” eller ”jämför försäljningen med vinsten”.Mer information finns i [Bygga och ändra en visualisering](https://help.tableau.com/current/online/sv-se/web_author_einstein.htm#build_viz).

Tableau Agent kan även skapa beräkningar från naturligt språk.Du kan be Tableau Agent att skapa, uppdatera eller förklara en beräkning i samma konversationsruta som du använder för att generera en visualisering.Mer information finns i [Skapa beräkningar](https://help.tableau.com/current/online/sv-se/web_author_einstein.htm#create_calcs).

### Hur lägger jag till kontext för mina fält för att få de bästa svaren från Tableau Agent?

Lägg till beskrivningar för fälten.Tableau Agent indexerar fältbeskrivningarna från kommentarer i Tableau Desktop eller Tableau Catalog.För närvarande finns det en gräns där Tableau Agent endast indexerar de första 150 tecknen i varje beskrivning, med en total gräns på 4 000 tecken.Om du har många fält rekommenderar vi att du använder korta och koncisa beskrivningar för att få bästa möjliga resultat.Fler tips finns i [Bästa praxis för Tableau Agent](https://help.tableau.com/current/online/sv-se/web_author_einstein_best_practice.htm).

Från och med version 2026.3 gör Tableau Agent på instrumentpaneler automatiskt ett urval av upp till 50 kategoriska dimensioner/textdimensioner och upp till 100 unika urvalsvärden per textfält och datakälla.Urvalet körs varje gång du öppnar Tableau Agent-rutan.Det körs i bakgrunden, och när det är klart kan det hjälpa till att förbättra Tableau Agents svar.Mer information finns under ”Urval av datavärden” i [Frågor och svar för instrumentpaneler](https://help.tableau.com/current/pro/desktop/sv-se/dashboard-narratives.htm#dashboard-qa).

### Kan jag lära Tableau Agent verksamhetsspecifika regler eller anpassade formler för min organisation?

Ja.Du kan definiera företagsinställningar på två nivåer för att hjälpa Tableau Agent att ge korrekta, organisationsspecifika svar som bygger på din affärslogik (som att definiera räkenskapsår, lagertrösklar eller domänterminologi):

- **Globala företagsinställningar** (Tableau Knowledge): Tableau Cloud-platser som använder Tableau Knowledge kan ange globala företagsinställningar för en hel kunskapsgraf.Tableau Agent använder de här globala inställningar när det svarar på användares yttranden som dirigeras via dess funktioner.
    
    **Obs!** Globala inställningar gäller under frågebearbetningen, men de visas inte i listan över inställningar på arbetsboksnivå.
- **Företagsinställningar för arbetsbok**: Instrumentpanelsutvecklare kan ladda upp eller hantera en fil med företagsinställningar (.txt eller .md) direkt i en arbetsbok under Konfigurera inställningar > Konfigurera företagsinställningar i Tableau Agent-rutan.De här inställningarna gäller för instrumentpaneler i den arbetsboken och visas i arbetsbokens inställningar.Om Tableau Knowledge är aktiverat läses de här inställningarna på arbetsboksnivå automatiskt in i kunskapsgrafen när arbetsboken publiceras, förutsatt att arbetsboken ingår som en nod i kunskapsgrafen.

Mer information finns i [Förbättra svarskvaliteten för Frågor och svar för instrumentpaneler](https://help.tableau.com/current/pro/desktop/sv-se/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A), [Bästa praxis för Tableau Agent](https://help.tableau.com/current/online/sv-se/web_author_einstein_best_practice.htm#create-business-preferences) och [Om Tableau Knowledge](https://help.tableau.com/current/online/sv-se/tableau_knowledge_about.htm).

### Vad är Tableau Knowledge och hur använder Tableau Agent det?

Tableau Knowledge (kräver Tableau Cloud+ eller Tableau+) skapar sammankopplade kunskapsgrafer som kombinerar betrott Tableau Cloud-innehåll (arbetsböcker, datakällor, blad) med kontext för organisationen och företagsinställningar.

När en användare ställer frågor skickar Tableau Agent frågor till kunskapsgrafen (eller standardkunskapsgrafen) för att hämta relevanta metadata, resursrelationer och globala affärsregler.

På så sätt kan Tableau Agent ge mer korrekta, förankrade och begripliga svar som skräddarsys för din organisations terminologi och affärslogik.

Mer information finns i [Om Tableau Knowledge](https://help.tableau.com/current/online/sv-se/tableau_knowledge_about.htm).

### Finns det begränsningar för vad Tableau Agent kan göra?

Ja, Tableau Agent har vissa begränsningar.Einstein kan till exempel inte välja en datakälla åt dig, utföra datamodellering, bygga instrumentpaneler, föreslå relevant innehåll eller svara på frågor om dataursprung, svara på frågor där du ber om råd (som ”Hur ska jag analysera mina data?”) eller skapa interaktivitet med element som filterkontroller och parametrar.Funktionen är främst avsedd att hjälpa nybörjare och de som utforskar ad hoc-datafrågor.Mer information finns i [Begränsningar för Tableau Agent](https://help.tableau.com/current/online/sv-se/web_author_einstein.htm#einstein_limitations).

### Hur använder jag Tableau Agent så effektivt som möjligt?

Börja med att arbeta med rena data:

- Optimera din arbetsbok och datakälla med [Bästa praxis för Tableau Agent](https://help.tableau.com/current/online/sv-se/web_author_einstein_best_practice.htm)
- Se till att fältnamnen är beskrivande och unika.
- För Frågor och svar för instrumentpaneler laddar du upp [Företagsinställningar](https://help.tableau.com/current/online/sv-se/web_author_einstein_best_practice.htm#create-business-preferences) för att hjälpa Tableau Agent att få en bättre bild av verksamheten.
- Om du startar en Tableau Agent-session och ser fält med likartade namn i en datakälla döljer du de som inte är relevanta.Tableau Agent tar inte hänsyn till dolda fält i sina svar.
- Ange aggregeringsfunktionen för ett mätvärde om du vet vad du vill ha.
- Se till att fält har rätt fältroll (mätvärde eller dimension) och datatyp (till exempel plats, sträng eller boolesk).
- Precis som Tableau fungerar Tableau Agent bättre med extrakt.När du använder livedatakällor kan det ta längre tid att initiera Tableau Agent-sessionen och att läsa in visualiseringar.

Försök bara analysera dina egna data.Tableau Agent är ingen allmän chattrobot. När det är dags att ställa frågor utgår du från att Tableau Agent bara känner till visualiseringens aktuella status.Ställ frågor om det du vill se.Till exempel: ”Hur stor är försäljningen över tid i Kalifornien?”

Var precis och beskrivande i frågorna så att det är enklare för Tableau Agent att förstå och svara på dina dataanalysbehov.Dela upp frågan i separata uppgifter.Begär till exempel först en beräkning och fråga sedan efter en visualisering som använder det nya fältet, i stället för att be om en visualisering och ett nytt beräknat fält samtidigt.Mer information finns i [Tips för att få bästa möjliga resultat med Tableau Agent](https://help.tableau.com/current/online/sv-se/web_author_einstein.htm#tips).

### Kan jag använda Tableau Agent för instrumentpaneler eller berättelser?

Tableau Agent är fortfarande inte tillgängligt för berättelser, men Tableau Agent är tillgängligt för instrumentpaneler i Tableau Cloud och på provversionsplatsen för Tableau Cloud.Från och med version 2026.3 är Tableau Agent på instrumentpaneler även tillgängligt som betaversion på Tableau Server.Mer information finns i [Tableau Agent på instrumentpaneler (beta)](https://help.tableau.com/current/pro/sv-se/dashboard_narratives_overview.htm).

## Teknisk information

### Hur hanterar Tableau Agent dataintegritet och säkerhet?

#### Tableau Cloud

Tableau Agent i Tableau Cloud garanterar datasekretess och säkerhet genom att följa en policy om att inga data lagras med externa LLM-leverantörer.Funktionen respekterar alla befintliga behörigheter och datapolicyer inom Tableau Cloud, vilket garanterar att endast auktoriserade användare har åtkomst.Dessutom kan den även använda mönsterbaserade datamaskeringstekniker för att skydda personligt identifierande information (PII) innan den behandlas av språkmodeller.

Mer information finns i [AI i Tableau och Einstein Förtroendelager](https://help.tableau.com/current/tableau/sv-se/tableau_gai_einstein_trust_layer.htm) och [Välja vilka data som ska maskeras](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5) i Salesforce-hjälpen (på engelska).

#### Tableau Server (version 2025.3 och senare)

När du använder Tableau Agent i Tableau Server ansluter du till din LLM-leverantör.Dina förfrågningar använder inte Einstein Förtroendelager eller dess associerade datastyrningsfunktioner, som inbyggd maskering av personligt identifierbar information.I stället förlitar du dig på LLM-leverantörens säkerhetsåtgärder för att skydda känsliga data.

### Använder Tableau Agent i Tableau Server Einstein Förtroendelager när jag ansluter till min egen LLM-leverantör?

Nej. När du ansluter till din LLM-leverantör i Tableau Server skickas alla förfrågningar från Tableau Agent direkt till LLM-leverantören.Den här processen använder inte funktionerna för säkerhet och maskering av personligt identifierbar information i Einstein Förtroendelager.Du förlitar dig på LLM-leverantörens säkerhetsåtgärder för att skydda känsliga data.Mer information finns i [AI i Tableau och förtroende](https://help.tableau.com/current/tableau/sv-se/tableau_gai_einstein_trust.htm).

### Vad är en anpassad gateway för Tableau Server och varför skulle jag använda en?

En anpassad gateway är en proxy som ligger mellan Tableau Server och din LLM-leverantör och gör att du kan använda vilka modeller du vill.Du kan också lägga till policyer för din trafik för AI i Tableau, som följande:

- Upprätthåll strikta gränser för nätverkssäkerhet, till exempel genom att hålla trafiken innanför ett privat VPC/VPN.
- Undvik distribution av långlivade API-nycklar från leverantörer till Tableau Server-administratörer genom att hantera autentiseringen centralt.
- Granska, logga, begränsa och spåra användningen och kostnaderna för AI i hela organisationen.
- Se till att det finns stöd för autentiseringsprotokoll för företaget, till exempel IP-godkännandelistor.

Mer information finns i [Aktivera AI på en Tableau Server-plats](https://help.tableau.com/current/server/sv-se/sites_gai_server.htm).

### Vilka autentiseringslägen stöds vid anslutning via anpassad gateway?

När du konfigurerar en anpassad gateway i Tableau Server kan du välja mellan tre autentiseringslägen:

- Ingen autentisering: Används när gatewayen redan ligger säkert inom en nätverksperimeter med nolltillit (till exempel en intern VPC/VPN med IP-godkännandelista).
- API-nyckel: Tableau autentiserar mot din interna API-gateway med hjälp av en API-token som genereras av ditt proxyhanteringssystem.
- OAuth: Tableau autentiserar mot en identitetsprovider (IdP) med hjälp av klientinloggningsuppgifter (klient-ID och klienthemlighet) för utfärdande av kortlivade åtkomsttoken.

Mer information finns i [Aktivera AI på en Tableau Server-plats](https://help.tableau.com/current/server/sv-se/sites_gai_server.htm).

### Vilken slutanvändarupplevelse kan jag förvänta mig när OAuth har konfigurerats på en anpassad gateway?

Om en anpassad gateway har konfigurerats med OAuth-autentisering uppmanas slutanvändarna att logga in när de öppnar Tableau Agent.Knappen Logga in på LLM Gateway visas i Tableau Agent-rutan.När du klickar på knappen öppnas inloggningsskärmen för din organisations identitetsprovider (IdP) i ett webbläsarfönster.När användarna har autentiserats kan de börja använda Tableau Agent.

**Obs!**: I Tableau Prep (version 2026.3) måste användare först öppna en arbetsbok i webbredigering för att autentisera sig och sedan gå tillbaka till Tableau Prep innan de kan börja använda Tableau Agent.

### Vilka Tableau Agent-funktioner stöds när du använder en anpassad gateway?

Det går för närvarande endast att konfigurera och använda en anpassad gateway i Tableau Server.Tableau Server har för närvarande stöd för följande Tableau Agent-funktioner:

- Tableau Agent i utveckling för visualiseringsredigering
- Tableau Agent i Tableau Prep för att bygga flöden som rensar och omvandlar data
- Tableau Agent på instrumentpaneler (beta) för att få översikter, få insikter och ställa frågor om dina data

Tableau Agent i utveckling och Tableau Agent i Prep stöds för alla autentiseringsmetoder när du använder en anpassad gateway.Tableau Agent på instrumentpaneler (beta) är inte tillgängligt när du använder autentiseringsmetoden med OAuth.

### Hur vet Tableau Agent vad som finns i mina data?

Tableau Agent indexerar datakällan i början av varje session för att förstå vilka data som finns.Indexeringen hämtar datatyp, fältnamn och ett urval med 1 000 unika värden för ett fält.Det säkerställer att svaren bygger på dina data.Tänk på att Tableau Agent respekterar maskering av data, om det är aktiverat, och kanske inte kan svara på frågor som rör sådana data.

Om du har fält med hög kardinalitet (många distinkta värden för ett enskilt fält) kanske Tableau Agent inte kan indexera alla värden.Om du försöker filtrera efter ett fält med hög kardinalitet skapar Tableau Agent ett filter för fältet, men kan uppmana dig att välja de värden du vill inkludera eller utesluta.

### Tänk om den visualisering som skapas av Tableau Agent inte är korrekt?

Precis som med all AI är det viktigt att granska resultatet du får när du använder Tableau Agent.Tableau Agent kan skanna datakällan efter fältnamn och data i de fälten, men förstår inte data på det sätt som en människa gör.Granska alltid resultaten från Tableau Agent.Om en visualisering inte motsvarar dina förväntningar kan du försöka förtydliga frågan eller be Tableau Agent att göra om den.Du kan också interagera direkt med visualiseringen för att justera analysen efter dina behov.Se visualiseringen från Tableau Agent som en utgångspunkt för att komma igång med analysen.

Du kan också lämna feedback med hjälp av tummen upp- och tummen ned-ikonen i konversationsrutan.

### Kommer Tableau Agent ihåg tidigare interaktioner?

Tableau Agent fungerar på arbetsbladnivå, vilket innebär att funktionen inte bevarar konversationshistorik mellan olika blad.Funktionen har begränsat minne som bygger på informationen i konversationsrutan för det aktuella bladet.Om du stänger och öppnar konversationsrutan igen i samma session finns konversationshistoriken kvar.Om du stänger arbetsboken rensas konversationen med Tableau Agent.Konversationshistoriken sparas inte och visas inte nästa gång du öppnar den publicerade och sparade arbetsboken.