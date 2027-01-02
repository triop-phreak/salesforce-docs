---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5bd564bf9b6cb61e5c5836304c666705beb48e6852cda1bb04d5d4a762f10616
title: Salesforce Data 360
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_data_cloud.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 74ddcfbf05d141e01e697f8f599f14078647647a935a2c9342400ae1c14cbca0
description: Connect Tableau to Salesforce Data 360 (formerly Data Cloud) and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Data Cloud
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Salesforce Data 360

> [!WARNING]
> 
> Vanaf 14 oktober 2025 is de naam van Data Cloud gewijzigd naar Data 360. In deze overgangsperiode kunt u verwijzingen naar Data Cloud tegenkomen in onze applicatie en documentatie. De naam is nieuw, maar de functionaliteit en inhoud blijven ongewijzigd.

De Salesforce Data Cloud-connector is uitgebracht met Tableau Desktop 2023.2.Deze connector verbindt Tableau naadloos met Data Cloud en is beschikbaar voor Tableau Desktop, Tableau Cloud, Tableau Server en Tableau Prep.Vergeleken met de oudere CDP-connector is het eenvoudiger om verbinding te maken met de Salesforce Data Cloud-connector. Deze connector toont namelijk objectlabels in plaats van API-namen en wordt aangestuurd door versnelde query's.

**Opmerking:** Data Cloud heette vroeger CDP (Customer Data Platform).De Customer Data Platform-connector is in oktober 2023 verouderd en niet langer beschikbaar voor nieuwe verbindingen in Tableau Desktop 2024.2. De connector is ook volledig verwijderd uit Tableau Desktop 2024.3 en later.Bestaande assets die gebruikmaken van de CDP-connector, moeten opnieuw worden gemaakt met behulp van de Salesforce Data Cloud-connector.

