---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a5120f1d9dbdcdf292dc0d85c9b8344ab39506d2322cc0c052ff0155ebdf5ac9
title: De agent installeren via de webinterface
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/rmt-admin-agent-install.md
canonical_url: https://help.tableau.com/current/server/nl-nl/rmt-admin-agent-install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a610e383679687c1893a852abfd369b92025fec769c4b441cfd26319cc5cfdb1
description: Install the Resource Monitoring Tool Agent using the web interface.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# De agent installeren via de webinterface

De agent is een lichtgewicht proces dat minimale serverbronnen gebruikt en data naar Resource Monitoring Tool Server (RMT-server) stuurt. Installeer Resource Monitoring Tool\-agent op elk van uw Tableau Server-knooppunten. Om een agent te installeren en te registreren, downloadt u het bootstrap-configuratiebestand voor de agent en slaat u dit op een locatie op die vanaf de Resource Monitoring Tool\-agentknooppunten toegankelijk is.

Installatie via de webinterface wordt momenteel alleen ondersteund voor Windows-installaties. Zie [De agent installeren via de opdrachtregel](https://help.tableau.com/current/server/nl-nl/rmt-admin-agent-install-cli.htm) als u de installatie op Linux wilt uitvoeren.

**Opmerking:** Vanaf versie 2026.3.4 is de installatieprocedure van het Windows-installatieprogramma enigszins gewijzigd.

## Voor de installatie

- Download het bootstrap-bestand. **Bootstrap-bestanden zijn na het downloaden slechts 24 uur geldig. U moet het bootstrap-bestand opnieuw genereren als het bestand dat u gebruikt ouder is dan 24 uur.**
- Registratie van agents moet via zowel een https-eindpunt als RabbitMQ communiceren om te kunnen worden voltooid. Zorg ervoor dat zowel poort 443 als poort 5672 open is voor deze communicatie.

## Stappen om het bootstrap-bestand van de agent te downloaden

Volg de volgende stappen als u het bootstrap-bestand nog niet van de RMT-server hebt gedownload.

1. Gebruik de webinterface (_https://<hostname>_) op de RMT-server: ga naar het menu Admin en selecteer Environments.
2. Het bootstrap-bestand kan rechtstreeks worden gedownload via het tabblad Omgevingsoverzicht op de startpagina.
    
    **Opmerking:** als u geen omgeving hebt gemaakt als onderdeel van de installatie van de RMT-server, volg dan de stappen 12 t/m 15 die worden beschreven in het onderwerp [De RMT-server installeren via de webinterface](https://help.tableau.com/current/server/nl-nl/rmt-admin-master-install.htm).
3. Sla het bootstrap-configuratiebestand op een locatie op die toegankelijk is vanaf de Tableau Server-knooppunten waar u de Resource Monitoring Tool\-agent gaat installeren.

## Stappen om de agent te installeren

Installatie via de webinterface wordt momenteel alleen ondersteund voor Windows-installaties. Zie [De agent installeren via de opdrachtregel](https://help.tableau.com/current/server/nl-nl/rmt-admin-agent-install-cli.htm) als u de installatie op Linux wilt uitvoeren.

**Ga als volgt te werk om de agent op elk van uw Tableau Server-knooppunten te installeren:**

1. Voer het installatieprogramma van de agent uit.
2. Selecteer na het lezen van de EULA I agree to the license terms and conditions en klik op Install.
    
    **Opmerking:** als u wilt installeren op een locatie die niet de standaardlocatie is, gebruikt u de richtlijnen in het gedeelte [Installeren op een niet-standaardlocatie](#Installi). De standaardlocatie is **C:\\Program Files\\Tableau\\Tableau Resource Monitoring Tool\\**.
3. In het volgende dialoogvenster moet u bevestigen welk 'Uitvoeren als gebruiker'-account voor de agent moet worden uitgevoerd.
    
    Klik op Yes om het standaardaccount te bevestigen, of op No om een aangepast gebruikersaccount op te geven.
    
    **Belangrijk:** Als de accountinformatie die u opgeeft niet overeenkomt met die op Tableau Server, kan de agent de bewakingsdata op dat knooppunt niet verzamelen.
4. Als het dialoogvenster **User Account Control** wordt geopend, klikt u op Yes, zodat het installatieprogramma wijzigingen kan aanbrengen.
5. Wanneer de installatie is voltooid, wordt de webpagina Agent Registration geopend.
    
    > [!TIP]
    > 
    > **Tip!** Het kan even duren voordat de webpagina wordt geopend. Als de webpagina om een of andere reden niet wordt geopend, gebruikt u de volgende URL op de computer waarop u de installatie uitvoert:
    
    http://localhost:9002/setup/register
6. Bekijk de informatie op deze pagina over de grootte van het Tableau Server-logbestand, historische data en de gevolgen. Zodra u naar de volgende stap gaat, ziet u deze informatie niet meer.
    
    Zodra de agent is geïnstalleerd en geregistreerd, verwerkt Resource Monitoring Tool relevante historische data uit Tableau Server-logboeken voordat de data worden weergegeven. Als er veel historische logboekdata zijn, kan het even duren om de informatie te verwerken. Dit kan weer leiden tot vertraging bij het verwerken van recentere gebeurtenissen op de server.
    
    Als u zich zorgen maakt over de vertraging en het ontbreken van historische informatie u niet uitmaakt, kunt u het volgende doen om de bestaande Tableau-logbestanden op te schonen:
    
    [Overbodige bestanden verwijderen](https://help.tableau.com/current/server/nl-nl/maintenance_cleanup.htm) en overweeg het gebruik van [Momentopnamen van logboekbestanden (archieflogboeken)](https://help.tableau.com/current/server/nl-nl/logs_archive.htm) voordat u logboekbestanden verwijdert.
    
    **Opmerking:** prestatiedata zoals CPU-gebruik en geheugengebruik worden niet verzameld in de historische logboekdata. Ze worden verzameld nadat de agent is geïnstalleerd en geconfigureerd. Het opschonen van historische data heeft dus geen invloed op de prestatiedata.
7. Blader naar de locatie van het bootstrap-bestand dat u van de RMT-server hebt gedownload. Klik op Import Bootstrap File. **Bootstrap-bestanden zijn na het downloaden slechts 24 uur geldig. U moet het bootstrap-bestand opnieuw genereren als het bestand dat u gebruikt ouder is dan 24 uur.**
8. Zodra het importeren is voltooid, wordt er een webpagina weergegeven waarop u de serverdata kunt invoeren. Voer in het veld Tableau Server gateway URL de URL in die u gebruikt om toegang te krijgen tot Tableau Server.
    
    Hier volgen enkele voorbeelden van hoe de URL er mogelijk uitziet:
    
    - https://MarketingServer/ (als u de servernaam weet)
    - https://10.0.0.2/ (als u het IP-adres van de server weet)
    - http://10.0.0.4/ (als Tableau Server niet is ingeschakeld voor het gebruik van SSL)
9. Voer de gebruikersnaam en het wachtwoord in. U kunt de referenties van de beheerder-gebruiker gebruiken die u hebt gemaakt toen u de RMT-server installeerde. Die gebruikersnaam en dat wachtwoord worden gebruikt voor communicatie tussen de RMT-server en de agent.
10. Klik op Test Tableau Server Connection om te verifiëren of de agent Tableau Server kan bereiken.
    
    Er wordt een Success \-bericht weergegeven om te bevestigen dat de agent verbinding kan maken met Tableau.
11. Het veld RMT Server URL is als het goed is al ingevuld op basis van de informatie in het bootstrap-bestand. Dit is de URL van de webpagina waarop beheertaken worden uitgevoerd, de prestaties worden bewaakt en andere taken worden uitgevoerd.
    
    Nu volgt een voorbeeld van hoe de URL er mogelijk uitziet:
    
    - _https://<hostname>_)
12. Klik op Test RMT Server Connection om te verifiëren of de agent de Resource Monitoring Tool RMT-server kan bereiken.
    
    Er wordt een Success \-bericht weergegeven om te bevestigen dat de verbinding met de RMT-server werkt.
13. Het veld **RMT Server certificate thumbprint** is als het goed is al ingevuld met de informatie in het bootstrap-bestand. Het bootstrap-bestand dat u hebt opgeslagen, zou dit en de URL-informatie van de RMT-server moeten bevatten. Voer de gebruikersnaam en het wachtwoord voor de RMT-server in. Deze gebruiker moet de rol **Server-/omgevingsbeheer** hebben.
    
    Klik op Get Registration Options.
    
    U gaat naar de pagina **Agent Registration - Message Queue**.
14. Klik op Test Message Queue Connection om te controleren of de verbinding met de berichtenwachtrij werkt.
    
    Er wordt een Success \-bericht weergegeven als de verbinding werkt.
    
    **Opmerking:** met de instelling **TLS inschakelen** onder het gedeelte Berichtenwachtrij kunt u versleuteling inschakelen wanneer er data worden verzonden tussen de RMT-server en de agents. Hiervoor is een aanvullende RabbitMQ-installatie vereist. Zie [Versleutelde dataverzameling](https://help.tableau.com/current/server/nl-nl/rmt-admin-encrypted-data-collection.htm) voor meer informatie.
15. Op de laatste pagina voor registratie van de agent is het gedeelte Omgeving als het goed is al ingevuld. Controleer de informatie en voeg eventuele Tableau Server-knooppuntdata toe.
16. Klik op Connect to Message Queue.
17. Klik op Register Agent om de installatie en configuratie van de agent te voltooien.
    
    U ziet een optie om de webinterface uit te schakelen. Na registratie is de webinterface niet meer nodig voor de agent en kan deze desgewenst worden uitgeschakeld. Als u de webinterface opnieuw wilt inschakelen, gebruikt u de volgende opdracht:
    
    `rmtadmin set server.web.run true`
    
    Voor meer informatie over Resource Monitoring Tool\-opdrachten verwijzen wij u naar [rmtadmin-opdrachtregelprogramma](https://help.tableau.com/current/server/nl-nl/rmt-admin-cmdline.htm).
18. U kunt controleren of de agent is verbonden door naar de webinterface van de RMT-server te gaan. Selecteer in het menu Admin de optie **Environments**. Onder de omgevingsdetails ziet u het aantal agents dat momenteel verbonden is.

### De agent installeren op een Tableau Server-installatie met meerdere knooppunten

1. Volg de hierboven beschreven stappen om de agent op het eerste Tableau Server-knooppunt te installeren om verbinding te maken met de Resource Monitoring Tool.
2. Schakel in het gedeelte **Server** op de definitieve registratiepagina de optie Primary Server in.
3. Installeer de agent op de extra knooppunten van Tableau Server met hetzelfde bootstrap-bestand dat u hebt gebruikt om de agent op het oorspronkelijke knooppunt te installeren. Volg vervolgens de hierboven beschreven stappen.
4. Selecteer op de laatste registratiepagina, in het gedeelte **Omgeving**, de omgeving die u hebt gemaakt toen u de agent op het eerste knooppunt installeerde.
5. Selecteer in het gedeelte **Server** de optie **New Environment Server**. De optie Primaire server moet niet geselecteerd blijven.
6. Tijdens het registratieproces van de agent wordt dit knooppunt automatisch aan uw bestaande omgeving toegevoegd.

## Installeren op een niet-standaardlocatie

Tableau raadt aan om _\\Tableau\\Tableau Resource Monitoring Tool\\agent_ als locatie voor de vereisten te gebruiken. Voorbeeld van een niet-standaardlocatie: **D:\\Tableau\\Tableau Resource Monitoring Tool\\agent**.

**Als u tijdens de installatie van versie 2025.3.4 of later een locatie wilt kiezen die niet de standaardlocatie is, volgt u deze stappen:**

1. Voer het installatieprogramma van de agent uit.
2. Kies **Opties** op de welkomstpagina.
3. Voer onder **Instellingsopties** in het veld **Installatielocatie** de locatie in.
4. Ga verder met stap 2 van de installatie zoals beschreven in [De agent installeren via de webinterface](#InstallAgent).

**Als u tijdens de installatie van versie 2025.3.3 of lager een locatie wilt kiezen die niet de standaardlocatie is, volgt u deze stappen:**

1. Voer het installatieprogramma van de agent uit.
2. Kies **Aanpassen** op de EULA-pagina.
3. Voer onder **Instellingsopties** in het veld **Installatielocatie** de locatie in.
4. Ga verder met stap 2 van de installatie zoals beschreven in [De agent installeren via de webinterface](#InstallAgent).

## Wie kan dit doen?

Als u Resource Monitoring Tool wilt installeren, moet u over al het volgende beschikken:

- Beheerdersrechten op de computer waarop u Resource Monitoring Tool installeert.
- Siterol van Tableau Server-beheerder.

## Volgende stappen

[Resource Monitoring Tool-serverconfiguratie](https://help.tableau.com/current/server/nl-nl/rmt-config-configGui.htm#post-install-config)