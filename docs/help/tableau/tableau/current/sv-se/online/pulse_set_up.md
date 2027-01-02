---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d1eeee01ebd7b8584d443bf1c45c2069779bca1e2aa9aa6b956c1bebe058bdaa
title: Konfigurera din plats för Tableau Pulse
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/pulse_set_up.md
canonical_url: https://help.tableau.com/current/online/sv-se/pulse_set_up.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 234d202cab756f6b9757812c2c22b7e07fd2595e052e8c1fcf0ac408492ce33b
description: Set up your Tableau Cloud site for Tableau Pulse and learn how to control governance for metrics.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera din plats för Tableau Pulse

Tableau Pulse ger användarna personliga insikter om de mätvärden som är viktiga för dem, direkt i deras arbetsflöde.Användare med platsrollen Creator, Site Administrator Explorer eller Explorer (kan publicera) kan lägga till mätvärdesdefinitioner, och alla användare kan följa mätvärden för att utforska insikter och få information om ändringar av data.Mer information om definitioner, mätvärden och hur man skapar dem finns i [Skapa mätvärden med Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm).Mer information om hur tittare interagerar med mätvärden finns i [Utforska mätvärden med Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_explore_metrics.htm).

![Startsida för Pulse](/tableau/current/sv-se/online/sv-se/Img/pulse_home.png)

Användare som följer mätvärden får regelbundna sammanfattningar med insikter om data via e-post eller Slack.Med Tableau Pulse kan användare som inte regelbundet har tillgång till Tableau förstå data utan att lämna de platser de normalt arbetar på.Om dessa användare vill lära sig mer kan de gå till ett mätvärde på Tableau Cloud för att delta i en guidad dataanalys och se hur olika faktorer påverkar deras data.

## Driftsätta Tableau Pulse för en plats

