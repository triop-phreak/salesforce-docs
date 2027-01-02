---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 71e04bc8d9156438fffed57f4cbfd202cb91aad13ee4d8d05e6c0930e0596249
title: Hantera pooler
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/to_bridge_manage.md
canonical_url: https://help.tableau.com/current/online/sv-se/to_bridge_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: be21f33d12d746a05525b34f8b9f1f43d5f0e96111af15a04442e99e92eb7a60
description: Manage and monitor pooled Tableau Bridge clients.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Hantera pooler

Det finns några olika sätt att hantera grupperade Bridge-klienter på.

## Övervaka uppgifter gällande dataaktualitet

Du kan övervaka klientaktivitet med en kombination av sidan Jobb och inbyggda administratörsvyer.

### Live-frågor

För att övervaka live-frågor kan du använda administratörsvyn [Trafik till Bridge-anslutna datakällor](https://help.tableau.com/current/online/sv-se/adminview_bridge_datasources.htm).

### Uppdateringsjobb

För att övervaka uppdateringsjobb kan du använda följande resurser:

- Sidan **Jobb**: På sidan Jobb kan du se slutförda, pågående, väntande, avbrutna och pausade Bridge-uppdateringsjobb som använder uppdateringsscheman för Bridge.Mer information finns i [Om Bridge-uppdateringsjobb](https://help.tableau.com/current/online/sv-se/server_backgrounder_job_management.htm#bridge).
- Administratörsvyn **Bakgrundsaktiviteter för icke-extrakt**: När du filtrerar efter Uppdatera extrakt via Bridge visar Bridge-uppdateringsjobb som använder uppdateringsscheman i den här administratörsvyn.Mer information finns i [Bakgrundsaktiviteter för icke-extrakt](https://help.tableau.com/current/online/sv-se/adminview_backgrnd_nonextract.htm).
- Administratörsvyn **Bridge-extrakt**: I den här administratörsvyn visas Bridge-uppdateringsjobb som använder både uppdateringsscheman för Bridge och äldre Bridge-scheman.Mer information om vyn finns i [Bridge-extrakt](https://help.tableau.com/current/online/sv-se/adminview_bridge_extract.htm).
- **Skapa en datakälla eller vy med hjälp av klientloggar**: Med hjälp av JSON-loggfiler som genererats av en klient kan du skapa dina egna datakällor och vyer för att övervaka uppdateringsjobb.Mer information finns i avsnittet [Uppdateringsjobb per klient](#json) nedan.

### Scenarier med flera anslutningar

När det gäller extraktuppdateringar som ansluter till inbäddade datakällor via Bridge kan du ansluta till fler än en Bridge-klient, vilket innebär att data från flera källor kan kombineras och användas som om de vore en enda källa.Detta beteende skiljer sig från publicerade datakällor.

När det finns flera anslutna publicerade datakällor måste dessa tilldelas en och samma Bridge-klient.Poolmappningar med motstridiga anslutningar stöds inte.

**Scenario 1**

Datakälla 1: Inbäddad datakälla för Snowflake med direkt anslutning till en datakälla via Tableau Cloud.

Datakälla 2: Publicerad datakälla för Snowflake med föreningsanslutning till lokala databaser.

**Poolmappning**

- För de inbäddade datakällorna lägger du inte till Snowflake i godkännandelistan över privata nätverk.Redigera anslutningstypen på fliken Anslutningar och ange nätverkstypen som Tableau Cloud.

**Obs!** Du behöver inte använda Bridge om datakällan kan komma åt Tableau Cloud direkt.

- För publicerade Snowflake-datakällor med föreningsanslutningar till lokala databaser lägger du till anslutningen i godkännandelistan över privata nätverk, redigerar anslutningstypen på fliken Anslutningar och anger nätverkstypen som Privat nätverk.

**Scenario 2: _Stöds inte_**

- Publicerad datakälla med två anslutningar: Anslutning ett har tilldelats pool1 och anslutning två har tilldelats pool 2.

En delad publicerad datakälla dirigeras endast av sitt eget projekt.Därför kan olika arbetsböcker i olika projekt som ansluter till den inte dirigeras till olika pooler.Om du vill uppnå separat dirigering mellan olika pooler kan du publicera en kopia av datakällan direkt i varje arbetsboks projekt.Mer information finns i avsnittet ”Påverkan på delade datakällor” i [Hantera routningsregler](https://help.tableau.com/current/online/sv-se/routing_rules.htm).

### Uppdateringsjobb per klient

Som ett alternativ till att övervaka uppdateringsjobb med de ovanstående administratörsvyerna kan du skapa dina egna datakällor och vyer för att övervaka uppdateringar som utförs av en Bridge-klient.Det kan du göra genom att använda Tableau Desktop till att ansluta till en klients JSON-loggfiler på datorn som klienten körs på.

**Obs!** En klients JSON-loggfiler innehåller inte uppdateringar av virtuella anslutningar.

JSON-loggfilerna består av objekt, ”k” och ”v”.Objekten ”k” innehåller uppdateringsjobb och objekten ”v” innehåller uppdateringsinformation.Uppdateringarna och informationen inkluderar följande:

- Schematyp – uppdateringsschema för Bridge eller äldre Bridge-schema
- Datakällans typ och namn
- Uppdateringens start- och sluttid, varaktighet, uppladdningstid och publiceringstid
- Fel

#### LiveQueryMetrics

Bridge-klienter registrerar aktivitet för livefrågor i separata `LiveQueryMetrics`\-loggfiler:

- Varje post i loggen motsvarar en enskild begäran om livefrågor och extraktuppdateringar för inbäddade datakällor (EDS).
- Extraktuppdateringar för publicerade datakällor (PDS) visas inte här. De registreras uteslutande i `ExtractRefreshMetrics`, och fälten i de här två loggtyperna mappas inte en-till-en.
- Varaktigheten innefattar den tid då begäran stod i Bridge-klientens lokala kö.
- `ProcessingTime` mäter endast den aktiva körningstiden efter att begäran lämnat kön och körs.
- Fältet `Timed-out` ställs aldrig till sant.
- Identifierare för användare och plats utelämnas från dessa loggfiler.

#### Steg 1: Innan du börjar

Om du vill skapa en vy från data i en loggfil kan du gå vidare till **Steg 2**.

Om data för klienten finns i flera loggfiler måste du förena filerna.Du kan skapa ett skript för att förena loggfilerna lokalt eller använda Tableau Desktop till att utföra föreningen enligt beskrivningen i proceduren nedan.

**Obs!**

- Proceduren som beskrivs nedan utgår ifrån att du kör Tableau Desktop på samma dator som klienten.
- Om du arbetar med flera loggfiler från olika klienter i en pool kan du, utöver föreningen av flera loggfiler från en klient, förena loggfilerna från flera olika klienter för att övervaka uppdateringar i en pool.
- Det finns för närvarande inte stöd för anslutning till JSON-filer direkt från webbredigering i Tableau Cloud.Mer information finns i [Creators: Ansluta till data på webben](https://help.tableau.com/current/pro/desktop/sv-se/creator_connect.htm#open-the-connect-to-data-page).

#### Steg 2: Anslut till JSON-loggar

Om du vill skapa en datakälla och vy ansluter du till en klients loggfiler med Tableau Desktop.

1. Starta Tableau Desktop och välj JSON-fil under Anslut.Gör följande:
    
    1. I dialogrutan Välj schemanivåer väljer du den högsta schemanivån för att inkludera information om ”k”-objekt och välj schemanivån ”v” för att inkludera information om ”v”-objekt. Klicka sedan på OK.
    2. Gå till den loggfil du vill ansluta till (till exempel C:\\Användare\\jsmith\\Dokument\\Min Tableau Bridge-lagringsplats\\Logs). Markera filen och klicka på Öppna.
2. (Valfritt) På sidan Datakälla högerklickar du på loggfilerna och klickar på Konvertera till förening för att skapa en förening.Gör följande:
    
    1. Välj fliken Jokertecken (automatisk).
    2. Bredvid Sök i bekräftar du att sökvägen visar klientens loggmapp.
    3. Under Matchande mönster går du till ExtractRefreshMetrics\_\* och klickar på OK.
3. Välj bladflik för att starta analysen och skapa vyn.
4. När du är klar publicerar du datakällan och vyn till Tableau Cloud separat.Du kan säkerställa att datakällan hålls uppdaterad genom att konfigurera ett Bridge-schema (äldre) för datakällan efter publicering.

Tänk på att de datakällor och vyer du skapar kan ändras utan förvarning, då nya loggfiler kan genereras och äldre loggfiler kan tas bort nr vissa loggspecifika gränser uppnås.Mer information om dessa gränser och hur du justerar dem finns i [Ändra Bridge-klientinställningar](https://help.tableau.com/current/online/sv-se/to_sync_change_computer_site.htm).

## Hantera pooler och klienter

Under avsnittet Gruppering ser du upp till fem tabeller med grupperings- och klientinformation i Bridge.

**Om pooler**

Den första tabellen består av klienter som har registrerats på den plats som organiserats av de pooler som klienterna är tilldelade.

![Dialogrutan Poolning med alternativ för att lägga till en ny pool och en tabell med poolnamn, klienter i poolen, aktiva klienter och poolstatus.](/tableau/current/sv-se/online/sv-se/Img/bridge_pools_extended.png)

I den andra tabellen, Otilldelade klienter, visas klienter som inte har tilldelats någon pool.I de flesta fall måste dessa klienter tilldelas en pool innan de kan belastningsutjämna live-frågor och extraktuppdateringar.I andra fall kan det hända att klienter i den här tabellen är dedikerade till uppdatering av datakällor med Bridge-scheman (äldre).

![En tabell som visar icke-tilldelade klienter, inklusive datornamn, ägare, version, anslutningsstatus och senaste anslutningsdatum.](/tableau/current/sv-se/online/sv-se/Img/bridge_pools_unassigned.png)

I den tredje tabellen, Standardpool, visas klienter i standardpoolen.Klienter som konfigurerades till att använda gruppering före Bridge 2021.4 inkluderas som standard i den här poolen.Eftersom standardpoolens domän inte kan konfigureras till att använda ett specifikt privat nätverk rekommenderar vi att du minskar åtkomstomfattningen genom att skapa nya pooler och mappa dem till specifika domäner.

![Tabellen Standardpool, som visar datornamn, ägare, versioner, anslutningsstatus och senaste anslutningstid.](/tableau/current/sv-se/online/sv-se/Img/bridge_pools_default.png)

De klienter du ser i de första tre tabellerna ger dig följande information:

- Klientnamn, även kallat datornamn, är namnet på den dator som klienten är installerad och körs på.
- Ägarnamn, som i de flesta fall är en platsadministratör.Detta är den användare som har autentiserats för (loggat in på) Tableau Cloud från klienten.
- Poolstatus gäller endast den första poolen och kan indikera 1) om det finns tilldelade klienter i poolen, 2) om klienter är anslutna och tillgängliga för hantering av dataaktualitet eller 3) om poolen är offline eftersom alla klienter i poolen är frånkopplade.
- Klientversion:
    
    - En varningsikon (![En gul fyrkant med ett utropstecken.](/tableau/current/sv-se/online/sv-se/Img/bridge_settings_version_warning.png)) visas i den här kolumnen när klienten inte använder den senaste versionen av Bridge.Även om det inte är ett krav så rekommenderar vi starkt att du uppgraderar och drar nytta av de senaste uppdateringarna av säkerhet och funktioner.Du laddar ner den senaste versionen av Bridge genom att gå till sidan [Nedladdningar](https://www.tableau.com/sv-se/support/releases/bridge) på Tableaus webbplats.
        
        **Obs!** Varningsikonen visas endast när det finns en nyare klient tillgänglig för hämtning.Varningsikonen är inte en indikation på att det finns problem med klienten eller berörda Bridge-datakällor eller virtuella anslutningar.
- Anslutningsstatus – mer information finns i [Anslutningsstatus för klient](#status) nedan.
- Senast ansluten – visar dag och tidpunkt då Tableau Cloud senaste kunde nå klienten.

#### Om routningsregler

Routningsregler styr vilken pool som hanterar livefrågor och extraktuppdateringar för en domän, och eventuellt även för ett eller flera projekt.Routningsregler ersätter godkännandelistan för privata nätverk.De befintliga posterna i godkännandelistan konverterades till regler av typen Allow som pekar till samma pooler.Du kan hantera dem i platsens **Inställningar** > **Routningsregler**.

#### Hantera routningsregler med pooler

**Regeltyper:**

- En regel av typen Allow skickar matchande trafik till en vald pool.
- En blockeringsregel förhindrar att Bridge dirigerar matchande trafik alls.En blockeringsregel tilldelas ingen pool och gäller över hela platsen (du kan inte blockera en domän endast för specifika projekt).

**Regeldefinition och unikhet:**

- Varje regel består av en domän (eller IP-adress) plus en valfri uppsättning projekt, inklusive kapslade underprojekt.Om du lämnar projektdelen tom så matchar regeln alla projekt på hela platsen.
- Varje kombination av domän och projekt måste vara unik.Unikheten gör att olika pooler kan ta samma domän för olika projekt.
- Det går inte att spara en dubblettregel, och en varningsikon visas i gränssnittet tills regeln får en unik kombination.

**Förutsättningar för poolen:**

- Innan du lägger till en regel av typen Allow kontrollerar du att det finns minst en namngiven pool.Standardpoolen förblir tillgänglig av bakåtkompatibilitetsskäl, men det rekommenderade tillvägagångssättet är att använda namngivna pooler.

**Visa och ordna:**

- Använd listrutan **Visa efter** för att gruppera reglerna efter routningsregler, domäner, pooler eller regeltyp.
- En varning i kolumnen **Status** anger att konfigurationsproblem föreligger (till exempel om det finns en hänvisning till ett projekt som har tagits bort).Lös problemet genom att redigera regeln.

**Utvärderingens omfattning:**

- Med projektbaserad routning utvärderas projektet som innehåller den publicerade datakällan eller virtuella anslutningen som får frågan, inte arbetsboken eller flödet som får åtkomst till den.
- Webbredigerat innehåll matchas endast per domän.

Steg och detaljer finns i [Hantera routningsregler](https://help.tableau.com/current/online/sv-se/routing_rules.htm).

## Anslutningsstatus för klient

När klienter anges indikerar de färgade rutorna och statusetiketterna klientens _tillgänglighet_ för att stödja dataaktualitet.

- Grön eller ”Ansluten”: En grönfärgad eller Ansluten status indikerar att klienten är ansluten och _tillgänglig_ för att stödja live-frågor och extraktuppdateringar.
- Röd eller ”Frånkopplad”: En rödfärgad eller Frånkopplad status kan indikera ett tillstånd som tillfälligt har placerat klienten i ett frånkopplat läge.Det vanligaste scenariot är att klienten inte körs eller inte kunde upprätta någon kommunkation med Tableau Cloud.Du kan hovra över statusen för att se ett verktygstips som beskriver tillståndet.
    
    **Obs!** När klienten är i frånkopplat läge kan det hända att live-frågor störs.I sådant fall kan det hända att vyer som är beroende av datakällor eller virtuella anslutningar med live-frågor inte visas som de ska förrän problemet åtgärdas.

De tillstånd som beskrivs ovan återspeglar och motsvarar den status du ser i klienten.

![Ett Tableau Bridge-fönster som visar anslutningsstatusen ”Ansluten”, med alternativen ”Batters (TestV1)” och ”Mariners Only (Batters—TestV1)”.](/tableau/current/sv-se/online/sv-se/Img/bridge_client_status.png)

### Hälsokontroller och statusrapportering

- **Statusrapporter**: nyare Bridge-klienter skickar en statusuppdatering var femte sekund, som cachelagras i fem sekunder av Tableau Cloud.
- **Tidsgräns för hälsokontroll**: om cacheminnet löper ut utan en ny uppdatering utlöser Cloud en kontroll med en tidsgräns på 4 sekunder.Om klienten inte svarar i tid markeras den som Frånkopplad i molnet.Inget av värdena kan konfigureras.
- **WebSocket keep-alive**: WebSocket-pingen på 20 sekunder håller bara anslutningen öppen.Den fungerar inte som en hälsokontroll.

#### Beteende hos frånkopplade klienter

- **Poolmedlemskap**: frånkopplade klienter stannar i sin pool men tar inte emot några nya begäranden.
- **Automatisk återställning**: klienter återgår automatiskt när de återansluter, rapporterar status eller svarar på en statuskontroll.
- **Fördröjningar vid överföring av stora resultat**: statussvar kan bli fördröjda när en klient skickar stora resultat (som strömmar över en enda anslutning i en serie separata förfrågningar om 8 MB), vilket leder till att statusen Frånkopplad utlöses tillfälligt.

#### Förnya anslutningen

- **Regelbunden förnyelse**: Bridge förnyar sin WebSocket-anslutning med regelbundet.
- **Smidig övergång**: den gamla anslutningen markeras som frånkopplad (inte själva klienten).Den gamla anslutningen fortsätter att bearbeta pågående förfrågningar i upp till två timmar, medan den nya anslutningen börjar ta emot nya förfrågningar omedelbart.