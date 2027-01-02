---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cd2aeb907b6c9f2bce042267e560ae830354cff180c4d4ad3dfe729e694992e4
title: Amazon Redshift
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_amazonredshift.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_amazonredshift.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aed52b6b20e9ef45296eeaea3f855c510a33b8a435dd8f147b81eebec775e2f2
description: Connect Tableau to an Amazon Redshift database and set up the data source, including OAuth.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# Amazon Redshift

In dit artikel wordt beschreven hoe u Tableau met een Amazon Redshift-database verbind en hoe u de databron instelt. Zie Amazon Redshift IAM OAuth instellen in de [Tableau Server-documentatie](https://help.tableau.com/current/server/nl-nl/config_oauth_redshift_iam.htm) of de [Tableau Cloud-documentatie](https://help.tableau.com/current/online/nl-nl/config_oauth_redshift_iam.htm) voor instructies over het instellen van OAuth met Amazon Redshift. Zie [Amazon Redshift IAM Identity Center OAuth instellen](https://help.tableau.com/current/server/nl-nl/config_oauth_redshift_iam_idc.htm) voor meer informatie over het gebruik van Identity Center voor autorisatie.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- De naam en poortnummer van de server die de database host waarmee u verbinding wilt maken.
- Databasenaam
- Verificatie:
    
    - Gebruikersnaam en wachtwoord
    - OAuth met het federatietype [IAM](https://help.tableau.com/current/server/nl-nl/config_oauth_redshift_iam.htm)
        - De OAuth-provider moet eerst worden geïnstalleerd
        - IAM-rol
    
    - OAuth met het federatietype [IAM IDC](https://help.tableau.com/current/server/nl-nl/config_oauth_redshift_iam_idc.htm)
        - De OAuth-provider moet eerst worden geïnstalleerd
        - IDC-naamruimte (optioneel)
- Maakt u verbinding met een SSL-server?
- (Optioneel) Initiële SQL-instructie die elke keer wordt uitgevoerd wanneer Tableau verbinding maakt

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

## Verbinding maken met Redshift

1. Selecteer op de pagina Verbinding maken, onder Naar een server, de optie Amazon Redshift.
2. Voer de naam en het poortnummer in van de server waarop de database wordt gehost en de naam van de database waarmee u verbinding wilt maken.
3. Bij Verificatie selecteert u ofwel Gebruikersnaam en wachtwoord of OAuth als verificatietype. Vul vervolgens de verificatievelden in die nodig zijn voor uw selectie.
    - Gebruikersnaam en wachtwoord: voer de gebruikersnaam en (optioneel) een wachtwoord in.
    - OAuth:
        - In het veld Federatietype selecteert u ofwel IAM-rol of Identity Center.
            - Bij IAM-rol voert u de optionele AWS-rol ARN in en selecteert u deze als u gebruik wilt maken van Groepsfederatie.
            
            **Opmerking:** de AWS-rol ARN is vereist als u de plug-ins voor standaardverificatie gebruikt.
            
            - Bij Identity Center, voert u de naamruimte van het Identity Center in.
        - Selecteer de vooraf geconfigureerde OAuth-provider die u wilt gebruiken.
4. (Optioneel) Selecteer het selectievakje Andere databases tonen om door andere databases te kunnen bladeren terwijl u verbonden blijft met uw oorspronkelijke database. Deze instelling kan worden gebruikt om verbinding te maken met externe databases, waaronder datashares.
    
    **Opmerking:** Deze functie is beschikbaar vanaf versie 2025.2 en het Redshift ODBC 2.x-stuurprogramma is vereist. Als u publiceert naar Tableau Cloud, moet u Bridge gebruiken vanwege een probleem met het stuurprogramma.
5. Schakel het selectievakje SSL vereisen in wanneer u verbinding maakt met een SSL-server.
6. Selecteer Initiële SQL om een SQL-opdracht op te geven die aan het begin van elke verbinding moet worden uitgevoerd. Bijvoorbeeld wanneer u de werkmap opent, een extract vernieuwt, zich aanmeldt bij Tableau Server of naar Tableau Server publiceert (optioneel). Zie [Initiële SQL uitvoeren](https://help.tableau.com/current/pro/desktop/nl-nl/connect_basic_initialsql.htm) voor meer informatie.
7. (Optioneel) Selecteer het tabblad Geavanceerd om aangepaste parameters voor het stuurprogramma in te voeren en de verbinding naar wens te configureren.
8. Klik op Aanmelden om verbinding te maken.

Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of databasebeheerder voor hulp.

## De databron instellen

Doe het volgende op de databronpagina:

1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
2. Selecteer uit de vervolgkeuzelijst Schema een schema of gebruik het tekstvak om op naam naar een schema te zoeken.
3. Selecteer onder Tabel een tabel of gebruik het tekstvak om op naam naar een tabel te zoeken.
4. Sleep de tabel naar het canvas en selecteer vervolgens het tabblad van het werkblad om uw analyse te starten.
    
    Gebruik aangepaste SQL om verbinding te maken met een specifieke query in plaats van met de hele databron. Zie [Verbinding maken met een aangepaste SQL-query](https://help.tableau.com/current/pro/desktop/nl-nl/customsql.htm) voor meer informatie.

### De verbinding aanpassen met stuurprogrammaparameters

Soms kan het nodig zijn om de bestaande verbinding met de Amazon Redshift-connector te wijzigen. Vanaf Tableau 2019.2.1 kunt u dit doen door stuurprogrammaparameters toe te voegen aan de verbindingsreeks in het tekstvak Aangepaste parameters voor stuurprogramma:

**Opmerking:** u kunt de door Tableau gegenereerde stuurprogrammaparameters niet wijzigen. U kunt alleen parameters toevoegen.

In dit voorbeeld voert de gebruiker 'agarcia' parameters in die federatieve verificatie met behulp van IDP mogelijk maken:

DbUser=agarcia;AutoCreate=1;AuthType=Plugin;plugin\_name=Ping;IAM=1;idp\_host=idp.business-example.com;idp\_port=443;preferred\_role=arn:aws:iam::12345:role/dev;partner\_spid=urn:amazon:webservices;

In dit voorbeeld beperkt u het aantal opgehaalde rijen tot 1000:

Fetch=1000;

Zie [Configuratieopties voor ODBC-stuurprogramma](https://docs.aws.amazon.com/redshift/latest/mgmt/configure-odbc-options.html) (in het Engels) op de Amazon AWS-website.

## Aanmelden op een Mac

Als u Tableau Desktop op een Mac gebruikt, moet u bij het invoeren van de servernaam om verbinding te maken een volledig gekwalificeerde domeinnaam gebruiken, zoals mydb.test.ourdomain.lan, in plaats van een relatieve domeinnaam, zoals mydb of mydb.test.

U kunt het domein ook toevoegen aan de lijst met zoekdomeinen voor de Mac-computer. Wanneer u dan verbinding maakt, hoeft u alleen de servernaam op te geven. Als u de lijst met zoekdomeinen wilt bijwerken, gaat u naar Systeemvoorkeuren > Netwerk > Geavanceerd en opent u het tabblad DNS.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.

- [Uw Amazon Redshift- en Tableau-software-implementatie optimaliseren voor betere prestaties](https://www.tableau.com/nl-nl/asset/optimize-tableau-amazon-redshift-deployment-whitepaper) – Tableau whitepaper (registreren of aanmelden vereist)
- [Big data-analyse met Amazon Redshift](https://www.tableau.com/nl-nl/learn/webinars/webinar-explore-big-data-analytics-amazon-redshift) – Tableau on-demand webinar (registratie of aanmelden vereist)