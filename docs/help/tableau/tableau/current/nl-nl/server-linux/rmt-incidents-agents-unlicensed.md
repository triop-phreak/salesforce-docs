---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 995162eb3233ecea6836d23974b7a0bbfd48a6092ba62b696bd16808ea34c7a4
title: Incidenten met agents
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/rmt-incidents-agents-unlicensed.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/rmt-incidents-agents-unlicensed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0960def3c331d22cb68ac693ffc8459f0958f4ff9e1c644e45044769394b37ec
description: Understand and resolve RMT agent incidents such as unlicensed agents.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Incidenten met agents

[Agents zonder vergunning](#Agents) (kritiek)

[Incompatibele agentversie](#Incompat) (kritiek)

[Fout bij roteren van referenties agent-berichtenwachtrij](#MQCredFail) (kritiek)

[Agent uitgevallen](#Agent) (waarschuwing)

In een poging om aan te sluiten bij onze bedrijfswaarden met betrekking tot gelijkwaardigheid, hebben we niet-inclusieve terminologie waar mogelijk aangepast. Omdat het wijzigen van termen op bepaalde plaatsen een ingrijpende verandering kan veroorzaken, handhaven we daar de bestaande terminologie. Het kan dus zijn dat de termen dus nog steeds voorkomen in CLI-opdrachten en -opties, installatiemappen, configuratiebestanden en andere items. Zie [Over Tableau Help](https://help.tableau.com/current/tableau/nl-nl/about-tableau-help.htm) voor meer informatie.

## Agents zonder vergunning

Incidenten met _Agents zonder vergunning_ worden als kritiek geregistreerd wanneer we detecteren dat uw Tableau Server niet over de juiste licentie beschikt om Resource Monitoring Tool van Tableau te gebruiken.

Om een Tableau Server te bewaken met de Resource Monitoring Tool moet uw Tableau Server een licentie hebben van Tableau Advanced Management.

Agents verzamelen geen data meer in de status 'zonder licentie' en sturen deze naar de RMT-server. U kunt echter nog steeds de data bekijken die eerder zijn verzameld toen de omgeving over de juiste licentie beschikte.

Om dit probleem op te lossen, moet u Tableau Server een licentie geven met Advanced Management. Zie [Over Tableau Advanced Management in Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/itm_intro.htm) voor meer informatie.

**Opmerking:** het kan tot een uur duren voordat het incident is opgelost nadat u een geldige licentie aan Tableau Server hebt toegevoegd.

Er zijn andere mogelijke oorzaken voor een **Agents Unlicensed**\-incident:

- De API-referenties van Tableau Server zijn mogelijk niet correct. Controleer op de pagina met de omgevingsconfiguratie of de gebruikersnaam en het wachtwoord correct zijn en of het gebruikte account de rol Serverbeheerder heeft op Tableau Server.
- Kan geen verbinding maken met Tableau Server REST API. Zorg dat REST API is ingeschakeld op Tableau Server en dat Tableau Server actief is.
    
    Selecteer om het REST API-connectiviteitsprobleem op te lossen, vanuit het menu **Admin**, **Environments**, klik op **Edit Environment** op de omgeving die u wilt wijzigen, en klik op het tabblad **Environment Details** op de knop **Test Connection** in het deel **Tableau Server REST API** aan de rechterkant van de pagina.
- De RMT-server kon geen verbinding maken met Tableau Server. Waarschijnlijk vanwege een probleem met de netwerkconnectiviteit of een soortgelijk probleem.

## Incompatibele agentversie

Incidenten die niet compatibel zijn met agents, worden als kritiek geregistreerd wanneer een of meer agents in de omgeving een versie gebruiken die niet compatibel is met de versie van de RMT-server.

Om dit probleem op te lossen, moet u zorgen dat de agent een versie gebruikt die compatibel is met de huidige versie van de RMT-server.

U kunt dit probleem op een van de volgende manieren oplossen:

- We adviseren dezelfde versie te hanteren voor de RMT-server en alle agents.

- Als de agent een versie heeft die ouder is dan de minimaal compatibele versie, moet u de agent upgraden naar minimaal de minimaal compatibele versie die in het incidentenrapport wordt vermeld.
- Als de agent een versie gebruikt die later is dan de RMT Server-versie, raden we u aan om de RMT Server ook naar diezelfde latere versie te upgraden. Mogelijk moet u andere agents upgraden, afhankelijk van de versie die ze momenteel hebben.

### Agents upgraden:

Gebruik de volgende stappen om de agent te upgraden:

- 1. Kopieer het pakket van de agent naar de computers waarop u agents hebt geïnstalleerd. Agents worden geïnstalleerd op de Tableau Server-knooppunten die u bewaakt. De agent moet dezelfde versie hebben als de RMT-server of een versie gebruiken die compatibel is met de RMT-serverversie. In de incidentdetails vindt u de minimaal compatibele versie.
    2. Stop de agent-service van Resource Monitoring Tool op alle Tableau Server-knooppunten met de volgende opdracht:
        
        `rmtadmin stop --agent`
    3. Upgrade de agents door de volgende opdracht uit te voeren:
        
        **Voor RHEL-achtige distributies, waaronder CentOS:**
        
        `sudo yum install <pathtoagentinstaller>/<tabrmt-agent-setup-<version>-x86_64.rpm>`
        
        `sudo /opt/tableau/tabrmt/agent/install-scripts/upgrade-rmt-agent --accepteula`
        
        **Voor Ubuntu- en Debian-distributies:**
        
        Als u een upgrade uitvoert van versie 2020.4 naar 2020.4.1 of later:
        
        `touch /tmp/tabrmt-agent-upgrading.txt && sudo apt install <tabrmt-agent-setup-<version>-amd_64.deb>`
        
        `sudo /opt/tableau/tabrmt/agent/install-scripts/upgrade-rmt-agent --accepteula`
        
        > [!IMPORTANT]
        > 
        > **Opmerking:** de touch-opdracht is alleen vereist bij een upgrade vanaf 2020.4. Als u de touch-opdracht niet uitvoert voordat u het pakket installeert, wordt uw bestaande versie van de Resource Monitoring Tool verwijderd voordat de upgrade wordt uitgevoerd.
        
        Als u een upgrade uitvoert van versie 2020.4.1 naar 2020.4.2 of later:
        
        `sudo apt install <pathtoagentinstaller>/<tabrmt-agent-setup-<version>-amd_64.deb>`
        
        `sudo /opt/tableau/tabrmt/agent/install-scripts/upgrade-rmt-agent --accepteula`
    4. Controleer of de agent actief is en is geüpgraded. U kunt de registratiestatus van de agent bekijken via **Beheerder** -> **Omgevingen** -> **De omgeving bewerken** -> **Servers** om een volledige lijst met Tableau Server-knooppunten en de status van de agent te bekijken.

### RMT Server upgraden

Upgrade de RMT-server bij als een of meer agents een nieuwere versie gebruiken.

Gebruik de volgende stappen om RMT Server te upgraden:

1. Kopieer de nieuwe versie van het RMT Server-pakket naar de computer waarop RMT Server is geïnstalleerd.
2. Stop de Resource Monitoring Tool op de RMT Server met de volgende opdracht:
    
    `rmtadmin stop --master`
3. Stop de Resource Monitoring Tool agents op alle Tableau Server-knooppunten die de volgende opdracht gebruiken:
    
    `rmtadmin stop --agent`
4. Zodra de services zijn stopgezet, is het een goede gewoonte om te controleren of er nog processen voor Resource Monitoring Tool worden uitgevoerd nadat de services zijn gestopt: processen met tabrmt-agent of tabrmt-master. PostgreSQL en RabbitMQ vallen hier niet onder. U kunt de status controleren met de volgende opdracht:
    
    `rmtadmin status`
5. Voer de upgrade-opdrachten uit op de RMT-server. Hiermee wordt de huidige versie geüpgraded naar de nieuwe versie:
    
    Voor RHEL-achtige distributies, waaronder CentOS:
    
    `sudo yum install <pathtomasterserverinstaller>/<tabrmt-master-setup-<version>-x86_64.rpm>`
    
    `sudo /opt/tableau/tabrmt/master/install-scripts/upgrade-rmt-master --accepteula`
    
    Voor Ubuntu- en Debian-distributies:
    
    Als u een upgrade uitvoert van versie 2020.4 naar 2020.4.1 of later:
    
    `touch /tmp/tabrmt-master-upgrading.txt && sudo apt install <tabrmt-master-setup-<version>-amd_64.deb>`
    
    `sudo /opt/tableau/tabrmt/master/install-scripts/upgrade-rmt-master --accepteula`
    
    > [!IMPORTANT]
    > 
    > **Opmerking:** de touch-opdracht is alleen vereist bij een upgrade vanaf 2020.4. Als u de touch-opdracht niet uitvoert voordat u het pakket installeert, wordt uw bestaande versie van de Resource Monitoring Tool verwijderd voordat de upgrade wordt uitgevoerd.
    
    Als u een upgrade uitvoert van versie 2020.4.1 naar 2020.4.2 of later:
    
    `sudo apt install <pathtomasterserverinstaller>/<tabrmt-master-setup-<version>-amd_64.deb>`
    
    `sudo /opt/tableau/tabrmt/master/install-scripts/upgrade-rmt-master --accepteula`
6. Controleer of de agent en RMT Server actief zijn. Start de agent en RMT Server als deze niet automatisch opnieuw opstarten nadat de upgrade is voltooid.

## Fout bij roteren van referenties agent-berichtenwachtrij

Vanaf versie 2021.3 moeten de referenties voor verbindingen tussen de agent en Rabbit MQ, als beste werkwijze voor beveiliging, uniek zijn voor die agent. De unieke referenties worden aangemaakt tijdens een nieuwe installatie of bijgewerkt bij een upgrade naar 2021.3.

Als er tijdens de upgrade netwerkproblemen optreden, kan het proces voor het bijwerken van de referenties mislukken. Dit kan leiden tot een melding met een kritiek incident. Dit onderbreekt het upgradeproces echter niet: dit gaat gewoon door. Nadat de upgrade is voltooid, probeert de Resource Monitoring Tool dagelijks opnieuw de unieke referenties te maken. Er wordt een melding met kritieke incidenten gemaakt voor de eerste mislukte poging en voor elke daaropvolgende mislukte poging. Gedurende deze tijd blijft agent werken met de vorige referenties, totdat nieuwe referenties zijn aangemaakt.

Het probleem kan vanzelf oplossen. Maar als het probleem zich blijft voordoen, kunt u het volgende doen:

- Controleer of de agents verbinding kunnen maken met de RMT-server.
- Controleer of er firewallproblemen zijn tussen de agent en RMT Server.

## Agent uitgevallen

Incidenten voor Agent uitgevallen worden geregistreerd als waarschuwing wanneer de Resource Monitoring Tool van Tableau kan niet communiceren met de agents op Tableau Server.

Gebruik de volgende stappen om dit probleem op te lossen:

1. Zorg dat de hardware waarop de agents worden gehost, actief is en beschikbaar is voor communicatie met de RMT-server.
2. Zorg dat de service van de agent met succes is geregistreerd en wordt uitgevoerd. U kunt de registratiestatus van de agent bekijken via **Beheerder** -> **Omgevingen** -> **De omgeving bewerken** -> **Servers** om een volledige lijst met Tableau Server-knooppunten en de status van de agent te bekijken.

### Peiling van agent en incidentcreatietijden

- De agent stuurt elke 5 minuten een _heartbeat-bericht_ naar de Resource Monitoring Tool\-server.
- De Resource Monitoring Tool\-server controleert of het meest recente _heartbeat-bericht_ van de agent minder dan 15 minuten oud is.
    
    - Als het laatste _heartbeat-bericht_ ontvangen van de agent minder dan 15 minuten oud is, wordt de agent als online beschouwd. Er wordt geen incident gemaakt, en alle bestaande incidenten voor **Agent uitgevallen** worden opgelost.
    - Als het laatste _heartbeat-bericht_ dat is ontvangen van de agent ouder is dan 15 minuten, wordt dit beschouwd als de eerste mislukte poging. Elke minuut daarna wordt er nog twee keer een controle uitgevoerd. Als er na drie pogingen (eerste poging en twee nieuwe pogingen) nog steeds geen recent heartbeat-bericht is, dan wordt er een incident voor **Agent uitgevallen** gemaakt.
    
    **Opmerking:** op basis van het hierboven beschreven interval voor peilen duurt het ongeveer 17 (15+1+1) minuten voordat een incident voor **Agent uitgevallen** moet worden aangemaakt nadat de agent offline is.

## Wie kan dit doen?

Resource Monitoring Tool\-beheerder of een Resource Monitoring Tool\-gebruiker met de rol **Server-/omgevingsbeheer**.