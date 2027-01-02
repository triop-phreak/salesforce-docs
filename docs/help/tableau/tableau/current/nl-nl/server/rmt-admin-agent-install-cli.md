---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d7cf6c92a12cf09a069fbf5f0106166058d12d8b84a916a3e48290832d809aa2
title: De agent installeren via de opdrachtregel
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/rmt-admin-agent-install-cli.md
canonical_url: https://help.tableau.com/current/server/nl-nl/rmt-admin-agent-install-cli.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c197bcfb1a33b94884f144f8af643b793bbd99263371dc8cb6ce1de9bbf331d7
description: Install the Resource Monitoring Tool Agent using the command line.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# De agent installeren via de opdrachtregel

De agent is een lichtgewicht proces dat minimale serverbronnen gebruikt en data naar Resource Monitoring Tool Server (RMT-server) stuurt. Installeer Resource Monitoring Tool\-agent op elk van uw Tableau Server-knooppunten. Om een agent te installeren en te registreren, downloadt u het bootstrap-configuratiebestand voor de agent en slaat u dit op een locatie op die vanaf de Resource Monitoring Tool\-agentknooppunten toegankelijk is.

In dit onderwerp worden de stappen beschreven die u kunt volgen om de Resource Monitoring Tool\-agent via de opdrachtregel te installeren. Installatie via de opdrachtregel wordt ondersteund op zowel Windows- als Linux-besturingssystemen.

