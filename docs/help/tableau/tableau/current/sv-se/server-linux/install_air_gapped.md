---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2170d4ab9f3ddba331283883a687745df7993b36310b3b0cc95896a78949751f
title: Installera Tableau Server i en frånkopplad miljö
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/install_air_gapped.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/install_air_gapped.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c87dafd37e81e2993c8398480aaec66d6f10331e69b4650c653d7bb9e487b756
description: Install and activate Tableau Server in a disconnected, air-gapped environment.
---
[Hoppa till huvudinnehåll](#main-content)

# Installera Tableau Server i en frånkopplad miljö

Du kan installera Tableau Server i en frånkopplad miljö som inte har någon extern nätverksåtkomst. Sådana frånkopplade miljöer används när hög säkerhet behövs för att förhindra dataintrång eller för att skydda mot hackning. Frånkopplade miljöer har ingen internetåtkomst, ingen extern nätverksåtkomst, ingen extern trådlös åtkomst o.s.v. Det enda sättet att få programvara och data in i eller ut ur en frånkopplad miljö är genom att använda flyttbara medier, såsom USB-minnen eller skrivbara optiska CD-skivor eller DVD-skivor.

Installation av Tableau Server i en frånkopplad miljö är en avancerad uppgift för IT-administratörer som är bekanta med säkerhetsöverväganden, bästa praxis och fallgropar vid installation av programvara i frånkopplade miljöer.

Följande Tableau Server\-funktioner finns inte tillgängliga eller har reducerade funktioner i en frånkopplad miljö:

- **Kartor** – Tableau Server använder kartdata på en extern värd som standard. Från och med version 2020.4.0 kan du konfigurera Tableau Server för att använda offlinekartor. Med tidigare versioner av Tableau är kartor inte tillgängliga i en frånkopplad miljö, om du inte också installerar en kartserver i den frånkopplade miljön. Mer information finns i [Visa kartor i en frånkopplad miljö](#Maps).
- **Licensiering** – Tableau Server måste ansluta till internet för att aktivera produktnycklarna. Du kan dock [aktivera produktnycklarna manuellt](#Activati).
- **Externa data** – Data som finns utanför din frånkopplade miljö är inte tillgängliga.

## Förutsättningar

För att kunna installera Tableau Server i en frånkopplad miljö behöver du följande:

- En betrodd dator med begränsad internetåtkomst, som du kan använda för att ladda ner de installationspaket och resurser som krävs av Tableau Server. En betrodd dator som har skannats och rensats från virus och skadliga program.
- Betrodda flyttbara medier som du kan använda för att överföra den nedladdade programvaran till din frånkopplade miljö. Betrodda flyttbara medier är flyttbara medier som är nya och oanvända, och kommer från en välrenommerad eller känd källa. Betrodda flyttbara medier har skannats och kontrollerats, så att de inte innehåller virus eller skadliga program.
- Frånkopplad miljö med datorer och lagring som uppfyller [kraven](https://help.tableau.com/current/server-linux/sv-se/server_hardware_min.htm) för att installera Tableau Server.

## Installera Tableau Server på en frånkopplad dator som kör Linux

Det enklaste sättet att installera Tableau Server på en dator i en frånkopplad miljö är att göra det innan datorn placeras i den frånkopplade miljön. Om det inte går måste du ladda ner de paket som krävs till en betrodd dator utanför den frånkopplade miljön:

1. Ladda ned Tableau Server installationspaketet på en betrodd dator utanför den frånkopplade miljön med Internetåtkomst.
2. Extrahera listan över beroende paket:
    
    **På Ubuntu:**
    
    `dpkg --field <debfile> Depends` (där `<debfile>` är namnet på det .deb-paket du har laddat ner från Tableau).
    
    **Exempelkommando:**
    
    `dpkg --field tableau-server-linux-1.deb Depends`
    
    Exempelutdata:
    
    `ca-certificates, fontconfig, net-tools, bash-completion, ca-certificates-java, freeglut3, libegl1-mesa, libfreetype6, libgssapi-krb5-2, libxcomposite1, libxrender1, libxslt1.1, lsb-core`
    
    **På RHEL- och RHEL-liknande Linux-distributioner:**
    
    `yum -q deplist <RPM file>` (där `<RPM file>` är det .rpm-paket du har laddat ner från Tableau).
    
    **Exempelkommando:**
    
    `yum -q deplist tableau-server-linux_1.rpm`
    
    Exempelutdata:
    
    package: tableau-server-10400.17.0703.1600.x86\_64 10400-17.0703.1600
    dependency: /bin/sh
    provider: bash.x86\_64 4.2.46-21.el7\_3
    dependency: bash-completion
    provider: bash-completion.noarch 1:2.1-6.el7
    dependency: ca-certificates
    provider: ca-certificates.noarch 2017.2.14-70.1.el7\_3
    dependency: fontconfig
    provider: fontconfig.x86\_64 2.10.95-10.el7
    provider: fontconfig.i686 2.10.95-10.el7
    dependency: freeglut
    provider: freeglut.x86\_64 2.8.1-3.el7
    provider: freeglut.i686 2.8.1-3.el7
    dependency: freetype
    provider: freetype.x86\_64 2.4.11-12.el7
    provider: freetype.i686 2.4.11-12.el7
    dependency: krb5-libs
    provider: krb5-libs.x86\_64 1.14.1-27.el7\_3
    provider: krb5-libs.i686 1.14.1-27.el7\_3
    dependency: libXcomposite
    provider: libXcomposite.x86\_64 0.4.4-4.1.el7
    provider: libXcomposite.i686 0.4.4-4.1.el7
    dependency: libXrender
    provider: libXrender.x86\_64 0.9.8-2.1.el7
    provider: libXrender.i686 0.9.8-2.1.el7
    dependency: libxslt
    provider: libxslt.x86\_64 1.1.28-5.el7
    provider: libxslt.i686 1.1.28-5.el7
    dependency: mesa-libEGL
    provider: mesa-libEGL.x86\_64 11.2.2-2.20160614.el7
    provider: mesa-libEGL.i686 11.2.2-2.20160614.el7
    dependency: net-tools
    provider: net-tools.x86\_64 2.0-0.17.20131004git.el7
    dependency: redhat-lsb-core
    provider: redhat-lsb-core.x86\_64 4.1-27.el7.centos.1
    provider: redhat-lsb-core.i686 4.1-27.el7.centos.1
3. Ladda ner vart och ett av de beroende paketen:
    
    **På Ubuntu:**
    
    `apt-get download <package1> <package2>…`
    
    **På RHEL- och RHEL-liknande Linux-distributioner:**
    
    `yumdownloader <package1> <package2>…`
4. Överför paketen till ditt flyttbara medium.
5. För in det flyttbara medium som innehåller Tableau Server\-installationspaketet och beroende paket och [kör sedan installationsprogrammet](https://help.tableau.com/current/server-linux/sv-se/setup.htm) på den frånkopplade datorn.
6. När installationen har slutförts kan du aktivera Tableau Server\-produktnycklarna. Mer information finns i [Aktivera Tableau Server i en frånkopplad miljö](#Activati).

## Aktivera Tableau Server i en frånkopplad miljö

Eftersom en frånkopplad dator inte är ansluten till internet måste du aktivera Tableau Server manuellt.

## Översikt över offlineaktivering

Offlineaktivering av Tableau Server beror på din aktiveringsmetod (med eller utan ATR, Authorization-to-Run).

**Obs!** När du använder ATR och aktiverar en USL-licens för Tableau Server kan du använda antingen **produktnyckelnamnet** eller **ID:t för offlineaktivering**. Vi rekommenderar att du använder nyckelnamnet eftersom du inte behöver fastställa ID:t för offlineaktivering.

Offlineaktivering _utan_ ATR omfattar följande steg:

1. Generera en fil för begäran om offlineaktivering.
2. Kopiera filen för begäran om offlineaktivering till en dator med internetuppkoppling.
3. Ladda upp filen för begäran om offlineaktivering till [Tableaus aktiveringswebbplats](https://www.tableau.com/sv-se/support/activation).
4. Ladda ner den resulterande offlineaktiveringsfilen från webbplatsen. Du använder den här filen för att aktivera Tableau Server

### Ändringar av namn på offlineaktiveringsfiler

Från och med Tableau Server version 2023.1 har Tableaus licenssystem stöd för två underliggande licenstekniker. Ur administrationsperspektiv är den enda konfigurationsskillnaden mellan de två systemen de filtyper som genereras och används för offlineaktivering. Licensieringstekniken fastställs under den första installationen av Tableau Server och kan inte ändras efter installationen.  
  
Den äldre typen av licensieringsteknik (som fortfarande stöds) kallas FlexNet. Den senaste versionen av den här tekniken kallas ATR. Se [Aktivera Tableau Server med tjänsten Auktorisera för körning (ATR)](https://help.tableau.com/current/server-linux/sv-se/atr_service.htm) för mer information. Följande tabell beskriver namngivningsnomenklaturen för de olika teknikerna. Tabellen innehåller även den allmänna referensen.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 33%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th>Allmänt filnamn</th><th>Filnamn i Server ATR</th><th>FlexNet-filnamn</th></tr><tr><td>OfflineActivationRequest</td><td>OfflineActivationRequestFile_ååååMMdd.hhmmss.json</td><td>TableauOfflineActivationRequest.tlq</td></tr><tr><td>OfflineActivationResponse</td><td>OfflineActivationLicensingAtrs.zip</td><td>activation.tlf</td></tr></tbody></table>

**Obs!** Eftersom den här dokumentationen gäller flera versioner av Tableau Server används den allmänna filnamnsreferensen (OfflineActivationRequest och OfflineActivationResponse) i resten av det här avsnittet. Du kan identifiera den licensieringsteknik som Tableau Server\-installationen använder med hjälp av den filtyp som genereras i följande steg.

### Steg 1. Logga in på Tableau Services Manager

- Logga in på Tableau Services Manager (TSM) och kör följande kommando:
    
    `[tsm login](https://help.tableau.com/current/server-linux/sv-se/cli_login.htm) -u <username>`

**Tänk om jag inte kan logga in?**

Det konto du använder för att konfigurera resten av installationen måste vara medlem i gruppen `tsmadmin`, som skapades vid initieringen. Om du vill visa användarkonton i gruppen `tsmadmin` kör du följande kommando:

`grep tsmadmin /etc/group`

Om användarkontot inte ingår i gruppen kör du följande kommando för att lägga till användaren i gruppen `tsmadmin`:

`sudo usermod -G tsmadmin -a <username>`

När du har lagt till användaren i gruppen `tsmadmin` kör du kommandot `tsm login`.

### Steg 2. Ta reda på licenstypen för Tableau Server

Hur du aktiverar Tableau Server skiljer sig åt beroende på vilken licenstyp du kör. Kör följande kommando för att avgöra vilken licenstyp er Tableau Server-distribution har konfigurerats med:

`tsm configuration get -k serverauthorizationtorun.enabled`

Om det här kommandot returnerar `true` har distributionen konfigurerats med licenstypen Server ATR.

Om det här kommandot returnerar `false` har distributionen konfigurerats med en äldre licenstyp.

Gå till steg 3 för den aktuella licenstypen.

### Steg 3 (Server ATR-licenstyp) Generera och kopiera json-innehåll till aktiveringssidan.

Följ de här stegen om Tableau Server-distributionen har konfigurerats med Server ATR-licenstyp. Om servern har konfigurerats med en äldre licenstyp går du till följande avsnitt.

1. Använd TSM på Tableau Server i den frånkopplade miljön för att hämta offlineaktiveringsfilen. Vid en kommandotolk:
    
    `tsm licenses get-offline-activation-file -k <product-key> -o <target-directory>`
    
    `<target-directory>` måste finnas. Du kan hämta din produktnyckel i [Tableau-kundportalen](http://customer.tableau.com).
2. Kopiera JSON-filens innehåll.
3. Gå till webbplatsen för [Tableau-offlineaktivering](https://www.tableau.com/sv-se/support/activation) på den internetanslutna datorn, välj Option B - Manually Enter Information from Activation File (Alternativ B – Ange information från aktiveringsfilen manuellt), kopiera JSON-innehållet till de aktuella fälten och klicka sedan på Skicka.
4. Webbplatsen ska visa meddelandet `The activation was successful. Please click here to download your activation file.`
    
    Ladda ner filen OfflineActivationResponse från Tableau och fortsätt till steg 4.

### Steg 3 (äldre licenstyp) Överför data från det frånkopplade systemet till en mall för aktiveringsbegäran.

Följ de här stegen om Tableau Server-driftsättningen har konfigurerats med en äldre licenstyp. Om servern har konfigurerats med Server ATR-licenstypen kör du proceduren ovan.

1. Använd TSM på Tableau Server i den frånkopplade miljön för att hämta offlineaktiveringsfilen. Vid en kommandotolk:
    
    `tsm licenses get-offline-activation-file -k <product-key> -o <target-directory>`
    
    `<target-directory>` måste finnas. Du kan hämta din produktnyckel i [Tableau-kundportalen](http://customer.tableau.com).
2. Gå vidare till steg 5 om du kan kopiera filen för begäran om offlineaktivering (OfflineActivationRequest) från målkatalogen till en dator som har internetåtkomst.
    
    I annat fall, om du inte kan kopiera filen till en annan dator av säkerhetsskäl, så fortsätt med steg 3.
3. Ladda ner och öppna filen [`server_linux.tlq`](https://help.tableau.com/offline/sv-se/server_linux.tlq) i en XML-textredigerare som Anteckningar++ på en betrodd dator som har internetåtkomst.
    
    Du måste skriva ned de värden som listas i steg 4 från den frånkopplade datorn, så att du kan kopiera dem till offlinemallen (`server_linux.tlq`).
4. Uppdatera följande XML-elements i rätt `server_linux.tlq`\-fil med värdena för samma element listade nedan från den frånkopplade datorn.
    
    Alla dator-/hash-värden i .tlq-filerna är hexadecimala värden. De enda giltiga tecknen är 0-9 och A-F. Använd versaler för alla bokstäver.
    
    Lägg inte till ytterligare blanksteg eller radmatningar, och ändra endast de ”X” -tecken du hittar i mallen. Filens format får inte ändras.
    
    Rad 2 – <EntitlementId>
    
    Rad 5 – <ClientVersion>
    
    Rad 5 – <RevisionType> (Det här värdet finns i filen server\_linux.tlq.)
    
    Rad 5 – <MachineIdentifier> (Det här värdet finns i filen server\_linux.tlq.)
    
    Rad 11 – <Value> (Om värdet inte är närvarande, så ta bort platshållaren ”X”, och lämna <Value></Value>.)
    
    Rad 12 – <Value> (Om värdet inte är närvarande, så ta bort platshållaren ”X”, och lämna <Value></Value>.)
    
    Rad 13 – <Value> (Om värdet inte är närvarande, så ta bort platshållaren ”X”, och lämna <Value></Value>.)
    
    Rad 15 – <SequenceNumber>
    
    Rad 61 – <Hash>
5. Ladda upp filen för begäran om offlineaktivering (OfflineActivationRequest) eller den redigerade mallfilen (server\_linux.tlq) till [Tableaus aktiveringswebbplats](https://www.tableau.com/sv-se/support/activation).
6. Webbplatsen ska visa meddelandet `The activation was successful. Please click here to download your activation file.`
    
    Ladda ner filen OfflineActivationResponse och överför den till Tableau Server. Gå vidare till steg 4.

### Steg 4. Initiera eller aktivera din licens

1. Flytta filen OfflineActivationResponse till den frånkopplade datorn med betrodda flyttbara medier.
2. Kör följande kommando:
    
    `tsm licenses activate --license-file <path-and-activation-file>`
    
    Du bör se meddelandet ”`Activation successful.`”, som visar att Tableau Server är aktiverad.

## Visa kartor i en frånkopplad miljö

I en frånkopplad miljö kommer kartor i Tableau Server inte vara tillgängliga som standard, på grund av att det inte finns någon internetåtkomst. Du kan i stället konfigurera Tableau att använda lokala kartor i en frånkopplad miljö med hjälp av stegen nedan.

### Konfigurera Tableau Server att använda offlinekartor:

1. Öppna en kommandotolk som administratör.
2. Anpassa Tableau för att använda lokalt tillgängliga offlinekartor:
    
    tsm configuration set -k [vizqlserver.force\_maps\_to\_offline](https://help.tableau.com/current/server-linux/sv-se/cli_configuration-set_tsm.htm#vizqlserver_offlinemaps) -v true
    
    tsm pending-changes apply