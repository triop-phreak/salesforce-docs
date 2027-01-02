---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3b4d693e4a7621fd97fee1466a6bda74d098140fbe0caa4e7fc368ad84a6b91d
title: Salesforce Marketing Cloud
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_salesforce_marketing_cloud.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_salesforce_marketing_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2f8f65e77f3a4a674664f80ab1506c05f50ec5d75edd765e886ae95d2890efee
description: Connect Tableau to Salesforce Marketing Cloud and configure the instance for API connections.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Salesforce Marketing Cloud

In dit artikel wordt beschreven hoe u Tableau verbindt met de Salesforce Marketing Cloud-connector. Om te beginnen moet u de connector installeren en de instantie configureren om API-verbindingen (Application Programming Interface) te accepteren. Voor de Marketing Cloud-connector zijn een plug-in (.taco bestand) en een stuurprogramma nodig.

**Opmerking:** Meervoudige verificatie (MFA, Multi-factor-authentication) wordt niet ondersteund.

## Stuurprogramma vereist

Controleer of het stuurprogramma op uw computer is geïnstalleerd. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers). Daar kunt u links naar stuurprogramma's en installatie-instructies vinden.

## MFA-oplossing

Als u problemen ondervindt bij het gebruik van MFA met Salesforce Marketing Cloud. U moet eerst MFA inschakelen bij het inloggen in de webinterface. Volg vervolgens de stappen op Tableau Exchange. Zie voor instructies:

[Salesforce Marketing Cloud](https://extensiongallery.tableau.com/products/695)

### De connector installeren

Voer de volgende stappen uit om de connector in Tableau te installeren.

1. Ga in het deelvenster **Verbinding maken** in Tableau naar de sectie **Naar een server**.
2. Selecteer Meer en kies in de lijst met verbindingen de optie **Salesforce Marketing Cloud.** Laat Tableau indien nodig de connector installeren en start opnieuw op.
3. Geef de volgende informatie op in het dialoogvenster dat wordt weergegeven:
    1. Voer bij Gebruiker de naam in van de Marketing Cloud API-gebruiker in.
    2. Bij Wachtwoord voert u het wachtwoord in dat is gekoppeld aan het API-gebruikersaccount in Marketing Cloud.
    3. Voer bij Subdomein het subdomein in dat wordt vermeld als onderdeel van de SOAP Base URI in het configuratieoverzicht van Marketing Cloud (bijvoorbeeld `https://<<SubDomain>>.soap.marketingcloudapis.com/`).
4. Klik op Aanmelden om de verbinding te voltooien.

## De Marketing Cloud-instantie configureren

Voor de Marketing Cloud-connector is een API-integratie vereist die moet worden geconfigureerd en die de juiste privileges moet krijgen. Na de configuratie heeft uw instantie een subdomeinwaarde die kan worden ingevoerd in het dialoogvenster van de connector in Tableau.

Gebruik de Salesforce Marketing Cloud-[documentatie](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/your-subdomain-tenant-specific-endpoints.html "link naar documentatie over het Salesforce Marketing Cloud-subdomein") om uw subdomein te identificeren.

**Opmerking:** Alleen Marketing Cloud-beheerders kunnen een subdomein configureren.

## Uw data vernieuwen

Tableau ondersteunt alleen data-extractverbindingen voor de Marketing Cloud-connector. U kunt de data bijwerken door het data-extract te vernieuwen. Zie [Extracten vernieuwen](https://help.tableau.com/current/pro/desktop/nl-nl/extracting_refresh.htm) voor meer informatie. Zie [Extractvernieuwingen inplannen terwijl u een werkmap publiceert](https://help.tableau.com/current/pro/desktop/nl-nl/publish_workbooks_schedules.htm) voor informatie over vernieuwingsschema's.

#### Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.
- Help voor Salesforce: [Tableau instellen in Customer Data Platform](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=en_US) (in het Engels)
- Help voor Salesforce: [Customer Data Platform inschakelen in Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_tableau_connector.htm&type=5&language=en_US) (in het Engels)
- Help voor Salesforce: [Data van Customer Data Platform gebruiken in Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=en_US) (in het Engels)