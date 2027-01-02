---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 09a8e84b82b7959dd1d6f7022b2b4ef2fa5b425e4f170eeefd75d26f3e9704a4
title: Spark SQL
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_sparksql.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_sparksql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 87d21189d9fc686908ed7a8bbc4ea8e33a20574e1773e605adb544349056dcf4
description: Connect Tableau to a Spark SQL database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Spark SQL

In dit artikel wordt beschreven hoe u Tableau verbindt met een Spark SQL-database en de databron instelt. Tableau kan verbinding maken met Spark versie 1.2.1 en hoger.

U kunt de Spark SQL-connector gebruiken om verbinding te maken met een Spark-cluster in Azure HDInsight, Azure Data Lake, Databricks of Apache Spark.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Naam van de server die de database host waarmee u verbinding wilt maken en het poortnummer
- Verificatiemethode:
    - Geen verificatie
    - Kerberos
    - Gebruikersnaam
    - Gebruikersnaam en wachtwoord
    - Microsoft Azure HDInsight Service
- Transport Uw keuzes zijn afhankelijk van de verificatiemethode die u kiest en omvatten het volgende:
    - Binair
    - SASL
    - HTTP
- Aanmeldreferenties Uw keuzes zijn afhankelijk van de verificatiemethode die u kiest en kunnen het volgende omvatten:
    - Gebruikersnaam
    - Wachtwoord
    - Realm
    - FQDN van host
    - Servicenaam
    - HTTP-pad
- Maakt u verbinding met een SSL-server?
- (Optioneel) Initiële SQL-instructie die elke keer wordt uitgevoerd wanneer Tableau verbinding maakt

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken de optie Spark SQL. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Ga dan als volgt te werk:
    
    1. Voer de naam in van de server waarop de database wordt gehost en het poortnummer dat moet worden gebruikt.
    2. Maak verbinding met de database via SparkThriftServer. De oude SharkServer- en SharkServer2-verbindingen zijn voor uw gebruik beschikbaar zijn, maar worden door Tableau niet ondersteund.
    3. Selecteer de Verificatiemethode. Voer vervolgens, op basis van uw selectie, de gevraagde informatie in.
    4. Selecteer **Aanmelden**.
    
    - Als de server met een wachtwoord is beveiligd en u zich niet in een Kerberos-omgeving bevindt, moet u de gebruikersnaam en het wachtwoord invoeren.
    - Schakel het selectievakje **SSL vereisen** in wanneer u verbinding maakt met een SSL-server.
    - (Optioneel) Selecteer **Initiële SQL** om een SQL-opdracht op te geven die aan het begin van elke verbinding moet worden uitgevoerd. Bijvoorbeeld wanneer u de werkmap opent, een extract vernieuwt, zich aanmeldt bij Tableau Server of naar Tableau Server publiceert. Zie [Initiële SQL uitvoeren](https://help.tableau.com/current/pro/desktop/nl-nl/connect_basic_initialsql.htm) voor meer informatie.

Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of databasebeheerder voor hulp.

3. Doe het volgende op de databronpagina: 
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Selecteer in de vervolgkeuzelijst Schema het zoekpictogram of voer de schemanaam in het tekstvak in en selecteer het zoekpictogram. Selecteer vervolgens het schema.
    3. Selecteer in het tekstvak Tabel het zoekpictogram of voer de tabelnaam in en selecteer het zoekpictogram. Sleep de tabel naar het canvas en selecteer vervolgens het tabblad Blad om uw analyse te starten.
        
        Gebruik aangepaste SQL om verbinding te maken met een specifieke query in plaats van met de hele databron. Zie [Verbinding maken met een aangepaste SQL-query](https://help.tableau.com/current/pro/desktop/nl-nl/customsql.htm) voor meer informatie.

Opmerking: vanaf 2018.3 ondersteunt Kerberos-verificatie voor Spark SQL delegeren. In 2018.2 en lager wordt delegeren niet ondersteund. Dit betekent dat u in eerdere versies geen gebruik kunt maken van Referenties voor Viewer als de Verificatiemethode wanneer u een werkmap of databron publiceert naar Tableau Server. U kunt alleen Server uitvoeren als account gebruiken.

## Aanmelden op een Mac

Als u Tableau Desktop op een Mac gebruikt, moet u bij het invoeren van de servernaam om verbinding te maken een volledig gekwalificeerde domeinnaam gebruiken, zoals mydb.test.ourdomain.lan, in plaats van een relatieve domeinnaam, zoals mydb of mydb.test.

U kunt het domein ook toevoegen aan de lijst met zoekdomeinen voor de Mac-computer. Wanneer u dan verbinding maakt, hoeft u alleen de servernaam op te geven. Als u de lijst met zoekdomeinen wilt bijwerken, gaat u naar Systeemvoorkeuren > Netwerk > Geavanceerd en opent u het tabblad DNS.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.

- [Databricks en Tableau](https://docs.databricks.com/user-guide/bi/tableau.html): lees de Tableau-gebruikershandleiding op de Databricks-website.