In een poging om aan te sluiten bij onze bedrijfswaarden met betrekking tot gelijkwaardigheid, hebben we niet-inclusieve terminologie waar mogelijk aangepast. Omdat het wijzigen van termen op bepaalde plaatsen een ingrijpende verandering kan veroorzaken, handhaven we daar de bestaande terminologie. Het kan dus zijn dat de termen dus nog steeds voorkomen in CLI-opdrachten en -opties, installatiemappen, configuratiebestanden en andere items. Zie [Over Tableau Help](https://help.tableau.com/current/tableau/nl-nl/about-tableau-help.htm) voor meer informatie.

## Voor de installatie

- Download het bootstrap-bestand en sla het op een locatie op die toegankelijk is voor de knooppunten waarop u de RMT-agent gaat installeren. **Bootstrap-bestanden zijn na het downloaden slechts 24 uur geldig. U moet het bootstrap-bestand opnieuw genereren als het bestand dat u gebruikt ouder is dan 24 uur.**
- Registratie van agents moet via zowel een https-eindpunt als RabbitMQ communiceren om te kunnen worden voltooid. Zorg ervoor dat zowel poort 443 als poort 5672 open is voor deze communicatie.

**De agent installeren en configureren:**

1. Download het bootstrap-bestand naar een locatie die toegankelijk is vanaf de Tableau Server-knooppunten.
    
    `rmtadmin bootstrap-file --env=<myenvironment> --filename<The absolute or relative path including the file name>`
2. Voer het installatieprogramma van de agent uit:
    1. Download het installatieprogramma van de agent en sla het op een locatie op die toegankelijk is vanaf Tableau Server-machines.
    2. Open de opdrachtprompt als beheerder.
    3. Navigeer naar de locatie van het installatieprogramma van de agent en voer het **exe.**\-bestand uit met behulp van de volgende opdracht
        
        `Tabrmt-Agent-64bit-<version>.exe /silent ACCEPTEULA=1 RUN_AS_USER_CUSTOM=1 RUN_AS_USERNAME=<username> RUN_AS_PASSWORD=<password>`
        
        Vanaf 2021.4 moet u een Uitvoeren als gebruiker-account voor de agent opgeven. Met dit account krijgt u toegang tot Tableau Server om bewakingsinformatie te verzamelen.
        
        Geef voor het Uitvoeren als gebruiker-account hetzelfde account op dat u momenteel voor het Tableau Server-gebruikersaccount gebruikt. Als de accountdata die u opgeeft niet overeenkomen met die op Tableau Server, kan de agent de bewakingsdata op dat knooppunt niet verzamelen.
        
        - Gebruik RUN\_AS\_NETWORK\_SERVICE=1 als uw Tableau Server is geconfigureerd om het netwerkserviceaccount te gebruiken als de Uitvoeren als-gebruiker.
        - Gebruik RUN\_AS\_USER\_CUSTOM=1 als uw Tableau Server is geconfigureerd om een aangepaste gebruiker te gebruiken. Gebruik dezelfde accountreferenties als die welke voor Tableau Server zijn opgegeven.
        
        De standaardinstallatiemap ziet er meestal als volgt uit: _C:\\Program Files\\Tableau\\Tableau Resource Monitoring Tool\\agent_. Als u een andere installatielocatie wilt opgeven, voert u de volgende opdracht uit:
        
        `Tabrmt-Agent-64bit-<version>.exe/silent ACCEPTEULA=1 RUN_AS_USER_CUSTOM=1 RUN_AS_USERNAME=<username> RUN_AS_PASSWORD=<password> InstallFolder="D:\Tableau Resource Monitoring Tool\agent"`
        
        > [!TIP]
        > 
        > **Opmerking:** gebruik de schakeloptie /silent of /quiet om de installatie onbeheerd uit te voeren, zonder dat er een gebruikersinterface of prompts worden weergegeven.
3. Registreer de agent:
    1. Voer de volgende opdracht uit om de agent te registreren:
        
        `rmtadmin register <bootstrap file path\file> --server-name=<Friendly name of machine> --server-description=<server description> --username <name of the RMT admin user> --password <password for the user account>`
        
        In de volgende tabel staan de configuratieopties die worden gebruikt om de agent te registreren:
        
        <table style="width: 100%;" class="TableStyle-Basic-Border"><colgroup><col><col><col><col></colgroup><thead><tr><th>Optie</th><th>Vereist?</th><th><p>Standaard</p></th><th>Beschrijving</th></tr></thead><tbody><tr><td>--bootstrap file</td><td>ja</td><td>&lt;none&gt;</td><td>De locatie van het bootstrap-bestand.</td></tr><tr><td>--username</td><td>ja</td><td>&lt;none&gt;</td><td>Dit is doorgaans de beheerder-gebruiker die u tijdens de installatie van de RMT-server hebt gemaakt.</td></tr><tr><td>--password</td><td>ja</td><td>&lt;none&gt;</td><td>Dit is het wachtwoord voor het gebruikersaccount</td></tr><tr><td>--password-file</td><td><p>Nee</p><p>Het wachtwoord kan worden opgegeven via de opdrachtregel of via een bestand waarin het wachtwoord is opgenomen. Als geen van beide wordt opgegeven, wordt u om het wachtwoord gevraagd.</p></td><td>&lt;none&gt;</td><td>Pad inclusief de bestandsnaam waar het wachtwoord is opgeslagen.</td></tr><tr><td>--server-name</td><td>Nee</td><td>Hostnaam van de machine</td><td>Naam van de computer waarop de agent is geïnstalleerd. Als er geen optie wordt opgegeven, wordt in dit veld standaard de hostnaam van de machine ingevuld.</td></tr><tr><td>--server-description</td><td>Nee</td><td>&lt;none&gt;</td><td>Beschrijving van de computer waarop de agent is geïnstalleerd. Als er geen optie is opgegeven, blijft dit veld leeg.</td></tr></tbody></table>
        
        ### Eigenschappen en schakelopties van het Windows-installatieprogramma
        
        **Schakelopties:**
        
        | Schakelaar | Beschrijving | Opmerkingen |
        | --- | --- | --- |
        | `/passive` | Voer de configuratie uit met een minimale gebruikersinterface en zonder prompts. |   |
        | `/quiet | /silent` | Voer de configuratie uit in een onbeheerde, volledig stille modus. Er worden geen webinterface of prompts weergegeven. | Gebruik /quiet of /silent, niet beide. |
        
        Eigenschappen:
        
        <table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Eigenschap</th><th>Beschrijving</th><th>Opmerkingen</th></tr></thead><tbody><tr><td><code>InstallFolder=&lt;path\to\installation\directory&gt;</code></td><td>Installeer op de opgegeven, niet-standaardinstallatielocatie.</td><td><p>Hiermee wordt de locatie voor de installatie van RMT opgegeven. Als deze niet wordt gebruikt, wordt RMT geïnstalleerd in <i>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master</i>.</p><p>Voorbeeld: <code>&lt;Setup file&gt; /silent InstallFolder="D:\Tableau\Tableau Resource Monitoring Tool\agent"</code></p></td></tr><tr><td><code>ACCEPTEULA=1|0</code></td><td>Accepteer de licentieovereenkomst voor eindgebruikers (EULA). Vereist voor een onbeheerde, stille en passieve installatie op zowel de eerste als de extra knooppunten. 1 = true, accepteer de EULA, 0 = false, accepteer de EULA niet.</td><td>Als dit niet is opgenomen bij het gebruik van /passive, /silent of /quiet, mislukt de installatie zonder melding. Als dit wel is opgenomen maar op 0 is ingesteld, mislukt de installatie.</td></tr></tbody></table>

**De agent installeren en configureren:**

1. **Installeren:**
    1. Download het .rpm- of .deb-installatieprogramma voor de agent en sla het op een locatie op die toegankelijk is vanaf de computer waarop u de agent wilt installeren.
    2. Voer de volgende opdracht uit om de agent te installeren waarbij <version> is ingedeeld als major-minor-maintenance:
        
        Voor RHEL-achtige distributies, waaronder CentOS:
        
        `sudo yum install Tabrmt-Agent-x86_64-<version>.rpm`
        
        Voor Ubuntu:
        
        `sudo apt install Tabrmt-Agent-amd64-<version>.deb`
2. **RMT-agent initialiseren:**
    
    U moet de Gebruikersovereenkomst voor de eindgebruiker (EULA) expliciet accepteren wanneer u de RMT-agent initialiseert. U kunt er ook voor kiezen om niet-standaardconfiguraties op te geven. Om de RMT-agent te initialiseren met een standaardconfiguratie, voert u deze opdracht uit:
    
    sudo /opt/tableau/tabrmt/agent/install-scripts/initialize-rmt-agent --accepteula
    
    De EULA vindt u in de map `/opt/tableau/tabrmt/agent/docs`.
    
    Vanaf versie 2023.1 kunt u een aangepast Uitvoeren als-account opgeven dat door RMT moet worden gebruikt, evenals andere configuratieopties. Standaard maakt en gebruikt RMT voor het uitvoeren een account met de naam `rmt-agent`. Als u een aangepast Uitvoeren als-account wilt opgeven dat door de RMT-agent moet worden gebruikt, voegt u de optie `--unprivileged-user` toe wanneer u het initialisatiescript uitvoert. Voor informatie over alle beschikbare schakelaars voor het `initialize-rmt-agent`\-script, verwijzen wij u naar [Scriptopties voor initialisatie van RMT Agent](https://help.tableau.com/current/server/nl-nl/rmt-install-init-agent-opts.htm#RMTServerInitOpts).
3. **Registreren:**
    1. Log uit en log in als de _tabrmt-agent_\-gebruiker, zodat u rtmadmin-opdrachten kunt uitvoeren, waarvoor het altijd nodig is dat u als _tabrmt-agent_\-gebruiker bent ingelogd. Wanneer u opnieuw inlogt, wordt er een nieuwe sessie gemaakt waarin de wijzigingen in het groepslidmaatschap zijn doorgevoerd.
        
        `sudo su --login tabrmt-agent`
    2. Voer de volgende opdracht uit en geef het pad op waar het bootstrap-bestand zich bevindt. Geef de beschrijvende naam en het knooppunt op waar de agent wordt geïnstalleerd.
        
        `rmtadmin register <bootstrap file path\file> --server-name=<Friendly name of machine> --agent-description=<server description> --username=<name of the RMT admin user>`
        
        U wordt gevraagd naar het wachtwoord van de RMT-beheerder-gebruiker.
        
        **Opmerking:** de gebruiker `tabrmt-agent` voert standaard opdrachten uit vanuit de basiswerkmap `/var/opt/tableau/tabrmt/agent`. U moet dus het volledige bestandspad opgeven. Als u bijvoorbeeld het bootstrap-bestand in de map `/var/opt/tableau/tabrmt/agent/bootstrap/` plaatst, zoals aanbevolen, is het bestandspad `/var/opt/tableau/tabrmt/agent/bootstrap/<bootstrap_file_name>.json`
        
        In de volgende tabel staan de configuratieopties die worden gebruikt om de agent te registreren:
        
        <table style="width: 100%;" class="TableStyle-Basic-Border"><colgroup><col><col><col><col></colgroup><thead><tr><th>Optie</th><th>Vereist?</th><th>Standaard</th><th>Beschrijving</th></tr></thead><tbody><tr><td>--bootstrap file</td><td>ja</td><td>&lt;none&gt;</td><td>De locatie van het bootstrap-bestand.</td></tr><tr><td>--username</td><td>ja</td><td>&lt;none&gt;</td><td>Dit is doorgaans de beheerder-gebruiker die u tijdens de installatie van de RMT-server hebt gemaakt.</td></tr><tr><td>--password</td><td>ja</td><td>&lt;none&gt;</td><td>Dit is het wachtwoord voor het gebruikersaccount</td></tr><tr><td>&nbsp;</td><td><p>Nee</p><p>Het wachtwoord kan worden opgegeven via de opdrachtregel of via een bestand waarin het wachtwoord is opgenomen. Als geen van beide wordt opgegeven, wordt u om het wachtwoord gevraagd.</p></td><td>&lt;none&gt;</td><td>Pad inclusief de bestandsnaam waar het wachtwoord is opgeslagen.</td></tr><tr><td>--server-name</td><td>Nee</td><td>Hostnaam van de machine</td><td>Naam van de computer waarop de agent is geïnstalleerd. Als er geen optie wordt opgegeven, wordt in dit veld standaard de hostnaam van de machine ingevuld.</td></tr><tr><td>--server-description</td><td>Nee</td><td>&lt;none&gt;</td><td>Beschrijving van de computer waarop de agent is geïnstalleerd. Als er geen optie is opgegeven, blijft dit veld leeg.</td></tr></tbody></table>

### De agent installeren op Tableau Server met meerdere knooppunten

Voer de hierboven beschreven stappen uit op elk van de knooppunten van Tableau Server. In de webinterface van de RMT-server kunt u alle knooppunten zien waarop de agent is geïnstalleerd.

## Wie kan dit doen?

Als u Resource Monitoring Tool wilt installeren, moet u over al het volgende beschikken:

**Windows:**

- Beheerdersrechten op de computer waarop u Resource Monitoring Tool installeert.
- Siterol van Tableau Server-beheerder.

**Linux:**

- Volledige sudo-toegang voor het gebruikersaccount waarmee de agent wordt geïnstalleerd.

## Volgende stap

[Resource Monitoring Tool van Tableau configureren](https://help.tableau.com/current/server/nl-nl/rmt-config-index-config.htm)