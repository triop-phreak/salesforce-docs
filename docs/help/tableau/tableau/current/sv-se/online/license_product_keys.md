---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f6d57ef75f39a9e536cffc9d5457bb2e94a2cc697c710a9c18d5de255c8e29a8
title: Förstå licensmodeller
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/license_product_keys.md
canonical_url: https://help.tableau.com/current/online/sv-se/license_product_keys.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 13037eb4d8600836e02dee4646d7d2d634d69aa6ef8741115726bc18ba87b40d
description: Understand Tableau license models, editions, product keys, and subscriptions.
---
[Hoppa till huvudinnehåll](#main-content)

# Förstå licensmodeller

I detta ämne beskrivs de olika licensieringsmodellerna och de produktnycklar eller prenumerationer som är associerade med dem. En bild av hur produktnycklar och prenumerationer representeras i Tableau Cloud finns i [Tableaus kundportal](http://customer.tableausoftware.com/).

Vid visning av produktnycklar med Tableaus kundportal (Tableau Desktop och Tableau Prep Builder), notera de produktspecifika prefixen.

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td>Produktnyckelprefix</td><td>Beskrivning</td></tr><tr><td>TC</td><td>Tableau Creator produktnyckel, kan användas för att aktivera eller inaktivera <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> och <span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span>.</td></tr><tr><td>TD</td><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> produktnyckel, kan endast användas för att aktivera eller inaktivera <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>. Detta är en äldre produktnyckel som inte längre säljs eller tillhandahålls.</td></tr></tbody></table>

## Villkorlicensmodeller

Tableaus prenumerationslicens definieras av det mätvärde som tillåter användning av Tableau Cloud. Villkorslicenser kallas även prenumerationslicenser. Tableau säljer för närvarande åtkomst till Tableau Cloud med prenumerationslicenser. I prenumerationslicensmodellen betalar kunderna en årlig prenumerationskostnad. Om prenumerationen går ut slutar programvaran att fungera.

Tableau Cloud\-prenumerationslicenser är rollbaserade, kärnbaserade eller kapacitetsbaserade. En enskild produktnyckel kan köpas med alla roller och funktioner. Den här licensen kallas en Uppdateringsbar prenumerationslicens (USL – Updatable Subscription License). Endast en nyckel behöver aktiveras på Tableau Cloud för att representera hela köpet.

- Med en _rollbaserad licens_ kan du lägga till användare baserat på tillgängliga licenser för varje rolltyp.
- Med en _användningsbaserad licens_ har du inga begränsningar vad gäller antal användarkonton som Viewer i Tableau Cloud. Istället gäller licensen per användning, mer specifikt för analytiska intryck. En _användningsbaserad licens för inbäddad analys_ är en typ av användningsbaserad licens.
- En _kapacitetsbaserad licens_ ger ett obegränsat antal Viewer-användare för Tableau Cloud, som ersätter Viewer-licenser per användare och månad. Istället för att betala per Viewer-användare köper du kapacitetsenheter som definierar hur hög samtidig användning din driftsättning kan stödja. Minst en Creator-licensdriftsättning krävs. Creator- och Explorer-användare fortsätter att vara licensierade per användare och månad.

### Användarbaserad licensmodell

Tableau erbjuder användarbaserade villkorslicenser som ger en rad olika möjligheter vid olika prispunkter. Det finns fyra typer av användarbaserade villkorslicenser: Display, Viewer, Explorer och Creator.

- _Displaylicenser_ gör att användare kan dela och visa Tableau-innehåll med en bred, intern publik av användare som använder instrumentpaneler via delade displayer utan interaktion. Det finns ingen separat platsroll för Display-licenser. När du använder en Display-licens skapar administratörer ett dedikerat inloggningskonto för varje licensierad Display-plats, vilket inte är detsamma som en enskild användares inloggningskonto, och tilldelar den högsta platsrollen Viewer.
- Med _Viewer-licenser_ kan användare visa och interagera med arbetsböcker i Tableau Cloud. Viewer-licenser låter också användare komma åt Tableau Mobile, lägga till kommentarer i arbetsböcker, exportera visualiseringar i olika format, ladda ner sammanfattande arbetsboksdata, skapa prenumerationer för sig själva och ta emot datadrivna aviseringar.
- _Explorer-licenser_ liknar de användarbaserade licenserna som finns i tidigare versioner av Tableau Cloud och inkluderar de funktioner som tillhandahålls med Viewer-licenser samt ytterligare funktioner. En Explorer-licens ger tillgång till skrivfunktioner i arbetsboken med hjälp av en webbläsare, samt en komplett uppsättning samarbetsfunktioner.
- _Creator-licenser_ tillåter ett brett spektrum av funktioner när du använder Tableau Cloud och möjliggör även användning av Tableau Desktop och Tableau Prep Builder. En Creator-licens tillåter alla funktioner som är tillgängliga under Explorer-licensen, samt följande funktioner när du använder Tableau Cloud:
    - Skapa och publicera nya arbetsböcker från en ny datakälla.
    - Redigera inbäddade datakällor i rutan Data.
    - Skapa och publicera nya dataanslutningar.
    - Använda inloggningsbaserad licenshantering\-aktivering på Tableau Desktop och Tableau Prep Builder.

### Användningsbaserad licensmodell

I en användningsbaserad licensieringsmodell (UBL) licensieras en användningsbaserad Viewer per användning mätt i analytiska intryck, medan Creator- och Explorer-användare definieras per användare.

Ett analytiskt intryck genereras när en användningsbaserad Viewer (som måste vara en Viewer utanför organisationen) får åtkomst till en eller flera inbäddade analyser inom (eller relaterade till) ert externa program, eller ett Pulse-mätvärde. Till exempel när en Viewer utför följande åtgärder:

- Läser in en instrumentpanel.
- Läser in ett arbetsblad.
- Laddar ner eller exporterar en visualisering (instrumentpanel eller arbetsblad) som en bild, PDF, PowerPoint eller Tableau-arbetsbok via API eller användargränssnittet.
- Får en prenumeration.
- Framgångsrika förfrågningar om detaljerade Pulse-insikter. En framgångsrik detaljförfrågan kan göras antingen av användare som interagerar med Pulse-gränssnittet i Tableau eller från inbäddade scenarier där ett externt program gör förfrågningar till API:et för Pulse-insikter.
- Få ett svar från en VizQL Data Service-begäran.

**Obs!** Tableau Pulse kommer att vara tillgängligt för användningsbaserade platser vid lanseringen och kommer att börja mäta analytiska intryck i juni 2024.

Platsadministratörer får [e-postmeddelanden med månatliga översikter](https://help.salesforce.com/s/articleView?id=000390885&type=1), som uppdaterar dem om förbrukningen av analytiska intryck så att de kan spåra användningen och hantera sin budget. Du kan också när som helst begära användningsstatistik från dina kontoansvariga för att övervaka användningen.

### Kapacitetsbaserad licensmodell

Från och med juli 2026 ger den kapacitetsbaserade licensmodellen kunder som behöver utöka och skala sin analysåtkomst möjligheten att köpa kapacitetsbaserade enheter.

I en kapacitetsbaserad licensmodell licensieras inte Viewer-användare per användarkonto. Istället kan du köpa kapacitetsbaserade Viewer-block som definierar hur stor samtidig användning din driftsättning behöver stödja. Med den här modellen finns det ingen gräns för hur många Viewer-användarkonton du kan lägga till i Tableau Cloud.

Creator- och Explorer-användare fortsätter att vara licensierade per användare och månad. Minst en Creator-licens krävs per driftsättning för att kunna köpa kapacitetsbaserade Viewer-block. En driftsättning kan använda antingen en kapacitetsbaserad eller rollbaserad Viewer-licens, men inte båda.

Varje kapacitetsbaserat Viewer-block definierar gränser för följande typer av åtgärder. De här typerna kan komma att ändras när vi utvecklar vår infrastruktur.

**Visualiseringsåtgärder:**

- Öppna och uppdatera instrumentpaneler och vyer
- Anrop till VizQL Data Service-API:er (VDS)
- Utforska Pulse-mätvärden
- Anrop till API:er för Pulse-insikter

**Bakgrundsåtgärder:** 

- Samtidiga extraktuppdateringar
- Anrop till extrakt-API:er
- Anrop till publicerings-API:er
- Samtidiga prenumerationer
- Schemalagda Pulse-sammanfattningar

Kapacitetsbaserad licensiering finns i utgåvorna Standard, Enterprise, Cloud+ och Tableau+ Bundle. Kapacitet provisioneras på klientnivå och kan allokeras till enskilda platser av Tableaus molnadministratörer i Tableau Cloud Manager (TCM). Mer information om specifika kapacitetstyper och begränsningar finns i [Tableau Cloud-kapacitet](https://help.tableau.com/current/online/sv-se/to_site_capacity.htm).

## för inbäddad analys

Tableaus erbjudande av inbäddad analys är en begränsad användarlicens för Tableau Cloud som görs tillgänglig för kunder som vill bädda in Tableau Cloud\-analys i en extern lösning för att tillhandahålla Tableau-innehåll och -insikter till kunder utanför organisationen.

**Obs!** Inbäddad analys-licenser kan inte användas i samma miljö som kompletta licenser. Om du vill byta till en licens för inbäddad analys inaktiverar du först dina befintliga fullständiga licenser och aktiverar sedan licensen för inbäddad analys.

Tänk till exempel på en organisation som driver en tjänst där de analyserar konsumentdata och genererar rapporter om beteendemönster gällande olika konsumentdemografier. I det här scenariot fungerar Tableau Cloud som stöd för ett specifikt egenutvecklat program med titeln ”Demographics Analyzer” och ansluter till exporterade TXT-filer och en SQL-databas. Organisationen gör visualiseringar tillgängliga för sina kunder i en säker portal, där kunderna loggar in för att hantera sitt konto och visa resultaten. Slutanvändare identifieras unikt av kontot de använder för att komma åt portalen.

För att verifiera licensen, kontakta [Kundframgångar](https://www.tableau.com/sv-se/support/customer-success).

## Licensutgåvor

Licensutgåvor inkluderar en uppsättning egenskaper och funktioner som användarna har rätt till. Licensutgåvor kan inte blandas inom en driftsättning, vilket innebär att alla användare av en driftsättning måste ha samma licensutgåva. Tänk på behoven för hela driftsättningen när du väljer licensutgåva.

### Tableau Cloud-licensutgåvor

- #### Licens för Tableau Standard
    
    Tableau Standard är den grundläggande versionen av Tableau Cloud. Den ger Tableau Cloud åtkomst för varje licensierad användare, styrning, samarbete, dataförberedelser och visuell analys.
- #### Licens för Tableau Enterprise
    
    Enterprise-utgåvan har tagits fram för komplexa affärsmiljöer i Tableau Cloud. Denna utgåva är perfekt för organisationer som kräver avancerade funktioner för administration, säkerhet och datahantering, som kan skalas till fler användare i mer komplexa datamiljöer och uppfylla företagsstandarder.
    
    Mer information och en lista över funktioner som ingår i Tableau Enterprise finns i [Om Tableau Enterprise](https://help.tableau.com/current/online/sv-se/to_tab_enterprise_features.htm).
- #### Licens för Tableau Cloud+
    
    Tableau Cloud+ finns bara för Tableau Cloud. Utgåvan är skräddarsydd för organisationsomfattande användning av AI-driven självbetjäningsanalys. Den omfattar premiumfunktioner som specialanpassats för större eller mer komplexa driftsättningar, som förstklassiga AI-funktioner med Tableau Agent, en gräns på 50 platser, versionsförhandsgranskning och Premier Success för Tableau Cloud.
    
    Mer information och en lista över funktioner som ingår i Tableau Cloud+ finns i [Om Tableau Cloud+-utgåvan](https://help.tableau.com/current/online/sv-se/to_tab_cloud_plus_features.htm).
- #### Licens för Tableau+ Bundle
    
    Tableau+ Bundle finns för Tableau Cloud. Det innehåller agentisk analys med Tableau Next och licensen för Tableau Cloud+.
    
    Mer information och en lista över funktioner som ingår i Tableau+ Bundle finns i [Om Tableau+ Bundle](https://help.tableau.com/current/online/sv-se/to_tab_plus_features.htm).

### Tableau Server-licensutgåvor

- #### Licens för Tableau Standard
    
    Tableau Standard är den grundläggande versionen av Tableau Server. Den ger Tableau Server åtkomst för varje licensierad användare, styrning, samarbete, dataförberedelser och visuell analys.
- #### Licens för Tableau Enterprise
    
    Enterprise-utgåvan har tagits fram för komplexa affärsmiljöer i Tableau Server. Denna utgåva är perfekt för organisationer som kräver avancerade funktioner för administration, säkerhet och datahantering, som kan skalas till fler användare i mer komplexa datamiljöer och uppfylla företagsstandarder.
    
    Mer information och en lista över funktioner som ingår i Tableau Enterprise finns i [Om Tableau Enterprise](https://help.tableau.com/current/online/sv-se/to_tab_enterprise_features.htm).
- #### Licens för Tableau Server+
    
    Server+-utgåvan är utformad för organisationer som vill ha full kraft i Tableau Server med flexibilitet och intelligens för att skala ytterligare. Den är optimal för företag som behöver utökade driftsättningsmiljöer (1 produktionsmiljö och upp till 6 ytterligare icke-produktionsmiljöer för tester), accelererad konfiguration med färdiga behållare, och förstklassigt stöd för att driva acceptans och maximera värdet i hela organisationen.
    
    Mer information och en lista över funktioner som ingår i Tableau Server+ finns i [Om Tableau Server+](https://help.tableau.com/current/online/sv-se/tab_server_plus_features.htm "En länk till ett avsnitt som handlar om funktionerna i Tableau Server+") i Tableau Server-hjälpen.

## Privat anslutning-licensiering

Om du har Tableau Cloud med en version av Tableau Enterprise eller Tableau Cloud+, eller Tableau+ Bundle, kan du köpa Privat anslutning som en tilläggslicens. Du behöver en tilläggslicens för varje privat anslutning.

Du måste även köpa dataanvändningsblock för att skicka och ta emot data via den privata anslutningen. Dataanvändning för privata anslutningar faktureras per terabyte.

Månadssammanfattningar av användningen skickas på det sätt som beskrivs i [Monthly Account Summary FAQs](https://help.salesforce.com/s/articleView?id=000390885&type=1) (på engelska). Molnadministratörer som vill ha mer frekvent och detaljerad statistik kan använda [Aktivitetslogg](https://help.tableau.com/current/online/sv-se/activity_log_overview.htm) för att hämta användningsdata. Det slutpunkts-ID som visas i listan över privata anslutningar i Tableau Cloud Manager mappas till `endpointID` i Aktivitetslogghändelser.

## Funktionslicenser

**Viktigt:** Från och med den 16 september 2024 är Advanced Management och Data Management inte längre tillgängliga som oberoende tilläggsalternativ. Advanced Management- och Data Management-funktioner är endast tillgängliga om du har köpt dem tidigare eller om du köper vissa licensutgåvor: Tableau Enterprise, Tableau Cloud+, Tableau+ Bundle (tillgänglig för Tableau Cloud), Tableau Enterprise eller Tableau Server+ (tillgänglig för Tableau Server).

Funktionslicenser säljs på annat sätt än andra licenser. Funktioner med oberoende licenser måste licensieras för varje användare i driftsättningen.

Dessa funktioner licensieras på årsbasis, och i samband med licensiering är dessa funktioner tillgängliga som ”alla eller ingen” för användarbasen.

- Data Management
- Advanced Management
- Inloggningsbaserad licenshantering

**Obs!** Uppdateringsbara prenumerationslicenser inkluderar både funktioner och roller i en enda licens. Du behöver inte längre aktivera flera licenser och produktnycklar för olika funktioner och deras associerade roller.

### Data Management

Data Management\-licensen inkluderar Tableau Catalog och Tableau Prep Conductor. Mer information finns i [Om Data Management](https://help.tableau.com/current/online/sv-se/dm_overview.htm).

### Advanced Management

Tableau Cloud Advanced Management är licensierad per driftsättning. Mer information om Advanced Management och funktionerna som ingår finns i [Om Tableau Advanced Management på Tableau Cloud](https://help.tableau.com/current/online/sv-se/itm_intro.htm).

### Inloggningsbaserad licenshantering

Inloggningsbaserad licenshantering (LBLM) förenklar licensiering för Tableau Desktop och Tableau Prep Builder. Istället för att slutanvändare behöver aktivera produktnycklar kan Cloud Creators aktivera och använda Tableau Desktop och Tableau Prep Builder genom att logga in på Cloud-platsen (LBLM).

Mer information finns i [Aktivera Tableau med inloggningsbaserad licenshantering](https://help.tableau.com/current/online/sv-se/license_lblm.htm).