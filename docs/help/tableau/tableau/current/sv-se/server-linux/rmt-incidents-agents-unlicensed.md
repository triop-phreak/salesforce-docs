---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4f98ae25b128c57c25fcd2f901baa4a19f90137a9deeaba72a74b5d583374d86
title: Agentincidenter
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/rmt-incidents-agents-unlicensed.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/rmt-incidents-agents-unlicensed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0b01619109ee354bc74df6aaf65cafea0b1cbfc2d4e5d4865c458b10b087d876
description: Understand and resolve RMT agent incidents such as unlicensed agents.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Agentincidenter

[Olicensierade agenter](#Agents) (kritisk)

[Inkompatibel agentversion](#Incompat) kritisk)

[Fel vid rotation av inloggningsuppgifter för agentmeddelandekö](#MQCredFail) (kritisk)

[Agent avstängd](#Agent) (varning)

I ett försök att verkställa våra företagsvärderingar om jämlikhet har vi ändrat icke-inkluderande terminologi där det är möjligt. Vi behåller den befintliga terminologin eftersom ändrade villkor på vissa platser kan orsaka en brytande förändring. Därför kan du fortsätta att se villkoren i CLI-kommandon och -alternativ, installationsmappar, konfigurationsfiler och andra instanser. Mer information finns i [Om Tableau-hjälpen](https://help.tableau.com/current/tableau/sv-se/about-tableau-help.htm).

## Olicensierade agenter

Incidenter med _olicensierade agenter_ loggas som kritiska när vi märker att din Tableau Server inte har korrekt licens för att använda Tableau Resource Monitoring Tool.

För att övervaka en Tableau-server med hjälp av Resource Monitoring Tool måste din Tableau Server vara licensierad med Tableau Advanced Management.

Agenter kommer inte längre att samla in data i olicensierat tillstånd och skicka till RMT-servern. Du kan dock fortsätta att se de data som tidigare samlats in när miljön var korrekt licensierad.

Licensiera Tableau Server med Advanced Management för att lösa det här problemet. Läs mer i [Om Tableau Advanced Management på Tableau Server](https://help.tableau.com/current/server-linux/sv-se/itm_intro.htm).

**Obs!** Det kan ta upp till en timme efter att du har lagt till en giltig licens i Tableau Server innan incidenten rensas.

Det finns andra möjliga orsaker som kan orsaka en **Agents Unlicensed**\-incident:

- Inloggningsuppgifterna för Tableau Server API kanske inte stämmer. Kontrollera på sidan för miljökonfiguration att användarnamn och lösenord stämmer och att kontot som används har rollen Serveradministratör på Tableau Server.
- Det går inte att ansluta till Tableau Server REST API. Kontrollera att REST API är aktiverat på Tableau Server och att Tableau Server körs.
    
    För att lösa problemet med REST-API-anslutning väljer du **Environments**i **Admin**\-menyn, klickar på **Edit Environment** för den miljö du vill ändra och på fliken **Environment Details**. Sedan klickar du på knappen **Test Connection** i avsnittet **Tableau Server REST API** till höger på sidan.
- RMT-servern kunde inte ansluta till Tableau-servern, troligen på grund av problem med en nätverksanslutning eller liknande.

## Inkompatibel agentversion

Incidenter med inkompatibla agenter loggas som kritiska när en eller flera agenter i miljön finns på en version som inte är kompatibel med RMT-serverversionen.

För att lösa problemet måste du se till att agenten använder en version som är kompatibel med den aktuella RMT-serverversionen.

Använd något av följande för att lösa problemet:

- Vi rekommenderar att använda samma version för RMT-servern och alla agenter.

- Om agenten finns på en version som är tidigare än den lägsta kompatibla versionen måste du uppgradera agenten till minst den lägsta kompatibla versionen som anges i incidentrapporten.
- Om agenten finns på en version som är senare än RMT-serverversionen rekommenderar vi att du även uppgraderar RMT-servern till samma senare version. Du kan behöva uppgradera andra agenter beroende på vilken version de för närvarande finns på.

### Uppgradera agenter:

Gör så här för att uppgradera agenten:

- 1. Kopiera Agent-paketet till datorerna där du installerade Agenter. Agenter installeras på Tableau Server-noder som du övervakar. Agenten ska finnas på samma version av RMT-servern eller använda en version som är kompatibel med versionen av RMT-servern. Händelseinformationen anger lägsta kompatibla versionsnummer.
    2. Stoppa Resource Monitoring Tool\-agenttjänsten på alla Tableau Server-noder med följande kommando:
        
        `rmtadmin stop --agent`
    3. Uppgradera alla agenter genom att köra följande kommando:
        
        **För RHEL-liknande distributioner som inkluderar CentOS:**
        
        `sudo yum install <pathtoagentinstaller>/<tabrmt-agent-setup-<version>-x86_64.rpm>`
        
        `sudo /opt/tableau/tabrmt/agent/install-scripts/upgrade-rmt-agent --accepteula`
        
        **För distribution med Ubuntu och Debian:**
        
        Om du uppgraderar från 2020.4 till 2020.4.1 eller senare:
        
        `touch /tmp/tabrmt-agent-upgrading.txt && sudo apt install <tabrmt-agent-setup-<version>-amd_64.deb>`
        
        `sudo /opt/tableau/tabrmt/agent/install-scripts/upgrade-rmt-agent --accepteula`
        
        > [!IMPORTANT]
        > 
        > **Obs!** Pekkommandot krävs endast vid uppgradering från 2020.4. Om du inte kör pekkommandot innan du installerar paketet kommer den befintliga versionen av Resource Monitoring Tool att avinstalleras innan uppgradering sker.
        
        Om du uppgraderar från 2020.4.1 till 2020.4.2 eller senare:
        
        `sudo apt install <pathtoagentinstaller>/<tabrmt-agent-setup-<version>-amd_64.deb>`
        
        `sudo /opt/tableau/tabrmt/agent/install-scripts/upgrade-rmt-agent --accepteula`
    4. Bekräfta att Agent körs och har uppgraderats. Du kan visa registreringsstatus för Agent genom att navigera till **Admin** -> **Miljöer** -> **Redigera miljö** -> fliken **servrar** för att se en fullständig lista över Tableau Server-noder och status för Agent.

### Uppgradera RMT-servern

Uppgradera RMT-servern om en eller flera agenter finns på en senare version.

Gör följande för att uppgradera RMT-servern:

1. Kopiera den nya versionen av RMT-serverpaketet till den dator som RMT-servern är installerad på.
2. Stoppa Resource Monitoring Tool på RMT Server med följande kommando:
    
    `rmtadmin stop --master`
3. Stoppa Resource Monitoring Tool\-agenterna på alla Tableau Server-noder med följande kommando:
    
    `rmtadmin stop --agent`
4. När tjänsterna har stoppats är det god praxis att kontrollera om det finns några Resource Monitoring Tool\-processer som fortfarande körs efter att tjänsterna har stoppats: alla processer med tabrmt-agent eller tabrmt-master. Detta inkluderar inte PostgreSQL eller RabbitMQ. Du kan kontrollera statusen genom att använda följande kommando:
    
    `rmtadmin status`
5. Kör uppgraderingskommandon på RMT Server. Detta uppgraderar den befintliga versionen till den nya versionen:
    
    För RHEL-liknande distributioner som inkluderar CentOS:
    
    `sudo yum install <pathtomasterserverinstaller>/<tabrmt-master-setup-<version>-x86_64.rpm>`
    
    `sudo /opt/tableau/tabrmt/master/install-scripts/upgrade-rmt-master --accepteula`
    
    För distribution med Ubuntu och Debian:
    
    Om du uppgraderar från 2020.4 till 2020.4.1 eller senare:
    
    `touch /tmp/tabrmt-master-upgrading.txt && sudo apt install <tabrmt-master-setup-<version>-amd_64.deb>`
    
    `sudo /opt/tableau/tabrmt/master/install-scripts/upgrade-rmt-master --accepteula`
    
    > [!IMPORTANT]
    > 
    > **Obs!** Pekkommandot krävs endast vid uppgradering från 2020.4. Om du inte kör pekkommandot innan du installerar paketet kommer den befintliga versionen av Resource Monitoring Tool att avinstalleras innan uppgradering sker.
    
    Om du uppgraderar från 2020.4.1 till 2020.4.2 eller senare:
    
    `sudo apt install <pathtomasterserverinstaller>/<tabrmt-master-setup-<version>-amd_64.deb>`
    
    `sudo /opt/tableau/tabrmt/master/install-scripts/upgrade-rmt-master --accepteula`
6. Bekräfta att Agent och RMT Server körs. Starta Agent och RMT Server om de inte startas om automatiskt när uppgraderingen är klar.

## Fel vid rotation av inloggningsuppgifter för agentmeddelandekö

Från och med version 2021.3 måste inloggningsuppgifterna för anslutningar mellan agenten och Rabbit MQ vara unika för den agenten, som bästa säkerhetspraxis. De unika inloggningsuppgifterna skapas under en ny installation eller uppdateras vid uppgradering till 2021.3.

Vid uppgradering kan processen för uppdatering av inloggningsuppgifter misslyckas om det finns nätverksproblem, vilket genererar en rapport om en kritisk incident. Detta avbryter dock inte uppgraderingsprocessen, som fortsätter. När uppgraderingen är klar försöker Resource Monitoring Tool att skapa de unika inloggningsuppgifterna igen varje dag. En rapport om en kritisk incident skapas för det initiala felet och varje efterföljande misslyckat försök. Under denna tid fortsätter agenten att arbeta med de tidigare inloggningsuppgifterna tills nya inloggningsuppgifter har skapats.

Problemet kan lösa sig självt, men gör följande om det kvarstår:

- Kontrollera att agenterna kan ansluta till RMT-servern.
- Kontrollera om det finns brandväggsproblem mellan agenten och RMT-servern.

## Agent avstängd

Incidenter med avstängda agenter loggas som varningar när Tableau Resource Monitoring Tool inte kan kommunicera med agenterna på Tableau Server.

Gör så här för att felsöka problemet:

1. Kontrollera att maskinvaran som är värd för agenterna körs och är tillgänglig för kommunikation med RMT-servern.
2. Kontrollera att agenttjänsten är korrekt registrerad och körs. Du kan visa registreringsstatus för Agent genom att navigera till **Admin** -> **Miljöer** -> **Redigera miljö** -> fliken **servrar** för att se en fullständig lista över Tableau Server-noder och status för Agent.

### Tider för agentavsökning och skapande av incidenter

- Agenten skickar ett _pulsslagsmeddelande_ till Resource Monitoring Tool\-servern var femte minut.
- Resource Monitoring Tool\-servern kontrollerar om det senaste _pulsslagsmeddelandet_ från agenten är mindre än 15 minuter gammalt.
    
    - Om det senaste _pulsslagsmeddelandet_ som mottagits från agenten är mindre än 15 minuter gammalt bedöms agenten vara online och ingen incident skapas. Eventuella befintliga **Agent avstängd**\-incidenter rensas.
    - Om det senaste _pulsslagsmeddelandet_ som tagits emot från agenten är mer än 15 minuter gammalt bedöms det som det första misslyckade försöket. Därefter görs ytterligare två kontroller, en i minuten. Om det fortfarande inte finns något pulsslagsmeddelande efter tre försök (första försöket och två försök till) skapas en **Agent avstängd**\-incident.
    
    **Obs!** Baserat på avsökningsintervallet som beskrivs ovan tar det cirka 17 (15+1+1) minuter för en **Agent avstängd**\-incident att skapas efter att agenten har gått offline.

## Vem kan göra detta?

Resource Monitoring Tool Administratör eller Resource Monitoring Tool\-användare med rollen **Server/Miljöhantering**.