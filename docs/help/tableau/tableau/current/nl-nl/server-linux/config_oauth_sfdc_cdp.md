---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b825b7306ec04a5e602148f78a6f12f611475c5f72484ac5897c01b17cff7bd
title: Tableau Server verbinden met Salesforce Data Cloud
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/config_oauth_sfdc_cdp.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/config_oauth_sfdc_cdp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a841edf4335ddb155d64b38ea180d91ca75d236473498cf1227632aebee9873
description: Connect Tableau Server to Salesforce Data Cloud (Data 360) using OAuth and the JDBC driver.
products:
  - Data Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server verbinden met Salesforce Data Cloud

> [!WARNING]
> 
> Vanaf 14 oktober 2025 is de naam van Data Cloud gewijzigd naar Data 360. In deze overgangsperiode kunt u verwijzingen naar Data Cloud tegenkomen in onze applicatie en documentatie. De naam is nieuw, maar de functionaliteit en inhoud blijven ongewijzigd.

De Salesforce Data Cloud-connector werd uitgebracht voor Tableau Desktop en Tableau Prep in 2023.2, voor Tableau Cloud in juni 2023 en voor Tableau Server in 2023.3. Deze connector verbindt Tableau naadloos met Data Cloud en is beschikbaar voor Tableau Desktop, Tableau Cloud, Tableau Server en Tableau Prep. Vergeleken met de oudere CDP-connector is het eenvoudiger om verbinding te maken met de Salesforce Data Cloud-connector. Deze connector toont namelijk objectlabels in plaats van API-namen en wordt aangestuurd door versnelde query's.

**Opmerking:** Data Cloud heette vroeger CDP (Customer Data Platform). De CDP-connector is vanaf Tableau Server 2023.3 verouderd en niet meer beschikbaar in Tableau Server 2024.2. De connector is ook volledig verwijderd uit Tableau Server 2025.1 en later. Bestaande assets die gebruikmaken van de CDP-connector, moeten opnieuw worden gemaakt met behulp van de Salesforce Data Cloud-connector.

