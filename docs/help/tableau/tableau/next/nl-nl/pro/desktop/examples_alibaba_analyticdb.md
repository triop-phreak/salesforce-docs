---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6ffcc874d135231782513bc072f30a61b72947d629bdee1985ee4c0ec233afac
title: Alibaba AnalyticDB voor MySQL
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/pro/desktop/examples_alibaba_analyticdb.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/nl-nl/examples_alibaba_analyticdb.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8a43a851c9bfe41e661b94eb6b1847685dd2eaf6a7a85287361e755d105bb56e
description: Connect Tableau to an Alibaba AnalyticDB for MySQL database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# Alibaba AnalyticDB voor MySQL

In dit onderwerp wordt beschreven hoe u Tableau met een Alibaba AnalyticDB voor MySQL-database verbindt en hoe u de databron instelt.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Naam of IP-adres van de server die de database host waarmee u verbinding wilt maken
- Databasenaam
- Gebruikersnaam en wachtwoord
- (Optioneel) Initiële SQL-instructie die elke keer wordt uitgevoerd wanneer Tableau verbinding maakt

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

## Verbinding maken en de databron instellen

1. Start Tableau op en selecteer onder Verbinding maken Alibaba AnalyticDB voor MySQL. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Ga dan als volgt te werk:
    
    1. Voer de naam of het IP-adres van de Server in.
    2. Voer de Databasenaam in.
    3. Voer de gebruikersnaam en het wachtwoord in.
    4. Selecteer Initiële SQL om een SQL-opdracht op te geven die aan het begin van elke verbinding moet worden uitgevoerd. Bijvoorbeeld wanneer u de werkmap opent, een extract vernieuwt, zich aanmeldt bij Tableau Server of naar Tableau Server publiceert (optioneel). Zie [Initiële SQL uitvoeren](https://help.tableau.com/v0.0/pro/desktop/nl-nl/connect_basic_initialsql.htm) voor meer informatie.
    5. Selecteer Aanmelden.
        
        Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of databasebeheerder voor hulp.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Selecteer onder Tabel een tabel of gebruik het tekstvak om op naam naar een tabel te zoeken.
    3. Sleep de tabel naar het canvas en selecteer vervolgens het tabblad van het werkblad om uw analyse te starten.
        
        Gebruik aangepaste SQL om verbinding te maken met een specifieke query in plaats van met de hele databron. Zie [Verbinding maken met een aangepaste SQL-query](https://help.tableau.com/v0.0/pro/desktop/nl-nl/customsql.htm) voor meer informatie.

## Aanmelden op een Mac

Als u Tableau Desktop op een Mac gebruikt, moet u bij het invoeren van de servernaam om verbinding te maken een volledig gekwalificeerde domeinnaam gebruiken, zoals mydb.test.ourdomain.lan, in plaats van een relatieve domeinnaam, zoals mydb of mydb.test.

U kunt het domein ook toevoegen aan de lijst met zoekdomeinen voor de Mac-computer. Wanneer u dan verbinding maakt, hoeft u alleen de servernaam op te geven. Als u de lijst met zoekdomeinen wilt bijwerken, gaat u naar Systeemvoorkeuren > Netwerk > Geavanceerd en opent u het tabblad DNS.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/v0.0/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/v0.0/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.