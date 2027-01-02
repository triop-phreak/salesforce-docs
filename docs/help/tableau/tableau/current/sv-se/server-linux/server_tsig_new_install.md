---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e2a173a891c8f6a927266a867b328e8d28b067526ce4dc03f4eec8e0fd90b968
title: Installera Tableau Server med oberoende gateway
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_tsig_new_install.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_tsig_new_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9bc2e5409f99a7032a575a013675930a41fa9186e4da279df2c19bbf8876e844
description: Install Tableau Server with Independent Gateway.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Installera Tableau Server med oberoende gateway

Detta ämne leder dig genom processen att installera Tableau Server med oberoende gateway.

Den här processen kommer att resultera i en oberoende gatewaykonfiguration med en direkt anslutning till Tableau Servers backend-driftsättning. Du kan läsa mer om _direkta_ kontra reläanslutningslägen i ämnet, [Konfigurera Tableau Server med oberoende gateway](https://help.tableau.com/current/server-linux/sv-se/server_tsig_configure.htm).

## Förutsättningar

- Du måste ha en dedikerad server med minst 2 kärnor (4 vCPU:er), 8 GB RAM och 100 GB ledigt diskutrymme.
- Från och med version 2024.2.x krävs OpenSSL 1.0.x för den oberoende gatewayen för Tableau Server.Det innebär att driftsättningen måste ha paketet `compat-openssl10` installerat.Detta kan påverka organisationer som kör RHEL 8 eller 9, Ubuntu 20.04 eller andra driftsättningar som använder en senare version av OpenSSL.Du kan söka efter paketet med kommandot `rpm -q compat-openssl10` och ladda ner och installera det om det inte redan är installerat.
- Du måste använda ett installationsprogram för Tableau Servers oberoende gateway med en större version (**2022.1** till exempel) som matchar Tableau Server-versionen.Vi rekommenderar att även underhållsversioner (2022.1**.1** eller 2022.1**.5** till exempel) matchar, men det är inget krav.Om statiska tillgångar ändras mellan versioner och versionerna inte matchar så kan du uppleva oväntade bildkonsekvenser.Kartor kanske till exempel inte är uppdaterade om Independent Gateway är av en tidigare version än Tableau Server.
- Du måste ha Advanced Management aktiverat i Tableau Server.Ta reda på mer om Advanced Management, genom att läsa [Om Tableau Advanced Management på Tableau Server](https://help.tableau.com/current/server-linux/sv-se/itm_intro.htm).
- Som standard måste Independent Gateway kunna kommunicera med serverdelens Tableau Server-driftsättning på portarna 80 och 21319 under installationen.Du kan ändra dessa standardportar under initieringen som det beskrivs senare i detta ämne.
- Verifiera att din Tableau Server-driftsättning är fullständig och felfri innan du installerar och konfigurerar Independent Gateway.
- Verifiera att du inte kör några andra web-aware-program på den dator där den oberoende gateway installeras.Om till exempel Apache httpd har installerats på datorn ska det avinstalleras eller `httpd` konfigureras så den inte aktivt lyssnar på port 80.

## Installera Tableau Server och oberoende gateway

Installation av oberoende gateway görs med hjälp av ett fristående paketprogram som innehåller ”tsig” som en del av filnamnet, detta för att skilja det från det fullständiga installationsprogrammet för Tableau Server. Vi rekommenderar starkt att du installerar en oberoende gateway efter installationen av Tableau Server och bekräftar att den fungerar som förväntat. För att installera måste du vara rotanvändare (eller kunna utföra ”sudo to root”). Du kan installera en eller flera instanser av oberoende gateway, men varje instans av den oberoende gatewayen måste installeras separat. Om du installerar flera instanser för hög tillgänglighet eller för att distribuera en tung klientbelastning, upprepa då installationsstegen för varje instans.

Efter installationen uppmanas du att köra ett skript som kallas `initialize-tsig` för att slutföra installationen. Skriptet tar information som du tillhandahåller med hjälp av parametrar, och konfigurerar sedan din oberoende gateway. När din oberoende gateway är helt installerad måste du köra ett TSM-kommando på den ursprungliga noden för Tableau Server för att konfigurera servern med information om den oberoende gatewayinstansen.

IG-installationen består av följande steg:

- Kör det plattformsspecifika installationsprogrammet.
- Kör efterinstallationsskriptet.
- Aktivera den oberoende gatewayinstansen med hjälp av TSM.

### Steg 1: Ladda ner och installera Tableau Server

1. [Installera och initiera TSM](https://help.tableau.com/current/server-linux/sv-se/setup.htm): Följ instruktionerna i det här avsnittet och utför steg 1-5 för att köra installationsprogrammet och installera TSM.
2. [Aktivera och registrera Tableau Server](https://help.tableau.com/current/server-linux/sv-se/activate.htm): ange Tableau Server-nyckeln och Advanced Management\-nyckeln i aktiveringssteget. Du måste köra följande kommando två gånger, först med Tableau Servers produktnyckel och sedan med Advanced Management\-produktnyckeln:
    
    `tsm licenses activate -k <product key>`
3. [Konfigurera initiala nodinställningar](https://help.tableau.com/current/server-linux/sv-se/config_general.htm): följ instruktionerna i avsnittet för att konfigurera de ursprungliga nodinställningarna.

### Steg 2: Hämta och installera oberoende gateway

Installera din oberoende Tableau Server-gateway med din distributions pakethanterare, och kör sedan ett skript för att initiera din oberoende gateway. Skriptet ingår inte i det installerade paketet.

Oberoende gateway installeras i `/opt`\-katalogen.

1. Logga in som användare med `sudo`\-behörighet på den dator där du vill installera din oberoende gateway.
    
    **Obs!** För att undvika eventuella komplikationer rekommenderar vi ett användarkonto som inte innehåller några specialtecken (t.ex. icke-ASCII, ”+”, ”-”). Dessa kan orsaka problem, inklusive underlåtenhet att helt installera en oberoende gateway, beroende på hur din miljö är konfigurerad.
2. Hämta `.rpm`\- eller `.deb`\-installationspaketet från sidan [Nedladdningar och versionsinformation för Tableau Server](https://www.tableau.com/sv-se/support/releases/server/).
3. Gå till katalogen dit du kopierade `.rpm`\- eller `.deb`\-paketet.
4. Använd pakethanteraren för att installera det oberoende gatewaypaketet.
    
    Installera inte till en plats med en symbolisk länk eller till en mapp på en NFS-volym (Network File System). Kör följande kommandon för att installera en oberoende gateway, där `<version>` formateras som större-mindre-underhåll (till exempel: `2022-1-0`).
    
    - För RHEL-liknande distributioner, inklusive CentOS:
        
        `sudo yum update`
        
        `sudo yum install tableau-tsig-<version>.x86_64.rpm`
    - På Ubuntu:
        
        sudo apt-get update
        sudo apt-get upgrade
        sudo apt-get -y install gdebi-core
        sudo gdebi -n tableau-tsig-<version>\_amd64.deb

#### Initiera oberoende gateway för Tableau Server

Nästa steg är att köra `initialize-tsig`\-skriptet.

1. Navigera till mappen `scripts`:
    
    cd /opt/tableau/tableau\_tsig/packages/scripts.<version\_code>/
2. Kör följande skript för att initiera och starta din oberoende gateway:
    
    `sudo ./initialize-tsig --accepteula -c <ts_cluster_location> --<optional_parameters>`
    
    Den enda parametern som krävs för `initialize-tsig`\-skript är `--accepteula` och `-c`.
    
    - **\--accepteula** - Du måste inkludera den här parametern för att godkänna slutanvändaravtalet för Tableau (EULA). En länk till EULA finns på följande plats:
        
        `/opt/tableau/tableau_tsig/packages/docs.<version_code>/`
    - **\-c** - Du måste inkludera denna parameter för att ange nätverksplatsen för alla noder i Tableau Server\-klustret. Dessa noder kan komma att skicka ”underhållsförfrågningar” till din oberoende gateway. Jokertecken och nätverksmasker kan användas för att ange flera noder. Om du vill ange flera adresser separerar du adresserna med mellanslag och använder citationstecken runt hela uppsättningen. Värden måste tillhandahållas i någon av de former som är godtagbara för Apache `httpd mod_authz_host` ”Require”-direktivet. Mer information finns på [https://httpd.apache.org/docs/2.4/mod/mod\_authz\_host.html](https://httpd.apache.org/docs/2.4/mod/mod_authz_host.html).
    
    Alla andra parametrar, till exempel standardportar som används av HTTP och underhållsprocessen, är valfria och kommer att erhålla standardvärden om de utelämnas. Granska parametrarna och deras standardvärden innan du kör skriptet: [Hjälputdata för skriptet initialize-tsig](https://help.tableau.com/current/server-linux/sv-se/server_tsig_initialize-tsig-h.htm).

### Steg 3: Aktivera oberoende gateway i Tableau Server

Det sista steget för att installera och konfigurera en oberoende gateway är att aktivera oberoende gateway i Tableau Server. För att göra detta använder du TSM-kommandot `tsm topology external-services gateway enable -c <file>` med en JSON-fil som identifierar den eller den oberoende gateway-instansen eller -instanserna och som förser Tableau Server med de uppgifter som krävs för kommunikation mellan servern och den oberoende gatewayen.

Tableau Server måste befinna sig i stoppat tillstånd för att aktivera en oberoende gateway.

#### Innehållet i JSON-filen för oberoende gateway

JSON-filen som du använder för att aktivera de oberoende gatewayinstanserna måste innehålla följande:

- **Id** \- Id-värdet måste matcha `tsig_instance_id` för den aktuella instansen. Om du inte angav detta är standardvärdet det fullt kvalificerade domännamnet för den oberoende gatewaydatorn, med små bokstäver. Värdet i json-filen måste matcha utdatan för kommandot `hostname`.
- **host** – Värdet för värden måste vara ett namn på den oberoende gatewaydatorn som kan matchas av Tableau Server\-noderna med hjälp av DNS.
- **Port** \- Porten måste matcha underhållsporten (`tsig_housekeeping_port`) som anges på den oberoende gatewayinstansen. Om du inte angav detta under initieringen är standardvärdet ”21319”.
- **protocol** - Protokollet måste vara detsamma som underhållsprotokollet (`tsig_housekeeping_port_protocol`) som anges på den oberoende gatewayinstansen. Om du inte angav detta i samband med initieringen är standardvärdet ”http”.
- **authsecret** \- authsecret måste matcha hemligheten som skapats av initialiseringsskriptet på den oberoende gatewayinstansen.

#### Autentiseringshemlighet för oberoende gateway

Initialiseringsskriptet skapar en unik, delad hemlighet på varje oberoende gatewaydator. Du behöver denna hemlighet för att aktivera oberoende gateway i Tableau Server. Kopiera hemligheten och inkludera den i din JSON-fil som ”authsecret”.

Den delade hemligheten finns i `tsighk-auth.conf`\-filen här:

/var/opt/tableau/tableau\_tsig/config/tsighk-auth.conf

#### Exempel på JSON-fil för oberoende gateway

JSON-filen ska vara i formatet nedan. Detta exempel på JSON-fil anger standardvärden där det finns standardvärden. Din fil ska ha använt de faktiska värden som matchar din installation av oberoende gateway och din organisation.

{  
 "independentGateways": \[
  {
    "id": "<mycomputer.example.com>",
    "host": "<DNS name of Independent Gateway computer>",
    "port": "21319",
    "protocol": "http",
    "authsecret": "<shared-secret01>"
  },
  {
    "id": "<mycomputer2.example.com>",
    "host": "<DNS name of second Independent Gateway computer>",
    "port": "21319",
    "protocol": "http",
    "authsecret": "<shared-secret02>"
  }
 \]
}

### Aktivera oberoende gateway i Tableau Server

För att slutföra installationen av oberoende gateway måste du aktivera den med TSM.

1. Kopiera JSON-konfigurationsfilen till den ursprungliga noden för Tableau Server.
2. I den ursprungliga noden öppnar du en kommandorad med en kontohatt som är medlem i `tsmadmin`\-gruppen.
3. Kör följande kommandon för att stoppa Tableau Server, aktivera oberoende gateway med json-konfigurationsfilen och starta om servern:
    
    tsm stop
    tsm topology external-services gateway enable -c tsig.json
    tsm start

### Steg 4: Verifiera oberoende gateway i Tableau Server

Du bör kunna navigera till inloggningssidan för Tableau Server genom att ange adressen till oberoende gateway i en webbläsare.

Om det finns en brandvägg mellan din oberoende gateway och Tableau Server-backenddistributionen måste du öppna portarna för Tableau Server-processerna för direkt anslutning. Se [Direktanslutning](https://help.tableau.com/current/server-linux/sv-se/server_tsig_configure.htm#Direct) för mer information.

Alternativt kan du välja att minimera portkraven genom att konfigurera oberoende gateway för en reläanslutning. Se [Reläanslutning](https://help.tableau.com/current/server-linux/sv-se/server_tsig_configure.htm#Relay) för mer information.