Zie [Tableau Server (versie 2023.1 en lager)](#Tableau), als u Tableau Server 2023.1 of lager gebruikt.

## Tableau Server (versie 2023.3 en hoger)

### Stap 1: app-integratie inschakelen in Salesforce

U dient eerst de toepassingsintegratie in Salesforce te configureren om de Tableau-integratie met Salesforce mogelijk te maken. We raden u ten zeerste aan om externe clientapps te gebruiken. Indien beschikbaar, kunt u gebruikmaken van Salesforce verbonden apps.

#### Een externe client-app maken (aanbevolen)

Vanaf Spring '26 Salesforce vormen externe client-apps de volgende generatie verbonden apps en deze worden aanbevolen voor het inschakelen van de Tableau-integratie met Salesforce.

1. Meld u aan bij uw Salesforce.com-ontwikkelaarsaccount, klik rechtsboven op de pagina op uw gebruikersnaam en selecteer Set-up.
2. Selecteer in het linkernavigatievenster onder Apps de optie Appbeheer.
3. Klik in Lightning Experience-appbeheer op Nieuwe externe clientapp.
4. In Externe clientappbeheer configureert u de benodigde klantsleutel, het klantgeheim en de callback-URL die u nodig hebt in stap 2.
5. Klik op Maken.
6. Nadat u de app hebt gemaakt, selecteert u het tabblad Instellingen.
7. Controleer de Gebruikerssleutel en het Geheim in de OAuth-instellingen.

Als u klaar bent, gaat u verder met **Stap 2: Tableau Server configureren voor Salesforce.com OAuth**.

Zie [Een externe clientapp maken](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5) in de Help van Salesforce voor meer informatie over het maken van een externe clientapp.

#### Een verbonden Salesforce-app maken (verouderd)

> [!WARNING]
> 
> **Belangrijk:** Vanaf de Salesforce-release van het voorjaar van 2026 is het maken van verbonden apps beperkt. Tijdens en na de release van het voorjaar van 2026 kunt u bestaande verbonden apps blijven gebruiken, maar wordt ten zeerste aangeraden om externe client-apps te gebruiken. Zie de volgende onderwerpen in Salesforce Help voor meer informatie: [In het voorjaar van 2026 kunnen er geen nieuwe verbonden apps meer worden gemaakt](https://help.salesforce.com/s/articleView?id=005228017), [Een externe client-app maken](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5) en [Migratie van verbonden apps naar een externe client-app.](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_to_external_client_app_migration.htm&type=5)

Voor de Salesforce Data Cloud-connector moet u een verbonden app maken in Salesforce.

Zowel de Salesforce Data Cloud-connector als de Salesforce-connector kunnen dezelfde verbonden app gebruiken. Als u de Salesforce-connector al gebruikt, hoeft u daarom alleen de drie Customer Data Platform-bereiken uit stap 7 toe te voegen aan uw bestaande verbonden app.

Raadpleeg [Basisinstellingen configureren van verbonden app](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create_basics.htm&type=5) in de Help van Salesforce voor algemene informatie. U kunt ook de onderstaande stappen volgen.

1. Meld u aan bij uw Salesforce.com-ontwikkelaarsaccount, klik rechtsboven op uw gebruikersnaam en selecteer vervolgens Instellingen.
2. Zoek in het navigatievenster aan de linkerkant onder Apps naar 'Externe clientapps' en selecteer vervolgens Externe clientappinstellingen.
3. Klik op Nieuwe verbonden app.
4. Geef in Basisinformatie een naam op voor de app, doorloop met de Tab-toets het API-veld, zodat deze automatisch in de juiste indeling wordt ingevuld en voer een e-mailadres voor contact voor de app in.
5. Selecteer in het gedeelte API \[OAuth-instellingen inschakelen\] de optie OAuth-instellingen inschakelen.
6. Typ in de nieuwe OAuth-instellingen die worden weergegeven voor Callback-URL de volledig gekwalificeerde domeinnaam van uw server met gebruik van het `https`\-protocol en voeg de volgende tekst toe aan de URL: `auth/add_oauth_token`.  
    Bijvoorbeeld:  
    `https://www.your_tableau_server.com/auth/add_oauth_token`
7. Verplaats de volgende items van Beschikbare OAuth-bereiken naar Geselecteerde OAuth-bereiken:
    - Toegang tot de service voor identiteits-URL's (ID, profiel, e-mailadres, adres, telefoon)
    - Gebruikersdata beheren via API's (api)
    - Op elk gewenst moment verzoeken uitvoeren (refresh\_token, offline toegang)
    - ANSI SQL-query's uitvoeren op Customer Data Platform-data (cdp\_query\_api)
    - Customer Data Platform-profieldata beheren (cdp\_profile\_api)
    - Opname-API-data voor het Customer Data Platform beheren (cdp\_ingest\_api)
8. Klik op Opslaan.

Nadat u de app hebt opgeslagen, wordt door Salesforce de API-sectie ingevuld met de volgende ID's die u gaat gebruiken om Tableau Server te configureren:

- Gebruikerssleutel
- Gebruikersgeheim
- Callback-URL

### Stap 2: configureer Tableau Server voor Salesforce.com OAuth

Wanneer uw verbonden app eenmaal is gemaakt in Salesforce en u over de klantsleutel, het klantgeheim en de callback-URL beschikt, kunt u Tableau Server configureren voor Salesforce-dataverbindingen en -uitvoer, en Einstein Discovery.

1. Voer op de Tableau Server-computer bij een opdrachtprompt de volgende opdrachten uit:  
    `tsm configuration set -k oauth.salesforce.client_id -v <your_customer_key>`  
    `tsm configuration set -k oauth.salesforce.client_secret -v <your_customer_secret>`  
    `tsm configuration set -k oauth.salesforce.redirect_uri -v <your_redirect_URL>`
2. Als u de standaard inlogserver wilt wijzigen (optioneel), typt u de volgende opdracht:  
    `tsm configuration set -k oauth.salesforce.server_base_url -v <URL>`
3. Voer de volgende opdracht in om wijzigingen toe te passen:  
    `tsm pending-changes apply`  
    Als voor de lopende wijzigingen de server opnieuw moet worden opgestart, geeft de opdracht pending-changes apply een prompt weer om u te laten weten dat de server opnieuw wordt gestart. Deze prompt verschijnt ook als de server is gestopt, maar in dat geval vindt er geen herstart plaats. U kunt de prompt onderdrukken met de optie `--ignore-prompt`, maar dit verandert niets aan het herstartgedrag. Als opnieuw opstarten niet nodig is voor de wijzigingen, worden de wijzigingen zonder waarschuwing van een prompt toegepast. Zie tsm pending-changes apply voor meer informatie.

## Aangepaste OAuth configureren voor een site

Zie het onderwerp [OAuth-verbindingen](https://help.tableau.com/current/server-linux/nl-nl/protected_auth.htm#configure-custom-oauth-for-a-site) voor instructies voor de configuratie.

## Tableau Server (versie 2023.1 en lager)

> [!WARNING]
> 
> **Belangrijk:** het Customer Data Platform is in oktober 2023 verouderd en was niet meer beschikbaar in Tableau Server 2024.2. Het platform is volledig verwijderd uit Tableau Server 2025.1 en later. Als u assets gebruikt die gebruikmaken van de CDP-connector, raadt Tableau u ten zeerste aan om een upgrade uit te voeren en in plaats daarvan de Salesforce Data Cloud-connector te gebruiken.

In dit gedeelte wordt beschreven hoe u vanuit Tableau Server verbinding maakt met het Salesforce Customer Data Platform via OAuth-verifiicatie.

De stappen die in dit gedeelte worden beschreven, zijn vereist om Salesforce Customer Data Platform-data te gebruiken in Tableau Server.

### Stap 1: stel de connector in

1. Download de nieuwste Salesforce Customer Data Platform-connector (het bestand Salesforce\_CDP.taco) van de site [Tableau Exchange-connectors](https://extensiongallery.tableau.com/products/270).
2. Verplaats het Taco-bestand naar de map met Tableau-connectors:

- Windows: `C:\Users[Windows User]\Documents\My Tableau Repository\Connectors`
- Linux: `/opt/tableau/connectors` OR `/var/opt/tableau_server/data/tabsvc/vizqlserver/Connectors/`

1. Start Tableau Server opnieuw.

### Stap 2: installeer het JDBC-stuurprogramma voor Customer Data Platform

**Opmerking:** Tableau versie 2023.1 voor Server is alleen compatibel met versie 18 en hoger van het JDBC-stuurprogramma.

1. Download het nieuwste JDBC-stuurprogramma (het bestand Salesforce-CDP-jdbc-\[versie\].jar) van de GitHub-site voor Salesforce CDP: [https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases](https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases)
2. Verplaats het gedownloade bestand Salesforce-CDP-jdbc-\[versie\].jar naar de volgende locatie:

- Windows: `C:\Program Files\Tableau\Drivers`
- Linux: `/opt/tableau/tableau_driver/jdbc`

### Stap 3: maak een met Salesforce verbonden app

> [!WARNING]
> 
> **Belangrijk:** Vanaf de Salesforce-release van het voorjaar van 2026 is het maken van verbonden apps beperkt. Tijdens en na de release van het voorjaar van 2026 kunt u bestaande verbonden apps blijven gebruiken, maar wordt ten zeerste aangeraden om externe client-apps te gebruiken. Zie de volgende onderwerpen in Salesforce Help voor meer informatie: [In het voorjaar van 2026 kunnen er geen nieuwe verbonden apps meer worden gemaakt](https://help.salesforce.com/s/articleView?id=005228017), [Een externe client-app maken](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5) en [Migratie van verbonden apps naar een externe client-app.](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_to_external_client_app_migration.htm&type=5)

Nadat u de API-scopes hebt gemaakt, maakt u een verbonden app. Raadpleeg [Basisinstellingen configureren van verbonden app](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create_basics.htm&type=5) in de Help van Salesforce voor algemene informatie. U kunt ook de onderstaande stappen volgen om OAuth-delegatie vanuit Tableau Server af te handelen.

1. Meld u als beheerder aan bij uw Salesforce Customer Data Platform-account. Klik rechtsboven op uw gebruikersnaam en selecteer vervolgens Configuratie.
2. Zoek in het navigatievenster aan de linkerkant onderApps naar Externe clientapps en selecteer vervolgens Externe clientappinstellingen.
3. Klik op Nieuwe verbonden app.
4. Geef in Basisinformatie een naam op voor de verbonden app (bijvoorbeeld voorbeeld.com), doorloop met de Tab-toets het API-veld zodat deze automatisch in de juiste indeling wordt ingevuld en voer een e-mailadres voor contact voor de app in.
5. Selecteer in het gedeelte API \[OAuth-instellingen inschakelen\] de optie OAuth-instellingen inschakelen en doe het volgende:.
    
    1. Typ in de nieuwe OAuth-instellingen die worden weergegeven voor Callback-URL de volledig gekwalificeerde domeinnaam (FQDN) van uw Tableau Server met gebruik van het `https`\-protocol en voeg de volgende tekst toe aan de URL: `/auth/add_oauth_token`.
        
        Bijvoorbeeld: `https://example.com/auth/add_oauth_token`
    2. Verplaats de volgende items van Beschikbare OAuth-bereiken naar Geselecteerde OAuth-bereiken:
        
        - Gebruikersdata beheren via API's (api)
        - Op elk gewenst moment namens u verzoeken uitvoeren (refresh\_token, offline\_access)
        - Customer Data Cloud-profieldata beheren (cdp\_profile\_api)
        - ANSI SQL-query's uitvoeren op Customer Data Platform-data (cdp\_query\_api)
6. Wanneer u klaar bent, klikt u op Opslaan.
7. Ga naar de lijst van App-manager, navigeer naar uw verbonden app, klik op de pijl van de vervolgkeuzelijst en selecteer vervolgens Beheren.

Nadat u de app hebt opgeslagen, wordt het gedeelte API (OAuth-instellingen inschakelen) ingevuld met de volgende ID's die u gaat gebruiken om Tableau Server te configureren:

- Gebruikerssleutel
- Gebruikersgeheim
- Callback-URL
    
    **Opmerking:** sla uw gebruikerssleutel, gebruikersgeheim en callback-URL op, zodat u deze later kunt gebruiken.

## OAuth gebruiken met het Customer Data Platform

U kunt een aangepaste OAuth-client configureren om 1) een OAuth-client te overschrijven als deze voor de server is geconfigureerd, of 2) ondersteuning te bieden voor een veilige verbinding met data waarvoor unieke OAuth-clients nodig zijn.

Nadat de verbonden app is gemaakt in Salesforce en u over de gebruikerssleutel, het gebruikersgeheim en de callback-URL beschikt, kunt u Tableau Server configureren voor de OAuth-verbindingen van het Customer Data Platform. Voordat u aan de slag gaat, verzamelt u de volgende informatie.

- **Gebruikerssleutel:** de gebruikerssleutel, in Tableau ook wel de client-ID genoemd, wordt gegenereerd via de procedure aan het einde van stap 4. Gebruik deze waarde voor `[your_consumer_key]` in de volgende tsm-opdracht.
- **Gebruikersgeheim:** het gebruikersgeheim, in Tableau ook wel het clientgeheim genoemd, wordt gegenereerd via de procedure aan het einde van stap 4. Gebruik deze waarde voor `[your_consumer_secret]` in de volgende tsm-opdracht.
- **Callback-URL:** de callback-URL, in Tableau ook wel de omleiding-URL genoemd, is uw Tableau Server-URL `https://example.com` met daaraan '`/auth/add_oauth_token`’ toegevoegd. Gebruik deze waarde voor `[your_callback_url]` in de volgende tsm-opdracht.
- **Configuratie-ID:** De waarde voor de parameter `oauth.config.id` die u gebruikt in de volgende tsm-opdracht: `customer_360_audience`

##### TSM-opdrachten gebruiken voor OAuth-configuratie

Voer de volgende tsm-opdrachten uit om OAuth te configureren.

`tsm configuration set -k oauth.config.clients -v "[{\"oauth.config.id\":\"customer_360_audience\", \"oauth.config.client_id\":\"[your_consumer_key]\", \"oauth.config.client_secret\":\"[your_consumer_secret]\", \"oauth.config.redirect_uri\":\"[your_callback_url]\"}]" --force-keys`

`tsm pending-changes apply`

##### Meerdere connectors instellen

Als u meerdere connectors moet instellen, moet u ze allemaal in één opdracht opnemen. Bijvoorbeeld: 

`tsm configuration set -k oauth.config.clients -v "[{\"oauth.config.id\":\"custom_360_audience\", \"oauth.config.client_id\":\"[your_consumer_key]\", \"oauth.config.client_secret\":\"[your_consumer_secret]\", \"oauth.config.redirect_uri\":\"[your_callback_url]\"}, {\"oauth.config.id\":\"dremio\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}, {\"oauth.config.id\":\"azure_sql_dw\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}, {\"oauth.config.id\":\"azure_sqldb\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}]" --force-keys`

`tsm pending-changes apply`

### Stap 1: registreer de OAuth-client-ID en -clientgeheim

Voer de volgende procedure uit om de aangepaste OAuth-client op uw site te registreren.

1. Meld u aan bij Tableau Server met uw sitebeheerdersreferenties en navigeer naar de pagina **Instellingen**.
2. Selecteer onder **Register OAuth-clients** de knop **OAuth-client toevoegen**.
3. Selecteer voor **Verbindingstype**, de optie Customer Data Platform.
4. Selecteer voor OAuth-aanbieder de optie **Aangepaste IDP**.
5. Voer de **Client-ID** in.
6. Voer het **Klantgeheim** in.
7. Voer de **Omleiding-URL** in.
8. Selecteer voor OAuth-configuratiebestand kiezen de knop **Een bestand kiezen** om het configuratiebestand te uploaden.
9. Selecteer de knop **OAuth-client toevoegen** om het registratieproces te voltooien.
10. Selecteer de knop Opslaan onderaan of bovenaan de pagina Instellingen om de wijzigingen op te slaan.

### Stap 2: valideer de opgeslagen referenties en werk deze bij

U (en uw sitegebruikers) moeten alle eerder opgeslagen referenties verwijderen en deze opnieuw toevoegen, zodat u over een ononderbroken datatoegang beschikt.

1. Navigeer naar de pagina Mijn accountinstellingen.
2. Selecteer onder **Opgeslagen referenties voor databronnen** de optie **Verwijderen** naast de bestaande opgeslagen referenties.
3. Selecteer naast dezelfde connector de optie **Toevoegen**.
4. Volg de prompts om verbinding te maken met de Customer Data Platform-connector.
5. Selecteer **Opslaan**.

### Stap 3: informeer gebruikers dat ze hun opgeslagen referenties moeten bijwerken

Zorg ervoor dat uw sitegebruikers weten dat ze hun opgeslagen referenties moeten bijwerken voor de Customer Data Platform-connector. Sitegebruikers kunnen hun opgeslagen referenties bijwerken aan de hand van de procedure die wordt beschreven in Opgeslagen referenties voor dataverbindingen beheren.

##### Zie ook

- Help voor Salesforce: [Tableau instellen in Customer Data Platform](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=en_US) (in het Engels)
- Help voor Salesforce: [Customer Data Platform inschakelen in Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_tableau_connector.htm&type=5&language=en_US) (in het Engels)
- Help voor Salesforce: [Data van Customer Data Platform gebruiken in Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=en_US) (in het Engels)