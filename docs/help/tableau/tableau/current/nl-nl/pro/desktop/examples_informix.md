---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2b2440219956282d5e4bae88a892ce862e74344d760c93fbd6a8af41d3f841b3
title: IBM Informix
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_informix.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_informix.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bd9a709e4b170311ab4a8eb85c96790d535941a5a741a1b536e6c271de1a7062
description: Connect Tableau to an IBM Informix database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# IBM Informix

In dit artikel wordt beschreven hoe u Tableau verbindt met een IBM Informix-database en de databron instelt.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Naam (hostnaam) van de server die als host fungeert voor de database waarmee u verbinding wilt maken en het poortnummer
- Databasenaam
- Gebruikersnaam (gebruikers-ID) en wachtwoord
- Maakt u verbinding met een SSL-server?

### Poortinstellingen

Het poortnummer is afhankelijk van het type server waarmee u verbinding maakt en of u verbinding maakt met een versleutelde poort. Gebruik over het algemeen 50000 voor een niet-versleutelde poort en 60000 voor een versleutelde poort. Het is mogelijk dat uw server is geconfigureerd voor het gebruik van een poort die niet standaard is. Neem contact op met uw beheerder als u niet weet via welke poort u verbinding moet maken.

### SSL-vereisten

Met deze connector kunt u verbinding maken met uw server via SSL-verificatie. Als u in een SSL-omgeving werkt, is uw computer waarschijnlijk al geconfigureerd om ondersteuning te bieden voor SSL. Als u problemen ondervindt bij het maken van een SSL-verbinding met Tableau, controleer dan of de volgende IBM-software op uw computer is geïnstalleerd:

- IBM Data Server Runtime Client, versie 10.5fp3 of hoger
- GSK8 SSL-bibliotheek

**Opmerking:** de IBM Data Server Runtime Client en GSK8-bibliotheek moeten dezelfde hoeveelheid bits hebben. Beide moeten bijvoorbeeld 32-bits of 64-bits zijn. Zie [Installatie van de GSK8 SSL-bibliotheek](https://www.ibm.com/support/knowledgecenter/SSEPGG_11.1.0/com.ibm.db2.luw.admin.sec.doc/doc/t0053518.html) op de IBM-website voor meer informatie.

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, gaat u naar de pagina [Stuurprogramma downloaden](https://www.tableau.com/nl-nl/support/drivers) voor instructies.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken de optie Informix. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Ga dan als volgt te werk:
    
    1. Voer de naam in van de server die als host fungeert voor de database (de hostnaam), het poortnummer en de naam van de database waarmee u verbinding wilt maken.
    2. Voer uw gebruikersnaam (gebruikers-ID) en wachtwoord in.
        
        Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of databasebeheerder voor hulp.
    3. Selecteer Aanmelden.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Selecteer in de vervolgkeuzelijst Schema een schema of gebruik het tekstvak om op naam naar een schema te zoeken.
    3. Selecteer onder Tabel een tabel of gebruik het tekstvak om op naam naar een tabel te zoeken.
    4. Sleep een tabel naar het canvas en selecteer vervolgens het tabblad van het werkblad om uw analyse te starten.
        
        Gebruik aangepaste SQL om verbinding te maken met een specifieke query in plaats van met de hele databron. Zie [Verbinding maken met een aangepaste SQL-query](https://help.tableau.com/current/pro/desktop/nl-nl/customsql.htm) voor meer informatie.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.