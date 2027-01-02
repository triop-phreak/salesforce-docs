---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c7b46d6c8f726bec546799526f4678d64fdbd91bcc8d4780576c5ab266f837a
title: Installera Bridge för Linux för behållare
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/to_bridge_linux_install.md
canonical_url: https://help.tableau.com/current/online/sv-se/to_bridge_linux_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fc77a7afa07f776e21803e1515f3657edfd84ddd1cf1d671308fc48e517ccb4d
description: Install Tableau Bridge for Linux in a Docker container.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Installera Bridge för Linux för behållare

Bridge för Linux tillhandahåller skalbarhet och effektiviserade hanteringsmöjligheter för behållarbaserade arbetsbelastningar.I följande instruktioner beskrivs ett enkelt sätt att köra Bridge för Linux och vi förutsätter att du har grundläggande kunskaper om Docker och nyckeltermerna som används i systemet.

## Installera och köra Bridge från en Docker-behållare

Om du vill använda Bridge på Linux måste du skapa en anpassad Docker-avbildning, installera RPM-paketet och sedan köra Bridge inifrån behållaravbildningen.

Installationsanmärkningar:

- Du kan driftsätta flera Bridge på Linux-behållare på en och samma dator.
- Serverlösa lösningar med dynamiska IP-adresser stöds inte.
- Äldre Bridge-scheman stöds inte.Mer information finns i [Migrera från Bridge-scheman (äldre) till onlinescheman](https://help.tableau.com/current/online/sv-se/to_sync_schedule.htm).

### Förutsättningar

- Docker Engine installerat.För Docker-behållarens basavbildning stöds Bridge på Linux för:
    
    - Amazon Linux 2023
    - Red Hat Enterprise Linux 8
    - Red Hat Enterpirse Linux 9
    
    **Obs!** CentOS stöds inte.
- Det senaste Tableau Bridge RPM-paketet från sidan [Nedladdningar](https://www.tableau.com/sv-se/support/releases/bridge) på Tableaus webbplats.
- Upplevelse med operativsystemet Linux.
- Grundläggande skalskript.
- Docker-upplevelse.
- [Personlig åtkomsttoken](https://help.tableau.com/current/online/sv-se/security_personal_access_tokens.htm) (PAT) eller [enhetlig åtkomsttoken](https://help.tableau.com/current/api/cloud-manager/sv-se/docs/unified_access_tokens.html) (UAT) för Tableau-platsadministratör.Du måste använda en dedikerad personlig eller enhetlig åtkomsttoken för varje Bridge-klient.Tableau har stöd för 104 personliga åtkomsttoken per användare.
- Om din Bridge-värd kommer att ansluta till en fjärresurs måste du skapa ett avsnitt för UNC-mappning i din Docker-fil.Se [Ansluta till platta filer och filbaserade extrakt](https://help.tableau.com/current/online/sv-se/to_sync_local_data.htm#remote-share).
- Bridge för Linux har inte stöd för Bridge-scheman (äldre).Du kan läsa mer i [Migrera från Bridge-scheman (äldre) till onlinescheman](https://help.tableau.com/current/online/sv-se/%3Chttps://help.tableau.com/current/online/sv-se/to_sync_schedule.htm#Migrate from Bridge \(legacy\) to Online schedules>).

### Steg 1: Skapa en Bridge-behållaravbildning

Följande steg är de grundläggande instruktionerna för att bygga en Bridge på Linux-basavbildning.Mer information finns i [Docker-översikt](https://docs.docker.com/get-started/overview/) (på engelska).[](https://docs.docker.com/get-started/overview/)

När Docker är installerat är root den enda användaren med behörighet att köra kommandon.Du kan köra Docker-kommandon med `sudo` eller via en användare som är medlem i Docker-gruppen.

**Viktigt:** Basavbildningarna varierar beroende på drivrutin och plattform.Exemplen som följer är avsedda att illustrera processen med att bygga en basavbildning.Du måste anpassa processen för just din miljö.

1. Ladda ner Bridge`.rpm`\-paketet från sidan [Nedladdningar](https://www.tableau.com/sv-se/support/releases/bridge) på Tableaus webbplats.
2. (Valfritt) Du kan redigera konfigurationsinställningarna för att ändra hur klienten ska köras.Mer information finns i [Ändra Bridge-klientinställningar](https://help.tableau.com/current/online/sv-se/to_sync_change_computer_site.htm).
3. Skapa en arbetskatalog och flytta `.rpm`\-paketet till katalogen.
    
    `cd ~`
    
    `$ mkdir Docker`
    
    `$ cd Docker`
    
    `$ mv <RPM_location>.rpm .`
4. Skapa en Docker-fil i arbetskatalogen.Till exempel:
    
    `$ touch Dockerfile`
5. Redigera Docker-filen och lägg till kommandon för att köra `yum update.`
    
    **Red Hat-exempel**
    
    För Red Hat 8:
    
    `FROM registry.access.redhat.com/ubi8/ubi:latest`
    
    `RUN yum -y update`
6. Redigera Docker-filen och ange sedan kommandona för att kopiera, installera och ta bort Bridge RPM-paketet från bilden:
    
    - **Alternativ 1**: Använd `--mount`, t.ex. så här:
        
        FROM registry.access.redhat.com/ubi8/ubi:latest
        RUN --mount=type=bind,source=<your\_bridge\_rpm>.rpm,target=/tmp/bridge.rpm \\
         set -eux; \\
         yum -y update; \\
         ACCEPT\_EULA=y yum install -y /tmp/bridge.rpm; \\
         yum -y clean all; \\
         rm -rf /var/cache/yum
    - **Alternativ 2**: Hämta rpm direkt, t.ex. så här:
        
        FROM registry.access.redhat.com/ubi8/ubi:latest
        RUN set -eux; \\
         yum -y update; \\
         curl -fsSL https://repo.example.com/bridge.rpm -o /tmp/bridge.rpm; \\
         ACCEPT\_EULA=y yum install -y /tmp/bridge.rpm; \\
         rm -f /tmp/bridge.rpm; \\
         yum -y clean all; \\
         rm -rf /var/cache/yum
7. Bygg en ny behållaravbildning med kommandot `docker` build.
    
    Följande kommando bygger till exempel en avbildning i den aktuella katalogen och taggar den med ordet`​"bridge_base"`:
    
    `docker buildx build --platform=linux/amd64 -t bridge_base .`
8. Kontrollera att basavbildningen som du skapade visas i listan över bilder:
    
    `docker images | grep bridge`

### Steg 2: Installera drivrutinerna

Bridge-klienten kräver drivrutiner för att underlätta anslutning mellan privata nätverksdata och Tableau Cloud.Om du behöver hämta drivrutiner går du till sidan för [nedladdning av drivrutiner](https://www.tableau.com/sv-se/support/drivers), väljer datakälla och väljer sedan Linux som operativsystem.

1. Installationen kan göras interaktivt efter att basavbildningen har släppts eller så kan separata Docker-filer skrivas som ett lager ovanpå basavbildningen.
    
    **Exempel**
    
    Med MySQL-drivrutinen RPM kopierad till katalogen kan du skapa en separat arbetskatalog för att lagra MySQL-drivrutiner med hjälp av följande Docker-fil:
    
    `# Using previously built bridge_base image`
    
    `FROM bridge_base`
    
    `COPY mysql-connector-odbc-8.0.26-1.el8.x86_64.rpm`
    
    `RUN yum install -y mysql-connector-odbc-8.0.26-1.el8.x86_64.rpm`
    
    **Obs!** MySQL- och Amazon Aurora MySQL-drivrutiner kräver att du konfigurerar språkzonen och installerar språkpaket i avbildningen:  
    Exempel:  
    `RUN yum install -y glibc-langpack-en`  
    `ENV LANG=en_US.UTF-8 LANGUAGE=en_US:en LC_ALL=en_US.UTF-8`
    
    **Exempel**
    
    Installera en Postgres JDBC-drivrutin.Du kan även göra det i en separat Docker-fil.
    
    `# Using previously built bridge_base image`
    
    `FROM bridge_base`
    
    `COPY postgresql-42.3.3.jar /opt/tableau/tableau_driver/jdbc/`
    
    **Exempel**
    
    Installera Amazon Redshift-drivrutinen.
    
    `# Using previously built bridge_base image`
    
    `FROM bridge_base`
    
    `yum install -y unixODBC`
    
    `yum --nogpgcheck localinstall -y`
    
    `AmazonRedshiftODBC-64-bit-2.1.7.0.x86_64.rpm`
    
    `odbcinst -i -d -f /opt/amazon/redshiftodbcx64/odbcinst.ini`
2. Skapa en ny avbildning:

`docker image build -t bridge_final .`

`bridge_final`\-avbildningen använder cache-avbildningen från föregående steg och automatiserar drivrutinsinstallationen för alla dina Bridge-instanser.Om du har en lagringsplats för avbildningar kan du publicera avbildningen på lagringsplatsen och distribuera avbildningen till alla datorer som du vill köra Bridge på.

### Steg 3: Installera språkpaket och ange språkzon i Docker

1. Installera språkpaket i Docker-behållare:
    
    `RUN yum install -y glibc-langpack-en`
2. Ställ in språkzonen i Docker med `ENV LC_ALL en_US.UTF-8`.Du kan även ställa in språkzonen genom att lägga till följande i filen `/etc/profile`:
    
    `export LANG="en_US.utf8"`
    
    `export LANGUAGE="en_US.utf8"`
    
    `export LC_ALL="en_US.utf8"`

**Obs!** Om din Bridge-värd ska ansluta till en fjärransluten nätverksresurs för filbaserade extrakt (Excel, CSV), se [Konfigurera filbaserade extraktuppdateringar för delade filer (valfritt)](#Configur).

### Steg 4: Kör Bridge-behållaren

Nu när du har byggt en basavbildning kan du driftsätta den på flera olika sätt.Grundläggande steg:

1. Skapa token
2. Starta Bridge-behållarinstansen.
3. Tilldela agenten till en pool.

#### Skapa token

Skapa en [personlig åtkomsttoken.](https://help.tableau.com/current/online/sv-se/security_personal_access_tokens.htm) (PAT) eller en [enhetlig åtkomsttoken](https://help.tableau.com/current/api/cloud-manager/sv-se/docs/unified_access_tokens.html) (UAT) innan du börjar driftsätta behållaren.En personlig eller enhetlig åtkomsttoken krävs för att logga in på agenten.

**Överväganden och krav**:

- Tableau Cloud har stöd för 104 personliga åtkomsttoken per användare.Vi rekommenderar att du använder en personlig eller enhetlig åtkomsttoken per klient.
- Följande tokennamn måst stämma överens: `patTokenId` eller `jwTokenFile` (används när du kör kommandot `run-bridge.sh`), tokennamnet i JSON-filen samt tokennamnet som du anger när du genererar token.
- Om du använder en UAT måste du ta med de OAuth-omfattningar som krävs: `"tableau:remote_agents:*"`, `"tableau: jobs:read"`, , `"tableau:file_uploads:*"``"tableau:datasources:*"`

#### Starta instans

I den interaktiva metoden för processen nedan redovisas de steg som krävs för att starta arbetsdatorn.Behållaren slutar att köras när du avslutar.

- Kör följande kommando för att navigera till kommandotolken för behållaren som `root`:
    
    `docker container run -it bridge_final /bin/bash`

Resten av kommandona körs inom den interaktiva behållarsessionen.

1. Lägg till den personliga eller enhetliga åtkomsttoken i en platt fil i JSON-format.Exempel: `/home/jSmith/Documents/MyTokenFile.txt`
2. Exempel på tokensyntax:
    
    `{"MyToken" : "uLICC7e8SUS8ZNGe8RIFn4u==:lRihmYHI0XBKle7e8S4uSORXGqAkAl4"}`
3. Ändra filbehörigheterna för att begränsa åtkomsten till den aktuella användaren.Exempel: `chmod 600 MyTokenFile.txt`
4. Starta en instans av Bridge-behållaren genom att köra kommandot `run-bridge.sh`.Processen skiljer sig åt beroende på vilken typ av token du använder:
    
    **Exempel på kommando för personlig åtkomsttoken**
    
    /opt/tableau/tableau\_bridge/bin/run-bridge.sh -e --patTokenId="Mytoken" --userEmail="admin@tableau.com" --client="myBridgeAgent" --site="mySite" --patTokenFile="/home/jSmith/Documents/MyTokenFile.txt" --poolId="1091bfe4-604d-402a-b41c-29ae4b85ec94"
    
    **Exempel på kommando för enhetlig åtkomsttoken**
    
    /opt/tableau/tableau\_bridge/bin/run-bridge.sh -e --userEmail="admin@tableau.com" --client="myBridgeAgent" --site="mySite" --jwTokenFile="jwTokenFile.txt" --poolId="1091bfe4-604d-402a-b41c-29ae4b85ec94"
    
    run-bridge.sh-parametrar
    
    <table style="border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" class="simple-table"><colgroup><col style="width: 129px;"><col></colgroup><tbody><tr><th colspan="2"><strong>Globala parametrar</strong></th></tr><tr><td><code>--client</code></td><td>(Obligatorisk) Namnet som du vill ge arbetsdatorn.</td></tr><tr><td><code>--site</code></td><td>(Obligatorisk) Platsnamnet som det visas i URI:n.Inkludera inte URI-sökvägen.</td></tr><tr><td><code>--userEmail</code></td><td>(Obligatorisk) Användarens e-postadress som är kopplad till token.</td></tr><tr><td><code>-e</code></td><td>(Valfritt) Som standard körs Bridge-klienten som en bakgrundstjänst.För att köra klienten i förgrunden ska du inkludera argumentet -e.</td></tr><tr><td><code>--poolId</code></td><td>(Valfritt) Pool-ID:t som är tilldelat till klienten.Läs mer i <a href="#UsingPoolID" class="xref">Använda ett pool-ID</a>.</td></tr></tbody></table>
    
    <table style="border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" class="simple-table"><colgroup><col style="width: 129px;"><col></colgroup><tbody><tr><th colspan="2"><strong>Obligatoriska parametrar för personlig åtkomsttoken</strong></th></tr><tr><td><code>--patTokenId</code></td><td>ID för den personliga åtkomsttoken.Mer information finns i <a href="https://help.tableau.com/current/online/sv-se/security_personal_access_tokens.htm">Personliga åtkomsttoken</a>.</td></tr><tr><td><code>--patTokenFile</code></td><td>Filnamn och sökväg till textfilen för den personliga åtkomsttoken.</td></tr></tbody></table>
    
    <table style="border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" class="simple-table"><colgroup><col style="width: 129px;"><col></colgroup><tbody><tr><th colspan="2"><strong>Obligatorisk parametrar för enhetlig åtkomsttoken</strong></th></tr><tr><td><code>--jwTokenFile</code></td><td>Filnamn och sökväg till textfilen för den enhetliga åtkomsttoken.</td></tr></tbody></table>

**Obs!** Om du installerar äldre versioner av Bridge för Linux måste du köra ett annat kommando för att starta klienten.För version 2024.2 och tidigare, starta klienten med kommandot `TabBridgeClientWorker` (inte `run-bridge.sh`).Alla kommandoalternativ är desamma.

**Agenten har startats**

Följande meddelande indikerar att agenten har startat: `“Service started: ...”`

**Stoppa arbetsdatorn**

Använd `Control-C` för att stoppa systemet.Istället för att starta om systemet kan du starta ett nytt system för behållaravbildningen.

#### Tilldelning till standardpool

Om du inte tilldelade en pool med kommandoalternativet `--poolId` tilldelas klienten till standardpoolen.Om du vill använda klienten med specifika domäner eller VConns kan du tilldela klienten till en namngiven pool med hjälp av användargränssnittet.Du hittar menyn för detta under Start \> Inställningar \> Bridge i Tableau Cloud.Mer information finns i [Konfigurera Bridge-klientpoolen](https://help.tableau.com/current/online/sv-se/to_enable_bridge_live_connections.htm).

#### Använda ett pool-ID

När du startar Bridge-klienten med kommandot `run-bridge.sh` är `poolId` valfritt.Klientens beteende beror dock på om klienten är registrerad på en plats och om den tilldelats en pool.Tableau Bridge kan endast ansluta till eller registreras på en Tableau Cloud-plats i taget.Klienten registreras på en plats när du loggar ut och loggar in igen.

**Om inget pool-ID anges**

- Om Bridge-klienten har registrerats förändras klientstatusen inte:
    - Om klienten tilldelats en pool fortsätter den att vara tilldelad samma pool, oavsett om det är en namngiven pool eller en standardpool.
    - Om klienten inte har tilldelats någon pool förblir den otilldelad.
- Om Bridge-klienten är ny (du har aldrig loggat in på Tableau Cloud) tilldelas klienten standardpoolen.

**Om ett pool-ID anges**

- Om pool-ID:t anges och är korrekt tilldelas Bridge-klienten den namngivna poolen.
- Om pool-ID:t anges och är felaktigt:
    - Om Bridge-klienten inte har registrerats tilldelas klienten standardpoolen.
    - Om Bridge-klienten har registrerats förändras klientstatusen inte, vare sig det är en namngiven pool, en standardpool eller ingen tilldelad pool.

#### Hitta pool-ID:t

Du hittar pool-ID:t genom att gå till sidan Inställningar \> Bridge och klicka på poolens namn.Exempel:

![](/tableau/current/sv-se/online/sv-se/Img/bridge_pool_id.png)

## Uppgradera Bridge för Linux-klienten

Se till att du alltid har den senaste versionen av Bridge så att du kan dra nytta av de senaste funktionerna och korrigeringarna som finns i alla nya versioner av Bridge-klienten.

Du kan inte köra en uppgradering på plats för behållaren.Du måste i stället bygga en ny behållaravbildning med de senaste Bridge-binärfilerna och sedan lägga till Bridge-klienten i poolen sida vid sida med den tidigare versionen.När du har kontrollerat att det fungerar tar du bort den tidigare Bridge-klienten. Följ de här stegen:

1. Installera och konfigurera den nya Tableau Bridge-klienten enligt beskrivningen i avsnitten ovan.
2. Lägg till den nya Bridge-klienten i den relevanta poolen.Läs mer i [Konfigurera pooler](https://help.tableau.com/current/online/sv-se/to_enable_bridge_live_connections.htm).
3. Övervaka Bridge-jobbens tillstånd för att validera stabiliteten innan du fortsätter till nästa steg.
4. Ta bort den tidigare Bridge-klienten (eller klienterna) från poolen.Öppna poolen, identifiera klientdatorn som ska tas bort och klicka på **Radera**.
5. Vänta tills tidsgränsprocessen för extraktuppdatering har slutförts på Bridge-klienten.Standardtidsgränsen är 24 timmar.Mer information finns i [dataSourceRefreshSettings](https://help.tableau.com/current/online/sv-se/to_sync_change_computer_site.htm#dataSourceRefreshSettings).
6. När tidsgränsen för uppdatering har passerat kan du ta bort den tidigare instansen av Bridge-klienten.

### Konfigurera filbaserade extraktuppdateringar för delade filer (valfritt)

**Obs!** Utför bara de här stegen om din Tableau Bridge på Linux-behållare behöver uppdatera extrakt från delade filbaserade datakällor (som Excel- eller csv-filer på nätverksresurser).

Den här konfigurationen hanterar både publicerade datakällor (PDS) och inbäddade datakällor (EDS).Medan Tableau Cloud använder UNC-mappningsfiler för att översätta nätverkssökvägar (`\\fileserver\share\data.xlsx`) för PDS, så kräver Linux-containrar ytterligare symboliska kataloglänkar inuti behållaren för hantering av EDS-uppdateringar, som kommer fram till behållarens filsystem som bokstavliga sökvägar (`/fileserver/share/data.xlsx`).

#### Steg 1: Montera resursen på värddatorn

Montera fjärrfilresursen under `/mnt/remotes` (Tableaus rekommenderade överordnade katalog):

sudo mkdir -p /mnt/remotes/<share-leaf>
sudo mount -t cifs //<fileserver>/<share> /mnt/remotes/<share-leaf> \\
-o <auth-options-appropriate-to-your-file-server>

Gör den här monteringen permanent i `/etc/fstab`, så att den monteras om automatiskt när systemet startas om.Bekräfta åtkomsten genom att köra `ls``/mnt/remotes/<share-leaf>`.

#### Steg 2: Skapa UNC-mappningsfilen

Skapa en mappningsfil på `/mnt/remotes/uncmap` med kolonavgränsade snedstreck.Ta med poster för både fullständiga och korta värdnamn:

`//<fileserver.example.com>/<share>:/mnt/remotes/<share-leaf>`

`//<fileserver>/<share>:/mnt/remotes/<share-leaf>`

#### Steg 3: Starta Bridge-behållaren

Kör behållaren med bind-monteringen och miljövariabeln:

`docker run -d \`  
`--mount type=bind,source=/mnt/remotes,target=/mnt/remotes \`  
`-e TABLEAU_BRIDGE_UNC_MAP_OVERRIDE=/mnt/remotes/uncmap \`  
`... <your other Bridge flags> ... \`  
`<bridge-image>`

#### Steg 4: Lägg till symboliska länkar i behållaren

Lägg till symboliska länkar så att den bokstavliga UNC-sökvägen löses upp korrekt.Det här krävs för uppdatering av EDS på Linux.Utöka Dockerfilen för Bridge som följer:

FROM <tableau-bridge-image>:<version>

  

\# Make the literal UNC path resolvable at the filesystem level.  
\# Add one symlink per case variant your workbooks embed  
\# (Linux is case-sensitive; Windows-authored workbooks may embed either).  
RUN mkdir -p /<fileserver>/<share-parent> \\  
&& ln -sf /mnt/remotes/<share-leaf> /<fileserver>/<share-parent>/<share-leaf>  
&& ln -sf /mnt/remotes/<share-leaf> /<fileserver>/<share-parent>/<Share-Leaf-CapCase>

**Obs!**: Om det inte är ett alternativ att bygga om behållaravbildningen kör du kommandona `mkdir` och `ln -sf` via docker exec i den behållare som körs efter varje behållarstart.

#### Steg 5: Följ obligatoriska arbetsflöden för publicering i Tableau Desktop

Se till att arbetsböcker och datakällor uppfyller följande krav för publicering:

- Använd UNC-sökvägar: Anslut och publicera alltid med en UNC-sökväg (till exempel `\\<fileserver>\<share>\<file>.xlsx`).Använd inte mappade enhetsbeteckningar (`Z:\`) eller lokala sökvägar (`C:\`).
- Avmarkera externa filer: Avmarkera kryssrutan Inkludera externa filer i Tableau Desktop innan du publicerar.
- Tilldela till en konfigurerad pool: Tilldela din Bridge-klient till en konfigurerad klientpool.Standardpoolen har inte stöd för uppdateringar av inbäddade datakällor.Mappa poolen till domänen för din filresurs.

#### Felsöka filbaserade uppdateringar

Se följande tabell för att lösa problem med filbaserade uppdateringar:

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 286px;"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Symtom</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Trolig orsak</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Rekommenderad kontroll</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PDS lyckas, men EDS misslyckas vid 0 ms med NOT_FOUND</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Den bokstavliga UNC-sökvägen kan inte lösas upp i behållarens filsystem.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Verifiera att symboliska länkar har skapats i behållaren (se <a href="#Step" class="xref">Steg 4: Lägg till symboliska länkar i behållaren</a>).</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EDS misslyckas och Bridge-klienten är i standardpoolen</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Standardpoolen har inte stöd för EDS</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Flytta klienten till en konfigurerad pool.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Både PDS och EDS misslyckas</p></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Värdmonteringen är trasig eller så kan filerna inte läsas av monteringsanvändaren</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Kör <code> ls /mnt/remotes/&lt;share-leaf&gt;</code> från värden.</p></td></tr></tbody></table>

## Felsökning

### Installera äldre versioner

Om du installerar äldre versioner av Bridge för Linux måste du köra ett annat kommando för att starta klienten.För version 2024.2 och tidigare, starta klienten med kommandot `TabBridgeClientWorker` (inte `run-bridge.sh`).

Alla kommandoalternativ är desamma som i [Steg 4: Kör Bridge-behållaren](#runBridgeContainer) ovan.

Exempel: 

/opt/tableau/tableau\_bridge/bin/TabBridgeClientWorker -e --patTokenId="Mytoken" --userEmail="admin@tableau.com" --client="myBridgeAgent" --site="mySite" --patTokenFile="/home/jSmith/Documents/MyTokenFile.txt" --poolId="1091bfe4-604d-402a-b41c-29ae4b85ec94"

### Fel vid start av arbetsdatorn

I vissa fall visas följande fel efter att kommandot `run-bridge.sh` körts:

`Missing log in parameters. Aborting the attempt to start service worker.`

I de flesta fall åtgärdas problemet om du kör kommandot igen med de ursprungliga alternativen och alternativet `-e`.Alternativet `-e` kör Bridge-klienten i förgrunden.

Om du kör Bridge-klienten i bakgrundsläge och det visas ett startfel kontrollerar du att alla indataparametrar innehåller sökvägar till alla nödvändiga filer.I bakgrundsläge tillhandahålls till exempel inte användarsammanhanget för att matcha en sökväg till tokenfilen.

### Arbeta med loggfiler

Loggfiler lagras i användarens `My_Tableau_Bridge_Repository/Logs`\-mapp.Kör följande kommando för att spara loggar i en `tmp` \-mapp:

docker container run --volume /tmp/bridge\_logs:/root/Documents/My\_Tableau\_Bridge\_Repository/Logs -it bridge\_final /bin/bash

I det här exemplet anges platsen av /tmp/bridge\_logs.När du använder Docker-kommandot förenklas lagringen av loggfilerna, och du behöver inte heller kopiera Bridge-loggfilerna från behållaren till ditt lokala filsystem manuellt.

### MySQL-drivrutinen misslyckas

Om `LC_MESSAGES` inte är inställda på `UTF-8` kan du uppleva läs- och visningsproblem.Du kan redigera filen `/etc/profile` eller starta om klienten med hjälp av följande kommando:

LC\_ALL=en\_US.UTF-8 /opt/tableau/tableau\_bridge/bin/run-bridge.sh -e

### Bridge-klienten stannar oväntat till följd av att en personlig åtkomsttoken har upphört att gälla

När en personlig åtkomsttoken upphör att gälla resulterar det i att Bridge-klienten kopplas bort från Tableau Cloud, vilket kan göra att behållaren stängs av.Du kan validera om din personliga åtkomsttoken har upphört att gälla från Bridge-klienten genom att köra startkommandot i förgrunden.Om den personliga åtkomsttoken har upphört att gälla visas följande fel:

`The client credentials are invalid. To complete the request, reset the credentials, and sign in to the Tableau Bridge client.`

Om du är den ursprungliga ägaren till den personliga åtkomsttoken kan du även verifiera om din personliga åtkomsttoken har upphört att gälla genom att gå till Hantera kontoinställningar i Tableau Cloud.Du måste skapa en ny personlig åtkomsttoken och följa stegen ovan för att lösa problemet ([Steg 4: Kör Bridge-behållaren](#runBridgeContainer)).

### Timeoutfel för inbäddade extrakt och inbäddade liveanslutningar

24.3-versionen av Bridge på Linux innehöll betydande prestandaförbättringar för inbäddade extrakt och inbäddade liveanslutningar.Om du upplever timeoutfel med tidigare versioner rekommenderar vi att du uppgraderar till version 24.3 av Bridge på Linux.Om det inte löser problemet kan du publicera datakällan separat från arbetsboken.