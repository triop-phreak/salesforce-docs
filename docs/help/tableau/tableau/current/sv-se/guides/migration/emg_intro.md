---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fac76702dd5f88460c8166bf3a1de49e29c0fac5fbb899479d8535a1acea12da
title: Guide till manuell migrering för Tableau Cloud
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/guides/migration/emg_intro.md
canonical_url: https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7a68e69def989e079bedacab448c56b108bef5c28a1e0c0abf60c05660307abb
description: Den här guiden förklarar hur en Tableau Server-driftsättning migreras manuellt till Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Guide till manuell migrering för Tableau Cloud

Den här guiden förklarar hur en Tableau Server-driftsättning migreras manuellt till Tableau Cloud.I ett nötskal är den här guiden är användbar för administratörer som kör en Tableau-server med färre än 100 användare och som enkelt kan hantera en manuell migreringsprocess med självbetjäning.

Om du har flera användare och datakraven är mer komplexa kan det vara användbart att samarbeta med [konsulttjänster eller en erfaren migreringspartner](https://www.tableau.com/sv-se/solutions/tableau-migration) för att migrera till Tableau Cloud.Nedan ger det här ämnet vägledning om hur du planerar en migrering.

Låt oss dock först se till att du förstår varför en övergång till Tableau Cloud troligtvis är det smarta valet för din organisation.

## Varför migrering kan vara meningsfullt

Om du kör en enda Tableau-server, för en liten grupp användare, är det nästan omöjligt att inte spara tid och pengar med att föra över verksamheten till Tableau Cloud.Den enklaste vinsten med att gå över till Tableau Cloud är tidsbesparingar. Dessa tenderar att vara en bristvara för de flesta.Och om du är en datavetare eller -analytiker som helt oväntat har börjat använda en Tableau Server-installation kan du migrera och återgå till dina data!

Hur ser det ut med större organisationer?Om organisationen överstiger 100 användare kan du även utan tvekan ta vara på kostnads- och tidsbesparingar i stor skala.Tableau Cloud är utformat för att hantera stora organisationer. Den här guiden är dock inte det.Om du funderar på att migrera en större organisation bör du se över [Tableau Cloud-migrering](https://www.tableau.com/sv-se/solutions/tableau-migration) där du kan läsa mer om att arbeta med professionella tjänster eller en erfaren migreringspartner.

För många organisationer är Tableau Cloud ett snabbare och mer pålitligt val med mindre besvär än vad en nuvarande Tableau-server ger.Du behöver inte oroa dig för ytterligare en större serveruppgradering eller underhållsuppdateringar, som egentligen bara är en uppgradering som maskeras med ett annat namn.Tableau Cloud kör alltid den senaste versionen och de mest uppdaterade funktionerna.Tillförlitlighet och prestanda är en del av tjänsten.Efter migreringsprocessen kommer tiden med Tableau Cloud att ägnas åt att hantera användare och data.Så enkelt är det.Du behöver inte längre felsöka tjänstefel eller gå igenom loggar eller starta om ... om och om igen.

Arbeta med kontoansvarig för att veta mer om kostnaderna för att stödja dina användare.När den totala kostnaden utvärderas bör du komma ihåg att det enstaka mätvärdet för licenskostnader per användare inte ger en korrekt jämförelse mellan SAAS och att vara självvärd för en server.Den här jämförelsen är särskilt utarmad om du inte inkluderar den tid som spenderas med att hantera Tableau Server och kapitalkostnaden för att uppdatera eller leasa hårdvara.Den årliga kostnaden för att köra en enda server i molnet kan vara mer än 10 000 USD per år.Och självklart måste alla analyser inkludera underhållskostnader med personal, periodiska uppdateringar och felsökning.

### Gå på djupet

- Se blogginlägget [Should I Move My Analytics to Tableau Cloud?](https://www.tableau.com/sv-se/blog/should-i-move-my-analytics-cloud) för en snabb och relevant utvärdering av att gå över till Tableau Cloud
- Mer information om fördelarna med att flytta från en lokal eller egen värd till Tableau Cloud finns i GigaOms forskningsartikel, [CxO Decision Brief: SaaS Business Intelligence Platforms](https://portal.gigaom.com/report/cxo-decision-brief-saas-business-intelligence-platforms) (på engelska).
- Du hittar en fallstudie som beskriver kostnadsbesparingar och prestandaförbättringar i den verkliga världen i [Splunk migration to Tableau Cloud eliminates server admin overhead and drives better dashboard performance](https://www.tableau.com/sv-se/solutions/customer/splunk-migrates-tableau-cloud-eliminates-server-admin-overhead) (på engelska).

## När migrering inte är meningsfull

Följande lista beskriver scenarier där du bör fortsätta att hantera din egen instans av Tableau Server, istället för att migrera.Vi jobbar för att ständigt förbättra Tableau Cloud och uppdaterar den här listan när vi släpper nya funktioner för att åtgärda dessa luckor.Det är dock viktigt att se till att Tableau Cloud uppfyller dina krav innan du bestämmer dig för att migrera.Se till att validera kraven innan du går vidare till en migrering.

- **Bestämmelser och datalagring:** Ditt företag verkar inom ett område som måste följa ett visst regelverk (till exempel FedRAMP eller PCI) eller krav på datalagring, som Tableau Cloud ännu inte uppfyller.[Gå igenom vår lista över aktuella efterlevnad](https://compliance.salesforce.com/en/services/tableau-cloud) och se över listan med jämna mellanrum för att ta reda på när nya certifieringar blir tillgängliga.
- **Datakällor:** Din organisation förlitar sig på en datalösning som inte fungerar med Tableau Cloud, som inte stöds av Tableau Bridge eller som på något annat sätt är utanför din kontroll för att kunna extraheras på ett kompatibelt sätt.Exempel på sådana datakällor inkluderar flerdimensionell datakällor, anpassade kopplingar, paketerade Tableau-kopplingsfiler (.taco) med flera.Nästa ämne, [Planera migreringen](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part1.htm), går igenom de olika datakällor och alternativ som stöds i Tableau Cloud.Du kan också ladda ner Tableaus kostnadsfria [Utvärdering av teknisk beredskap inför en migrering till Tableau Cloud](https://exchange.tableau.com/products/921) för att se vilka datakällor som används just nu och om Tableau Cloud har stöd för dem.
- **Platskapacitet:** Om du har mer än 1 TB data bör du läsa [Om Tableau Advanced Management på Tableau Cloud](https://help.tableau.com/current/online/sv-se/itm_intro.htm).I annat fall läser du [Platskapacitet för Tableau Cloud](https://help.tableau.com/current/online/sv-se/to_site_capacity.htm) för att optimera konsolideringen.Använd [Utvärdering av teknisk beredskap inför en migrering till Tableau Cloud](https://exchange.tableau.com/products/921) för att identifiera resurser som kräver konsolidering.
- **Autentisering:** Om du behöver LDAP för ett externt identitetsregister, Kerberos-autentisering eller Kerberos-delegerad autentisering.
- **Datahantering:** Tableau Prep-flöden stöds inte av Tableau Bridge.Se [How to Run Tableau Prep Conductor Flows with On-Premises Data in Tableau Cloud](https://kb.tableau.com/articles/howto/how-to-run-tableau-prep-conductor-flows-with-on-premises-data-in-tableau-cloud?lang=sv-se) om du behöver automatiserade datauppdateringar med Tableau Prep Flows för data bakom ett privat nätverk.Tableau Prep Flows som använder Python stöds inte heller av Tableau Bridge.

## Vem bör läsa detta?

Den här guiden har skapats för personen, eller teamet med personer, som ska utföra migreringen till Tableau Cloud.Guiden är utformad för Tableau Server-installationer som har 100 eller färre användare.Den här guiden erbjuder en stegvis och manuell process för att föra över organisationen från Tableau Server till en fullt fungerande plats i Tableau Cloud, på mellan en till två veckor.

När du har migrerat och skapat den centrala administrativa funktionaliteten (identitet/användare, platskonfiguration, autentisering, dataanslutning osv) i Tableau Cloud, kan huvuddelen av innehållsmigreringen delas med skaparna i organisationen.En ”Creator” är en användare som har en Creator-användarbaserad licensiering.Beroende på målen kan antingen du (administratören) eller dina Creators migrera innehåll.Av den här anledningen har vi skapat migreringsrelaterat innehåll som du kan visa för dina utvecklare.Användare som migrerar innehåll måste ha en Creator-licens och tillgång till [Tableau Desktop](https://www.tableau.com/sv-se/products/desktop).Om innehållsutvecklare ska migrera Tableau Prep-flöden måste de också ha Tableau Prep Builder installerat.

## Efter migreringen

I den här guiden göra vi vårt bästa för att täcka så mycket av Tableau Cloud-plattformen som möjligt. Det finns dock vissa funktioner som administratörer inte kan ställa in på uppdrag av sina slutanvändare.Användare behöver göra vissa uppdateringar av sitt innehåll efter att en migrering är slutförd.Det finns även några funktioner som är bättre på att återskapa på nytt i Tableau Cloud med fördelen från att använda molnbaserad funktionalitet.

### Funktionsskillnader i Tableau Cloud

Som tidigare har nämnts är det mycket mindre arbetsintensivt ur ett administrativt perspektiv att köra Tableau Cloud jämfört med att hantera en egen Tableau Server.Du hittar en sammanfattad lista över funktionsskillnaderna i avsnittet _Tekniska avvägningar vid migrering från Tableau Server till Tableau Cloud_ ([Windows](https://help.tableau.com/current/server/sv-se/migrate_server_to_cloud_overview.htm) | [Linux](https://help.tableau.com/current/server-linux/sv-se/migrate_server_to_cloud_overview.htm)) i hjälpen för Tableau Server.Nedan listar vi några av de vanligaste skillnaderna.

- I Tableau Cloud har du som administratör inte direkt tillgång till _Tableau Server-lagringsplatsen_ ([Windows](https://help.tableau.com/current/server/sv-se/server_process_repository.htm) | [Linux](https://help.tableau.com/current/server-linux/sv-se/server_process_repository.htm)).Du kan istället använda [Admin Insights](https://help.tableau.com/current/online/sv-se/adminview_insights_manage.htm) för att förstå vad som händer i Tableau-miljön, inklusive aktuellt licenstillstånd och prestandan.
- Gäståtkomst finns inte i Tableau Cloud.Använd i stället [Anslutna program](https://help.tableau.com/current/online/sv-se/connected_apps.htm) för att bredda tillgången.
- Även om fullständigt anpassade teckensnitt inte stöds finns det en uppsättning Google-teckensnitt tillgängliga för användning med publicerat innehåll.
- Tableau Cloud använder en klient och platsmodell för administration.Med [Tableau Cloud Manager](https://help.tableau.com/current/online/sv-se/cloud_manager_intro.htm) kan du skapa flera platser på din klient, ungefär som du gör i Tableau Server.Som standard kan du skapa upp till tre Tableau Cloud-platser.Den gränsen ökar beroende på vilken Tableau-version du köper – upp till tio platser med [Enterprise](https://help.tableau.com/current/online/sv-se/to_tab_enterprise_features.htm) och högst 50 platser med [Tableau+](https://help.tableau.com/current/online/sv-se/to_tab_plus_features.htm).

Utför en [utvärdering av teknisk beredskap inför en migrering till Tableau Cloud](https://exchange.tableau.com/products/921) för att förstå om det finns några användningsfall som kan behöva anpassas innan migreringen till Tableau Cloud.

### Uppgifter som måste slutföras av slutanvändare

Det finns vissa funktioner som administratörer inte kan ställa in åt sina slutanvändare eller som kräver manuell omkonfigurering.Vi har gjort en separat komplett lista tillgänglig som en [Checklista för migrering av slutanvändare](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part7.htm). Du kan dela den direkt med användare, men dessa uppgifter inkluderar:

- Webhooks
- Uppdateringar av inbäddade lösningar
- Uppdatera REST API-skript
- Konfigurera analystillägg

## Versionskompatibilitet

 Som en allmän regel är vår dokumentation baserad på nyligen släppta och aktuella versioner av Tableau Server. Men då processen som tas upp i den här guiden inte är en programmatisk eller automatiserad migrering, förutser vi inga problem med den från äldre versioner av Tableau Server till Tableau Cloud.Processen i den här guiden är mer en praktiskt ”port” än ”migrering” när det gäller administrativa konfigurationer.

## Licensiering

Tableau Cloud använder användarbaserade prenumerationslicenser.Tableau Server har stöd för användarbaserade prenumerationslicenser och äldre prismodeller.Om du använder en annan (tidigare) licensmodell ber vi att du kontaktar ditt Tableau-kontoteam för att konvertera licensieringen till användarbaserad prenumeration.

## Ytterligare support

När du har läst igenom det här materialet kan du bestämma dig för att föredrar att inte använda en manuell migrering själv, och istället överlåta det till en expert.Om så är fallet bör du kontakta en av våra [erfarna migreringspartner](https://www.tableau.com/sv-se/solutions/tableau-migration#partners) för mer information om hur de kan hjälpa dig att accelerera en migrering till Tableau Cloud.

## Arbetsflöde för migrering

Den här guiden är ordnad i en stegvis process för migreringen till Tableau Cloud:

1. [Planera migreringen](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part1.htm)
2. [Skapa och konfigurera en Tableau Cloud-plats](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part2.htm)
3. [Migrera virtuella anslutningar](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part2-5.htm)
4. [Migrera datakällor, arbetsböcker och Prep-flöden till Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part3.htm)
5. [Återskapa uppdateringsscheman för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part4.htm)
6. [Konfigurera behörighet och innehållsåtkomst för migrerade användare](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part5.htm)
7. [Lägg till återstående användare till Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part6.htm)
8. [Checklista för migrering av slutanvändare](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part7.htm)