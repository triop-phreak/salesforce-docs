---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e2a340dbeb3842ad4b1234383dfeb6a8578c4a46a3010575f7678143623817b2
title: Kognitio (verouderd)
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_kognitio.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_kognitio.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9eab264e892db4b3ac88a2c4f401b366ff156a579afeb755e6c95463373bad97
description: Connect Tableau to a Kognitio database and set up the data source (connector deprecated).
products:
  - Tableau Desktop
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# Kognitio (verouderd)

In dit artikel wordt beschreven hoe u Tableau verbindt met een Kognitio-database en de databron instelt.

> [!WARNING]
> 
> **Waarschuwing:** de Kognitio-connector is verouderd vanaf release 2023.1. U kunt de connector blijven gebruiken totdat deze buiten gebruik wordt gesteld. Zodra de connector buiten gebruik is gesteld, wordt deze verwijderd uit de gebruikersinterface van Tableau en werken alle databronnen die de connector gebruiken niet meer zoals verwacht. Normaal gesproken wordt een verouderde connector binnen 1 à 2 releases na de veroudering buiten gebruik gesteld.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Naam van de server die als host fungeert voor de database waarmee u verbinding wilt maken
- Gebruikersnaam en wachtwoord
- Maakt u verbinding met een SSL-server?
- (Optioneel) Initiële SQL-instructie die elke keer wordt uitgevoerd wanneer Tableau verbinding maakt

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken Kognitio. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Ga dan als volgt te werk:
    
    1. Voer de naam in van de server die de database host waarmee u verbinding wilt maken.
    2. Voer de gebruikersnaam en het wachtwoord in.
    3. Selecteer Initiële SQL om een SQL-opdracht op te geven die aan het begin van elke verbinding moet worden uitgevoerd. Bijvoorbeeld wanneer u de werkmap opent, een extract vernieuwt, zich aanmeldt bij Tableau Server of naar Tableau Server publiceert (optioneel). Zie [Initiële SQL uitvoeren](https://help.tableau.com/current/pro/desktop/nl-nl/connect_basic_initialsql.htm) voor meer informatie.
    4. Selecteer Aanmelden.
        
        Schakel het selectievakje SSL vereisen in wanneer u verbinding maakt met een SSL-server.
        
        Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of databasebeheerder voor hulp.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Selecteer in de vervolgkeuzelijst Schema een schema of gebruik het tekstvak om op naam naar een schema te zoeken.
    3. Selecteer onder Tabel een tabel of gebruik het tekstvak om op naam naar een tabel te zoeken.
    4. Sleep de tabel naar het canvas en selecteer vervolgens het tabblad van het werkblad om uw analyse te starten.
        
        Gebruik aangepaste SQL om verbinding te maken met een specifieke query in plaats van met de hele databron. Zie [Verbinding maken met een aangepaste SQL-query](https://help.tableau.com/current/pro/desktop/nl-nl/customsql.htm) voor meer informatie.

## Aanmelden op een Mac

Als u Tableau Desktop op een Mac gebruikt, moet u bij het invoeren van de servernaam om verbinding te maken een volledig gekwalificeerde domeinnaam gebruiken, zoals mydb.test.ourdomain.lan, in plaats van een relatieve domeinnaam, zoals mydb of mydb.test.

U kunt het domein ook toevoegen aan de lijst met zoekdomeinen voor de Mac-computer. Wanneer u dan verbinding maakt, hoeft u alleen de servernaam op te geven. Als u de lijst met zoekdomeinen wilt bijwerken, gaat u naar Systeemvoorkeuren > Netwerk > Geavanceerd en opent u het tabblad DNS.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.