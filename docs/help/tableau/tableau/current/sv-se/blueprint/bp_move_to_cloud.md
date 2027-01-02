---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a2d92efcbac5f8fcee398d1a703378ac08a9073048bbba983335c94ec0518079
title: Flytta Tableau till molnet
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/blueprint/bp_move_to_cloud.md
canonical_url: https://help.tableau.com/current/blueprint/sv-se/bp_move_to_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fd0541f5e442b5f708cdba9f2633bfd8eb2584926119188cf5fbaf44482d31d0
description: Blueprint guidance on whether and how to migrate from Tableau Server to Tableau Cloud or a public cloud.
---
[Hoppa till huvudinnehåll](#main-content)

# Flytta Tableau till molnet

> [!TIP]
> 
> Det här innehållet är en del av Tableau Blueprint – ett ramverk med vilket ni kan zooma in och förbättra hur organisationen använder data för att få större genomslag. Sätt igång genom att göra vår [utvärdering](https://www.tableau.com/sv-se/learn/webinars/tableaus-blueprint-self-assessment).

Tableau har från första början hjälpt människor att se och förstå data, oavsett vilket sätt de väljer att göra det på. Den filosofin inbegriper även våra kunders driftsättningsstrategier. Du kan använda Tableau Server lokalt, lägga det på en offentlig molnplattform (AWS, Google Cloud Platform, Microsoft Azure eller Alibaba) eller välja det helt och hållet värdbaserade erbjudandet Tableau Cloud (tidigare kallat Tableau Online). Du är inte låst vid det valet när du påbörjar din dataresa. Om din organisation ändrar sin datastrategi anpassar sig Tableau tillsammans med dig.

I takt med att molnanvändningen har ökat har många kunder valt att flytta Tableau till molnet. I det här avsnittet går vi igenom fördelarna med migrering, viktiga faktorer som utvärderar din förmåga att migrera samt riktlinjer och viktiga resurser som hjälper dig att genomföra en migrering. Dessa faktorer skiljer sig åt beroende på om du vill flytta Tableau Server till ett offentligt moln eller om du vill övergå från Tableau Server till Tableau Cloud.

\*Observera att det här avsnittet är särskilt skapat för kunder som har en befintlig driftsättning och överväger att byta driftsättningsmetod. Nya kunder kan hoppa över dessa frågor och läsa mer om [Tableau-plattformens arkitektur](https://help.tableau.com/current/blueprint/sv-se/bp_server_architecture.htm).

REKOMMENDATIONER FÖR BÄSTA PRAXIS:

Plattformsmigrering är ett unikt tillfälle till att optimera din miljö. Många kunder tar tillfället i akt för att utvärdera dessa områden och säkerställa den bästa användarupplevelsen:

- Ta bort inaktuellt innehåll ([Tableau Server](https://help.tableau.com/current/server/sv-se/adminview-stale-content.htm) | [Tableau Cloud](https://help.tableau.com/current/online/sv-se/adminview-stale-content.htm))
- [Kontroll i Tableau](https://help.tableau.com/current/blueprint/sv-se/bp_governance_in_tableau.htm)
- [Maskinvaruplattform](https://help.tableau.com/current/blueprint/sv-se/bp_hardware_platform.htm) och Tableau Server-topologi, om du migrerar Tableau Server till ett offentligt moln
- [Hantera prestandaproblem](https://www.tableau.com/sv-se/blog/how-improve-dashboard-load-times-people-and-processes)

## Faktorer att tänka på när du migrerar från Tableau Server till Tableau Cloud

Många organisationer går strategiskt över till helt värdbaserade SaaS-lösningar för att bli mer flexibla och fokusera på att analysera data i stället för att hantera infrastruktur. Migrering av din lokala version eller molnversion av Tableau Server till en helt värdbaserad lösning på Tableau Cloud ger många fördelar, till exempel:

- Avsevärt mindre komplexitet och kostnader för hårdvara och infrastruktur
- Minskning i administrativa omkostnader och utgifter
- Automatiska mjukvaruuppdateringar. Tableau Cloud kör alltid den senaste versionen av Tableau.
- Genomgående prestanda och skalbarhet – Tableau Cloud anpassar sig och skalas automatiskt utan några administrativa kundkrav, oavsett användarbelastning eller komplexa arbetsböcker
- Väl positionerad för framtida dataanalys och datavisualisering, som blir tillgängligt så fort versionen har lanserats (Tableau AI och Tableau Pulse är de främsta exemplen)

Det finns två huvudsakliga fokusområden när du överväger att flytta från Tableau Server till Tableau Cloud:

- Bör du migrera?
- Om så är fallet, hur ska du migrera?

[Kontakta ditt kontoteam för Tableau](https://www.tableau.com/sv-se/about/contact) innan du fattar ett beslut. De samarbetar med dig för att hitta det bästa alternativet för din organisation och hjälper till med planeringen av migreringen.

### Bör du migrera från Tableau Server till Tableau Cloud?

Majoriteten av Tableaus kunder upptäcker att Tableau Cloud uppfyller deras behov. För att avgöra om en migrering från Tableau Server till Tableau Cloud inte passar din organisation just nu bör du överväga följande:

- Efterlevnad av informationssäkerhet
- Datakällans typ/plats
- Autentisering av användare
- Anpassade vyer för lagringsplatser
- Tableau-licensiering
- Komplexitet vid driftsättning av Tableau Server

#### Efterlevnad av informationssäkerhet

Tableau Cloud uppfyller [ett stort antal standarder för informationssäkerhet](https://compliance.salesforce.com/en/services/tableau), men två specifika efterlevnadsområden stöds för närvarande inte:

- Federal Risk and Authorization Management Program (FEDRAMP)
- Payment Card Industry (PCI)

Om du för närvarande uppfyller dessa standarder med din befintliga Tableau Server-driftsättning är du just nu inte någon kandidat för Tableau Cloud-migrering. Dessutom ligger Tableau Cloud för närvarande på Amazon Web Services. Tableau ansvarar fullt ut för staging, prestanda och infrastruktur som stöder Tableau Cloud, men vissa kunder kan ha policyer på plats som förhindrar användningen av produkter som ligger hos Amazon. I så fall är du för närvarande inte en kandidat för Tableau Cloud-migrering.

Be ditt Tableau-kontoteam att informera dig när ytterligare alternativ för Tableau Cloud som kan minimera dessa begränsningar tillkännages.

#### Datakällans typ/plats

Eftersom Tableau Cloud är en helt och hållet internetbaserad SaaS-produkt kan det kräva särskilt övervägande att ansluta till dina datakällor. Tableau Cloud kan ansluta direkt om du vill komma åt internetbaserade datakällor (som Snowflake eller Databricks). Att ansluta Tableau Cloud till lokala datakällor (som du kanske har gjort med Tableau Server) måste göras på ett säkert sätt över internet, vanligtvis genom att installera [Tableau Bridge](https://help.tableau.com/current/online/sv-se/qs_refresh_local_data.htm)\-produkten i ditt nätverk. Tableau Cloud har stöd för de allra flesta vanliga datakällor, men det finns vissa begränsningar. Som en del av utvärderingen inför en migrering bör du även konsultera [datakällor som stöds och begränsningar för datakällor](https://help.tableau.com/current/online/sv-se/to_sync_local_data.htm) för att säkerställa att datakällorna är kompatibla med Tableau Cloud. Och om du i stor utsträckning använder serverbaserade Tableau Prep-flöden med lokala datakällor måste du fundera på om en migrering är genomförbar, eftersom Tableau Bridge för närvarande inte stöder Prep-flöden. Du kanske kan använda dig av [den här lösningen](https://kb.tableau.com/articles/howto/how-to-run-tableau-prep-conductor-flows-with-on-premises-data-in-tableau-cloud?lang=sv-se), men bör utvärdera hur mycket detta kan påverka en eventuell migrering till Tableau Cloud.

#### Autentisering av användare

Användare måste autentisera sig individuellt på Tableau Cloud, precis som Tableau Server-användare gör (Tableau Cloud stöder inte icke-autentiserade gästanvändare). [Alternativen för autentisering](https://help.tableau.com/current/online/sv-se/security_auth.htm) kan behöva ändras vid en migrering eftersom Tableau Server ligger på ett privat nätverk. Om du till exempel autentiserar Tableau Server-användare via ett lokalt Microsoft Active Directory måste du överväga en alternativ molnbaserad autentiseringsmetod som Azure AD via SAML.

#### Krav på flerfaktorsautentisering i Tableau Cloud

Din datasäkerhet är en mycket hög prioritet för Tableau. Därför krävs [flerfaktorsautentisering (MFA)](https://help.tableau.com/current/online/sv-se/to_security_mfa.htm) med Tableau Cloud. Tableau med MFA-autentisering är ett alternativ om du inte väljer en extern [identitetsleverantör för enkel inloggning](https://help.tableau.com/current/online/sv-se/security_auth.htm) som stöder MFA.

#### Anpassade vyer för lagringsplatser

Tableau Server ger dig möjlighet att utforma anpassade administrativa visualiseringar via PostgreSQL-databasanslutningens lagringsplats. Om du har använt den här funktionen kommer den inte att vara direkt kompatibel med Tableau Cloud, eftersom Tableau Cloud-lagringsplatsen inte är direkt tillgänglig.

Tableau Clouds alternativ är [Admin Insights](https://help.tableau.com/current/online/sv-se/adminview_insights_manage.htm), ett projekt som endast finns i Tableau Cloud och som redan från början innehåller [noggrant sammanställda datakällor](https://help.tableau.com/current/online/sv-se/adminview_insights.htm#explore-the-data-sources) och en färdig arbetsbok med webbplatsdata. Precis som med Tableau Server-lagringsplatsen kan du skapa anpassade arbetsböcker med denna data för att bättre [mäta Tableau-användarnas engagemang och acceptans](https://help.tableau.com/current/blueprint/sv-se/bp_measure_user_engagement.htm).

Med Advanced Management får du också åtkomst till [aktivitetsloggen](https://help.tableau.com/current/online/sv-se/activity_log_overview.htm), som ger dig information om särskilda händelser som äger rum på din webbplats. Du får bättre insikt i vad som händer i Tableau Cloud och en förståelse för saker som behörighetsrelaterade ändringar, så att du kan säkerställa att åtkomst beviljas korrekt på din webbplats.

#### Tableau-licensiering

Om du har använt Tableau Server under en längre tid använder du kanske äldre licens- och prismodeller, som CPU-baserad licensiering och gästanvändaråtkomst. Tableau Cloud använder dock endast användningsbaserad prenumerationslicensiering. Om du använder en tidigare licensmodell kan du kontakta ditt Tableau-kontoteam för att ändra din licensiering till en användningsbaserad prenumeration. Mer information finns i [Hantering av Tableau-licenser](https://help.tableau.com/current/blueprint/sv-se/bp_license_management.htm).

Externa analyslösningar kan också utnyttja vår [användningsbaserade licensieringsmodell](https://www.tableau.com/sv-se/blog/usage-based-licensing-scale-embedded-analytics-more-flexibility) för att skala upp insikter utanför organisationen på ett mer skalbart, smidigt och kostnadseffektivt sätt.

#### Komplex Tableau Server-miljö

Om du har använt Tableau Servers funktioner för utbyggbarhet och expansion för att stödja en komplex miljö (till exempel många serverplatser, en komplex modell för projekt/innehåll/behörigheter, ett stort antal Tableau Server-noder eller omfattande inbäddning av Tableau Server-innehåll i andra applikationer) bör du diskutera om Tableau Cloud är lämpligt tillsammans med ditt Tableau-kontoteam. Du kanske upptäcker att fördelarna med en helt värdbaserad Tableau Cloud-miljö tillhandahåller den skala och prestanda som du har vant dig vid utan den komplexitet som krävs för att underhålla din befintliga infrastruktur. Eller du kanske upptäcker att det bästa är att du behåller din nuvarande Tableau Server-miljö. Ditt kontoteam kan rekommendera att du anlitar [Tableaus konsulttjänster](https://www.tableau.com/sv-se/resources/teams-organizations/professional-services) för att göra en grundlig utvärdering av din miljö och rekommendera det bästa tillvägagångssättet för att migrera till Tableau Cloud.

### Hur migrerar du från Tableau Server till Tableau Cloud?

Efter att ha utvärderat alla faktorer som vi nämnt har du bestämt dig för att migrera från Tableau Server till Tableau Cloud. Kanon! Men hur migrerar du? I allmänhet finns det två möjliga inriktningar för migrering beroende på Tableau Server-miljöns storlek och komplexitet:

- Migrera själv till Tableau Cloud
- Anlita Tableaus konsulttjänster eller en migreringspartner

#### Migrera själv till Tableau Cloud

Storleken och komplexiteten på din Tableau Server-miljö avgör om det är ett lämpligt alternativ för dig att du migrerar själv. Varje Tableau Server-installation är unik, och du kommer i slutändan att behöva avgöra om det är lämpligt att du migrerar själv. (Ditt Tableau-kontoteam kan hjälpa dig att avgöra detta).

Att migrera själv kan vara lämpligt om:

- Tableau Server inte stöder mer än 100-150 användare
- Du har en enkel struktur för projekt/behörigheter (i allmänhet inte mer än 20-25 projekt/delprojekt och enkla behörigheter med ett litet antal användargrupper)
- Dina datakällor är lättåtkomliga för Tableau Cloud (antingen direkt eller via Tableau Bridge)
- Du underhåller en relativt liten mängd innehåll (i allmänhet inte fler än 50 arbetsböcker, datakällor och andra innehållsobjekt)
- Du inte använder flera webbplatser
- Du har en tillgänglig teknisk resurs som är bekväm med migreringsprocessen

Om detta inte låter som en Tableau Server-driftsättning som passar dig rekommenderar vi att du går vidare till "Anlita Tableaus konsulttjänster eller en migreringspartner".

Eftersom migrering från Tableau Server till Tableau Cloud inte är så enkelt som att skapa en säkerhetskopia av Tableau Server och återställa den till en annan server behöver du förstå migreringsprocessen väl. Det första steget är att bestämma vilket innehåll som ska migreras. En lämplig startpunkt: [identifiera inaktuellt innehåll](https://help.tableau.com/current/server/sv-se/adminview-stale-content.htm). Om du inte använder arbetsböcker eller datakällor behöver du antagligen inte migrera dem.

[Manuell migrering av Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm) är en plan för migrering på egen hand. Detta dokument är särskilt utformat för att vägleda dig steg för steg genom processen och du kommer att vilja läsa det om du funderar på att migrera själv. Då får du direkt veta hur mycket jobb som krävs för att migrera just din Tableau Server-miljö och migreringens omfattning. Den här guiden delar upp migreringsprocessen i en logisk och organiserad process:

- Planera migreringen
- Skapa och konfigurera en Tableau Cloud-plats
- Migrera datakällor och arbetsböcker till Tableau Cloud
- Återskapa uppdateringsscheman för Tableau Cloud
- Konfigurera behörighet och innehållsåtkomst för migrerade användare
- Lägg till återstående användare till Tableau Cloud
- Checklista för migrering av slutanvändare

Av dem som du utser till migreringen kommer de mest lämpade antagligen att vara personer som känner till din befintliga Tableau Server-miljö. Det är kanske en Tableau Server-administratör eller en tredjepartskonsult som du ursprungligen anlitade för att installera och underhålla din Tableau Server-miljö. De bör konsultera guiden för manuell migrering och planera migreringsprocessen i enlighet med riktlinjerna.

#### Anlita Tableaus konsulttjänster eller en migreringspartner

För mer komplexa Tableau Server-miljöer eller om du inte har tillgång till de rätta tekniska resurserna, så rekommenderar vi starkt att du anlitar [Tableaus konsulttjänster](https://www.tableau.com/sv-se/resources/teams-organizations/professional-services) eller en av våra [erfarna partners](https://www.tableau.com/sv-se/solutions/tableau-migration).

Eftersom detta är en engångsinsats som drar nytta av specialiserade kunskaper har de flesta kunder med mer komplexa driftsättningar valt att värdemaximera genom att förlita sig på Tableaus experter och våra betrodda partners. Vår erfarenhet av processen har hjälpt kunderna att migrera tryggt inom en mer tydligt definierad tidsram. Ditt Tableau-kontoteam kan ge dig information om Tableaus konsulttjänster eller hänvisa dig till en betrodd migreringspartner.

## Faktorer som bör övervägas när du flyttar Tableau Server till det offentliga molnet

Tableau Server var ursprungligen tänkt som – och anses ofta vara – en lokal produkt avsedd att installeras i det egna nätverket bakom företagets brandvägg. Men molntjänsterna ger Tableau Server-kunderna ytterligare alternativ. I motsats till SaaS-modellen (Software-as-a-Service) i Tableau Cloud finns IaaS-modellen (Infrastructure-as-a-Service) (eller ofta kallad offentligt moln, där Amazon Web Services är en av pionjärerna). Denna hybridmodell, som ligger mittemellan ett traditionellt lokalt och ett helt värdbaserat SaaS-alternativ, ger dig möjlighet att avlasta lokala hårdvaru- och infrastrukturkrav. Samtidigt behåller du all flexibilitet och anpassningsbarhet som du förväntar dig av en lokal Tableau Server-lösning.

Om du funderar på att migrera din lokala Tableau Server till ett [offentligt moln som stöds](https://help.tableau.com/current/server/sv-se/ts_tableau_server_cloud_overview.htm) ska du läsa detta avsnitt. Besök [Tableau-plattformens arkitektur](https://help.tableau.com/current/blueprint/sv-se/bp_server_architecture.htm) och [Tableau Cloud](https://help.tableau.com/current/online/sv-se/to_get_started.htm) om du är en ny kund precis i början av din Tableau-resa och för närvarande inte kör Tableau Server i din egen miljö när du funderar på var du ska placera din nya Tableau-miljö.

Om du planerar att migrera Tableau Server från en lokal driftsättning till en driftsättning i ett offentligt moln bör du fokusera på följande fem områden:

- Migreringsprocessen
- Arkitektur
- Nätverk
- Dataanslutning
- Tableau-licensiering

Eftersom det är en stor skillnad på överväganden och tjänster beroende på leverantör av det offentliga molnet används ett allmänt språk för att beskriva dessa tjänster och processer. Se dokumentationen från din leverantör om du vill ha information om hur du bäst hanterar dessa tjänster.

Ditt Tableau-kontoteam är redo att hjälpa dig med din migrering. De kan rekommendera att du anlitar [Tableaus konsulttjänster](https://www.tableau.com/sv-se/resources/teams-organizations/professional-services) för att göra en grundlig utvärdering av din miljö och rekommendera den bästa metoden för att migrera till din offentliga molnleverantör.

#### Migreringsprocess

Migrering av innehåll är en relativt standardiserad process. Det finns två huvudvägar. [Den enklaste metoden](https://help.tableau.com/current/server/sv-se/migrate_on-prem_to_cloud.htm) är att säkerhetskopiera din befintliga Tableau Server-miljö, installera Tableau Server på den nya platsen och sedan återställa säkerhetskopian.

Som en del av migreringsprocessen bör du tänka på att [identifiera innehåll som inte längre används aktivt](https://help.tableau.com/current/server/sv-se/adminview-stale-content.htm) på din befintliga server. Sedan kan du manuellt migrera önskat innehåll till den nya miljön. Detta används oftast för mindre driftsättningar med färre tillgångar eller om betydande administrativa ändringar görs samtidigt (som ändringar av identitetsregistret). Om du har skaffat [Tableau Advanced Management](https://help.tableau.com/current/server/sv-se/itm_intro.htm) kan [Content Migration Tool](https://help.tableau.com/current/server/sv-se/cmt-intro.htm) avsevärt påskynda din förmåga att migrera utvalda tillgångar till den nya miljön.

Företag som migrerar sina analysprogram och sin datainfrastruktur till AWS behöver expertis, resurser och en anpassning av affärs- och IT-strategin. Många organisationer kan påskynda sin migrering och tid till värde genom att arbeta med en konsultpartner som validerats av både Tableau och AWS. Mer information om detta specialerbjudande finns i [Modern molnanalys](https://www.tableau.com/sv-se/solutions/Modern-Cloud-Analytics).

#### Arkitektur

Även om du inte längre behöver installera och underhålla fysiska eller virtuella datorer i ditt eget nätverk för att köra Tableau Server, måste du ändå ange och konfigurera [lämpliga resurser i form av virtuella datorer (VM)](https://help.tableau.com/current/blueprint/sv-se/bp_hardware_platform.htm#hardware-requirements) med din specifika molnleverantör. Precis som när du installerade Tableau Server i din egen miljö, bör du fundera på den [initiala dimensioneringen](https://help.tableau.com/current/blueprint/sv-se/bp_hardware_platform.htm#initial-sizing) för din offentliga molnmiljö.

Eftersom offentliga molnmiljöer är helt virtualiserade är en av deras främsta fördelar flexibiliteten att lägga till ytterligare kapacitet efter behov. Du kan till exempel enkelt duplicera din ursprungliga konfiguration för att underlätta skapandet av separata [produktions- och testmiljöer](https://help.tableau.com/current/blueprint/sv-se/bp_hardware_platform.htm#server-environments). Och offentliga molnmiljöer ger den perfekta flexibiliteten för att [skala upp Tableau Server](https://help.tableau.com/current/blueprint/sv-se/bp_hardware_platform.htm#scalability) (utöka processor-, minnes- eller diskkapacitet för en enskild VM) eller skala ut (lägga till ytterligare VM-noder). Du behöver inte längre bekymra dig om krav på maskinvara eller infrastruktur i ditt eget nätverk, utan kan enkelt modifiera befintliga virtuella datorer eller komma i gång med nya, vilket underlättar vid önskade scenarier för [hög tillgänglighet](https://help.tableau.com/current/blueprint/sv-se/bp_hardware_platform.htm#high-availability) och [katastrofåterställning](https://help.tableau.com/current/blueprint/sv-se/bp_hardware_platform.htm#disaster-recovery).

#### Nätverk

Med tanke på att Tableau Server inte längre kommer att finnas bakom företagets brandvägg är det viktigt att tänka på anslutningsmöjligheter både när det gäller åtkomst till datakällor och användaråtkomst. När du planerar måste du hitta en balans mellan både säkerhet och tillgänglighet. Molnleverantörer har en robust uppsättning tjänster som möjliggör säker och flexibel kommunikation, vilket framgår av detta [Amazon Web Services-exempel](https://help.tableau.com/current/guides/enterprise-deployment/sv-se/edg_part3.htm#AWSexampe).

Även om de specifika tjänsterna skiljer sig åt för varje molnleverantör, är dina nätverksöverväganden oförändrade. Nedan följer tre primära kommunikationsvägar som du måste aktivera när du upprättar dina nätverksregler.

1. Tableau Server måste kunna få åtkomst till dina datakällor.
2. Creators måste kunna få åtkomst till både Tableau Server och nödvändiga datakällor (oavsett om dessa finns på en lokal eller värdbaserad lösning).
3. Ditt datacommunity behöver få åtkomst till Tableau Server.

Hur du går tillväga för att uppnå detta varierar beroende på vilken molnleverantör du väljer och vilken nätverksinfrastruktur din organisation har. Oavsett vilket måste du uppfylla alla dessa krav för att lyckas migrera Tableau Server till det offentliga molnet.

#### Dataanslutning

Även om de övergripande frågorna kring nätverk som diskuterats tidigare är viktiga, är anslutningsmöjligheter för data kanske det viktigaste övervägandet du behöver göra redan i ett tidigt skede av din migrationsplanering. Beroende på var de kritiska datakällorna finns kan det antingen vara enkelt att ansluta Tableau Server till det offentliga molnet eller också innebära mer komplexa krav.

Om dina datakällor också flyttas till samma molnleverantör kan det räcka med att ändra namnen eller IP-adresserna på dataanslutningarna till Tableau Server. Datakällorna kan dock fortfarande finnas i det befintliga nätverket, bakom företagets brandvägg. I så fall måste du använda leverantörsspecifika tjänster för att skapa säkra vägar till dina data, låta ditt nätverksteam göra modifieringar i brandväggen för att tillåta Tableau Server-åtkomst eller migrera själva datan till en molnbaserad dataleverantör (som Databricks eller Snowflake).

#### Tableau-licensiering

Oavsett om du väljer att driftsätta Tableau Server lokalt eller i molnet så påverkar det inte licensieringen. Du kan till och med använda samma licensnycklar när du migrerar till den nya miljön.

## Fler resurser

Mer användbar information om migrering av Tableau-driftsättningar till Tableau Cloud hittar du bland dessa resurser:

- [Webbinarium: A Blueprint Approach to Implementing Tableau Cloud with Crowdstrike (En Blueprint-metod för att implementera Tableau Cloud med Crowdstrike)](https://www.tableau.com/sv-se/learn/webinars/blueprint-approach-implementing-tableau-cloud-crowdstrike)
- [Startsida för migrering av Tableau Cloud](https://www.tableau.com/sv-se/solutions/tableau-migration)
- Tekniska avvägningar vid migrering från Tableau Server till Tableau Cloud [Server på Windows](https://help.tableau.com/current/server/sv-se/migrate_server_to_cloud_overview.htm) | [Server på Linux](https://help.tableau.com/v0.0/server-linux/sv-se/migrate_server_to_cloud_overview.htm)
- [Utvärdering av teknisk beredskap inför en migrering till Tableau Cloud](https://exchange.tableau.com/products/921): Detta är en accelerator (en färdig Tableau-arbetsbok) som finns tillgänglig kostnadsfri via Tableau Exchange. Tableau Cloud Migration Readiness Assessment undersöker snabbt hur ni använder Tableau Server (23.1+) för att förstå om det finns några användningsfall som kan behöva anpassas innan ni migrerar till Tableau Cloud. På bara några minuter ger utvärderingen en datadriven metod för att förstå din tekniska beredskap för en Tableau Cloud-migrering.