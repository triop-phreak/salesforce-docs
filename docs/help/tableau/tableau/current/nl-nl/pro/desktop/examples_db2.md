---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d44832c094967d1572db33dbf05e9e61fb7cdb9c247da23db81e4d2d31883c86
title: IBM DB2
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_db2.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_db2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2228a585da2e5f257cd0b1e04b4f336e84dbbd49c464943bbefc548e43e7a9e2
description: In dit artikel wordt beschreven hoe u Tableau verbindt met een IBM DB2-database en de databron instelt
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# IBM DB2

In dit artikel wordt beschreven hoe u Tableau verbindt met een IBM DB2-database en de databron instelt. U kunt deze connector ook gebruiken om verbinding te maken met een IBM DB2 voor z/OS-database. Zie [Technische specificaties](http://www.tableau.com/nl-nl/products/techspecs) om te controleren welke DB2-databases worden ondersteund.

**Opmerking:** Tableau ondersteunt alle versies van IBM-besturingssysteemplatforms, behalve de 'i'-serie.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Naam (hostnaam) van de server die als host fungeert voor de database waarmee u verbinding wilt maken en het poortnummer
- Databasenaam
- Gebruikersnaam (gebruikers-ID) en wachtwoord
- Maakt u verbinding met een SSL-server?
- (Optioneel) Initiële SQL-instructie die elke keer wordt uitgevoerd wanneer Tableau verbinding maakt

Gebruik deze connector met Tableau Desktop op een Windows-computer.

### Poortinstellingen

Het poortnummer is afhankelijk van het type server waarmee u verbinding maakt en of u verbinding maakt met een versleutelde poort. Gebruik over het algemeen 50000 voor een niet-versleutelde poort en 60000 voor een versleutelde poort. Het is mogelijk dat uw server is geconfigureerd voor het gebruik van een poort die niet standaard is. Neem contact op met uw beheerder als u niet weet via welke poort u verbinding moet maken.

### SSL-vereisten

Met deze connector kunt u verbinding maken met uw server via SSL-verificatie. Als u in een SSL-omgeving werkt, is uw computer waarschijnlijk al geconfigureerd om ondersteuning te bieden voor SSL. Als u problemen ondervindt bij het maken van een SSL-verbinding met Tableau, controleer dan of de volgende IBM-software op uw computer is geïnstalleerd:

- IBM Data Server Runtime Client, versie 10.5fp3 of hoger

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken de optie IBM DB2. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Ga dan als volgt te werk:
    
    1. Voer de naam in van de server die als host fungeert voor de database (de hostnaam), het poortnummer en de naam van de database waarmee u verbinding wilt maken.
    2. Voer uw gebruikersnaam (gebruikers-ID) en wachtwoord in.
        
        Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of databasebeheerder voor hulp.
    3. Selecteer Initiële SQL om een SQL-opdracht op te geven die aan het begin van elke verbinding moet worden uitgevoerd. Bijvoorbeeld wanneer u de werkmap opent, een extract vernieuwt, zich aanmeldt bij Tableau Server of naar Tableau Server publiceert (optioneel). Zie [Initiële SQL uitvoeren](https://help.tableau.com/current/pro/desktop/nl-nl/connect_basic_initialsql.htm) voor meer informatie.
    4. Selecteer Aanmelden.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Selecteer in de vervolgkeuzelijst Schema een schema of gebruik het tekstvak om op naam naar een schema te zoeken.
    3. Selecteer onder Tabel een tabel of gebruik het tekstvak om op naam naar een tabel te zoeken.
    4. Sleep een tabel naar het canvas en selecteer vervolgens het tabblad van het werkblad om uw analyse te starten.
        
        Gebruik aangepaste SQL om verbinding te maken met een specifieke query in plaats van met de hele databron. Zie [Verbinding maken met een aangepaste SQL-query](https://help.tableau.com/current/pro/desktop/nl-nl/customsql.htm) voor meer informatie.

**Opmerking:** Tableau ondersteunt het datatype DECFLOAT niet.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.

[Tableau verbinden met een DB2-database](https://www.ibm.com/support/knowledgecenter/SS6NHC/com.ibm.swg.im.dashdb.doc/connecting/connect_connecting_tableau.html): bekijk de verbindingsinstructies op de IBM-website.