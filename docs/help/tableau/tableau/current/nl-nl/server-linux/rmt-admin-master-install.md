---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 21efc0a833f6ac9ddf8f5ad97dc20f5943699d198a25e6447eac3b9da1eb1930
title: De RMT-server installeren via de webinterface
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/rmt-admin-master-install.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/rmt-admin-master-install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 09574fb9662e4e5d071ca5ba9bbf72b757a70f53992e3af6b75dcda436266fd7
description: Install the RMT Server using the web interface on Windows.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# De RMT-server installeren via de webinterface

De Resource Monitoring Tool\-server (RMT Server) fungeert als host van de webtoepassing waarmee gebruikers werken. Het voert ook een groot deel van de achtergrondverwerking uit om de data van de agents te verzamelen en te monitoren. De RMT-server moet op speciaal daarvoor toegewezen hardware worden geïnstalleerd.

Installatie via de webinterface wordt momenteel alleen ondersteund voor Windows-installaties. Zie [De RMT-server installeren via de opdrachtregel](https://help.tableau.com/current/server-linux/nl-nl/rmt-admin-master-install-cli.htm) als u in Linux wilt installeren.

**Opmerking:** Vanaf versie 2025.3.4 is de installatieprocedure van het Windows-installatieprogramma enigszins gewijzigd.

**U installeert als volgt de RMT-server:**

De drie hoofdstappen voor het installeren van de RMT-server zijn:

- De serversoftware installeren
- De RMT-server configureren
- Een nieuwe omgeving maken.

De gedetailleerde stapsgewijze procedure wordt hieronder beschreven:

1. **De serversoftware installeren:**
    1. Voer het RMT Server-installatieprogramma uit.
    2. Selecteer na het lezen van de EULA I agree to the license terms and conditions en klik op Install.
    3. Als het controledialoogvenster Gebruikersaccount wordt geopend, klikt u op Yes zodat het installatieprogramma wijzigingen kan aanbrengen.
    4. Met het RMT Server-installatieprogramma installeert u in de eerste stap bepaalde vereisten. De vereisten omvatten RabbitMQ, Erlang en een PostgreSQL-database. De PostgreSQL-database wordt gebruikt om gebruiksdata op te slaan die zijn verzameld via Tableau Server. Vervolgens wordt de RMT-server geïnstalleerd.
    5. Aan het einde van de installatie wordt een **Server Configuration**\-webpagina geopend.
2. **De RMT-server configureren:**
    1. De pagina zou al ingevuld moeten zijn. Pas de waarden zo nodig aan.
        
        **Opmerking:** maak een notitie van de **hostnaam**. De webinterface die wordt gebruikt om toegang te krijgen tot de RMT-server, maakt gebruik van de volgende notatie: _https://<hostname>_.
    2. Resource Monitoring Tool maakt standaard gebruik van een zelfondertekend certificaat voor de HTTPS-communicatie met de RMT-server. Als u uw eigen certificaat wilt gebruiken, vervangt u de vingerafdrukwaarde door de waarde van het certificaat dat u wilt gebruiken. Schakel de optie Require HTTPS in, als u beveiligde HTTPS-communicatie wilt verplichten.
        
        Als u de optie Require HTTPS inschakelt, moet u ook een certificaatmodus kiezen en zo nodig aanvullende gegevens opgeven. U kunt grofweg uit drie opties kiezen:
        
        1. **Standaard:** in deze modus wordt het standaard zelfondertekende certificaat gebruikt dat door het installatieprogramma wordt geleverd.
        2. **Lokaal:** met deze modus kunt u een op bestanden gebaseerd certificaat opgeven in de map Resource Monitoring Tool**/config**. Wanneer de modus **Lokaal** is geselecteerd, wordt het veld **Certificaatnaam** beschikbaar. De vermelde opties komen overeen met de certificaatbestandsgroepen in de map **/config**.
        3. **Archief:** in deze modus kunt u de vingerafdruk van een certificaat invoeren in het Windows-certificaatarchief.
            
            Het veld **Wachtwoord** wordt alleen gebruikt als voor het geselecteerde certificaat een wachtwoord is vereist.
    3. Test de serverconfiguratie door op **Test Server Configuration** te klikken.
    4. In het gedeelte **Wachtwoord** kunt u de wachtwoordvereisten configureren die van toepassing zijn op de gebruikersaccounts en die worden toegepast op het beheerdersaccount dat u later maakt.
    5. In het gedeelte **Verificatie** kunt u de time-outperiode voor de sessies configureren. Als de gebruiker de sessie niet opent gedurende de ingestelde time-outperiode, verloopt de sessie en moet hij of zij opnieuw inloggen. Standaard is dit ingesteld op 240 minuten. U kunt ook de Optie **Verschuivend verloop** inschakelen om de time-outperiode opnieuw in te stellen wanneer een sessie binnen de time-outperiode wordt geopend.
    6. Klik op Save and Restart Server.
    7. Wanneer de server opnieuw is opgestart, wordt u gevraagd een beheerdersgebruikersnaam en -wachtwoord te maken.
    8. Nadat u bent aangemeld met de beheerdersreferenties die u zojuist in de vorige stap hebt gemaakt, wordt door de Resource Monitoring Tool een bericht weergegeven dat er geen omgeving is gemaakt. Klik op **Add an environment** om een nieuwe omgeving op te zetten.
3. **Een nieuwe omgeving maken:**
    1. Maak een nieuwe omgeving: vul de details van de omgeving in, zoals de naam en id. De configuraties van de Tableau Server REST API en de Tableau Server-opslagplaats worden gebruikt om met Tableau Server te communiceren. De configuratie van de Tableau Server-opslagplaats is optioneel, maar heeft de voorkeur bij het verkrijgen van toegang tot Tableau Server.
        
        U hebt de mogelijkheid om een beveiligde, versleutelde verbinding te configureren wanneer RMT verbinding maakt met de Tableau Server-opslagplaats. Om SSL-verbindingen tussen RMT en de Tableau Server-opslagplaatsdatabase te kunnen gebruiken, moet Tableau Server zijn geconfigureerd voor het gebruik van SSL. Zie [SSL configureren voor interne Postgres-communicatie](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_postgres.htm) voor meer informatie.
    2. Configuratie voor de Tableau-opslagplaats
        
        In het deel Tableau Repository Configuration:
        
        1. Selecteer in het vervolgkeuzemenu SSL Mode Prefer SSL of Require SSL om SSL-verbindingen met de Tableau-opslagplaats te configureren. Disable kiezen betekent dat SSL nooit zal worden gebruikt om verbindingen te maken met de Tableau Server-opslagplaats.
            
            In de modus Prefer SSL zal de Resource Monitoring Tool bij de eerste poging SSL gebruiken. Als dat mislukt, zal de volgende poging een niet-gecodeerde verbinding betreffen.
            
            Als in de modus Require SSL de SSL-verbinding mislukt, mislukken ook de verbindingen met de Tableau Server-opslagplaats volledig. In dit geval worden Tableau Server REST API-verbindingen gebruikt om te communiceren met Tableau Server.
        2. U kunt ervoor kiezen om de duimafdruk te leveren die door Tableau Server is gegenereerd, of het bestand **server.crt** te kopiëren naar de Resource Monitoring Tool Master Server-computer. Als u ervoor kiest om het certificaatbestand te kopiëren, hoeft u de vingerafdruk niet te verstrekken. Zie [Postgres SSL configureren om directe verbindingen van clients toe te staan](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_direct_cx.htm) voor meer informatie.
4. Klik op **Save**. U zult zien dat een nieuwe sectie, **Agent Configuration**, aan de pagina is toegevoegd. In dit gedeelte kunt u het bootstrap-bestand downloaden dat u nodig hebt om agents te installeren en configureren.
    
    > [!IMPORTANT]
    > 
    > **Opmerking:** als u wijzigingen aanbrengt in de omgevingsconfiguraties, moet u op **Opslaan** klikken voordat u het bootstrap-bestand downloadt.
    
    ![Een formulier met velden voor het invoeren van intellingen voor de Tableau-server- en agentconfiguratie.](/tableau/current/nl-nl/server-linux/nl-nl/Img/rmt-new-envrionment-agent-bootstrap.png)

## Wie kan dit doen?

Als u Resource Monitoring Tool wilt installeren, moet u over al het volgende beschikken:

- Beheerdersrechten op de computer waarop u Resource Monitoring Tool installeert.
- Siterol van Tableau Server-beheerder.
- Beheerdersaccount voor Resource Monitoring Tool.

## Volgende stap

[De agent installeren via de webinterface](https://help.tableau.com/current/server-linux/nl-nl/rmt-admin-agent-install.htm)