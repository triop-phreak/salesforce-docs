---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7e25b2a3198ecc47f2ce840ed2ce5b174e8582d86373b20d3bba578ab78dcb28
title: Installera RMT Server med kommandoraden
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/rmt-admin-master-install-cli.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/rmt-admin-master-install-cli.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7ccdd3a1b88278514e4fc82b7b504f65299447f74f570350f01924cecdc5fcd3
description: Install the RMT Server using the command line on Windows or Linux.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Installera RMT Server med kommandoraden

Resource Monitoring Tool\-servern (RMT-servern) är värd för webbprogrammet som användarna interagerar med. Det gör också mycket av bakgrundsbehandlingen för att samla in och övervaka data från agentprogrammen. RMT Server måste vara installerad på särskilt avsedd maskinvara.

Det här ämnet beskriver de steg du kan använda för att installera RMT Server med kommandoraden. Installation från kommandoraden stöds på både Windows- och Linux-operativsystem.

I ett försök att verkställa våra företagsvärderingar om jämlikhet har vi ändrat icke-inkluderande terminologi där det är möjligt. Vi behåller den befintliga terminologin eftersom ändrade villkor på vissa platser kan orsaka en brytande förändring. Därför kan du fortsätta att se villkoren i CLI-kommandon och -alternativ, installationsmappar, konfigurationsfiler och andra instanser. Mer information finns i [Om Tableau-hjälpen](https://help.tableau.com/current/tableau/sv-se/about-tableau-help.htm).

**Installera RMT-servern:**

1. **Installera RMT-servern:**
    
    1. Ladda ner installationsprogrammet för rpm eller .deb RMT Server och spara det till en plats som du har åtkomst till från den dator där du planerar att installera RMT Server.
    2. Logga in på datorn där du vill installera RMT Server som en användare med sudo-behörighet.
    3. Kör kommandot för att installera RMT Server, där <version> formateras som större-mindre-underhåll:
        
        För RHEL-liknande distribution som inkluderar CentOS:
        
        `sudo yum install <pathtormtserverinstaller>/Tabrmt-Master-x86_64-<version>.rpm`
        
        För Ubuntu-distributioner:
        
        `sudo apt install ./<pathtormtserverinstaller>/Tabrmt-Master-amd_64-<version>.deb`
    
    Detta installerar paketet och nödvändiga tillbehör, bland annat RabbitMQ, Erlang och en PostgreSQL-databas. Databasen PostgreSQL används för att lagra användningsdata som har samlats in från Tableau Server. Installationsprogrammet fortsätter sedan genom att installera RMT-servern.
2. **Initiera RMT Server:**
    
    Du måste uttryckligen acceptera slutanvändaravtalet (EULA) när RMT Server initieras. Du har även möjligheten att ange icke standardkonfigurationer. Kör följande kommando för att initiera RMT Server med en standardkonfiguration:
    
    sudo /opt/tableau/tabrmt/master/install-scripts/initialize-rmt-master --accepteula
    
    Slutanvändaravtalet (EULA) finns i mappen `/opt/tableau/tabrmt/master/docs`.
    
    Från och med version 2023.1 kan ett anpassat Kör som-konto anges och detta används av RMT, såväl som andra konfigurationsalternativ. Som standard skapar och använder RMT ett konto som kallas `rmt-master` att köra under. Inkludera alternativet `--unprivileged-user` när initialiseringsskriptet körs för att ange ett anpassat Kör som-konto som ska användas av RMT Server. Se [Alternativ för skript vid initieringen av RMT Server](https://help.tableau.com/current/server-linux/sv-se/rmt-install-init-server-opts.htm#RMTServerInitOpts) för information om alla tillgängliga reglage för skriptet `initialize-rmt-master`.
3. **Konfigurera RMT-servern:**
    1. Kör följande kommando som `tabrmt-master`\-användare:
        
        `sudo su --login tabrmt-master`
        
        `rmtadmin master-setup [options]`
        
        Konfigurationsalternativ kan anges via kommandotolken eller via en konfigurationsfil. Om du inte anger alternativen kommer standardvärden att tillämpas med undantag av administratörens lösenord. Administratörens användarnamn ställs in på ”admin” och du ombes mata in lösenordet.
        
        Exempelkommando som inkluderar den nödvändiga lösenordsparametern:
        
        `rmtadmin master-setup --admin-username=<name of the administrator user> --admin-password=<administrator user password>`
        
        Följande tabell anger alla nödvändiga alternativ och vissa alternativ som används ofta för att konfigurera RMT Server. En fullständig lista över konfigurationsalternativ finns i [Kommandoradsverktyget rmtadmin](https://help.tableau.com/current/server-linux/sv-se/rmt-admin-cmdline.htm).
        
        **Obs!** Alternativet Kräv HTTPS säkerställer säker kommunikation mellan RMT Server och användare. När du behöver HTTPS för kommunikationer måste du också välja ett läge för certifikatet som ska användas för dessa kommunikationer. Tabellen nedan inkluderar de olika alternativen. Lär dig mer om dessa lägen och certifikat genom att läsa avsnittet [SSL-certifikatsläge och krav](https://help.tableau.com/current/server-linux/sv-se/rmt-admin-installation.htm#SSL-Linux)
        
        <table class="simple-table"><colgroup><col><col><col><col></colgroup><thead><tr><th>Alternativ</th><th>Krävs?</th><th><p>Standard</p></th><th>Beskrivning</th></tr></thead><tbody><tr><td>admin-password</td><td><p>Ja</p><p>Lösenord kan tillhandahållas i kommandoraden eller i en fil som innehåller lösenordet som ska användas. Om inget av dem anges blir du ombedd att ange lösenordet.</p></td><td>Ej tillämpligt</td><td>Lösenordet för administratörsanvändaren.</td></tr><tr><td>admin-password-file</td><td><p>Nej</p><p>Lösenord kan tillhandahållas i kommandoraden eller i en fil som innehåller lösenordet som ska användas. Om inget av dem anges blir du ombedd att ange lösenordet.</p></td><td>Ej tillämpligt</td><td><p>Filen där lösenordet för administratörsanvändare lagras.</p><p class="note"><b>Obs!</b> <code>tabrmt-master</code>-användare måste ha tillgång till denna fil.</p></td></tr><tr><td>admin-username</td><td>Nej</td><td>admin</td><td>Användarnamnet för administratörsanvändaren.</td></tr><tr><td>http-port</td><td>Nej</td><td>80</td><td>&nbsp;</td></tr><tr><td>require-https</td><td>Nej</td><td>Sant</td><td>Omdirigera http-trafik till HTTPS.</td></tr><tr><td>https-certificate-mode</td><td>Nej</td><td><p><b>”Standard”</b></p><p>Tillgängliga alternativ:</p><p>Standard</p><p>Lokal</p></td><td><p>Typen av certifikatsökning som ska utföras för HTTPS-certifikatet.</p><p><b>Standard:</b> i det här läget används det självsignerade standardcertifikatet som tillhandahålls av installationsprogrammet.</p><p><b>Lokalt:</b> Låter dig ange ett filbaserat certifikat i mappen <i>/var/opt/tableau/tabrmt/master/config</i>.</p></td></tr><tr><td>https-certificate-local-name</td><td><p>Nej</p><p>Obs! Om detta inte anges, installeras <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> med ett självsignerat certifikat och använder det certifikatet för HTTPS-kommunikationer.</p></td><td>Null</td><td>Namnet på HTTPS-certifikatfilen utan filtillägget.</td></tr><tr><td>https-certificate-local-password</td><td>Nej</td><td>Null</td><td>Lösenord som används för HTTPS-certifikatet.</td></tr><tr><td>https-certificate-local-password-file</td><td>Nej</td><td>Null</td><td>Sökvägen till filen som innehåller lösenord som används för HTTPS-certifikatet.</td></tr></tbody></table>
4. **Skapa en miljö:**
    
    1. Kör följande kommando för att skapa en miljö:
        
        `rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account>`
        
        Konfigurera miljön med alternativen som finns tillgängliga för detta kommando. Här är några viktiga konfigurationsalternativ att tänka på:
        
        - Konfigurationer för Tableau Server REST API och Tableau Server-lagringsplats används för att kommunicera med Tableau Server. Konfiguration av Tableau Server-lagringsplatsen är valfritt men det är en föredragen metod för åtkomst till Tableau Server.
        - Du kan välja att konfigurera en krypterad anslutning när RMT ansluter till en Tableau Server-lagringsplats. För att använda SSL-anslutningar mellan RMT och Tableau Server-lagringsplatsdatabasen, måste Tableau Server konfigureras för att använda SSL. Mer information finns [Konfigurera SSL för intern Postgres-kommunikation](https://help.tableau.com/current/server-linux/sv-se/ssl_config_postgres.htm).
        
        Följande tabell anger några vanliga alternativ. Se [Kommandoradsverktyget rmtadmin](https://help.tableau.com/current/server-linux/sv-se/rmt-admin-cmdline.htm)för en fullständig lista över alternativ.
        
        <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col style="width: 234px;"></colgroup><thead><tr><th>Alternativ</th><th>Krävs?</th><th>Standard</th><th>Beskrivning</th></tr></thead><tbody><tr><td>--name</td><td>Ja</td><td>Ej tillämpligt</td><td>Miljöns namn.</td></tr><tr><td>--gateway-url</td><td><p>Ja</p><p>&nbsp;</p></td><td>Ej tillämpligt</td><td><p>URL-adressen som används för att komma åt Tableau Server-gateway.</p></td></tr><tr><td>--version</td><td>Ja</td><td>Ej tillämpligt</td><td>Tableau Server-version som miljön kommer att övervaka.</td></tr><tr><td>--api-username</td><td>Nej</td><td>Null</td><td>Användarnamnet för kontot som används för att ansluta till Tableau Servers API:er. Användarkontot ska vara en Tableau Server-administratör med åtkomst till alla Tableau Server-platser.</td></tr><tr><td>--api-password</td><td><p>Nej</p><p>(Om du anger användarnamnet för Tableau API ska du antingen mata in lösenordet eller ange sökvägen och filen som innehåller lösenordet)</p></td><td><p>Null</p></td><td><p>Lösenord för Tableau Server API-användarkontot som används för att ansluta till Tableau Servers API:er.</p></td></tr><tr><td>--api-password-file</td><td>Nej</td><td>Null</td><td>Sökvägen till filen och namnet på filen som innehåller lösenordet för Tableau Server API-användarkontot.</td></tr><tr><td>--repository-server</td><td>Ja</td><td><p>Null</p></td><td>Detta är servernamnet för PostgreSQL-databasen som installerades med Tableau Server</td></tr><tr><td>--repository-port</td><td>Ja</td><td>Null</td><td>Portnumret för Tableau Server-lagringsplatsdatabasen.</td></tr><tr><td>--repository-username</td><td>Ja</td><td>Null</td><td><p>Användarnamn som används för att ansluta till PostgreSQL-databasen som installerades med Tableau Server-lagringsplatsen.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> öppnar Tableau Server-lagringsplatsdatabasen direkt av prestandaskäl. För att detta ska fungera måste åtkomst till lagringsplatsen vara aktiverad, med ett lösenord angivet för <b>skrivskyddade</b> databasanvändare. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/perf_collect_server_repo.htm#Get" class="xref">Aktivera åtkomst till Tableau Server-lagringsplatsen</a>.</p></td></tr><tr><td>--repository-password</td><td>Ja</td><td>Null</td><td><p>Lösenord för användarkontot som används för att ansluta till PostgreSQL-databasen som är installerad med Tableau-servern.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> öppnar Tableau Server-lagringsplatsdatabasen direkt av prestandaskäl. För att detta ska fungera måste åtkomst till lagringsplatsen vara aktiverad, med ett lösenord angivet för <b>skrivskyddade</b> databasanvändare. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/perf_collect_server_repo.htm#Get" class="xref">Aktivera åtkomst till Tableau Server-lagringsplatsen</a>.</p></td></tr><tr><td>--repository-password-file</td><td>Nej</td><td>Null</td><td>Sökvägen inklusive namnet på filen som innehåller lösenordet för användarkontot som används för att ansluta till PostgreSQL-databasen som är installerad med Tableau Server.</td></tr><tr><td>--repository-ssl-mode</td><td><p>Nej</p></td><td>Föredra</td><td><p>SSL-läge för Tableau Server-lagringsplatsen:</p><p><b>Föredra</b> SSL eller <b>Kräv</b> SSL för att konfigurera SSL-anslutningar till Tableau-lagringsplatsen.</p><p><b>Avaktivera</b> för att aldrig använda SSL för att göra Tableau Server-lagringsplatsanslutningar.</p></td></tr><tr><td>--repository-ssl-thumbprint</td><td><p>Nej</p></td><td>Null</td><td>Du kan välja att antingen tillhandahålla tumavtrycket som genererades av Tableau Server, eller kopiera filen <b>server.crt</b> till datorn som kör Resource Monitoring Tool Server (RMT Server). Om du väljer att kopiera certifikatfilen behöver du inte ange tumavtrycket. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/ssl_config_direct_cx.htm" class="xref">Konfigurera Postgres SSL för att tillåta direktanslutningar från klienter</a>.</td></tr></tbody></table>
    2. Ladda ner startfilen till en plats som kan nås från Tableau Server-noderna.
        
        `rmtadmin bootstrap-file --env=<myenvironment> --filename=<The absolute or relative path including the file name>`
5. **Valfritt steg – endast om du inte använder SSD:** Resource Monitoring Tool är optimerad för SSD som standard. Om du inte använder SSD-programvara kör du kommandot:
    
    `sudo /opt/tableau/tabrmt/master/tabrmt-master optimize --no-ssd`

**Installera RMT-servern:**

1. **Kör installationsprogrammet för RMT-servern:**
    
    1. Ladda ner installationsprogrammet för RMT Server och spara det till en plats som du kan komma åt från datorn där du planerar att installera RMT Server.
    2. Öppna kommandotolken som administratör.
    3. Navigera till platsen där installationsprogrammet för RMT Server finns och kör exe-filen med följande kommando
        
        `Tabrmt-Master-64bit-<version>.exe /silent ACCEPTEULA=1`
        
        > [!TIP]
        > 
        > **Obs!** Använd växeln /silent eller /quiet för att köra installationen obevakad och utan att visa användargränssnitt eller uppmaningar.
        
        Standardmappen för installation brukar vara följande: _C:\\Program Files\\Tableau\\Tableau Resource Monitoring Tool\\master_. Om du vill ange en annan installationsplats kör du följande kommando:
        
        `Tabrmt-Master-64bit-<version>.exe /silent ACCEPTEULA=1 InstallFolder="D:\Tableau Resource Monitoring Tool\master"`
        
        Fullständig lista över egenskaper och växlar för installationskommandon finns i [detta avsnitt](#Windows-install-switches) nedan.
    
    Detta installerar paketet och nödvändiga tillbehör, bland annat RabbitMQ, Erlang och en PostgreSQL-databas. Databasen PostgreSQL används för att lagra användningsdata som har samlats in från Tableau Server. Installationsprogrammet fortsätter sedan genom att installera RMT-servern.
2. **Konfigurera RMT-servern:**
    1. Kör följande kommando och ange alternativen:
        
        `rmtadmin master-setup [options]`
        
        Konfigurationsalternativ kan anges via kommandotolken eller via en konfigurationsfil. Om du inte anger alternativen kommer standardvärden att tillämpas med undantag av administratörens lösenord. Administratörens användarnamn ställs in på ”admin” och du ombes mata in lösenordet.
        
        Exempelkommando som inkluderar den nödvändiga lösenordsparametern:
        
        `rmtadmin master-setup --admin-username=<name of the administrator user> --admin-password=<administrator user password>`
        
        Följande tabell anger alla nödvändiga alternativ och vissa alternativ som används ofta för att konfigurera RMT Server. En fullständig lista över konfigurationsalternativ finns i [Kommandoradsverktyget rmtadmin](https://help.tableau.com/current/server-linux/sv-se/rmt-admin-cmdline.htm).
        
        **Obs!** Alternativet Kräv HTTPS säkerställer säker kommunikation mellan RMT Server och användare. När du behöver HTTPS för kommunikationer måste du också välja ett läge för certifikatet som ska användas för dessa kommunikationer. Tabellen nedan inkluderar de olika alternativen. Lär dig mer om dessa lägen och certifikat genom att läsa avsnittet [Installera Tableau Resource Monitoring Tool](https://help.tableau.com/current/server-linux/sv-se/rmt-admin-installation.htm#ssl-win)
        
        <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col></colgroup><thead><tr><th>Alternativ</th><th>Krävs?</th><th>Standard</th><th>Beskrivning</th></tr></thead><tbody><tr><td>admin-password</td><td><p>Ja</p><p>Lösenord kan tillhandahållas i kommandoraden eller i en fil som innehåller lösenordet som ska användas. Om inget av dem anges blir du ombedd att ange lösenordet.</p></td><td>Ej tillämpligt</td><td>Lösenordet för administratörsanvändaren.</td></tr><tr><td>admin-password-file</td><td><p>Nej</p><p>Lösenord kan tillhandahållas i kommandoraden eller i en fil som innehåller lösenordet som ska användas. Om inget av dem anges blir du ombedd att ange lösenordet.</p></td><td>Ej tillämpligt</td><td>Filen där lösenordet för administratörsanvändare lagras.</td></tr><tr><td>admin-username</td><td>Nej</td><td>admin</td><td>Användarnamnet för administratörsanvändaren.</td></tr><tr><td>http-port</td><td>Nej</td><td>80</td><td>&nbsp;</td></tr><tr><td>require-https</td><td>Nej</td><td>Sant</td><td>Omdirigera http-trafik till HTTPS.</td></tr><tr><td>https-certificate-mode</td><td>Nej</td><td><p><b>Standard </b></p><p>Tillgängliga alternativ:</p><ul><li>Standard</li><li>Arkiv</li><li>Lokal</li></ul></td><td><p>Typen av certifikatsökning som ska utföras för HTTPS-certifikatet.</p><p><b>Standard:</b> i det här läget används det självsignerade standardcertifikatet som tillhandahålls av installationsprogrammet.</p><p><b>Arkiv:</b> denna funktion låter dig mata in tumavtrycket av ett certifikat i Windows certifikatarkiv.</p><p><b>Lokalt:</b> låter dig ange ett filbaserat certifikat i mappen <i> &lt;installationskatalog&gt;\config</i>. Standardsökvägen är <i>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master</i>\.</p></td></tr><tr><td>https-certificate-store-thumbprint</td><td>Nej</td><td>Null</td><td>HTTPS-certifikatets hash/tumavtryck som du ska söka efter i certifikatläget ”Arkiv”.</td></tr><tr><td>https-certificate-local-name</td><td>Nej</td><td><p>Null</p><p>Obs! Om detta inte anges, installeras <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> med ett självsignerat certifikat och använder det certifikatet för HTTPS-kommunikationer.</p></td><td>Namnet på HTTPS-certifikatfilen utan filtillägget.</td></tr><tr><td>https-certificate-local-password</td><td>Nej</td><td>Null</td><td>Lösenord som används för HTTPS-certifikatet.</td></tr><tr><td>https-certificate-local-password-file</td><td>Nej</td><td>Null</td><td>Sökvägen till filen som innehåller lösenord som används för HTTPS-certifikatet.</td></tr></tbody></table>
3. **Skapa en miljö:**
    
    1. Kör följande kommando för att skapa en miljö:
        
        `rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account>`
        
        Konfigurera miljön med alternativen som finns tillgängliga för detta kommando. Här är några viktiga konfigurationsalternativ att tänka på:
        
        - Konfigurationer för Tableau Server REST API och Tableau Server-lagringsplats används för att kommunicera med Tableau Server. Konfiguration av Tableau Server-lagringsplatsen är valfritt men det är en föredragen metod för åtkomst till Tableau Server.
        - Du kan välja att konfigurera en krypterad anslutning när RMT ansluter till en Tableau Server-lagringsplats. För att använda SSL-anslutningar mellan RMT och Tableau Server-lagringsplatsdatabasen, måste Tableau Server konfigureras för att använda SSL. Mer information finns [Konfigurera SSL för intern Postgres-kommunikation](https://help.tableau.com/current/server-linux/sv-se/ssl_config_postgres.htm).
        
        Följande tabell anger några vanliga alternativ. Se [Kommandoradsverktyget rmtadmin](https://help.tableau.com/current/server-linux/sv-se/rmt-admin-cmdline.htm)för en fullständig lista över alternativ.
        
        <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col style="width: 234px;"></colgroup><thead><tr><th>Alternativ</th><th>Krävs?</th><th>Standard</th><th>Beskrivning</th></tr></thead><tbody><tr><td>--name</td><td>Ja</td><td>Ej tillämpligt</td><td>Miljöns namn.</td></tr><tr><td>--gateway-url</td><td><p>Ja</p><p>&nbsp;</p></td><td>Ej tillämpligt</td><td><p>URL-adressen som används för att komma åt Tableau Server-gateway.</p></td></tr><tr><td>--version</td><td>Ja</td><td>Ej tillämpligt</td><td>Tableau Server-version som miljön kommer att övervaka.</td></tr><tr><td>--api-username</td><td>Nej</td><td>Null</td><td>Användarnamnet för kontot som används för att ansluta till Tableau Servers API:er. Användarkontot ska vara en Tableau Server-administratör med åtkomst till alla Tableau Server-platser.</td></tr><tr><td>--api-password</td><td><p>Nej</p><p>(Om du anger användarnamnet för Tableau API ska du antingen mata in lösenordet eller ange sökvägen och filen som innehåller lösenordet)</p></td><td><p>Null</p></td><td><p>Lösenord för Tableau Server API-användarkontot som används för att ansluta till Tableau Servers API:er.</p></td></tr><tr><td>--api-password-file</td><td>Nej</td><td>Null</td><td>Sökvägen till filen och namnet på filen som innehåller lösenordet för Tableau Server API-användarkontot.</td></tr><tr><td>--repository-server</td><td>Ja</td><td><p>Null</p></td><td>Detta är servernamnet för PostgreSQL-databasen som installerades med Tableau Server</td></tr><tr><td>--repository-port</td><td>Ja</td><td>Null</td><td>Portnumret för Tableau Server-lagringsplatsdatabasen.</td></tr><tr><td>--repository-username</td><td>Ja</td><td>Null</td><td><p>Användarnamn som används för att ansluta till PostgreSQL-databasen som installerades med Tableau Server-lagringsplatsen.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> öppnar Tableau Server-lagringsplatsdatabasen direkt av prestandaskäl. För att detta ska fungera måste åtkomst till lagringsplatsen vara aktiverad, med ett lösenord angivet för <b>skrivskyddade</b> databasanvändare. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/perf_collect_server_repo.htm#Get" class="xref">Aktivera åtkomst till Tableau Server-lagringsplatsen</a>.</p></td></tr><tr><td>--repository-password</td><td>Ja</td><td>Null</td><td><p>Lösenord för användarkontot som används för att ansluta till PostgreSQL-databasen som är installerad med Tableau-servern.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> öppnar Tableau Server-lagringsplatsdatabasen direkt av prestandaskäl. För att detta ska fungera måste åtkomst till lagringsplatsen vara aktiverad, med ett lösenord angivet för <b>skrivskyddade</b> databasanvändare. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/perf_collect_server_repo.htm#Get" class="xref">Aktivera åtkomst till Tableau Server-lagringsplatsen</a>.</p></td></tr><tr><td>--repository-password-file</td><td>Nej</td><td>Null</td><td>Sökvägen inklusive namnet på filen som innehåller lösenordet för användarkontot som används för att ansluta till PostgreSQL-databasen som är installerad med Tableau Server.</td></tr><tr><td>--repository-ssl-mode</td><td><p>Nej</p></td><td>Föredra</td><td><p>SSL-läge för Tableau Server-lagringsplatsen:</p><p><b>Föredra</b> SSL eller <b>Kräv</b> SSL för att konfigurera SSL-anslutningar till Tableau-lagringsplatsen.</p><p><b>Avaktivera</b> för att aldrig använda SSL för att göra Tableau Server-lagringsplatsanslutningar.</p></td></tr><tr><td>--repository-ssl-thumbprint</td><td><p>Nej</p></td><td>Null</td><td>Du kan välja att antingen tillhandahålla tumavtrycket som genererades av Tableau Server, eller kopiera filen <b>server.crt</b> till datorn som kör Resource Monitoring Tool Server (RMT Server). Om du väljer att kopiera certifikatfilen behöver du inte ange tumavtrycket. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/ssl_config_direct_cx.htm" class="xref">Konfigurera Postgres SSL för att tillåta direktanslutningar från klienter</a>.</td></tr></tbody></table>
    2. Ladda ner startfilen till en plats som kan nås från Tableau Server-noderna.
        
        `rmtadmin bootstrap-file --env=<myenvironment> --filename=<The absolute or relative path including the file name>`

### Egenskaper och växlar för Windows-installation

Växlar:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Växla</th><th>Beskrivning</th><th>Kommentarer</th></tr></thead><tbody><tr><td><code>/install | /uninstall</code></td><td>Kör installationsprogrammet för att installera eller avinstallera <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</td><td><p>Standardinställningen är att installera och visa användargränssnittet och alla prompter. Om inget register anges med egenskapen InstallFolder för en ny installation, antar programmet att du vill använda mappen C<i>:\Program Files\Tableau\Tableau Resource Monitoring Tool\master</i>. Om <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> redan har installerats antar installationsprogrammet att du vill använda samma sökväg som den aktuella installationen.</p><p>Ta bort <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> helt, inklusive dataregistret, genom att skriva <code>/uninstall DELTEDATADIR=1</code></p></td></tr><tr><td><code>/passive</code></td><td>Kör installationsprogrammet med minimalt användargränssnitt och inga frågor.</td><td>&nbsp;</td></tr><tr><td><code>/quiet | /silent</code></td><td>Kör installationsprogrammet i obevakat, helt tyst läge. Inget webbgränssnitt och inga uppmaningar visas.</td><td>Använd antingen /quiet eller /silent, inte båda.</td></tr><tr><td><code>/norestart</code></td><td>Kör installationsprogrammet utan att starta om Windows, även om omstart krävs.</td><td>I vissa sällsynta fall kan en omstart inte förhindras även när detta alternativ väljs. Det är mest sannolikt att detta inträffar när en tidigare omstart av systemet hoppades över. Till exempel om omstart hoppades över när annan programvara installerades.</td></tr><tr><td><code>/log &lt;log-file&gt;</code></td><td>Logginformation för angiven fil och sökväg. Loggfiler skapas som standard i mappen %TEMP% med namnkonventionen Tableau_Resurs_Övervakning_Verktyg_&lt;version_kod&gt;.</td><td><p>Om ingen filsökväg anges skrivs loggfilen till TEMP-mappen - <i>C:\Användare\&lt;användarnamn&gt;\Programdata\Lokal\Temp</i>. Kontrollera om det finns några fel i loggfilen efter installationen.</p><p>Exempel: <code>&lt;Setup file&gt; /quiet /log="C:\Tableau\Logs\RmtInstall</code></p></td></tr></tbody></table>

Egenskaper:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Egenskap</th><th>Beskrivning</th><th>Kommentarer</th></tr></thead><tbody><tr><td><code>InstallFolder=&lt;path\to\installation\directory&gt;</code></td><td>Installera på angiven icke-standard installationsplats.</td><td><p>Anger den plats där RMT ska installeras. Om denna funktion inte används installeras RMT i <i>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master</i>.</p><p>Exempel: <code>&lt;Setup file&gt; /silent InstallFolder="D:\Tableau\Tableau Resource Monitoring Tool\master"</code></p></td></tr><tr><td><code>ACCEPTEULA=1|0</code></td><td>Godkänn slutanvändaravtalet (EULA). Krävs för tyst, ljudlös och passiv installation på både initiala och ytterligare noder. 1 = sant, acceptera licensavtalet, 0 = falskt, acceptera inte licensavtalet.</td><td>Om detta inte ingår vid användning av /passive, /silent eller /quiet, misslyckas installationen ljudlöst. Om den ingår men är inställd på 0 misslyckas installationen.</td></tr></tbody></table>

## Vem kan göra detta?

För att kunna installera Resource Monitoring Tool måste du ha följande:

**Windows**

- Administratörsbehörigheter på den dator du installerar Resource Monitoring Tool på.
- Administratörsroll på Tableau Server.
- Resource Monitoring Tool\-administratörskonto.

Linux

- Fullständig sudo-åtkomst för användarkontot som används för att installera agenten.
- Administratörskonto för Resource Monitoring Tool

## Nästa steg

[Installera Agent med kommandoraden](https://help.tableau.com/current/server-linux/sv-se/rmt-admin-agent-install-cli.htm)