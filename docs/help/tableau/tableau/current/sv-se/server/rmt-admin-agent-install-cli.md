---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 71cbcb03b234497f22482840dd493ac1cb9a40a413a7ccb4bf86b9135e884c5d
title: Installera Agent med kommandoraden
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/rmt-admin-agent-install-cli.md
canonical_url: https://help.tableau.com/current/server/sv-se/rmt-admin-agent-install-cli.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7035892d5f88c6c18de182a0466c12478331661f3b9ba454e67b1a27590db5ef
description: Install the Resource Monitoring Tool Agent using the command line.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Installera Agent med kommandoraden

Agenten är en lätt process som förbrukar minimala serverresurser och skickar data till Resource Monitoring Tool Server (RMT-server). Installera Resource Monitoring Tool agenten på var och en av dina Tableau-servernoder. Om du vill installera och registrera en agent hämtar du konfigurationsstartfilen för agenten och sparar den på en plats som är tillgänglig från Resource Monitoring Tool agentnoderna.

I det här avsnittet beskrivs de steg du kan använda för att installera Resource Monitoring Tool\-agenten med hjälp av kommandoraden. Installation från kommandoraden stöds på både Windows- och Linux-operativsystem.

I ett försök att verkställa våra företagsvärderingar om jämlikhet har vi ändrat icke-inkluderande terminologi där det är möjligt. Vi behåller den befintliga terminologin eftersom ändrade villkor på vissa platser kan orsaka en brytande förändring. Därför kan du fortsätta att se villkoren i CLI-kommandon och -alternativ, installationsmappar, konfigurationsfiler och andra instanser. Mer information finns i [Om Tableau-hjälpen](https://help.tableau.com/current/tableau/sv-se/about-tableau-help.htm).

## Innan du installerar

- Ladda ner bootstrap-filen och spara den på en plats som är tillgänglig för de noder där du ska installera RMT-agenten. **Startfiler är endast giltiga i 24 timmar efter de laddas ner. Du måste återskapa startfilen om den du använder är mer än 24 timmar gammal.**
- Agentregistreringen måste kommunicera både via en https-slutpunkt och RabbitMQ för att slutföras. Kontrollera att båda portarna 443 och 5672 är öppna för dessa kommunikationer.

**Installera och konfigurera agenten:**

1. Ladda ner startfilen till en plats som kan nås från Tableau Server-noderna.
    
    `rmtadmin bootstrap-file --env=<myenvironment> --filename<The absolute or relative path including the file name>`
2. Kör installationsprogrammet för agenten:
    1. Hämta installationsprogrammet för agenten och spara det på en plats som du kan komma åt från Tableau Server-datorer.
    2. Öppna kommandotolken som administratör.
    3. Navigera till platsen där installationsprogrammet för agenten finns och kör **exe**\-filen med följande kommando
        
        `Tabrmt-Agent-64bit-<version>.exe /silent ACCEPTEULA=1 RUN_AS_USER_CUSTOM=1 RUN_AS_USERNAME=<username> RUN_AS_PASSWORD=<password>`
        
        Från och med 2021.4 måste du ange ett Kör som användare-konto för agenten. Det här kontot används för att komma åt Tableau Server för insamling av övervakningsinformation.
        
        För Kör som-användarkontot anger du samma konto som du för närvarande använder som användarkonto för Tableau Server. Om kontoinformationen som du anger inte är samma som på Tableau Server kan agenten inte samla in övervakningsdata på noden.
        
        - Använd RUN\_AS\_NETWORK\_SERVICE=1 om tabellservern är konfigurerad för att använda nätverkstjänstkontot som Kör som-användare.
        - Använd RUN\_AS\_USER\_CUSTOM=1 om tabellservern är konfigurerad för att använda en anpassad användare. Använd samma kontoinloggningsuppgifter som anges för Tableau Server.
        
        Standardmappen för installation brukar vara följande: _C:\\Program Files\\Tableau\\Tableau Resource Monitoring Tool\\agent_. Om du vill ange en annan installationsplats kör du följande kommando:
        
        `Tabrmt-Agent-64bit-<version>.exe/silent ACCEPTEULA=1 RUN_AS_USER_CUSTOM=1 RUN_AS_USERNAME=<username> RUN_AS_PASSWORD=<password> InstallFolder="D:\Tableau Resource Monitoring Tool\agent"`
        
        > [!TIP]
        > 
        > **Obs!** Använd växeln /silent eller /quiet för att köra installationen obevakad och utan att visa användargränssnitt eller uppmaningar.
3. Registrera agenten:
    1. Kör följande kommando för att registrera agenten:
        
        `rmtadmin register <bootstrap file path\file> --server-name=<Friendly name of machine> --server-description=<server description> --username <name of the RMT admin user> --password <password for the user account>`
        
        I följande tabell visas konfigurationsalternativen som används för att registrera agenten:
        
        <table style="width: 100%;" class="TableStyle-Basic-Border"><colgroup><col><col><col><col></colgroup><thead><tr><th>Alternativ</th><th>Krävs?</th><th><p>Standard</p></th><th>Beskrivning</th></tr></thead><tbody><tr><td>--bootstrap file</td><td>Ja</td><td>&lt;ingen&gt;</td><td>Sökvägen till startfilen.</td></tr><tr><td>--username</td><td>Ja</td><td>&lt;ingen&gt;</td><td>Detta brukar vara administratörsanvändaren som du skapade under installation av RMT Server.</td></tr><tr><td>--password</td><td>Ja</td><td>&lt;ingen&gt;</td><td>Detta ät lösenordet till användarkontot</td></tr><tr><td>--password-file</td><td><p>Nej</p><p>Lösenord kan anges på kommandoraden eller i en fil som innehåller lösenordet. Om inget av dem anges blir du ombedd att ange lösenordet.</p></td><td>&lt;ingen&gt;</td><td>Sökväg inklusive filnamnet där lösenordet lagras.</td></tr><tr><td>--server-name</td><td>Nej</td><td>Datorns värdnamn</td><td>Namnet på datorn där agenten är installerat. Om inget alternativ anges visar detta fält som standard datorns värdnamn.</td></tr><tr><td>--server-description</td><td>Nej</td><td>&lt;ingen&gt;</td><td>Beskrivning av datorn som agenten är installerad på. Om inget alternativ anges förblir detta fält tomt.</td></tr></tbody></table>
        
        ### Egenskaper och växlar för Windows-installation
        
        **Växlar:**
        
        | Växel | Beskrivning | Kommentarer |
        | --- | --- | --- |
        | `/passive` | Kör installationsprogrammet med minimalt användargränssnitt och inga frågor. |   |
        | `/quiet | /silent` | Kör installationsprogrammet i obevakat, helt tyst läge. Inget webbgränssnitt och inga uppmaningar visas. | Använd antingen /quiet eller /silent, inte båda. |
        
        Egenskaper:
        
        <table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Egenskap</th><th>Beskrivning</th><th>Kommentarer</th></tr></thead><tbody><tr><td><code>InstallFolder=&lt;path\to\installation\directory&gt;</code></td><td>Installera på angiven icke-standard installationsplats.</td><td><p>Anger den plats där RMT ska installeras. Om denna funktion inte används installeras RMT i <i>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master</i>.</p><p>Exempel: <code>&lt;Setup file&gt; /silent InstallFolder="D:\Tableau\Tableau Resource Monitoring Tool\agent"</code></p></td></tr><tr><td><code>ACCEPTEULA=1|0</code></td><td>Godkänn slutanvändaravtalet (EULA). Krävs för tyst, ljudlös och passiv installation på både initiala och ytterligare noder. 1 = sant, acceptera licensavtalet, 0 = falskt, acceptera inte licensavtalet.</td><td>Om detta inte ingår vid användning av /passive, /silent eller /quiet, misslyckas installationen ljudlöst. Om den ingår men är inställd på 0 misslyckas installationen.</td></tr></tbody></table>

**Installera och konfigurera agenten:**

1. **Installera:**
    1. Hämta installationsprogrammet .rpm eller .deb för agenten och spara det på en plats som du kan komma åt från datorn där du planerar att installera agenten.
    2. Kör kommandot för att installera agenten där <version> formateras som större-mindre-underhåll:
        
        För RHEL-liknande distributioner som inkluderar CentOS:
        
        `sudo yum install Tabrmt-Agent-x86_64-<version>.rpm`
        
        För Ubuntu:
        
        `sudo apt install Tabrmt-Agent-amd64-<version>.deb`
2. **Initiera RMT-agenten:**
    
    Du måste uttryckligen acceptera slutanvändaravtalet (EULA) när RMT-agenten initieras. Du har även möjligheten att ange icke standardkonfigurationer. Kör följande kommando för att initiera RMT-agenten med en standardkonfiguration:
    
    sudo /opt/tableau/tabrmt/agent/install-scripts/initialize-rmt-agent --accepteula
    
    Slutanvändaravtalet (EULA) finns i mappen `/opt/tableau/tabrmt/agent/docs`.
    
    Från och med version 2023.1 kan ett anpassat Kör som-konto anges och detta används av RMT, såväl som andra konfigurationsalternativ. Som standard skapar och använder RMT ett konto som namnges `rmt-agent` att köra under. Inkludera alternativet `--unprivileged-user` när initialiseringsskriptet körs för att ange ett anpassat Kör som-konto som ska användas av RMT-agenten. Se [Alternativ för RMT-agentens initieringsskript](https://help.tableau.com/current/server/sv-se/rmt-install-init-agent-opts.htm#RMTServerInitOpts) för information om alla tillgängliga reglage för skriptet `initialize-rmt-agent`.
3. **Registrera:**
    1. Logga ut och logga in som _tabrmt-agentanvändare_ så att du kan köra rtmadmin-kommandon som alltid kräver att du är inloggad som _tabrmt-agentanvändare_. När du loggar in igen skapar du dessutom en ny session där ändringar av gruppmedlemskap har trätt i kraft.
        
        `sudo su --login tabrmt-agent`
    2. Kör följande kommando och ange sökvägen till startfilen. Ange ett eget namn och en beskrivning av noden där agenten installeras.
        
        `rmtadmin register <bootstrap file path\file> --server-name=<Friendly name of machine> --agent-description=<server description> --username=<name of the RMT admin user>`
        
        Du uppmanas att ange lösenordet för RMT-administratören.
        
        **Obs!** Användaren av `tabrmt-agent` kör som standard kommandon från basarbetskatalogen: `/var/opt/tableau/tabrmt/agent`, så du måste därför ange den fullständiga sökvägen. Om du till exempel placerade startfilen i den rekommenderade mappen `/var/opt/tableau/tabrmt/agent/bootstrap/` skulle filsökvägen vara `/var/opt/tableau/tabrmt/agent/bootstrap/<bootstrap_file_name>.json`.
        
        I följande tabell visas konfigurationsalternativen som används för att registrera agenten:
        
        <table style="width: 100%;" class="TableStyle-Basic-Border"><colgroup><col><col><col><col></colgroup><thead><tr><th>Alternativ</th><th>Krävs?</th><th>Standard</th><th>Beskrivning</th></tr></thead><tbody><tr><td>--bootstrap file</td><td>Ja</td><td>&lt;ingen&gt;</td><td>Sökvägen till startfilen.</td></tr><tr><td>--username</td><td>Ja</td><td>&lt;ingen&gt;</td><td>Detta brukar vara administratörsanvändaren som du skapade under installation av RMT Server.</td></tr><tr><td>--password</td><td>Ja</td><td>&lt;ingen&gt;</td><td>Detta ät lösenordet till användarkontot</td></tr><tr><td>&nbsp;</td><td><p>Nej</p><p>Lösenord kan anges på kommandoraden eller i en fil som innehåller lösenordet. Om inget av dem anges blir du ombedd att ange lösenordet.</p></td><td>&lt;ingen&gt;</td><td>Sökväg inklusive filnamnet där lösenordet lagras.</td></tr><tr><td>--server-name</td><td>Nej</td><td>Datorns värdnamn</td><td>Namnet på datorn där agenten är installerat. Om inget alternativ anges visar detta fält som standard datorns värdnamn.</td></tr><tr><td>--server-description</td><td>Nej</td><td>&lt;ingen&gt;</td><td>Beskrivning av datorn som agenten är installerad på. Om inget alternativ anges förblir detta fält tomt.</td></tr></tbody></table>

### Installera en agent på en Tableau Server med flera noder

Kör stegen som beskrivs ovan på var och en av noderna i Tableau Server. Du kan se alla noder där agenten är installerad i RMT-serverns webbgränssnitt.

## Vem kan göra detta?

För att kunna installera Resource Monitoring Tool måste du ha följande:

**Windows:**

- Administratörsbehörigheter på den dator du installerar Resource Monitoring Tool på.
- Administratörsroll på Tableau Server.

**Linux:**

- Fullständig sudo-åtkomst för användarkontot som används för att installera agenten.

## Nästa steg

[Konfigurera Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/sv-se/rmt-config-index-config.htm)