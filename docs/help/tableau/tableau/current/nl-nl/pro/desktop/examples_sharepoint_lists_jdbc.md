---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f8f691a33e5b7a3a27a48d260f57e472b5cfca9090f497e2e3d98f00bfc16a59
title: SharePoint-lijsten (JDBC)
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_sharepoint_lists_jdbc.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_sharepoint_lists_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 235ff89d670e7a59ff3c1275c7138afc404b9cf12913983b338aef9622709b89
description: Connect Tableau to the SharePoint Lists (JDBC) driver and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# SharePoint-lijsten (JDBC)

In dit document wordt beschreven hoe u Tableau verbindt met het stuurprogramma voor SharePoint-lijsten (JDBC) en de databron instelt.

**Opmerking:** voor de JDBC-connector voor SharePoint-lijsten hebt u Tableau 2022.3 of hoger en het JDBC-stuurprogramma voor SharePoint-lijsten nodig.

## Voorbereiden om verbinding te maken

Verzamel de volgende verbindingsgegevens voordat u begint:

- De URL naar de SharePoint-site die de lijsten bevat waarmee u verbinding wilt maken
- De editie van uw SharePoint-server: on-premises of SharePoint Online
- De verificatiemethode: Azure AD, SSO via externe partij of geïntegreerde verificatie
- De gebruikersnaam of het e-mailadres, het wachtwoord en (optioneel) het SSO-domein, indien nodig

### Vereiste API-machtigingen

Ga naar SharePoint en geef Tableau de volgende API-machtigingen (Application Programming Interface):

- profile
- openid
- email
- AllSites.Manage
- offline\_access
- User.Read

### Een aangepaste OAuth-client gebruiken

Tableau raadt u aan een aangepaste OAuth-client in te stellen, zodat u uw OAuth-configuratie volledig kunt beheren volgens uw eigen IT-beleid. De optie om uw eigen OAuth-client te gebruiken, zorgt er ook voor dat u niet langer gebonden bent aan de releasecycli van Tableau en het rotatieschema voor de OAuth-client van Tableau. Zie: [Aangepaste OAuth configureren voor een site](https://help.tableau.com/current/server/nl-nl/config_oauth_azure_ad.htm#custom) voor informatie over het configureren van uw eigen OAuth-client.

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

### SharePoint-lijsten (JDBC) configureren op Tableau Server

Als u Tableau Server gebruikt, moeten zowel de connector als het stuurprogramma eerst op elk serverknooppunt worden geïnstalleerd.

1. Download het verpakte Sharepoint Lists (JDBC) Tableau-connectorbestand (TACO) of 'cdata.sharepoint.taco' van [Tableau Exchange](https://exchange.tableau.com/nl-NL/products/728).
2. Verplaatst het .taco-bestand naar de volgende directory op elk knooppunt van uw Tableau Server\-instanties:

- **Windows**: C:\\ProgramData\\Tableau\\Tableau Server\\data\\tabsvc\\vizqlserver\\Connectors
- **Linux**: \[Uw Tableau Server-installatiemap\]/data/tabsvc/vizqlserver/Connectors

1. Download en installeer het SharePoint-stuurprogramma voor lijsten (JDBC) van het [Tableau Center voor stuurprogramma's](https://www.tableau.com/nl-nl/support/drivers). Het JDBC-stuurprogramma (data.tableau.sharepoint.jar) moet in de volgende directory worden geplaatst. Dit geldt voor elk knooppunt van een Tableau Server\-instantie:

- **Windows**: C:\\Program Files\\Tableau\\Drivers
- **Linux**: /opt/tableau/tableau\_driver/jdbc

1. Start Tableau Server opnieuw op.
2. Als u van plan bent om OAuth met SharePoint-lijsten (JDBC) te gebruiken, moet u Tableau Server ook op bepaalde punten configureren. Zie [Azure AD configureren voor OAuth en Modern Authentication](https://help.tableau.com/current/server/nl-nl/config_oauth_azure_ad.htm) voor meer informatie.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder **Verbinding maken** de optie **SharePoint-lijsten (JDBC)**.
2. Voer in het tekstvak Server de **SharePoint URL** in.
3. Selecteer de **Editie**: **on-premises** of **SharePoint Online**.
4. Selecteer de **Verificatiemethode**: **Azure-AD**, **Gebruikersnaam en wachtwoord**, **NTLM**, **ADFS** of **Basis**.
5. Als Azure AD is gekozen, selecteert u **Aanmelden**.
6. Voor andere verificatiemethoden voert u de vereiste informatie in en selecteert u vervolgens **Aanmelden**.

Vervolgens voert u de volgende stappen uit op de pagina Databron:

1. (Optioneel) Selecteer de standaarddatabronnaam bovenaan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau.

Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.

1. Om uw analyse te starten, selecteert u het tabblad Blad.

## Aanmelden op een Mac

Als u Tableau Desktop op een Mac gebruikt, moet u bij het invoeren van de servernaam om verbinding te maken een volledig gekwalificeerde domeinnaam gebruiken, zoals mydb.test.ourdomain.lan, in plaats van een relatieve domeinnaam, zoals mydb of mydb.test.

U kunt het domein ook toevoegen aan de lijst met zoekdomeinen voor de Mac-computer. Wanneer u dan verbinding maakt, hoeft u alleen de servernaam op te geven. Als u de lijst met zoekdomeinen wilt bijwerken, gaat u naar Systeemvoorkeuren > Netwerk > Geavanceerd en opent u het tabblad DNS.

Bij beide Verificatiemethoden op een Mac moet u uw gebruikersnaam en wachtwoord invoeren om verbinding te kunnen maken.

## Uw data vernieuwen

Tableau ondersteunt alleen het extraheren van verbindingen voor SharePoint-lijsten en geen liveverbindingen. U kunt de data bijwerken door het extract te vernieuwen. Incrementele vernieuwingen worden niet ondersteund. Zie [Extracten vernieuwen](https://help.tableau.com/current/pro/desktop/nl-nl/extracting_refresh.htm) voor meer informatie. Zie [Extractvernieuwingen inplannen terwijl u een werkmap publiceert](https://help.tableau.com/current/pro/desktop/nl-nl/publish_workbooks_schedules.htm) voor informatie over vernieuwingsschema's.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.