---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 775e30be191bdbb497e81a6b293d9076d3245dd963a6b3d7774bf2bcf26fcec9
title: Apache Hive
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_apache_hive.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_apache_hive.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 00d09a4e8485b43c90e66a5504ac90432e823f1a6164ee1c8da1f19c530e9492
description: Connect Tableau to open-source Apache Hive and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Apache Hive

In dit artikel wordt beschreven hoe u Tableau verbindt met open source Apache Hive en hoe u de databron instelt.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Naam van de server die de database host waarmee u verbinding wilt maken, en het poortnummer
- Verificatiemethode:
    
    - Geen
    - Anoniem
    - Eenvoudig
    - LDAP
    - Geïntegreerd (Kerberos)
- De gebruikersnaam en het wachtwoord, afhankelijk van de verificatiemethode die u kiest
- Transportmodus
- Database
- Maakt u verbinding met een SSL-server?

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer Apache Hive onder Verbinding maken. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Ga dan als volgt te werk:
    
    1. Voer de naam van de **Server** en de **Poort** in.
    2. Selecteer een **Verificatiemethode** en voer een gebruikersnaam en wachtwoord in als daarom wordt gevraagd.
    3. Selecteer een **Transportmodus**.
    4. (Optioneel) Voer een **database** in om verbinding mee te maken.
    5. Stel SSL gebruiken in op True als SSL is vereist.
    6. (Optioneel) Geef het SSL-servercertificaat op in de volledige PEM-indeling of geef een lokaal bestandspad naar het certificaat op. Als dit niet wordt opgegeven, wordt elk certificaat geaccepteerd dat door de machine wordt vertrouwd.
    7. Selecteer Aanmelden.
        
        Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of databasebeheerder voor hulp.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Selecteer een database in de vervolgkeuzelijst Database.
    3. Selecteer onder Tabel een tabel of gebruik het zoekveld om op naam naar een tabel te zoeken.
    4. Sleep de tabel naar het canvas en selecteer vervolgens het tabblad van het werkblad om uw analyse te starten.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.