Zie [Tableau Desktop (versie 2023.1 en eerder)](#Tableau) als u Tableau Desktop 2023.1 of eerder gebruikt.

## Tableau Desktop (versie 2023.2 en later)

Voer de volgende stappen uit om verbinding te maken met Salesforce Data 360.

1. Selecteer het menu Data en vervolgens Nieuwe databron.(Als u Tableau Desktop net hebt gestart, kunt u deze stap overslaan.)
2. Selecteer in het deelvenster Verbinding maken onder het gedeelte Met een server de optie Salesforce Data Cloud.
3. Log in en geef toegang wanneer daarom wordt gevraagd.
4. Selecteer de dataruimte.Dataruimten vormen een logische scheiding van de data in Data Cloud.Dataruimten bestonden niet vóór de release van Salesforce in juni 2023.
5. Als u Tableau Desktop 2024.1 of hoger gebruikt, gebruikt u Object om te filteren op het type Data Cloud-object of selecteert u Alle objecten.

## Tableau Desktop (versie 2023.1 en eerder)

> [!WARNING]
> 
> **Waarschuwing:** Het Customer Data Platform (CDP) is in oktober 2023 verouderd en niet langer beschikbaar voor nieuwe verbindingen in Tableau Desktop 2024.2. Dit is volledig verwijderd uit Tableau Desktop 2024.3 en later.Bestaande assets die gebruikmaken van de CDP-connector, moeten opnieuw worden gemaakt met behulp van de Salesforce Data Cloud-connector.

### Stap 1: Installeer het JDBC-stuurprogramma voor Salesforce Data Cloud

**Opmerking:** versie 2023.1 voor Tableau Desktop is alleen compatibel met versie 18 en hoger van het JDBC-stuurprogramma.

1. Download het nieuwste JDBC-stuurprogramma (het bestand Salesforce-CDP-jdbc-\[versie\].jar) van de GitHub-site voor Salesforce CDP: [Salesforce-CDP-jdbc](https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases)
2. Verplaats het gedownloade bestand Salesforce-CDP-jdbc-\[versie\].jar naar de volgende locatie:

- Windows: `C:\Program Files\Tableau\Drivers`
- macOS: `/Users/[user]/Library/Tableau/Drivers`

**Opmerking:** maak de mappen zichtbaar om ze te bekijken.

### Stap 2: Toegang van Tableau naar Salesforce inschakelen

Tableau maakt gebruik van de functie 'Verbonden app' bij het tot stand brengen van een verbinding met Salesforce.De toegang is beperkt tot Salesforce-gebruikers die zijn toegewezen aan specifieke machtigingssets of profielen wanneer Salesforce is geconfigureerd zoals beschreven in [De toegang van Tableau in Salesforce beheren](https://help.salesforce.com/s/articleView?id=004691758&type=1) in de Salesforce-knowledgebase.

### Stap 3: Verbinding maken met Salesforce Data 360 in Tableau Desktop

1. Start Tableau Desktop (2021.1 en hoger).
2. Ga naar Verbinding maken,Met een server en selecteer Salesforce CDP.
3. Controleer in het Salesforce CDP-dialoogvenster of _OAuth_ is geselecteerd in het gedeelte Verificatie en _https://login.salesforce.com_ is geselecteerd in het gedeelte OAuth-instantie-URL.
4. Selecteer Aanmelden om een deelvenster in een webbrowser te openen.
5. Meld u aan bij Salesforce met uw gebruikersnaam en wachtwoord.
6. Selecteer Toestaan.
7. Sluit het browservenster.

Tableau Desktop is nu verbonden met Salesforce Data 360 en u kunt Tableau-bewerkingen uitvoeren.

## Tableau Cloud en Tableau Server

Verbinding maken via Tableau Cloud-webauthoring is vergelijkbaar met Tableau Desktop.

- **Tableau Cloud**: [Tableau Cloud-webauthoring verbinden met Data Cloud](https://help.tableau.com/current/online/nl-nl/config_oauth_sfdc_cdp_online.htm)

Voor Tableau Server is aanvullende configuratie vereist.U kunt meer informatie vinden met de volgende links.

- **Tableau Server (Windows)**: [Tableau Server verbinden met Data Cloud](https://help.tableau.com/current/server/nl-nl/config_oauth_sfdc_cdp.htm)
- **Tableau Server (Linux)**: [Tableau Server verbinden met Data Cloud](https://help.tableau.com/current/server-linux/nl-nl/config_oauth_sfdc_cdp.htm)

## Volgende stappen

### Versnellers gebruiken voor snelle inzichten in data

U kunt uw data snel visualiseren met behulp van versnellers.Tableau-versnellers zijn kant-en-klare dashboards die zijn ontworpen om u te helpen een vliegende start te maken met data-analyse.Ze zijn afgestemd op specifieke branches en bedrijfstoepassingen.Versnellers zijn gemaakt met voorbeelddata die u kunt vervangen door uw eigen data, zodat u met een minimale configuratie inzichten verkrijgt.Versnellers zijn beschikbaar in [Tableau Exchange](https://exchange.tableau.com/).Zie [Versnellers gebruiken om data snel te visualiseren](https://help.tableau.com/current/online/nl-nl/accelerators.htm) voor informatie over versnellers.U kunt eens een van de volgende Salesforce Data Cloud-versnellers proberen.

#### Versneller voor identiteitsresolutie voor Salesforce Data Cloud

Met de versneller voor identiteitsresolutie kunt u bekijken hoe identiteitsresolutie in Salesforce Data Cloud werkt voor uw bedrijf.U kunt uw opgenomen bronnen bekijken en zien hoe ze bijdragen aan gemeenschappelijke profielen en hoe ze zijn samengesteld.Zie [Salesforce Data Cloud-identiteitsresolutie](https://exchange.tableau.com/products/624) voor meer informatie.

#### Versneller voor e-mailmarketingcampagne voor Salesforce Data Cloud

Met de versneller voor e-mailmarketingcampagnes voor CDP kunt u de efficiëntie van uw e-mailcampagnes van begin tot eind monitoren.U kunt onder andere campagnes met de hoogste conversie en e-mailtrends in de loop van de tijd bekijken.Zie [E-mailmarketingcampagnes voor Salesforce Data Cloud](https://exchange.tableau.com/products/688) voor meer informatie.

#### Versneller voor klantbetrokkenheid voor Salesforce Data Cloud

Deze versneller is een verkennend dashboard dat marketing- en salesteams een uitgebreid overzicht biedt van de betrokkenheidsniveaus van klanten voor de volgende kanalen.

- Verkoop
- E-mailadres
- Berichten (sms)
- Website
- Pushmeldingen

Met de versneller kunnen deze teams de beste kanalen selecteren voor de interactie met de klant, relevante berichten ontwikkelen en positieve klantervaringen creëren om loyaliteit en retentie te vergroten.Zie [Klantbetrokkenheid voor Salesforce Data Cloud](https://exchange.tableau.com/products/727) voor meer informatie.

### Zie ook:

- Help voor Salesforce: [Tableau instellen in Customer Data Platform](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=en_US) (in het Engels)
- Help voor Salesforce: [Data van Customer Data Platform gebruiken in Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=en_US) (in het Engels)