Platsinställningen för att distribuera Tableau Pulse är inaktiverad som standard.När du driftsätter Tableau Pulse kan du välja att aktivera den för en enskild grupp användare eller för alla användare på din plats.Du kanske vill ha en kontrollerad distribution av Tableau Pulse och aktivera den för en enskild grupp, så att en undergrupp av användare kan utforska och utvärdera den innan du gör den tillgänglig för hela organisationen.Mer information om hur du skapar en användargrupp för Tableau Pulse finns i [Skapa en grupp och lägga till användare i den](https://help.tableau.com/current/online/sv-se/to_add_users_groups.htm).

Gå till inställningssidan för din plats för att driftsätta Tableau Pulse.

1. Från huvudmenyn för Tableau Cloud-navigering väljer du Inställningar.
2. Välj Aktivera Tableau Pulse under Tableau Pulse > Driftsättning.
3. Välj om du vill aktivera Tableau Pulse för alla användare eller för en viss grupp.
4. Om du vill begränsa Tableau Pulse till en grupp väljer du den gruppen.
5. Välj Spara.

Användare utan åtkomst kommer att få ett meddelande med information om att de besöker en Tableau Pulse-URL.Om du begränsar Tableau Pulse till en grupp är den gruppen dessutom den enda grupp som är tillgänglig när du söker för att lägga till följare, även om de användarna även ingår i en annan grupp.

### API-tillgänglighet för Tableau Pulse

Att begränsa Tableau Pulse till en viss grupp stöds inte på extern API-nivå.Om platsinställningen är helt inaktiverad tillåter inte API:et att användarna kommer åt Tableau Pulse.Om platsinställningen för Tableau Pulse är aktiverad kommer alla användare att kunna komma åt den i situationer där den anropas via API:et, till exempel i inbäddade scenarier, oavsett om inställningen begränsar den till en viss grupp.Mer information om att använda API:et för Tableau Pulse finns i [Bädda in Tableau Pulse](https://help.tableau.com/current/api/embedding_api/sv-se/docs/embedding_api_pulse.html) och [Tableau Pulse REST API-metoder](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_pulse.htm).

### Stoppa sammandrag som finns kvar för användare utan åtkomst

Efter att du har driftsatt Tableau Pulse fortsätter tjänsterna som ställer frågor till datakällor och skickar mätvärdessammandrag att köras oavsett om platsinställningen är aktiverad eller inaktiverad.Platsinställningen styr om Tableau Pulse visas i navigeringsmenyn och om användarna kan komma åt Tableau Pulse-startsidan och enskilda mätvärdessidor.

Eftersom tjänsterna för Tableau Pulse fortsätter att köras kommer alla användare som tidigare har haft åtkomst och följt mätvärden att få sammandrag för de mätvärdena, även om du begränsar åtkomsten till en grupp som de inte är med i eller tar bort de användarna från gruppen som har åtkomst till Tableau Pulse.Om de här användarna försöker öppna länkarna till mätvärden som skickas i sammandragen får de ett meddelande om att de inte har åtkomst till Tableau Pulse och de kommer inte att kunna sluta följa mätvärdena.

För att förhindra att användare som inte kan komma åt Tableau Pulse får sammandrag kan du ta bort användarna från mätvärdena som de följer.Gör det innan du stänger av Tableau Pulse eller begränsar den till en mindre uppsättning användare, så att användarna inte får sammandrag med länkar till mätvärden som de inte kan komma åt.

## Konfigurera din plats

Som Tableau-administratör kan du hjälpa dina användare att få ut mesta möjliga av Tableau Pulse.Kontrollera att de data som krävs för mätvärden är tillgängliga och aktivera valfria funktioner innan dina användare kommer i gång.

- Kontrollera att det finns publicerade datakällor på din plats som användare kan skapa mätvärden från.Mer information om de specifika datakraven för mätvärden finns i [Konfigurera data för Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_data_source_requirements.htm).För att säkerställa att användare kan komma åt data, se [Förstå styrning för Tableau Pulse](#permissons).
- Koppla din Tableau-plats till Slack om du vill att dina användare ska få Tableau Pulse-sammanfattningar via Slack.Mer information finns i [Integrera Tableau med en Slack-arbetsyta](https://help.tableau.com/current/online/sv-se/slack_admin.htm).
- Aktivera AI i Tableau om du vill att användarna ska se personliga insiktssammanfattningar.Mer information finns i [AI i Tableau för Tableau Pulse](#tableau-ai).

Den gamla mätvärdesfunktionen fasades ut från Tableau Cloud i februari 2024.Eventuella äldre mätvärden på din plats kommer inte att överföras till Tableau Pulse.Om du hade äldre mätvärden kan du notera datakällan, mätvärdet och tidsdimensionen och återskapa dem i Tableau Pulse.Mer information om gamla mätvärden finns i [Skapa och felsöka mätvärden (utfasad)](https://help.tableau.com/current/online/sv-se/metrics_create.htm).

## Förstå styrning för Tableau Pulse

En kombination av inställningar och behörigheter styr åtkomsten till Tableau Pulse och dess funktioner.

- Platsinställningar styr möjligheten att komma åt Tableau Pulse och se funktioner som använder generativ AI.Mer information finns i [Driftsätta Tableau Pulse för en plats](#site-setting) och [AI i Tableau för Tableau Pulse](#tableau-ai).
- Behörigheter för datakällor och autentisering av data styr möjligheten att visa mätvärden och skapa mätvärdesdefinitioner.Se [Behörigheter för visning av mätvärden](#permissions-viewing).
- Inställningar för mätvärdesdefinitioner styr vem som kan redigera eller ta bort mätvärdesdefinitioner och mål.Se [Behörigheter för att redigera mätvärden och mål](#permissions-editing).

### Hur platsroller påverkar Tableau Pulse-åtkomst

Användare måste ha platsrollen Creator, Site Administrator Explorer eller Explorer (kan publicera) för att skapa, redigera eller ta bort mätvärdesdefinitioner i Tableau Pulse.Det finns inga begränsningar för platsroller att skapa och visa mätvärden, följa och lägga till följare till mätvärden eller ställa in och redigera mål för mätvärden.Användare som har platsroller som inte tillåter en viss åtgärd kommer inte att kunna utföra den åtgärden, oavsett vilka behörigheter som användaren har beviljats.

### Behörigheter för visning av mätvärden

Mätvärden i Tableau Pulse är inte en del av projektinnehållshierarkin i Tableau Cloud eller styrs av innehållsbaserade behörigheter, vilket innebär att du inte kan neka en användare möjligheten att se ett enskilt mätvärde.Genom att justera behörigheter för en publicerad datakälla kan du dock styra om användare kan se statistik baserat på den datakällan.Vilka data som användare ser när de visar ett mätvärde påverkas dock av den säkerhet på radnivå som har tillämpats för datakällan.

Användarna måste ha följande för att kunna se ett mätvärde:

- Behörigheterna Anslut och Visa för den publicerade datakällan som mätvärdet är anslutet till.Mer information om behörigheter finns i [Behörighetsfunktioner och mallar](https://help.tableau.com/current/online/sv-se/permissions_capabilities.htm).
- Åtkomst till data i datakällan som mätvärdet är anslutet till.

Tableau Pulse uppmanar inte användare att logga in till databasen eller dataanslutningen för datakällan.Istället måste något av följande vara sant för att användare ska kunna komma åt mätvärdesdata:

- Inloggningsuppgifterna för datakällan är inbäddade.Mer information om inbäddade inloggningsuppgifter finns i [Ange autentiseringsuppgifter för åtkomst till publicerade data](https://help.tableau.com/current/online/sv-se/publishing_sharing_authentication.htm).
- Användarens inloggningsuppgifter skickas till datakällan med enkel inloggning.
- Användarens inloggningsuppgifter sparas för datakällan.Mer information finns i [Hantera sparade inloggningsuppgifter för dataanslutningar](https://help.tableau.com/current/online/sv-se/manage_stored_credentials.htm).
- Datakällan kräver inte att användaren autentiseras för att komma åt data.

Om användare försöker visa ett mätvärde som de inte har rätt behörigheter för visas ett meddelande om att mätvärdet inte finns eller att de inte har behörighet att komma åt det.

### Behörigheter för att skapa mätvärdesdefinitioner

Alla användare med platsrollen Creator, Site Administrator Explorer eller Explorer (kan publicera) kan skapa mätvärdesdefinitioner.Du kan inte neka användare möjligheten att skapa definitioner, men du kan begränsa vilka datakällor de kan ansluta till när de skapar mätvärdesdefinitioner.

Om användarna ska kunna skapa en mätvärdesdefinition från en datakälla måste de ha behörigheten Skapa mätvärdesdefinitioner för den datakällan.De måste också ha den behörighet som krävs för att visa ett mätvärde som är kopplat till den datakällan.Mer information finns i [Behörigheter för visning av mätvärden](#permissions-viewing).

Om du vill att användarna ska kunna visa mätvärden baserat på en viss datakälla, men inte vill att de ska kunna skapa mätvärden baserat på samma datakälla, så ger du dem behörigheten Visa och Anslut men inte behörigheten Skapa mätvärdesdefinitioner.

### Behörigheter för att skapa mätvärden

Det finns ingen inställning för att begränsa vem som kan skapa mätvärden i Tableau Pulse, och platsroller har inga begränsningar vad gäller att skapa mätvärden.Ett nytt mätvärde skapas varje gång användare filtrerar ett befintligt mätvärde, om det inte redan finns med just den kombinationen av filter.Så länge användare kan se ett befintligt mätvärde kan de skapa nya mätvärden genom att justera filtren.

### Behörigheter för att redigera mätvärden och mål

Du kan justera inställningarna för en mätvärdesdefinition för att styra vem som kan redigera eller ta bort mätvärdesdefinitionen och vem som kan ställa in, redigera eller ta bort mål för mätvärdena som baseras på den definitionen.Observera att de här inställningarna inte ger användarna behörighet att redigera en definition om deras platsroll inte tillåter det.Tableau-administratörer behöver inte läggas till som redigerare eftersom deras platsroll ger dem behörighet att redigera alla mätvärdesdefinitioner och mål.Mer information finns i [Begränsa redigering för definitioner och manuella mål och tröskelvärden](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#edit-permissions).

## Konfigurera sammanfattningar

Du kan styra när och var användare ska få Tableau Pulse-sammanfattningar och aviseringar utanför cykeln.

### Begränsa vilka kanaler användare kan ta emot sammanfattningar i

Välj om du vill tillåta att användare tar emot sammanfattningar och aviseringar via mejl, Slack och Microsoft Teams.De här inställningarna gäller för alla användare på en plats.Användare kan också stänga av kanaler i sina individuella Tableau Pulse-inställningar.

1. Från huvudmenyn för Tableau Cloud-navigering väljer du Inställningar.
2. Under Tableau Pulse > Sammanfattning väljer du de kanaler där användare kan ta emot sammanfattningar.
3. Välj Spara.

Om användarna ska kunna ta emot sammanfattningar i Slack eller Microsoft Teams måste du koppla Tableau till de programmen.Mer information finns i [Integrera Tableau med en Slack-arbetsyta](https://help.tableau.com/current/online/sv-se/slack_admin.htm) och [Konfigurera Tableau-appen för Microsoft 365](https://help.tableau.com/current/online/sv-se/teams_set_up.htm).

### Ange starttid och schema för sammanfattningar

Du kan ändra tidpunkten då Tableau Pulse börjar generera sammanfattningar.Nu kan du även ange på vilken veckodag eller dag i månaden som vecko- och månadssammanfattningar ska genereras.De här inställningarna är praktiska när data uppdateras vid en viss tidpunkt eller ett visst datum, eftersom du kan säkerställa att den mest aktuella informationen kommer med i dina Tableau Pulse-sammanfattningar.

1. Från huvudmenyn för Tableau Cloud-navigering väljer du Inställningar.
2. Ange en tid som Starttid för sammanfattning under Tableau Pulse > Schema för sammanfattning.Starttiden är den tidpunkt när Tableau Pulse börjar generera sammanfattningar, inte den när sammanfattningarna skickas.Det kan ta mer än en timme att generera och skicka sammanfattningarna.
3. För frekvenserna veckovis och månadsvis väljer du en veckodag eller dag i månaden då Tableau Pulse ska generera sammanfattningarna.
4. Välj Spara.

## AI i Tableau för Tableau Pulse

AI i Tableau är Tableaus teknik för generativ AI (artificiell intelligens).Tableau Pulse använder AI i Tableau för att tillhandahålla följande funktioner:

- Personliga sammanfattningar av insikter för de mätvärden du följer
- Bättre semantiska matchningar på alla språk för Ask Q&A
- Tableau Agent i Pulse för djupgående, konversationsbaserad undersökning av grupper med mätvärden

Inställningarna för de här funktionerna är inaktiverade som standard, så du måste aktivera varje inställning individuellt i Tableau Cloud om du vill använda dem.

**Obs!** Inställningarna för AI i Tableau för Tableau Pulse är fristående från inställningen för att driftsätta Tableau Pulse, vilket innebär att de inte aktiveras bara för att du aktiverar Tableau Pulse.

Tableau Pulse använder inte platsens data för att träna generativ AI.När AI i Tableau har behandlat en prompt om att generera en insiktssammanfattning eller kortfattad insiktstext glöms prompten och svaret bort.Dina data lagras inte utanför Tableau, och de enda data som AI i Tableau samlar in är den frivilliga feedback som användare kan skicka in angående sina insiktssammanfattningar.Mer information finns i [AI i Tableau](https://help.tableau.com/current/tableau/sv-se/about_tableau_gai.htm).

### Aktivera insiktssammanfattningar för mätvärden

När du följer två eller fler mätvärden ger Tableau Pulse en översikt så att du enklare ser de senaste insikterna för de mätvärden du är intresserad av.När den är tillgänglig visas den här insiktssammanfattningen i sammanfattningar och på Tableau Pulse-startsidan.Mer information finns i [Insiktssammanfattningar belyser intressanta mätvärden](https://help.tableau.com/current/online/sv-se/pulse_insights_platform_insight_types.htm#insight-summaries-highlight-metrics-of-interest).

Inställningarna för AI i Tableau är som standard inaktiverade för platsen.Aktivera den här inställningen så att användarna kan se sina personliga insiktssammanfattningar och få en snabb översikt över viktiga förändringar i deras mätvärden.

**Obs!** Den här funktionen kräver inte att du loggar in på Salesforce-organisationen.

1. På huvudmenyn för Tableau Cloud-navigering väljer du Inställningar och sedan fliken Allmänt.
2. Välj Tableau Pulse: Sammanfattar insikter om nyckelmätvärden under AI i Tableau.
3. Välj Spara.

**Obs!** Inställningarna för AI i Tableau för Tableau Pulse är fristående från inställningen för att driftsätta Tableau Pulse, vilket innebär att de inte aktiveras bara för att du aktiverar Tableau Pulse.

När du aktiverar en AI i Tableau-inställning för Tableau Pulse visas det ett meddelande som talar om för användarna att generativ AI kan ge felaktiga eller skadliga svar.Användarna har möjlighet att lämna feedback om kvaliteten på insiktssammanfattningarna som de ser genom att välja tummen upp eller tummen ned.

AI i Tableau för Tableau Pulse används för att generera språket för sammanfattningar, men AI i Tableau är inte inblandat i identifieringen av datainsikter, och det finns kontroller som säkerställer att inga siffror ändras i insiktssammanfattningarna.De insikter som Tableau Pulse hittar är grundade på samma typer av statistisk modellering som används för att analysera data i den traditionella Tableau-upplevelsen.

### Aktivera bättre semantiska matchningar för Ask Q&A i Tableau

Ask Q&A identifierar insikter baserat på ett enda mätvärde och föreslår ytterligare frågor.Du kan ställa egna frågor som justerar detaljnivån för tid och använder dimensionsfilter för den aktuella mätvärdesvyn.Du kan till exempel skriva ”Försäljningen i Kalifornien förra veckan”, ”Zooma in på teknik” eller ”Hur såg det ut igår?”.Mer information finns i [Ställa frågor och hitta insikter i Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_ask_discover_qa.htm) och [Så här hanterar Tableau språkteknologi med frågor och svar som alla kan använda](https://www.tableau.com/sv-se/blog/how-tableau-pulse-approaches-nlp-with-qa) (på engelska).

Bättre semantiska matchningar för Ask Q&A är som standard inaktiverat för platsen.Aktivera den här inställningen för att få bästa möjliga semantiska resultat när du använder Ask Q&A för att utforska ett enda mätvärde, oavsett språk.

Om du aktiverar den här inställningen förbättras den semantiska matchningen för alla språk när du använder Ask Q&A.När den här inställningen är aktiverad skickas frågor och insiktstexter till OpenAI som en del av beräkningsprocessen för semantisk matchning.Alla anrop till OpenAI går via [Einstein Förtroendelager](https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_layer.htm&type=5).

**Obs!** Den här funktionen kräver inte att du loggar in på Salesforce-organisationen.

1. På huvudmenyn för Tableau Cloud-navigering väljer du Inställningar och sedan fliken Allmänt.
2. Under AI i Tableau väljer du Tableau Pulse: Får bättre semantiska matchningar för insikter på alla språk när du ställer frågor.
3. Välj Spara.

**Obs!** Inställningarna för AI i Tableau för Tableau Pulse är fristående från inställningen för att driftsätta Tableau Pulse, vilket innebär att de inte aktiveras bara för att du aktiverar Tableau Pulse.

När du aktiverar en AI i Tableau-inställning för Tableau Pulse visas det ett meddelande som talar om för användarna att generativ AI kan ge felaktiga eller skadliga svar.Användarna har möjlighet att lämna feedback om kvaliteten på de insikter som visas som svar genom att välja tummen upp eller tummen ned.

### Aktivera Tableau Agent i Pulse

Tableau Agent i Pulse använder AI i Tableau för att utvidga analysen bortom individuella mätvärden och avslöja kopplingar mellan grupper av mätvärden.Mer information finns i [Ställa frågor och hitta insikter i Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_ask_discover_qa.htm).Tableau Agent i Pulse är en funktion i Tableau+. Du kan dock prova Tableau Agent i Pulse kostnadsfritt under en begränsad tid.Mer information finns i [Testa Tableau Agent i Pulse](https://help.tableau.com/current/online/sv-se/tableau_gai_trial.htm).

**Obs!** Enhanced Q&A (Upptäck) har bytt namn till Tableau Agent i Pulse.Funktionerna förblir desamma.Det är bara namnet som har ändrats.

Tableau Agent i Pulse är som standard inaktiverat för platsen.Aktivera den här inställningen om du vill aktivera en konversationsbaserad fråge- och svarsupplevelse baserat på grupper med mätvärden i Tableau Pulse.

**Viktigt**: Tableau Agent i Pulse kräver att en Salesforce-organisation är ansluten till Tableau Cloud.Anslutningsinställningarna finns i början av avsnittet om AI i Tableau i de allmänna inställningarna i Tableau Cloud.Dessutom måste generativ AI med Einstein i Salesforce konfigureras för den Salesforce-organisation du väljer.

För att Tableau Agent i Pulse ska vara tillgängligt i Tableau Cloud måste du konfigurera ändringar både i Salesforce och på Tableau Cloud-platsen.Följ anvisningarna för den stegvisa proceduren i [Konfigurera Tableau Cloud-platser för AI](https://help.tableau.com/current/online/sv-se/setup_tabAI_site_setting.htm#configure-tableau-cloud-sites-for-ai).

Provversionen av Tableau Agent i Pulse kräver inte en dedikerad anslutning till en Salesforce-organisation.Mer information om hur du inleder provversionen finns i [Starta din provversion av Tableau Agent i Pulse](https://help.tableau.com/current/online/sv-se/tableau_gai_trial.htm#start-trial).

1. Följ anvisningar i hjälpavsnittet [Konfigurera Tableau Cloud-platser för AI](https://help.tableau.com/current/online/sv-se/setup_tabAI_site_setting.htm#configure-tableau-cloud-sites-for-ai).
2. På huvudmenyn för Tableau Cloud-navigering väljer du Inställningar och sedan fliken Allmänt.
3. Under AI-inställningar efter funktion letar du upp raden för Tableau Agent i Pulse: Hitta djupare insikter med konversationsbaserad analys.
4. Välj Aktivera i menyn Åtgärder (...).Om du bara vill aktivera funktionen för vissa grupper av användare väljer du Användaråtkomst och därefter grupperna som ska få åtkomst.
5. Välj Spara.

**Obs!** Inställningarna för AI i Tableau för Tableau Pulse är fristående från inställningen för att driftsätta Tableau Pulse, vilket innebär att de inte aktiveras bara för att du aktiverar Tableau Pulse.

När du aktiverar en AI i Tableau-inställning för Tableau Pulse visas det ett meddelande som talar om för användarna att generativ AI kan ge felaktiga eller skadliga svar.

## Stäng av personlig insiktsrankning

Inställningen Personlig insiktsrankning är aktiverad för din Tableau-plats som standard.När den här inställningen är aktiverad kan användare ge tummen upp eller tummen ner om insikter.Denna feedback används sedan av insiktsplattformen i Tableau Pulse för att ytterligare personifiera och rangordna de typer av insikter som visas för en användare.Denna inställning är oberoende av inställningen för att driftsätta Tableau Pulse.

1. På huvudmenyn för Tableau Cloud-navigering väljer du Inställningaroch sedan Allmänt.
2. Under Personlig insiktsrankning väljer du Aktivera (användare kan skicka feedback för att förbättra insikterna de får).
3. Välj Spara.

När Personlig insiktsrankning är avstängd kan användare inte ge tummen upp eller tummen ner om enskilda insikter.

## Felsöka mätvärden

Om användare på din plats inte ser data när de skapar en mätvärdesdefinition eller när de visar ett mätvärde, kan det vara ett problem med din datakälla.Tänk på att om dagens datum är början av den aktuella perioden för tidsserien, till exempel den första dagen i månaden, visar diagrammet endast den punkten.Detta är inte ett problem med datakällan.Nya punkter i tidsserien kommer att läggas till allt eftersom perioden fortskrider.

**Om en användare skapar en mätvärdesdefinition och det inte finns några data i förhandsgranskningen:** Tableau Pulse presenterar förhandsgranskningsdata för den aktuella perioden hittills.Om det valda mätvärdet inte innehåller några aktuella data kommer användaren inte att se en förhandsgranskning i diagrammet.Kontrollera datakällan för att verifiera att data uppdateras.

**Om en användare visar ett mätvärde som tidigare innehöll data, men nu finns det inga data:** Kontrollera om ett fält som används av mätvärdet har tagits bort från eller ändrats i datakällan.Redigera mätvärdesdefinitionen för att ta hänsyn till den här ändringen, så kommer ändringen att återspeglas i alla mätvärden som är baserade på den definitionen.Mer information finns i [Redigera en mätvärdesdefinition](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#edit).