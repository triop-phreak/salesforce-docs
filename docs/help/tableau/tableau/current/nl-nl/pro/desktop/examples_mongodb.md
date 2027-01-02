---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3129a8a3b16f204839fc5eb247191e95b0b1dd8d985de1558a17b03cde99e0c8
title: MongoDB BI Connector (verouderd)
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_mongodb.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_mongodb.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6df2568db48ea0327bd9af3585e40d6a7e9ff2a6e453ef5f690bb8ed49b08f3a
description: Connect Tableau to MongoDB BI data and set up the data source (connector deprecated).
products:
  - Tableau Desktop
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# MongoDB BI Connector (verouderd)

In dit artikel wordt beschreven hoe u Tableau verbindt met MongoDB Business Intelligence-data (BI) en hoe u de databron instelt.

> [!WARNING]
> 
> **Waarschuwing**: de MongoDB BI-connector is verouderd vanaf release 2025.3. U kunt de connector blijven gebruiken totdat deze buiten gebruik wordt gesteld. Zodra de connector buiten gebruik is gesteld, wordt deze verwijderd uit de gebruikersinterface van Tableau en werken alle databronnen die de connector gebruiken niet meer zoals verwacht. De verouderde connector wordt binnen 1 à 2 releases na de veroudering buiten gebruik gesteld.

**Opmerking:** Gebruik in plaats van deze connector de nieuwe [MongoDB SQL-connector op Tableau Exchange](https://exchange.tableau.com/products/1080 "Link naar informatie over de MongoDB-connector in Tableau Exchange.").

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Naam van de server die als host fungeert voor de database waarmee u verbinding wilt maken
- Gebruikersnaam en wachtwoord, als MongoDB-verificatie is ingeschakeld
- Databasenaam die is gekoppeld aan de referenties van de gebruiker als MongoDB-verificatie is ingeschakeld
- Maakt u verbinding met een SSL-server?
- (Optioneel) Initiële SQL-instructie die elke keer wordt uitgevoerd wanneer Tableau verbinding maakt

U moet MongoDB Connector voor BI, versie 2.1 of hoger, installeren en uitvoeren voordat u Tableau kunt verbinden met uw MongoDB BI-data.

Om de MongoDB Connector voor BI te verkrijgen, meldt u zich aan op de MongoDB-website en [downloadt u de connector](https://www.mongodb.com/try/download/bi-connector). Volg de [Installatie](https://www.mongodb.com/docs/bi-connector/current/installation)\-instructies op de MongoDB-website.

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken MongoDB BI Connector. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Ga dan als volgt te werk:
    
    1. Voer de naam van de server in.
    2. Als MongoDB-verificatie is ingeschakeld, voert u uw gebruikersnaam in met de bijbehorende databasenaam en het wachtwoord. Zie [Aanmeldingsopties](#Sign-in) voor informatie over de juiste opmaak die u moet gebruiken. Als MongoDB-verificatie niet is ingeschakeld, gaat u verder met stap c.
        
        Selecteer het selectievakje SSL vereisen wanneer u verbinding maakt met een SSL-server. Zie [Tableau verbinden met MongoDB](https://www.mongodb.com/tableau?jmp=tbl) op de MongoDB-website voor meer informatie over het verbinden met MongoDB via SSL.
    3. Selecteer Initiële SQL om een SQL-opdracht op te geven die aan het begin van elke verbinding moet worden uitgevoerd. Bijvoorbeeld wanneer u de werkmap opent, een extract vernieuwt, zich aanmeldt bij Tableau Server of naar Tableau Server publiceert (optioneel). Zie [Initiële SQL uitvoeren](https://help.tableau.com/current/pro/desktop/nl-nl/connect_basic_initialsql.htm) voor meer informatie.
    4. Selecteer Aanmelden.
        
        Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of databasebeheerder voor hulp.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Selecteer het tabblad om uw analyse te starten.

## Aanmeldingsopties

In MongoDB zijn gebruikersaccounts gekoppeld aan specifieke logische databases in MongoDB. Wanneer gebruikers zich aanmelden bij MongoDB, moeten ze de databasenaam opgeven die aan hun aanmeldreferenties is gekoppeld. Dit doet u door speciale opties in de tekenreeks voor gebruikersnaam mee te geven. Als bijvoorbeeld gebruiker `henrywilson` is gekoppeld aan de database `example` , voert deze het volgende in het veld Gebruikersnaam in.

`henrywilson?source=example`

U kunt de optie `mechanism` gebruiken om het verificatiemechanisme te definiëren als u een ander mechanisme wilt gebruiken dan SCRAM-SHA-1, het standaardmechanisme. Als bijvoorbeeld gebruiker `henrywilson` verbinding wil maken met de database `example` met vraag/antwoord als verificatiemechanisme, voert deze het volgende in het veld Gebruikersnaam in:

`henrywilson?source=example,mechanism=MONGODB-CR`

Zie de website van [MongoDB](https://docs.mongodb.com/manual/reference/connection-string#authentication-options) voor meer informatie over verificatie-opties.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.