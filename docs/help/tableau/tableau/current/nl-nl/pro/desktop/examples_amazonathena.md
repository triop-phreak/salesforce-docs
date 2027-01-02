---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 304b20168ac2bec26a51bf4eda527060fcd6835342236c80f2b3023e3f093e80
title: Amazon Athena
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_amazonathena.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_amazonathena.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8829bba07ac579baed7bcc32d92ccb4e822774cb53b43acc0f9f464d766dad92
description: Connect Tableau to Amazon Athena data and set up the data source, including OAuth options.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Amazon Athena

In dit artikel wordt beschreven hoe u Tableau met Amazon Athena-data verbindt en hoe u de databron instelt.Zie [Amazon Athena IAM OAuth instellen](https://help.tableau.com/current/pro/desktop/nl-nl/amazon_athena_idp.htm) voor meer informatie over het gebruik van OAuth/OIDC met Amazon Athena.

**Opmerking**: Om verbinding te maken met Amazon Athena moeten poorten 443 (SSL) en 444 open zijn.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Naam van de server die de database host waarmee u verbinding wilt maken.De notatie moet er zo uitzien: athena.\[regio\].amazonaws.com.Bijvoorbeeld: `athena.us-east-1.amazonaws.com`
- Naam van de S3-stagingdirectory.Bijvoorbeeld: `s3://aws-athena-query-results-123456785678-us-eastexample-2/`
- Toegangssleutels voor AWS (Amazon Web Services) (toegangssleutel-ID en geheime toegangssleutel).Zie [Toegangssleutels](http://docs.aws.amazon.com/general/latest/gr/aws-sec-cred-types.html#access-keys-and-secret-access-keys) op de AWS-website voor meer informatie.
- (Optioneel) Initiële SQL-instructie die elke keer wordt uitgevoerd wanneer Tableau verbinding maakt

> [!TIP]
> 
> U kunt een werkgroep in het serverveld invoeren om meerdere gebruikers en werkgroepen te ondersteunen.Bijvoorbeeld: `athena.us-east-1.amazonaws.com:443;Workgroup=Name`

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

## Verbinding maken en de databron instellen

1. Start Tableau op en selecteer onder Verbinding makenAmazon Athena.Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen.Ga dan als volgt te werk:
    
    1. Voer de naam van de server in.
    2. Voer de naam van de S3-stagingdirectory in.
    3. Voer in het veld Gebruikersnaam uw AWS-toegangssleutel-ID in.
    4. Voer in het veld Wachtwoord uw geheime AWS-toegangssleutel in.
    5. Selecteer Initiële SQL om een SQL-opdracht op te geven die aan het begin van elke verbinding moet worden uitgevoerd. Bijvoorbeeld wanneer u de werkmap opent, een extract vernieuwt, zich aanmeldt bij Tableau Server of naar Tableau Server publiceert (optioneel). Zie [Initiële SQL uitvoeren](https://help.tableau.com/current/pro/desktop/nl-nl/connect_basic_initialsql.htm) voor meer informatie.
    6. Selecteer Aanmelden.
        
        Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of databasebeheerder voor hulp.
2. Doe het volgende op de databronpagina:
    
    1. Optioneel: selecteer de standaarddatabron onder **Verbindingen**.
    2. Selecteer de catalogus en database waarmee u wilt werken.
    3. Sleep een of meer tabellen naar uw werkruimte.
    4. Selecteer het tabblad om uw analyse te starten.
        
        Gebruik aangepaste SQL om verbinding te maken met een specifieke query in plaats van met de hele databron. Zie [Verbinding maken met een aangepaste SQL-query](https://help.tableau.com/current/pro/desktop/nl-nl/customsql.htm) voor meer informatie.

> [!TIP]
> 
> : Als u alleen de standaard **AwsDataCatalogus** wordt weergegeven in het vervolgkeuzemenu Catalogus, dan kunt u de regel `MetadataRetrievalMethod=ProxyAPI` toevoegen aan een athena.properties-bestand om het probleem te omzeilen.Zie[JDBC-verbindingen aanpassen met een eigenschappenbestand](https://community.tableau.com/s/question/0D54T00000F339uSAB/customize-jdbc-connections-using-a-properties-file) voor meer informatie.

## JDBC-verbindingen aanpassen

Amazon Athena maakt gebruik van een JDBC-verbinding die u met behulp van een eigenschappenbestand kunt aanpassen.Zie [JDBC-verbindingen aanpassen met behulp van een eigenschappenbestand](https://community.tableau.com/s/question/0D54T00000F339uSAB/customize-jdbc-connections-using-a-properties-file) (in het Engels) in de Tableau-community voor meer informatie.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.

- [Verbinding maken met uw S3-data met de Amazon Athena-connector in Tableau 10.3](https://www.tableau.com/nl-nl/blog/connect-your-s3-data-amazon-athena-connector-tableau) (en later) - Tableau-blogpost met links naar Amazon Athena-resources.
- [Tableau Desktop kan geen verbinding maken met Amazon Athena via proxy met foutcode 37CE01A3](https://kb.tableau.com/articles/Issue/Tableau-Desktop-Fails-To-Connect-to-Amazon-Athena-through-Proxy-With-Error-Code-37CE01A3?lang=nl-nl): artikel (in het Engels) in de Tableau-knowledgebase met stappen om het probleem op te lossen.

## Andere artikelen in deze sectie