---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8096d527a616affff3d90ebc12af193eff0366dc5047618146c22d3abcb3c3e5
title: Planera driftsättningen av Bridge
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/to_bridge_scale.md
canonical_url: https://help.tableau.com/current/online/sv-se/to_bridge_scale.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a45a83c4f538b7478c0ee865d2adde6831507dad548f6eabb6c8c486dbe6eeeb
description: Plan and optimize your Tableau Bridge deployment.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Planera driftsättningen av Bridge

Som platsadministratör finns det – vare sig du konfigurerar Tableau Bridge för första gången eller uppgraderar – ett antal rekommendationer, bästa praxis och planeringsuppgifter att följa för att optimera Bridge för organisationen.

En allmän översikt över Bridge finns i [Använda Bridge för att hålla data uppdaterade](https://help.tableau.com/current/online/sv-se/qs_refresh_local_data.htm).

Innan du distribuerar Bridge bör du läsa följande information. Den hjälper dig att som platsadministratör förstå de olika komponenterna i Bridge, hur dessa komponenter fungerar tillsammans och hur de påverkar din driftsättning av Bridge.

### Programvara för Bridge

Bridge är fristående programvara som tillhandahålls utan extra kostnad och är avsedd att användas tillsammans med Tableau Cloud.Bridge är en tunn klient som installeras bakom en brandvägg för att möjliggöra anslutning mellan data i ett privat nätverk och Tableau Cloud.

Installera alltid den senaste versionen av Bridge-klienten från sidan [Nedladdningar](https://www.tableau.com/sv-se/support/releases/bridge) så får du de senaste säkerhets- och funktionsuppdateringarna.Mer information finns i ämnet [Installera Bridge](https://help.tableau.com/current/online/sv-se/to_bridge_install.htm).

I de flesta fall behöver du konfigurera och hantera flera klienter, eller klientpooler, i din organisation.

- Klienter kan endast registreras på en plats i taget.
- Det finns ingen gräns för hur många klienter som kan registreras på en plats.

### Databasdrivrutiner

För att underlätta anslutningen mellan data i privata nätverk och Tableau Cloud kräver Bridge att drivrutiner kommunicerar med vissa databaser.Vissa drivrutiner installeras tillsammans med klienten.Andra drivrutiner måste laddas ner och installeras separat.Mer information finns i avsnittet [Installera Bridge](https://help.tableau.com/current/online/sv-se/to_bridge_install.htm#database-drivers) i avsnittet Installera Bridge.

### Poolningskapacitet

Dataaktualitetsuppgifter, livefrågor och datakällor eller virtuella anslutningar som använder extraktanslutningar som uppdateras med uppdateringsscheman för Bridge distribueras och belastningsutjämnas som standard bland de klienter som finns i en pool.Tableau Cloud skickar varje jobb till någon av de anslutna klienterna i poolen.Du kan inte välja vilken klient som ska köra ett jobb.Klienter som visas som **Frånkopplad** tar inte emot jobb.

| Dataaktualitetsuppgift | Stöd för poolning | Samtidighetskapacitet |
| --- | --- | --- |
| Livefråga | Ja | 16 livefrågor per klient |
| Extraktanslutning – uppdateringsschema för Bridge (publicerade datakällor) | Ja | 10 uppdateringar per klient ([kan konfigureras](https://help.tableau.com/current/online/sv-se/to_sync_change_computer_site.htm#poolcapacity)) |
| Extraktanslutning – äldre Bridge-schema | Nej |  1 uppdatering per klient |

Anmärkning om samtidighet för livefrågor:

- Kapaciteten på 16 livefrågor per klient är en standardinställning, inte en konfigurerbar kundinställning.
- När en klient når den här gränsen hamnar eventuella överskjutande inkommande förfrågningar i kö hos den klienten. Förfrågningarna avvisas inte och de omfördelas eller flyttas inte till någon annan klient.
- Tableau Cloud väljer bland anslutna klienter i poolen utan att ta hänsyn till aktuell klientbelastning.
- En separat begränsning per plats tillämpas samtidigt på din driftsättning.

Bridge är utformat för att kunna skalas upp och skalas ut.Tänk på följande när du konfigurerar din Bridge-driftsättning:

- För en mindre klientpool som körs på maskiner med högre specifikationer kan varje klient skalas upp så att fler schemalagda uppdateringsjobb kan köras parallellt.
- För en större klientpool som körs på maskiner med lägre specifikationer ger varje klient fortfarande hög genomströmning och kapacitet för poolen som helhet, även om varje klient kan köra färre uppdateringsjobb parallellt.

Du hittar mer information om Tableau-platsens kapacitet i [Kapacitet för samtidiga jobb](https://help.tableau.com/current/online/sv-se/to_site_capacity.htm#concurrent-jobs-capacity).

### Dataåtkomst och autentisering

De underliggande data som en datakälla eller virtuell anslutning ansluter till kräver ofta autentisering.Om autentisering krävs kan utgivaren eller ägaren konfigurera hur inloggningsuppgifter för databasen hämtas.

För datakällor

Konfigurationsalternativen för autentisering för datakällor är: Fråga användare eller Inbäddat lösenord.

Om datakällan är inställd på att fråga användare lagras inte inloggningsuppgifterna för databasen tillsammans med anslutningen.Detta innebär att en användare som öppnar datakällan (eller arbetsboken som använder datakällan) måste ange sina egna inloggningsuppgifter för databasen för att få tillgång till data.Om en datakälla är konfigurerad med lösenordet inbäddat sparas inloggningsuppgifterna för databasen tillsammans med anslutningen och används av alla som har åtkomst till datakällan (eller arbetsboken som använder datakällan).Mer information finns i [Ställ in inloggningsuppgifter för åtkomst till dina publicerade data](https://help.tableau.com/current/pro/desktop/sv-se/publishing_sharing_authentication.htm).

**För virtuella anslutningar**

Inloggningsuppgifter för databasen lagras tillsammans med anslutningen till en virtuell anslutning och används av alla som har åtkomst till den virtuella anslutningen.

### Innehållshantering

I de flesta fall äger och hanterar platsadministratören Bridge-klienterna.Innehållsägare hanterar själva datakällorna eller de virtuella anslutningarna när det gäller uppgifter som sträcker sig från publicering till uppdatering av inloggningsuppgifter för databasen och uppdateringsscheman.

### Timeout-gränser

Tableau Cloud (inte Bridge) tillämpar en tidsgräns på 15 minuter.Den här gränsen gäller per begäran för livefrågor och extraktuppdateringar av inbäddade datakällor (EDS), och i den inräknas all väntetid i Bridge-klientens kö.En användarsession kan pågå längre totalt sett eftersom en session kan omfatta flera enskilda förfrågningar.Den här gränsen på 15 minuter gäller inte för extraktuppdateringar för publicerade datakällor (PDS), för dem gäller en standardtidsgräns på 24 timmar (kan konfigureras av klienten).

När tidsgränsen på 15 minuter har uppnåtts:

- Ett tidsgränsfel rapporteras i gränssnittet.
- Tableau Cloud slutar vänta på svaret.Ingenting sker dock för att avbryta eller stoppa frågan som körs på den underliggande databasen.
- Frågan fortsätter att köras i databasen och förbrukar Bridge-klientkapacitet tills den har slutförts.
- När frågan till sist returneras kasseras det sena resultatet.

Mer information finns i [Ändra Bridge-klientinställningar](https://help.tableau.com/current/online/sv-se/to_sync_change_computer_site.htm#timeout).

### Maskinvarurekommendationer

Följande tabell visar riktlinjer för maskinvara för virtuella miljöer som kör Bridge.Dessa riktlinjer baseras på antalet samtidiga uppdateringar som behövs för att varje klient ska kunna köras parallellt.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" rowspan="2">&nbsp;</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" colspan="2" style="text-align: center;">Uppdateringar som körs parallellt per klient</th></tr><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: left;">&lt;=&nbsp;5</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">&lt;=&nbsp;10</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">vCPU</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">8</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">RAM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">16&nbsp;GB</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">32&nbsp;GB</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">NVMe SSD</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">150&nbsp;GB</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">300&nbsp;GB</td></tr></tbody></table>

**Att tänka på när det gäller diskutrymme**

Hur mycket ledigt utrymme som krävs beror på hur stora de dataextrakt (.hyper-filerna) som skapas parallellt på Bridge-klienten är tillsammans.Den här proceduren liknar den som användas för att skapa ett extrakt i Tableau Desktop, där extraktfilen tillfälligt måste sparas på disken.

Planera användningen av diskutrymmet genom att beräkna den maximala storleken på de datakällor som du förväntar dig att behöva uppdatera samtidigt.Se till att systemenheten har minst så mycket ledigt utrymme, plus en buffert, för att rymma de tillfälliga filerna.

För Tableau Bridge för Windows är tillfällig diskanvändning en viktig faktor att räkna med i planeringen.Läs mer i avsnittet nedan, [Planering av diskutrymme för Windows](#disk-windows).

**Virtuella miljöer**

Alla Tableaus produkter fungerar i virtualiserade miljöer när de konfigureras med lämpligt underliggande Windows-operativsystem och minimala maskinvarukrav.

- Amazon EC2
- Citrix-miljöer (icke-strömmande)
- Google Cloud-plattform
- Microsoft Azure
- Microsoft Hyper-V
- Parallella
- VMware

## Linux-driftsättning

Om du vill använda Bridge på Linux måste du skapa en anpassad Docker-avbildning, installera RPM-paketet och sedan köra Bridge inifrån behållaravbildningen.Bridge på Linux-projektet stöds på Red Hat och Amazon Linux.Mer information finns i [Installera Bridge för Linux för behållare](https://help.tableau.com/current/online/sv-se/to_bridge_linux_install.htm).

## **Windows-driftsättning**

Tableau rekommenderar att Bridge-klienten installeras på en dator bakom brandväggen.Kör endast en Bridge-klient per dator och konfigurera den i serviceläge.Kör inte flera klienter på samma dator.Det här gäller även separata inloggningar från flera Windows-användarkonton eller användning av olika Tableau Cloud-konton.Om du gör det blir klienten instabil och tjänster kan avslutas oväntat.

**Obs!** Om flera klienter körs under olika Windows-användarkonton så visas de var och en som en separat klient i listan i Tableau Cloud genom att ett ordningstal läggs till i datornamnet (till exempel MYPC\_1), och båda kan visas som Ansluten.Om du upptäcker det här ska du logga ut och stänga Bridge på alla sekundära användarkonton för att undvika att konflikter uppstår i din driftsättning i **serviceläge**.

- Microsoft Windows 10 eller senare, 64-bitars
- Windows Server 2016, Windows Server 2019, Windows Server 2022
    
    **Obs!** Windows Server 2025 stöds inte än. Mer information finns i produktkunskapsartikeln [Tableau Server är inte kompatibel med Windows Server 2025](https://help.salesforce.com/s/articleView?id=004811287&type=1) (på engelska).
- Processorer måste ha stöd för SSE4.2- och POPCNT-instruktionsuppsättningar.

Se [Krav för Windows-klienten](https://help.tableau.com/current/online/sv-se/to_bridge_client.htm#reqs) för mer information.[Krav för Windows-klienten](https://help.tableau.com/current/online/sv-se/to_bridge_client.htm#reqs)

### Planering av diskutrymme för Windows

Det viktigaste när det gäller planering av diskutrymme inför en driftsättning av Tableau Bridge för Windows är att se till att det finns tillräckligt med ledigt utrymme på systemenheten (vanligtvis C:), oavsett var själva Tableau Bridge-programmet ska installeras:

- Standardbeteende: Till skillnad från Tableau Server, där alla filer flyttas till den valda installationsenheten, använder Tableau Bridge-klienten standardinställningarna från Windows-profilen för den användare som kör den.
- Användningsplats: Det betydande diskutrymme som krävs för extraktuppdateringar förbrukas av de tillfälliga filerna (TEMP/TMP) och mappen Min Tableau Bridge-lagringsplats.
- Systemenhetsberoende: Om inte Windows-administratören uttryckligen har ändrat användarens standardprofilinställningar, så finns TEMP-katalogerna och användarprofilerna på systemenheten (t.ex. C:), även om Bridge-klienten har installerats på en annan enhet (t.ex. D:).

Kontrollera alltid att systemenheten (C:) har tillräckligt med ledigt diskutrymme för att hantera de tillfälliga filer som genereras när extrakt skapas, eftersom den enheten är standardplatsen för TEMP/TMP-mapparna.

### Konton som krävs för Windows

Två typer av konton krävs för en Bridge-driftsättning: ett Windows-tjänstkonto och ett Tableau Cloud\-konto.

**Konto för Windows-tjänster**

Bridge-klienter kan köras i ett av två lägen: program eller tjänst.För att köra klienten i tjänstläge krävs ett Windows-tjänstkonto med behörighet att logga in som användare.I tjänstläget kan klienten köras kontinuerligt utan en dedikerad inloggad användare.Tjänstläge rekommenderas för att stödja 1) datakällor eller virtuella anslutningar med direktanslutningar till data i privata nätverk och 2) belastningsutjämning (poolning) av klienter.Mer information om respektive läge finns i [Om Bridge-klienten](https://help.tableau.com/current/online/sv-se/to_bridge_client.htm).

**Obs!** Vi rekommenderar att högst tio klienter körs under ett enskilt Windows-tjänstkonto.

**Tableau Cloud\-konto**

Tableau Cloud autentiserar klienten baserat på den inloggade användaren och hanterar klienten.Därför krävs ett platsadministratörskonto för Tableau Cloud för att utföra vissa hanteringsuppgifter, som att lägga till eller ta bort en klient från en pool, på både klienten och på Tableau Cloud\-platsen.

En av följande platsroller krävs för att hantera Bridge:

- Platsadministratör – Creator
- Platsadministratör – Explorer

Platsrollerna för icke-administratörer Creator och Explorer kan publicera datakällor, uppdatera data och använda Bridge för att underlätta live- och extraktanslutningar mellan Tableau Cloud och privata nätverksdata.Rollerna Creator eller Explorer och Data Management krävs för att publicera virtuella anslutningar och uppdatera data med Bridge.

#### Schemaläggningskapacitet

Eftersom Bridge-klienter enkelt kan anslutas och kopplas bort kan du utnyttja skript för att schemalägga Bridge-kapacitet (dvs. antalet klientdatorer som körs) i förväg baserat på förväntad arbetsbelastning för dataaktualitet.

Om dina Bridge-klienter till exempel körs på virtuella datorer på AWS kan följande AWS-resurser hjälpa dig att komma igång med schemaläggningen: 

- [AWS-instansschemaläggare](https://docs.aws.amazon.com/solutions/latest/instance-scheduler/welcome.html)
- [Hur stoppar och startar jag mina instanser med hjälp av AWS-instansschemaläggaren?](https://aws.amazon.com/premiumsupport/knowledge-center/stop-start-instance-scheduler/)
- [Hur stannar jag och startar Amazon EC2-instanser med jämna mellanrum med hjälp av Lambda?](https://aws.amazon.com/premiumsupport/knowledge-center/start-stop-lambda-cloudwatch/)

### Ny Bridge-driftsättning på Windows

Följ de här stegen för att driftsätta Bridge:

1. Logga in med ditt Windows-tjänstkonto för varje dator och installera den senaste klienten.
2. Efter installationen loggar du in på klienten med dina inloggningsuppgifter som platsadministratör för Tableau Cloud för att säkerställa att klienten [körs i tjänstläge](https://help.tableau.com/current/online/sv-se/to_bridge_client.htm) (aktiverat som standard).
3. Öppna en webbläsare, logga in på Tableau Cloud med dina inloggningsuppgifter som platsadministratör och gå till sidan med Bridge-inställningar för att säkerställa att:
    
    1. [Installerade klienter är korrekt länkade till platsen.](https://help.tableau.com/current/online/sv-se/to_enable_bridge_live_connections.htm#step-1-ensure-clients-can-connect-to-the-site)
    2. [Klienterna ingår i klientpoolen.](https://help.tableau.com/current/online/sv-se/to_enable_bridge_live_connections.htm#step-2-enable-pooling)
4. [Övervaka](https://help.tableau.com/current/online/sv-se/to_enable_bridge_live_connections.htm#monitor-data-freshness-tasks) livefrågorna i Bridge med hjälp av administratörsvyn Bridge-anslutna datakällor och uppdateringsjobb från sidan Jobb i Tableau Cloud.

## Uppgradera en befintlig Bridge-driftsättning

Precis som i tidigare versioner är företagsförbättringarna i den här versionen utformade för att komplettera en befintlig Bridge-driftsättning.Som i andra driftsättningar rekommenderar vi att stegen nedan följs.

**Obs!** 

- Platser med standardpooler kan inte konfigureras för att komma åt ett specifikt privat nätverk.För att minska omfattningen av den här poolens åtkomst och aktivera mer avancerade schemaläggningsfunktioner rekommenderar vi att du skapar nya pooler och mappar dem till specifika domäner.Mer information finns i [Steg 2: Konfigurera en pool](https://help.tableau.com/current/online/sv-se/to_enable_bridge_live_connections.htm#step2).
- Eftersom Bridge-pooler mappas till och uppdaterar data från specifika domäner rekommenderar vi starkt att extraktdatakällor som innehåller anslutningar till flera domäner uppdateras på ett av följande sätt:
    
    - Konsolidera platserna för underliggande data så att anslutningarna finns i samma domän
    - Ändra anslutningstypen för varje anslutning för att använda livefrågor
    - Konvertera varje anslutning till en datakälla
    - Konfigurera routningsregler med projektomfattning för att dirigera trafik mellan olika domäner.Mer information finns i [Hantera routningsregler.](https://help.tableau.com/current/online/sv-se/routing_rules.htm)
- Uppdateringarna misslyckas när du 1) använder Tableau Desktop på en Mac, 2) publicerar en filbaserad datakälla från en Windows-nätverksfilresurs och 3) konfigurerar ett uppdateringsschema för Bridge. Om den här filbaserade datakällan är en verksamhetskritisk resurs för organisationen kan det vara en god idé att konfigurera ett äldre Bridge-schema i stället. Mer information finns i [Konfigurera ett äldre Bridge-schema](https://help.tableau.com/current/online/sv-se/to_sync_schedule.htm#Set).
- Befintliga datakällor, inklusive alla filbaserade datakällor som redan har konfigurerats med äldre Bridge-scheman och kopplats till specifika klienter, fortsätter att köras som förväntat. **Viktigt:** Stöd för äldre Bridge-scheman tas bort i version 2025.2. För att garantera en smidig övergång rekommenderar vi att du använder uppdateringsscheman för Bridge. Mer information finns i [Migrera från äldre Bridge-scheman till uppdateringsscheman för Bridge](https://help.tableau.com/current/online/sv-se/to_sync_schedule.htm#migrate).

### Uppgraderingssteg

1. Lägg till nya klienter.
2. Skapa nya pooler, mappa domäner till en pool och tilldela versionsklienter till pooler.
    
    Följ de procedurer som beskrivs i [Steg 2: Konfigurera en pool](https://help.tableau.com/current/online/sv-se/to_enable_bridge_live_connections.htm#step2), [Steg 3: Konfigurera routningsregler för dina pooler](https://help.tableau.com/current/online/sv-se/to_enable_bridge_live_connections.htm#step3) samt [Steg 4: Lägg till klienter i en pool](https://help.tableau.com/current/online/sv-se/to_enable_bridge_live_connections.htm#step4).
3. Om du har äldre Bridge-scheman ber du datakällornas ägare att konvertera de äldre schemana.Du kan läsa mer i [Migrera från äldre Bridge-scheman till uppdateringsscheman för Bridge](https://help.tableau.com/current/online/sv-se/to_sync_schedule.htm#migrate-from-bridge-legacy-to-online-schedules).
    
    > [!IMPORTANT]
    > 
    > **Viktigt:** Vi rekommenderar att datakällornas ägare påbörjar processen genom att konvertera uppdateringsscheman för de extraktdatakällor som är minst viktiga för den dagliga verksamheten.Anledningen till detta är att konvertering av äldre Bridge till uppdateringsscheman för Bridge omedelbart raderar befintliga uppdateringsscheman.
4. Uppgradera befintliga klienter.Mer information finns i [Installera Bridge](https://help.tableau.com/current/online/sv-se/to_bridge_install.htm#upgrade).
5. Lägg till befintliga klienter i en pool.

Efter uppgraderingen kontrollerar du att de uppgraderade klienterna körs som en Windows-tjänst. Lägg sedan till dessa klienter i poolen.Mer information finns i [Steg 4: Lägg till klienter i en pool](https://help.tableau.com/current/online/sv-se/to_enable_bridge_live_connections.htm#step4).

## Andra artiklar i det här avsnittet