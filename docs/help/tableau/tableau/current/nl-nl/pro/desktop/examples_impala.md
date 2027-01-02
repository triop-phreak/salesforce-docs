---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 620113b67c10ccd2d8ce30669f8cbec07943e87e89dfb15e4fe6ef027b1bbb8d
title: Impala
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_impala.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_impala.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 751981d16faf44c5767fbb5626a1ce389c364afd056b3d0d552f02ac3491b2df
description: Connect Tableau to an Impala database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Impala

In dit artikel wordt beschreven hoe u Tableau verbindt met een Impala-database en de databron instelt.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Naam en poort van de server die de database host waarmee u verbinding wilt maken
- Verificatiemethode:
    
    - Geen verificatie
    - Kerberos
    - Gebruikersnaam
    - Gebruikersnaam en wachtwoord
    - OAuth 2.0/OIDC
- Transporttype (alleen verificatie met gebruikersnaam en wachtwoord): 
    
    - Binair
    - SASL
- Aanmeldreferenties zijn afhankelijk van de door u gekozen verificatiemethode en kunnen het volgende omvatten:
    
    - Gebruikersnaam
    - Wachtwoord
    - Realm
    - FQDN van host
    - Servicenaam
- Maakt u verbinding met een SSL-server?
- (Optioneel) Initiële SQL-instructie die elke keer wordt uitgevoerd wanneer Tableau verbinding maakt

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

Opmerking: zorg dat u de nieuwste beschikbare stuurprogramma's gebruikt. Zie [Impala](http://www.tableau.com/nl-nl/support/drivers) op de pagina Tableau-stuurprogramma's downloaden voor de nieuwste stuurprogramma's.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken Impala. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Ga dan als volgt te werk:
    
    1. Voer de naam in van de server waarop de database wordt gehost en het poortnummer dat moet worden gebruikt. Poort 21050 is de standaardpoort.
    2. Selecteer in de vervolgkeuzelijst **Verificatie** de verificatiemethode die u wilt gebruiken:
        
        - Selecteer **Geen verificatie** als voor de server geen referenties zijn vereist voor toegang
        - Selecteer **Kerberos** als voor uw omgeving Kerberos is vereist
        - Selecteer **Gebruikersnaam** als voor de server alleen een gebruikersnaam is vereist
        - Selecteer **Gebruikersnaam en wachtwoord** als de server met een wachtwoord is beveiligd
        - Selecteer **Aanmelden met OAuth** als u OAuth 2.0/OIDC wilt gebruiken om de identiteit van een externe IdP te federeren naar Impala, en selecteer de **OAuth-provider** die u hebt geconfigureerd. Zie [Externe OAuth configureren voor Impala](https://help.tableau.com/current/pro/desktop/nl-nl/config_oauth_impala.htm) voor meer informatie over hoe u dit kunt configureren.
    3. Voer de gevraagde informatie in. Welke informatie u wordt gevraagd, is afhankelijk van de verificatiemethode die u kiest.
    4. Selecteer Initiële SQL om een SQL-opdracht op te geven die aan het begin van elke verbinding moet worden uitgevoerd. Bijvoorbeeld wanneer u de werkmap opent, een extract vernieuwt, zich aanmeldt bij Tableau Server of naar Tableau Server publiceert (optioneel). Zie [Initiële SQL uitvoeren](https://help.tableau.com/current/pro/desktop/nl-nl/connect_basic_initialsql.htm) voor meer informatie.
    5. Selecteer Aanmelden.
        
        Selecteer de optie SSL vereisen wanneer u verbinding maakt met een SSL-server.
        
        Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of databasebeheerder voor hulp.
2. Doe het volgende op de databronpagina: 
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Selecteer in de vervolgkeuzelijst Schema het zoekpictogram of voer de schemanaam in het tekstvak in en selecteer het zoekpictogram. Selecteer vervolgens het schema.
    3. Selecteer in het tekstvak Tabel het zoekpictogram of voer de tabelnaam in, selecteer het zoekpictogram en selecteer vervolgens de tabel.
    4. Sleep de tabel naar het canvas en selecteer vervolgens het tabblad van het werkblad om uw analyse te starten.
        
        Gebruik aangepaste SQL om verbinding te maken met een specifieke query in plaats van met de hele databron. Zie [Verbinding maken met een aangepaste SQL-query](https://help.tableau.com/current/pro/desktop/nl-nl/customsql.htm) voor meer informatie.
        
        **Opmerking:** dit databasetype ondersteunt alleen equal (=, gelijk aan) join-bewerkingen.

## Aanmelden op een Mac

Als u Tableau Desktop op een Mac gebruikt, moet u bij het invoeren van de servernaam om verbinding te maken een volledig gekwalificeerde domeinnaam gebruiken, zoals mydb.test.ourdomain.lan, in plaats van een relatieve domeinnaam, zoals mydb of mydb.test.

U kunt het domein ook toevoegen aan de lijst met zoekdomeinen voor de Mac-computer. Wanneer u dan verbinding maakt, hoeft u alleen de servernaam op te geven. Als u de lijst met zoekdomeinen wilt bijwerken, gaat u naar Systeemvoorkeuren > Netwerk > Geavanceerd en opent u het tabblad DNS.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.

## Andere artikelen in deze sectie