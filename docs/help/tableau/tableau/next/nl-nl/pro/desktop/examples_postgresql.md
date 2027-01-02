---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 145dcd89a0d70b864f1f0a8e531387891df6b4f4962e378ad3960e0d4efa81c7
title: "PostgreSQL-connector: Tableau"
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/pro/desktop/examples_postgresql.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/nl-nl/examples_postgresql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 445d926ae51bf74a54b8cfa8b5896d62074e4a9d829a34f3bf582f27e0fe3369
description: Connect Tableau to a PostgreSQL database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# PostgreSQL

In dit artikel wordt beschreven hoe u Tableau verbindt met een PostgreSQL-database en de databron configureert.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- De naam van de server die de database host waarmee u verbinding wilt maken
- Databasenaam
- Verificatiemethode: Geïntegreerde verificatie of gebruikersnaam en wachtwoord
- Maakt u verbinding met een SSL-server?
- (Optioneel) Initiële SQL-instructie die elke keer wordt uitgevoerd wanneer Tableau verbinding maakt

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken de optie PostgreSQL. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Ga dan als volgt te werk:
    
    1. Voer de naam in van de server die de database host waarmee u verbinding wilt maken.
    2. Voer de naam van de database in.
    3. Selecteer hoe u zich bij de server wilt aanmelden. Geef aan of u Geïntegreerde verificatie of Gebruikersnaam en wachtwoord wilt gebruiken. Als de server met een wachtwoord is beveiligd en u zich niet in een Kerberos-omgeving bevindt, moet u de gebruikersnaam en het wachtwoord invoeren.
        
        **Opmerking:** Als u een Mac gebruikt die niet correct aan het domein is gekoppeld, weet de Mac niet dat Kerberos in het domein wordt gebruikt en is de vervolgkeuzelijst Verificatie niet beschikbaar.
        
        Selecteer het selectievakje SSL vereisen wanneer u verbinding maakt met een SSL-server.
    4. Selecteer Initiële SQL om een SQL-opdracht op te geven die aan het begin van elke verbinding moet worden uitgevoerd. Bijvoorbeeld wanneer u de werkmap opent, een extract vernieuwt, zich aanmeldt bij Tableau Server of naar Tableau Server publiceert (optioneel). Zie [Initiële SQL uitvoeren](https://help.tableau.com/v0.0/pro/desktop/nl-nl/connect_basic_initialsql.htm) voor meer informatie.
    5. Selecteer Aanmelden.
        
        Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of databasebeheerder voor hulp.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Selecteer onder Tabel een tabel of gebruik het tekstvak om op naam naar een tabel te zoeken.
        
        Vanaf Tableau-versie 2019.2 kunt u verbinding maken met ruimtelijke kolommen. Zie [Verbinding maken met ruimtelijke data in een database](https://help.tableau.com/v0.0/pro/desktop/nl-nl/maps_spatial_sql.htm) voor meer informatie.
    3. Sleep de tabel naar het canvas en selecteer vervolgens het tabblad van het werkblad om uw analyse te starten.
        
        Gebruik aangepaste SQL om verbinding te maken met een specifieke query in plaats van met de hele databron. Zie [Verbinding maken met een aangepaste SQL-query](https://help.tableau.com/v0.0/pro/desktop/nl-nl/customsql.htm) voor meer informatie.

## Aanmelden op een Mac

Als u Tableau Desktop op een Mac gebruikt, moet u bij het invoeren van de servernaam om verbinding te maken een volledig gekwalificeerde domeinnaam gebruiken, zoals mydb.test.ourdomain.lan, in plaats van een relatieve domeinnaam, zoals mydb of mydb.test.

U kunt het domein ook toevoegen aan de lijst met zoekdomeinen voor de Mac-computer. Wanneer u dan verbinding maakt, hoeft u alleen de servernaam op te geven. Als u de lijst met zoekdomeinen wilt bijwerken, gaat u naar Systeemvoorkeuren > Netwerk > Geavanceerd en opent u het tabblad DNS.

**Opmerking:** We raden het gebruik van [pgBouncer](https://www.pgbouncer.org/config.html) af omdat Tableau afhankelijk is van "stateful" verbindingen. Als u pgBouncer met Tableau moet gebruiken, moet u het op de volgende manier configureren.

server\_reset\_query=DISCARD ALL (de standaardinstelling)

## Zie ook

- [Databronnen instellen](https://help.tableau.com/v0.0/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/v0.0/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.