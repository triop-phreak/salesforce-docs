---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 921897dd03e3fde72e8ba25bf4aaddd4f7ceb73970b3867a6b8bcb8ea64e7b63
title: Apache Impala
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_apache_impala.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_apache_impala.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b169e8cbbb3dc1b0db2c927a6eada90f4b2f0ccb8963ae5c7316b4b62024198e
description: Connect Tableau to open-source Apache Impala and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Apache Impala

In dit artikel wordt beschreven hoe u Tableau verbindt met open source Apache Impala en hoe u de databron instelt.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Naam van de server die de database host waarmee u verbinding wilt maken, en het poortnummer
- Verificatie:
    
    - Geen
    - LDAP
    - Geïntegreerd (Kerberos)
- De gebruikersnaam en het wachtwoord, afhankelijk van de verificatiemethode die u kiest
- Transportmodus
- Database
- Versie van het Thrift-protocol
- Maakt u verbinding met een SSL-server?

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer Apache Impala onder Verbinding maken. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Ga dan als volgt te werk:
    
    1. Voer de naam van de **Server** en de **Poort** in.
    2. Selecteer een **Verificatiemethode** en voer een gebruikersnaam en wachtwoord in als daarom wordt gevraagd.
    3. Selecteer een **Transportmodus**.
    4. (Optioneel) Voer een **database** in om verbinding mee te maken.
    5. Stel **SSL gebruiken** in op **True** als SSL is vereist.
    6. (Optioneel) Geef het SSL-servercertificaat op in de volledige PEM-indeling of geef een lokaal bestandspad naar het certificaat op. Als dit niet wordt opgegeven, wordt elk certificaat geaccepteerd dat door de machine wordt vertrouwd.
    7. Selecteer een **Protocolversie** voor Thrift.
    8. Selecteer **Aanmelden**.
        
        **Opmerking:** als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Neem contact op met de database- of netwerkbeheerder als u nog steeds geen verbinding kunt maken.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de naam van de databron bovenaan de pagina en voer vervolgens een unieke naam voor de databron in.
    2. Selecteer een database in de vervolgkeuzelijst Database.
    3. Selecteer onder Tabel een tabel of gebruik het zoekveld om op naam naar een tabel te zoeken.
    4. Sleep een tabel naar het canvas en selecteer vervolgens het tabblad van het werkblad om uw analyse te starten.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.