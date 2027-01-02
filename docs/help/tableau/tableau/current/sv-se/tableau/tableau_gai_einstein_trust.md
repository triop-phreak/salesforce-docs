---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 329efb8276af799ecd259ef3fe1ecc9c5f94f50987efdf5345710a8f8bf51282
title: AI i Tableau och förtroende
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/tableau/tableau_gai_einstein_trust.md
canonical_url: https://help.tableau.com/current/tableau/sv-se/tableau_gai_einstein_trust.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a1a29ff493267c494f86c8f69a55fbd23497a141218c2e4100e71e0ca7619545
description: Explains Einstein Trust Layer security, PII masking, and data privacy principles governing AI features in Tableau.
---
[Hoppa till huvudinnehåll](#main-content)

# AI i Tableau och förtroende

> [!WARNING]
> 
> Data Cloud har bytt namn till Data 360 från och med den 14 oktober 2025. Under övergångstiden kan du se hänvisningar till Data Cloud i vårt program och i vår dokumentation. Även om namnet är nytt är funktionaliteten och innehållet oförändrat.

Det är viktigt att dina data förblir säkra medan du innoverar med ny teknik.Med AI i Tableau behåller vi förtroende som högsta prioritet och vi strävar efter att se till att dina data skyddas samtidigt som vi skapar upplevelser som är korrekta och säkra.

Från och med version 2025.3 kan du använda Tableau Agent i Tableau Server.Tableau Agent i Tableau Server kräver att du ansluter till en egen leverantör av stora språkmodeller (LLM), som OpenAI eller Azure OpenAI (tillgänglig från och med version 2026.2).När du använder en egen LLM-leverantör passerar dina förfrågningar inte Einstein Förtroendelager och de använder inte Salesforces leverantörsavtal för stora språkmodeller.All datahantering, inklusive skyddande av personligt identifierbar information, hanteras av er egen leverantör och de villkor ni har avtalat.Mer information finns i [Aktivera AI på en Tableau Server-plats](https://help.tableau.com/current/server/sv-se/sites_gai_server.htm).

Innehållet i det här ämnet handlar främst om att använda AI i Tableau-funktioner i Tableau Cloud.Om innehållet rör användningen av AI i Tableau-funktioner i Tableau Server anges det tydligt.

## AI i Tableau och dina data

För att skydda data i Tableau Cloud har Salesforce avtal med leverantörer av stora språkmodeller, som Azure OpenAI.Organisationer kan utnyttja generativ AI utan att privata data används för att träna LLM.

I Tableau Server ansluter du direkt till LLM-leverantören med en egen API-nyckel eller via en anpassad gateway (version 2026.3 och senare).Se till att ditt eget LLM-leverantörsavtal och relaterade inställningar följer organisationens datasäkerhetspolicyer.Mer information finns i [Aktivera AI på en Tableau Server-plats](https://help.tableau.com/current/server/sv-se/sites_gai_server.htm).

## Pålitlig generativ AI

_Gäller enbart Tableau Cloud_

Salesforces Einstein-lösningar med generativ AI utformas, utvecklas och levereras baserat på fem principer för pålitlig generativ AI.

- **Korrekthet**: Vi prioriterar korrekthet, precision och återkallande i våra modeller, och vi backar upp våra modellutdata med förklaringar och källor när så är möjligt.Vi rekommenderar att en människa kontrollerar modellens utdata innan detta delas med slutanvändare.
- **Säkerhet**: Vi jobbar på att identifiera och mildra partiskhet, toxicitet och skadliga effekter från modeller som används i våra produkter genom branschledande tekniker för identifiering och begränsning.
- **Transparens**: Vi säkerställer att våra modeller och funktioner respekterar datas ursprung och är förankrade i dina data när det är möjligt.
- **Befogenhet**: Vi tror att våra produkter bör öka människors kapacitet och göra dem mer effektiva och målmedvetna i sitt arbete.
- **Hållbarhet**: Vi strävar efter att bygga modeller i rätt storlek som prioriterar korrekthet och minskar vårt koldioxidavtryck.

Mer information om pålitlig AI finns i [Salesforce Research: Trusted AI](https://www.salesforceairesearch.com/trusted-ai)

## Språk och språkzoner som stöds med AI i Tableau

AI i Tableau-funktioner är tillgängliga på engelska (en\_US).Från och med version 2025.1 (från februari) har Tableau Agent och Tableau Pulse stöd för ytterligare språk i de funktionsområden som listas i det här avsnittet.Just nu har generativ AI i Tableau Catalog och Tableau Agent på instrumentpaneler i funktionen Frågor och svar för instrumentpaneler bara stöd för engelska (en\_US).

- Insiktssammanfattningar i Tableau Pulse och bättre semantisk matchning för Ask Q&A
- Tableau Agent i Pulse (2025.2 och senare)
- Tableau Agent i Tableau Prep-webbredigering
- Tableau Agent i Tableau Prep Builder (2025.2 och senare)
- Tableau Agent i visualiseringsutveckling
- Tableau Agent på instrumentpaneler – översikt och insikter (Tableau Cloud version 2026.2.4 och senare)
- Tableau Agent i Tableau Desktop

### Personligt identifierbar information, datasäkerhet och stöd för flera språk

Stödet för personligt identifierbar information kan variera beroende på om du använder Tableau Agent i Tableau Cloud eller Tableau Server.

#### Tableau Cloud

Einstein Förtroendelager är utformat med regionala och språkspecifika mönster för personligt identifierbar information i åtanke.AI i Tableau-funktioner ärver Einstein Förtroendelager och säkerhetskontroller för språk som stöds när du är ansluten till Tableau Cloud.Vissa språk kanske inte har fullt stöd för mönsterbaserad datamaskering, toxicitetsidentifiering eller gransknings- och feedbackdata.

Mer information om vilka datatyper som stöds och vilken toxicitetsidentifiering som finns för olika språk, samt vilka typer av granskningsdata som samlas in för generativ AI, finns i [Stöd för regioner och språk i Einstein Förtroendelager](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_lang_region.htm&type=5) (på engelska), [Gransknings- och feedbackdata för generativ AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_about.htm&type=5) (på engelska) och [Datamaskering med stor språkmodell](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_data.htm&type=5) (på engelska) i Salesforce-hjälpen.

#### Tableau Server (version 2025.3 och senare)

AI i Tableau-funktioner passerar inte Einstein Förtroendelager när du är ansluten till Tableau Server.I stället skickas dina förfrågningar till din egen LLM-leverantör, antingen direkt eller via en anpassad gateway.Detta inkluderar maskering av personligt identifierbar information för olika språk.Du ansvarar för att deras tjänst och ert avtal på ett effektivt sätt kan identifiera och skydda personligt identifierbar information på de språk som Tableau Agent har stöd för.

Säkerhet på radnivå med filter för datakällor respekteras.

Mer information finns i [Aktivera AI på en Tableau Server-plats](https://help.tableau.com/current/server/sv-se/sites_gai_server.htm).

### Språk och språkzoner efter funktionsområde

När du använder Tableau Agent i Tableau Cloud eller Tableau Server (version 2025.3 och senare) baseras valet av språk för svar från generativ AI på inställningen Språk i Mina kontoinställningar.Om inställningen i Mina kontoinställningar är Ospecificerat används webbläsarens språkinställning istället.

När du använder Tableau Agent i Tableau Desktop och Tableau Prep Builder är språket som används i svaret från generativ AI baserat på det språk som valts på menyn Hjälp > Välj språk.

Följande språk stöds för närvarande.

#### Insiktssammanfattningar i Tableau Pulse och Tableau Agent i Pulse

**Obs!** Einstein Förtroendelager-maskering har stöd för sex grundspråk. Andra språk kan försämra kvaliteten på svaren.Mätvärdesnamn står kvar på originalspråket.Identifieringen av inmatningsspråk kan variera i språkzoner som inte stöds.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Språk</b></td><td><b>Kod</b></td></tr><tr><td>Kinesiska (förenklad)</td><td>zh_CN</td></tr><tr><td>Kinesiska (traditionell)</td><td>zh_TW</td></tr><tr><td>Nederländska</td><td>nl_NL</td></tr><tr><td>Engelska (Storbritannien)</td><td>en_GB</td></tr><tr><td>Engelska (USA)</td><td>en_US</td></tr><tr><td>Franska (Kanada)</td><td>fr_CA</td></tr><tr><td>Franska (Frankrike)</td><td>fr_FR</td></tr><tr><td>Tyska</td><td>de_DE</td></tr><tr><td>Italienska</td><td>it_IT</td></tr><tr><td>Japanska</td><td>ja_JP</td></tr><tr><td>Koreanska</td><td>ko_KR</td></tr><tr><td>Portugisiska (Brasilien)</td><td>pt_BR</td></tr><tr><td>Spanska</td><td>es_ES</td></tr><tr><td>Svenska</td><td>sv_SE</td></tr><tr><td>Thai</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent i Tableau Prep-webbredigering

**Obs!** Mönsterbaserad datamaskering och toxicitetsidentifiering stöds för närvarande inte för franska (Kanada), koreanska och portugisiska.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Språk</b></td><td><b>Kod</b></td></tr><tr><td>Kinesiska (förenklad) tillgängligt från och med 2025.3</td><td>zh_CN</td></tr><tr><td>Kinesiska (traditionell) tillgängligt från och med 2025.3</td><td>zh_TW</td></tr><tr><td>Nederländska (tillgängligt från och med 2025.3)</td><td>nl_NL</td></tr><tr><td>Engelska (Storbritannien)</td><td>en_GB</td></tr><tr><td>Engelska (USA)</td><td>en_US</td></tr><tr><td>Franska (Kanada) tillgängligt från och med 2025.2</td><td>fr_CA</td></tr><tr><td>Franska (Frankrike)</td><td>fr_FR</td></tr><tr><td>Tyska</td><td>de_DE</td></tr><tr><td>Italienska</td><td>it_IT</td></tr><tr><td>Japanska</td><td>ja_JP</td></tr><tr><td>Koreanska (tillgängligt från och med 2025.2)</td><td>ko_KR</td></tr><tr><td>Portugisiska (Brasilien)</td><td>pt_BR</td></tr><tr><td>Spanska</td><td>es_ES</td></tr><tr><td>Svenska (tillgängligt från och med 2025.3)</td><td>sv_SE</td></tr><tr><td>Thailändska (tillgängligt från och med 2025.3)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent i Tableau Prep Builder

Tableau Agent i Tableau Prep Builder är tillgängligt från och med version 2025.2

**Obs!** Mönsterbaserad datamaskering och toxicitetsidentifiering stöds för närvarande inte för franska (Kanada), koreanska och portugisiska.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Språk</b></td><td><b>Kod</b></td></tr><tr><td>Kinesiska (förenklad) tillgängligt från och med 2025.3</td><td>zh_CN</td></tr><tr><td>Kinesiska (traditionell) tillgängligt från och med 2025.3</td><td>zh_TW</td></tr><tr><td>Nederländska (tillgängligt från och med 2025.3)</td><td>nl_NL</td></tr><tr><td>Engelska (Storbritannien)</td><td>en_GB</td></tr><tr><td>Engelska (USA)</td><td>en_US</td></tr><tr><td>Franska (Kanada) tillgängligt från och med 2025.2</td><td>fr_CA</td></tr><tr><td>Franska (Frankrike)</td><td>fr_FR</td></tr><tr><td>Tyska</td><td>de_DE</td></tr><tr><td>Italienska</td><td>it_IT</td></tr><tr><td>Japanska</td><td>ja_JP</td></tr><tr><td>Koreanska (tillgängligt från och med 2025.2)</td><td>ko_KR</td></tr><tr><td>Portugisiska (Brasilien)</td><td>pt_BR</td></tr><tr><td>Spanska</td><td>es_ES</td></tr><tr><td>Svenska (tillgängligt från och med 2025.3)</td><td>sv_SE</td></tr><tr><td>Thailändska (tillgängligt från och med 2025.3)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent – webbredigering samt Instrumentpanelsöversikt och Instrumentpanelsinsikter

**Obs!** Mönsterbaserad datamaskering och toxicitetsidentifiering stöds för närvarande inte för franska (Kanada), koreanska och portugisiska.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Språk</b></td><td><b>Kod</b></td></tr><tr><td>Kinesiska (förenklad) tillgängligt från och med 2025.3</td><td>zh_CN</td></tr><tr><td>Kinesiska (traditionell) tillgängligt från och med 2025.3</td><td>zh_TW</td></tr><tr><td>Nederländska (tillgängligt från och med 2025.3)</td><td>nl_NL</td></tr><tr><td>Engelska (Storbritannien)</td><td>en_GB</td></tr><tr><td>Engelska (USA)</td><td>en_US</td></tr><tr><td>Franska (Kanada) tillgängligt från och med 2025.2</td><td>fr_CA</td></tr><tr><td>Franska (Frankrike)</td><td>fr_FR</td></tr><tr><td>Tyska</td><td>de_DE</td></tr><tr><td>Italienska</td><td>it_IT</td></tr><tr><td>Japanska</td><td>ja_JP</td></tr><tr><td>Koreanska (tillgängligt från och med 2025.2)</td><td>ko_KR</td></tr><tr><td>Portugisiska (Brasilien)</td><td>pt_BR</td></tr><tr><td>Spanska</td><td>es_ES</td></tr><tr><td>Svenska (tillgängligt från och med 2025.3)</td><td>sv_SE</td></tr><tr><td>Thailändska (tillgängligt från och med 2025.3)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent i Tableau Desktop

**Obs!** Mönsterbaserad datamaskering och toxicitetsidentifiering stöds för närvarande inte för franska (Kanada), koreanska och portugisiska.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Språk</b></td><td><b>Kod</b></td></tr><tr><td>Kinesiska (förenklad) tillgängligt från och med 2025.3</td><td>zh_CN</td></tr><tr><td>Kinesiska (traditionell) tillgängligt från och med 2025.3</td><td>zh_TW</td></tr><tr><td>Nederländska (tillgängligt från och med 2025.3)</td><td>nl_NL</td></tr><tr><td>Engelska (Storbritannien)</td><td>en_GB</td></tr><tr><td>Engelska (USA)</td><td>en_US</td></tr><tr><td>Franska (Kanada) tillgängligt från och med 2025.2</td><td>fr_CA</td></tr><tr><td>Franska (Frankrike)</td><td>fr_FR</td></tr><tr><td>Tyska</td><td>de_DE</td></tr><tr><td>Italienska</td><td>it_IT</td></tr><tr><td>Japanska</td><td>ja_JP</td></tr><tr><td>Koreanska (tillgängligt från och med 2025.2)</td><td>ko_KR</td></tr><tr><td>Portugisiska (Brasilien)</td><td>pt_BR</td></tr><tr><td>Spanska</td><td>es_ES</td></tr><tr><td>Svenska (tillgängligt från och med 2025.3)</td><td>sv_SE</td></tr><tr><td>Thailändska (tillgängligt från och med 2025.3)</td><td>th_TH</td></tr></tbody></table>

## Val av stor språkmodell (LLM) och geomedveten dirigering av LLM-förfrågningar

_Gäller enbart Tableau Cloud_

Tableau Agent har inte stöd för att välja en Salesforce-hanterad stor språkmodell (LLM).I stället testar och väljer Tableau den bästa modellen baserat på prestanda, precision och kostnad.

De modeller som används av Tableau Agent har stöd för geomedveten dirigering via Einsteins plattform för generativ AI.Avståndet till närmaste Azure OpenAI-instans avgörs av Data Cloud-regionen för den anslutna Salesforce-organisationen.Om en modell inte är tillgänglig i din Data Cloud-region, eller om det inte finns tillräckligt med ledig kapacitet, dirigeras förfrågningarna till USA-regionen.

Information om vilka specifika språkmodeller som just nu används i din version av Tableau Agent finns i [AI i Tableau och dataanvändning](https://help.tableau.com/current/tableau/sv-se/tableau_gai_data.htm).Mer information om geomedveten dirigering av LLM-förfrågningar finns i [Geomedveten dirigering av LLM-förfrågningar med Einstein och generativ AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm&type=5) och [Dirigering för geomedvetna modeller](https://developer.salesforce.com/docs/einstein/genai/guide/supported-models.html#geo-aware-models) i Salesforce-hjälpen (på engelska).

## Så fungerar Einstein Förtroendelager

_Gäller enbart Tableau Cloud_

AI i Tableau i Tableau Cloud drivs av Einsteins AI och ärver Einstein Förtroendelager och säkerhetskontroller.

### Tableau Pulse

Insiktssammanfattningar bygger på mallbaserade insikter och värden som beräknats med deterministiska statistiska modeller.Tableau Pulse är också baserad på ett mätvärdeslager som ger ett avgränsat, säkert utrymme för insikter att identifiera.Tableau Pulse använder generativ AI för att förbättra och syntetisera språket i de insikter som genereras av Tableau.Resultatet är sammanfattade insikter på ett lättförståeligt språk som användaren snabbt kan engagera sig i.

Bättre semantisk matchning för Ask Q&A förbättrar den semantiska matchningen för alla språk.Frågor och insiktstexter skickas till OpenAI som en del av processen för att beräkna semantisk matchning.Alla anrop till OpenAI går via Einstein Förtroendelager.

Tableau Agent i Pulse använder statistiska algoritmer för att undersöka grupperade mätvärden och hitta insikter som är relevanta, intressanta och värda att undersöka.Tableau Agent i Pulse använder generativ AI för att generera intuitiva insikter, relevanta visualiseringar, källhänvisningar och förslag på uppföljningsfrågor.Eftersom funktionen drivs av AI i Tableau kan du ställa frågor med dina egna ord för att få svar om data på ett naturligt språk.

Tableau Agent i Pulse har nu stöd för frågor och svar på flera språk, baserat på de språk som stöds av Tableau Cloud.Förslag på frågor, uppföljningsfrågor och insiktssammanfattningar anpassas efter platsens språkinställning.Tableau Agent i Pulse identifierar inmatningsspråket när användare ställer frågor och returnerar sömlöst språkmodellsvar på samma språk – även om det skiljer sig från platsens eller datans språk.Mätvärdesnamn och filter står alltid på det ursprungliga språket för tydlighet och enhetlighet.

**Obs!** Einstein Förtroendelager-maskering har stöd för sex grundspråk. Andra språk kan försämra kvaliteten på svaren.Mätvärdesnamn står kvar på originalspråket.Identifieringen av inmatningsspråk kan variera i språkzoner som inte stöds.

Tableau Agent i Pulse, via Einstein Förtroendelager, använder avancerad mönstermatchning och maskininlärning för att identifiera känsliga data i prompter.Personligt identifierbar information (PII) som namn och e-postadresser maskeras automatiskt med hjälp av maskininlärning.För att få bästa möjliga resultat bör du överväga att strukturera data med tydliga entitetsidentifierare och enhetliga fältetiketter för att minimera eventuella tvetydigheter och se till att resultatet blir korrekt när maskering används.

### Tableau Agent

**Obs!** När det gäller hanteringen av data finns det några skillnader beroende på om du använder Tableau Agent med Tableau Cloud eller med Tableau Server.Mer information finns i [Så här fungerar Tableau Agent i Tableau Server (version 2025.3 och senare)](#Tableau).Oavsett vilken anslutning du använder är resultatet från den stora språkmodellen en visualisering, en beräkning, en Prep-flödesplan eller en resursbeskrivning som du kan granska.

För att Tableau Agent ska kunna returnera en visualisering, analysera en instrumentpanel, skapa eller förklara en beräkning, rensa och omvandla eller ge förslag på rensningar för ett flöde, eller föreslå en resursbeskrivning måste vi först förankra Tableau Agent i dina data.

När du startar Tableau Agent skickas en fråga till den datakälla som du är ansluten till och det skapas en sammanfattning, som inkluderar fältmetadata som fältbildtexter, fältbeskrivningar från kommentarer (de första 150 tecknen) i Tableau Desktop eller från Tableau Catalog, dataroller och datatyper.Den gör också ett urval med upp till 1 000 unika fältvärden om datatypen är sträng (text).Denna sammanfattning skickas till den stora språkmodellen (LLM) för att skapa vektorinbäddningar, så att Tableau Agent kan förstå sammanhanget för dina data.Sammanfattningsskapandet sker inom Tableau och sammanfattande kontextdata glöms bort av LLM så snart vektorinbäddningarna skapats.

Från och med version 2026.3.1 gör Tableau Agent ett urval av dina data automatiskt när det startas, för att ge bättre svar i Dashboard Q&A.Mer information finns i [Dashboard Q&A](https://help.tableau.com/current/pro/desktop/sv-se/dashboard-narratives.htm#dashboard-qa).

När du skriver en fråga eller förfrågan i konversationsrutan flödar en kombinerad prompt som består av användarens indata, metadata som beskriver visualiseringens (webbredigering) eller Tableau Prep-flödets aktuella tillstånd och historiskt sammanhang från konversationsrutan via Einstein Förtroendelager till den stora språkmodellen.

Om du använder Tableau Agent i Tableau Cloud går prompten genom Einstein Förtroendelager till den stora språkmodellen.

Einstein Förtroendelager kan användas för att maskera personligt identifierande information (PII) med mönsterbaserad datamaskering innan den skickas till språkmodellen.Med hjälp av maskininlärning och mönstermatchningstekniker ersätts PII med generiska token i promptar och avmaskeras sedan med de ursprungliga värdena i svaret.Mer information om PII-maskering finns i [Einstein Trust Layer Region Language Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_lang_region.htm&type=5) (på engelska) i Salesforce-hjälpen.

Svaret flödar tillbaka genom Einstein Förtroendelager för att söka efter toxicitet och avmaskera eventuella maskerade data.På grund av vår policy om noll datalagring som finns hos våra tredjeparts LLM-leverantörer sparas inte några data som skickas till LLM, utan de raderas efter att ett svar skickats tillbaka.

Sådana här tekniker säkerställer att våra produkter använder generativ AI på ett tillförlitligt sätt.Samtidigt används inte kunddata för att träna någon global modell.

Vill du lära dig mer om Einstein Förtroendelager?Se [Einstein Trust layer: Designed for Trust](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_arch.htm&type=5) i Salesforce-hjälpen eller gå igenom modulen [Einstein Förtroendelager](https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer) på Salesforce Trailhead.

## Så här fungerar Tableau Agent i Tableau Server (version 2025.3 och senare)

**Obs!** Tableau Agent i Tableau Server finns tillgängligt för visualiseringsredigering och Tableau Prep-funktioner för dataförberedelse.Från och med version 2026.3 är Tableau Agent på instrumentpaneler tillgängligt som betaversion med Tableau Server+.

Om du använder Tableau Agent i Tableau Server använder du din organisations LLM-leverantör, som OpenAI eller Azure OpenAI (tillgänglig från och med Tableau Server version 2026.2).Från och med version 2026.3 kan du även ansluta till en anpassad gateway för att använda valfri modell.

När du skriver en fråga eller frågar om något i konversationsrutan använder prompten inte Einstein Förtroendelager.Det innebär att Tableaus inbyggda funktioner för att dölja personlig information och hantera data inte fungerar.I stället skickar Tableau din användarfråga och ett litet slumpmässigt urval av värden per fält till ditt LLM-konto.

Du ansvarar för allt dataskydd och all maskering av personligt identifierbar information som sker på din leverantörs sida.Se till att ditt eget LLM-avtal och relaterade inställningar följer organisationens datasäkerhetspolicyer.

Mer information finns i [Aktivera AI på en Tableau Server-plats](https://help.tableau.com/current/server/sv-se/sites_gai_server.htm).

## Tableau Agent i Tableau Studio i praktiken

**Obs!** Tableau Agent i Tableau Studio kräver Tableau Desktop version 2026.3.1 eller senare, platsbehörighet på minst nivån Creator samt att du är inloggad på en Tableau-plats med en kvalificerad licens.Mer information finns i [Använda Tableau Agent för Tableau Studio.](https://help.tableau.com/current/pro/desktop/sv-se/tableau-studio-agent.htm)  
Hur dina data hanteras beror på om det är en Tableau Cloud- eller en Tableau Server-plats du loggar in på.Oavsett vilket alternativ du använder blir resultatet från LLM-tjänsten något du kan granska, till exempel en visualisering, en beräkning eller ett tillägg.

### Grunda Tableau Agent med dina data

När du ansluter till en datakälla och öppnar Tableau Agent skickar Tableau Studio frågor till datakällan och tar fram en sammanfattning.Sammanfattningen skickas till LLM-tjänsten för att skapa vektorinbäddningar, så att Tableau Agent förstår sammanhanget kring dina data.LLM-tjänsten glömmer sammanfattningen så snart inbäddningarna har skapats.

### Skicka en förfrågan

När du skriver en förfrågan i Tableau Agent-fönstret kombinerar Tableau Studio dina indata, metadata om arbetsbokens aktuella tillstånd och de tidigare meddelandena i konversationen till en enda prompt.

- **Tableau Cloud:** prompten går genom Einstein Förtroendelager till LLM-tjänsten.Om du är ansluten till en konfigurerad Salesforce-organisation maskerar Einstein Förtroendelager personligt identifierbar information med hjälp av mönsterbaserad datamaskering innan prompten skickas, och avmaskerar den sedan i svaret.LLM-tjänsten sparar inte dina data, och dina data används inte för att träna globala modeller.
- Tableau Server: prompten använder inte Einstein Förtroendelager.Tableau Studio skickar din förfrågan och ett litet slumpmässigt urval av värden per fält direkt till din organisations LLM-leverantör.Skydd av personligt identifierbar information, datalagring och säkerhet regleras av avtalet med den leverantören.

Om du använder standardkonfigurationen för Tableau Agent utan att ansluta någon anpassad Salesforce-organisation ansluts du till en delad Salesforce-organisation som har Einstein Förtroendelager föraktiverat.

### Information som lagras på din persondator

Tableau Agent sparar chatthistorik och minns detaljer som dina inställningar.Minnena sparas i Min Tableau-lagringsplats/Tableau Agent/.memories.

### Granska resultaten

Granska allt som Tableau Agent skapar innan du använder eller delar det.Inga ändringar i din arbetsbok ångras bara för att du redigerar ett meddelande i chatten.Om du vill återställa dem måste du välja Ångra.

## Granska utdata från generativ AI

AI i Tableau är ett verktyg som kan hjälpa dig att snabbt identifiera insikter, fatta smartare affärsbeslut och bli mer produktiv.Denna teknik ersätter inte mänskligt omdöme.Du är ytterst ansvarig för alla LLM-genererade utdata som du införlivar i din dataanalys och delar med dina användare.

Oavsett om det handlar om att föreslå steg eller generera beräkningar som ska användas i ett Tableau Prep-flöde, sammanfatta insikter för mätvärden du följer, skapa visualiseringar utifrån data eller skapa utkast till beskrivningar för dataresurser så är det viktigt att alltid verifiera att utdata från språkmodellen är korrekta och lämpliga.

Fokusera på innehållets korrekthet och säkerhet innan du införlivar det i dina flöden, visualiseringar och analyser.

- **Korrekthet**: Generativ AI kan ibland "hallucinera" – fabricera utdata som inte är grundade på fakta eller på befintliga källor.Innan du lägger till några förslag, kontrollera att viktiga detaljer är korrekta.Till exempel, stöds den föreslagna syntaxen för en beräkning av Tableau?
- **Partiskhet och toxicitet**: Eftersom AI skapas av människor och tränas på data skapade av människor, kan den också innehålla partiskhet mot historiskt marginaliserade grupper.I sällsynta fall kan vissa utdata innehålla skadligt språk.Kontrollera dina utdata och se till att de är lämpliga för dina användare.
- **Förbered dina data**: Få ut mesta möjliga av Tableau Agent genom att optimera dina data för artificiell intelligens.Tillämpa följande [bästa praxis](https://help.tableau.com/current/online/sv-se/web_author_einstein_best_practice.htm) eller hjälp Tableau Agent på instrumentpaneler att förstå din verksamhet genom att ladda upp företagsinställningarna till dina arbetsböcker.Om du använder Tableau Knowledge kan Tableau Agent på instrumentpaneler även använda globala företagsinställningar när användarförfrågningar bearbetas och besvaras.Mer information finns i [Förbättra svarskvaliteten för Frågor och svar för instrumentpaneler](https://help.tableau.com/current/pro/desktop/sv-se/dashboard-narratives.htm#improve-response-quality-for-dashboard-qa) och [Om Tableau Knowledge](https://help.tableau.com/current/online/sv-se/tableau_knowledge_about.htm).

Om resultatet inte uppfyller dina standarder eller affärsbehov behöver du inte använda det.Med vissa funktioner kan du redigera svaret direkt innan du tillämpar det på dina data, och du kan också försöka börja om för att generera annan utdata.För att hjälpa oss att förbättra resultatet, tala om för oss vad som var fel genom att använda tummen upp- och tummen ned-knapparna där de är tillgängliga och ge feedback.