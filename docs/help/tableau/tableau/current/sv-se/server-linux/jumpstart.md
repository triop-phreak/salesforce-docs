---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 232730abb3e8a0e8d45ca4d547894dd232954b410eeaee7084c9ed3b4abdd43d
title: Snabbinstallation
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/jumpstart.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/jumpstart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b60fbaf0394d04c2f38537ebf9fe52c2fd4e6b3743576da4fe2aa0d941fe211d
description: Perform a basic, quick-start installation of Tableau Server.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Snabbinstallation

Detta ämne innehåller alla steg som krävs för att utföra en grundläggande snabbinstallation av Tableau Server med hjälp av kommandoraden. Syftet med konfigurationen som beskrivs här är att tillhandahålla den snabbaste och enklaste sökvägen till en Tableau Server-installation på en dator som kör en CentOS- eller Ubuntu-distribution av Linux som stöds. Använd den här proceduren som övning och för att testa installation, hantering och användning av Tableau Server innan du påbörjar den faktiska serverdistributionen.

**Viktigt:** Använd inte den här proceduren som en fristående resurs för att distribuera Tableau Server i en produktionsmiljö. Ta del av innehållet i [Installera och konfigurera Tableau Server](https://help.tableau.com/current/server-linux/sv-se/install_config_top.htm) om du ska distribuera Tableau Server i en produktionsmiljö.

Dessa procedurer kommer att installera en instans av Tableau Server för Linux med följande egenskaper:

- Operativsystem: RHEL-liknande Linux-driftsättning som stöds eller Ubuntu. (Från och med juli 2022 stöder Tableau inte längre Debian-driftsättningar. Mer information finns i [det här Tableau Community-inlägget](https://community.tableau.com/s/news/a0A4T0000011xDOUAY/debian-end-of-life).)
- Identitetsregister: lokal autentisering
- Gateway-port: 80
- Administratörskonto för Tableau Server: admin

## Innan du börjar

Läs [Innan du installerar …](https://help.tableau.com/current/server-linux/sv-se/requ.htm). Följande procedur förutsätter att Linux är installerat på kompatibel maskinvara och i enlighet med de miljökrav som specificeras i det ämnet.

Tänk på att den dator som du installerar på måste uppfylla de minimikrav för maskinvara som anges i [Minsta maskinvarukrav och rekommendationer för Tableau Server](https://help.tableau.com/current/server-linux/sv-se/server_hardware_min.htm). Installationsprogrammet installerar inte Tableau Server på system som inte uppfyller minimikraven för maskinvara.

## Steg 1: Installera Tableau Server-paketet och starta Tableau Services Manager

Installera Tableau Server med din distributions pakethanterare och kör sedan ett skript för att initiera Tableau Services Manager (TSM). Tableau Services Manager är en uppsättning hanteringsverktyg som används för att installera, konfigurera och hantera Tableau-tjänster.

Initieringsskriptet ingår i det installerade paketet. Mer information finns i [Installera och initiera TSM](https://help.tableau.com/current/server-linux/sv-se/setup.htm).

1. Logga in som användare med `sudo` \-behörighet på den dator där du vill installera Tableau Server.
2. Gå till katalogen där du kopierade installationspaketet för Tableau Server.
3. Använd pakethanteraren för att installera Tableau Server-paketet.
    
    Installera inte till en plats med en symbolisk länk eller till en mapp på en NFS-volym (Network File System).
    
    - På RHEL-liknande distributioner, bland annat CentOS, kör du följande kommandon, där `<version>` formateras som större-mindre-underhåll (t.ex: `2019-2-5`):
        
        `sudo yum update`
        
        `sudo yum install tableau-server-<version>.x86_64.rpm`
        
        **Obs!** När du använder `yum` för att installera Tableau Server laddas alla beroende paket ned och installeras automatiskt. Detta är den föredragna installationsmetoden för Tableau. Om det inte är tillåtet i organisationen att använda `yum` och du måste installera med `rpm -i`, måste du också installera alla beroende paket separat.
    - Kör följande kommandon på Ubuntu, där `<version>` formateras som större-mindre-underhåll (t.ex: `2019-2-5`):
        
        sudo apt-get update
        sudo apt-get upgrade
        sudo apt-get -y install gdebi-core
        sudo gdebi -n tableau-server-<version>\_amd64.deb
4. Navigera till mappen `scripts`:
    
    cd /opt/tableau/tableau\_server/packages/scripts.<version\_code>/
5. Kör följande skript för att starta TSM:
    
    `sudo ./initialize-tsm --accepteula`
6. Stäng terminalsessionen när initieringen är klar:
    
    `exit` eller `logout`

## Steg 2: Aktivera och registrera Tableau Server

Innan du kan konfigurera Tableau Server måste du aktivera en licens och registrera dig. Mer information finns i [Aktivera och registrera Tableau Server](https://help.tableau.com/current/server-linux/sv-se/activate.htm).

1. Öppna en Bash-session och logga in med samma konto som tidigare användes för att köra `initialize-tsm`.
2. Aktivera Tableau Server-licensen. Kör följande kommando:
    
    `[tsm licenses](https://help.tableau.com/current/server-linux/sv-se/cli_licenses_tsm.htm) activate -k <license_key>`
3. Registrera Tableau Server Generera en mall som du kan redigera med följande kommando:
    
    `[tsm register](https://help.tableau.com/current/server-linux/sv-se/cli_register_tsm.htm) --template > /path/to/registration_file.json`
4. Öppna ett textredigeringsprogram, fyll i registreringsfilen, spara den och skicka den sedan med följande kommando:
    
    `[tsm register](https://help.tableau.com/current/server-linux/sv-se/cli_register_tsm.htm) --file /path/to/registration_file.json`

## Steg 3: Konfigurera det lokala identitetsregistret

Du måste konfigurera inställningarna för identitetsregister. Denna procedur förenklar installationen genom att konfigurera identitetsregistret till lokal autentisering. Exempelarbetsböcker installeras som standard. Mer information om hur du kan anpassa dessa standardinställningar finns i [Konfigurera initiala nodinställningar](https://help.tableau.com/current/server-linux/sv-se/config_general.htm).

- Skicka konfigurationsfilen med följande kommando:
    
    ``[tsm-inställningar](https://help.tableau.com/current/server-linux/sv-se/cli_settings_tsm.htm) import -f `/opt/tableau/tableau_server/packages/scripts.<version_code>/`config.json``

## Steg 4: Slutför installationen

De sista stegen i installationen är att tillämpa ändringarna, initiera och starta TSM, och sedan skapa administrationskontot. Mer information om dessa steg finns i [Konfigurera initiala nodinställningar](https://help.tableau.com/current/server-linux/sv-se/config_general.htm).

1. Tillämpa de konfigurationer som gjorts i de föregående stegen. Kör följande kommando:

`[tsm pending-changes](https://help.tableau.com/current/server-linux/sv-se/cli_pending-changes.htm) apply`

3. Initialisera och starta Tableau Server. Kör följande kommando:

`[tsm initialize](https://help.tableau.com/current/server-linux/sv-se/cli_initialize_tsm.htm) --start-server --request-timeout 1800`

5. Skapa administratörskontot för Tableau Server. Kör följande kommando:
    
    `tabcmd [initialuser](https://help.tableau.com/current/server-linux/sv-se/tabcmd_cmd.htm#initialu) --server 'localhost:80' --username 'admin' --password '<password>'`
    
    där `'<password>'` är ett starkt lösenord. Omslut lösenordet och andra argument i enkla citattecken.

Använd `admin`\-kontot som du skapade för att få tillgång till admin-webbsidorna i Tableau Server. Läs mer i [Logga in till administrationsdelen av Tableau Server](https://help.tableau.com/current/server-linux/sv-se/sign_in_server_admin.htm).

## Steg 5: Installera PostgreSQL-drivrutiner

Om du vill verifiera att Tableau Server har installerats och fungerar korrekt, och om du vill granska de inbyggda administratörsvyerna, måste du installera PostgreSQL-drivrutinen.

1. Ladda ner PostgreSQL-drivrutiner från [nedladdningssidan för drivrutiner](https://www.tableau.com/sv-se/support/drivers).
2. Kopiera .jar-filen till den här mappen (du kanske måste skapa den manuellt): `/opt/tableau/tableau_driver/jdbc`.
3. Starta om TSM:
    
    `tsm restart`
4. Gå till [Administrativa vyer](https://help.tableau.com/current/server-linux/sv-se/adminview.htm) i Tableau Server för att verifiera att drivrutinerna är installerade.