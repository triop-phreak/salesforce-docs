---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 914e402525c569dc9c1db2e89e7ac90e4b5a5f015c3c972b087f14a9542bc1d1
title: Azure SQL-database
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_azure_sql_database.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_azure_sql_database.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 69400515d42864ff308363a0b5f4bf9d8b653020f4da4b4c30ee88eb75fc21df
description: Connect Tableau to Azure SQL Database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Azure SQL-database

In dit artikel wordt beschreven hoe u Tableau met Azure SQL-database verbindt en hoe u de databron instelt.

**Opmerking**: Als u Azure Active Directory via OAuth-verificatie gebruikt, zorg er dan voor dat u de server al hebt ingesteld voordat u doorgaat.Zie [Azure AD configureren voor OAuth en Modern Authentication](https://help.tableau.com/current/server/nl-nl/config_oauth_azure_ad.htm) voor meer informatie over het configureren van servers.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Volledig gekwalificeerde servernaam die de database host waarmee u verbinding wilt maken, bijvoorbeeld myserver-20171113.database.windows.net
- Optioneel: naam van de database
- Verificatiemethode
    
    - Gebruikersnaam en wachtwoord
    - Active Directory-wachtwoord
    - Azure Active Directory via OAuth (geïntegreerd)
        
        **Opmerking:** Om deze optie te kunnen gebruiken, moet uw systeembeheerder 'gebruikerstoestemming' in de Azure Active Directory-tenant van uw organisatie inschakelen.Zie het supportartikel van Microsoft over het [configureren van gebruikerstoestemming](https://learn.microsoft.com/nl-nl/entra/identity/enterprise-apps/configure-user-consent?tabs=azure-portal&pivots=portal) voor meer informatie.
    - Active Directory-service-principal.Zie [Service-principals voor Azure](#Azure) voor meer informatie over deze verificatiemethode.
- De referenties zijn afhankelijk van de verificatiemethode die u kiest en kunnen het volgende omvatten:
    
    - Gebruikersnaam en wachtwoord
    - Active Directory-gebruikersnaam en -wachtwoord
    - Azure Active Directory-instantie-URL
    - ClientID en clientgeheim voor service-principal
- Maakt u verbinding met een SSL-server?
- Wilt u het database-isolatieniveau instellen om niet-vastgelegde data te lezen?
- (Optioneel) Initiële SQL-instructie die elke keer wordt uitgevoerd wanneer Tableau verbinding maakt

## Verbinding maken en de databron instellen

1. Start Tableau op en selecteer onder **Verbinding maken****Azure SQL Database**.Selecteer **Meer** onder **Met een server** voor een volledige lijst met dataverbindingen.Ga dan als volgt te werk:
    1. Voer de URL in van de server waarmee u verbinding wilt maken.
    2. (Optioneel) Voer een databasenaam in als u verbinding wilt maken met een opgenomen database.
    3. Geef aan hoe u zich bij de server wilt aanmelden: met een gebruikersnaam en wachtwoord, met een Active Directory-gebruikersnaam en -wachtwoord, met een Active Directory-principal of met behulp van een geïntegreerde Azure Active Directory-aanmelding via OAuth.
    4. Typ uw gebruikersnaam en wachtwoord in.Als u een service-principal gebruikt, gebruikt u de ClientID als gebruikersnaam en het clientgeheim als wachtwoord.  
        Of voer de URL van een Azure Active Directory-instantie in, als u Azure Active Directory via OAuth gebruikt.Zie het supportartikel van Microsoft over [eindpunten](https://learn.microsoft.com/nl-nl/entra/identity-platform/v2-protocols#endpoints) voor meer informatie.
        
        **Opmerking:** Als uw organisatie meer dan één Azure Active Directory-tenant gebruikt, moet de URL van de Azure Active Directory-instantie overeenkomen met de tenant waarin de database is geconfigureerd.U kunt de tenant-ID in de Azure-portal vinden of bij uw Azure-beheerder opvragen.
    5. Schakel het selectievakje SSL vereisen in wanneer u verbinding maakt met een SSL-server.
    6. Geef aan of u kiest voor Niet-vastgelegde data lezen.Met deze optie kan Tableau worden uitgevoerd op het isolatieniveau 'read-uncommitted'.Lange query's van Tableau, inclusief extractvernieuwingen, kunnen de database blokkeren en transacties vertragen.Selecteer deze optie om toe te staan dat query's rijen lezen die door andere transacties zijn gewijzigd, zelfs als ze nog niet zijn vastgelegd. Wanneer deze optie is uitgeschakeld, gebruikt Tableau het standaardisolatieniveau dat door de database is opgegeven.
    7. Selecteer Initiële SQL om een SQL-opdracht op te geven die aan het begin van elke verbinding moet worden uitgevoerd. Bijvoorbeeld wanneer u de werkmap opent, een extract vernieuwt, zich aanmeldt bij Tableau Server of naar Tableau Server publiceert (optioneel). Zie [Initiële SQL uitvoeren](https://help.tableau.com/current/pro/desktop/nl-nl/connect_basic_initialsql.htm) voor meer informatie.
    8. Selecteer Aanmelden.
        
        Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of databasebeheerder voor hulp.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Selecteer een database in de vervolgkeuzelijst Database.
    3. Selecteer onder Tabel een tabel of gebruik het zoekveld om op naam naar een tabel te zoeken.
        
        U kunt ook een opgeslagen procedure in de database opgeven.Zie [Een opgeslagen procedure gebruiken](https://help.tableau.com/current/pro/desktop/nl-nl/connect_basic_stored_procedures.htm) voor meer informatie over opgeslagen procedures, inclusief een lijst met beperkingen die specifiek zijn voor SQL Server-databases.
    4. Sleep een tabel naar het canvas en selecteer vervolgens het tabblad van het werkblad om uw analyse te starten.
        
        Gebruik aangepaste SQL om verbinding te maken met een specifieke query in plaats van met de hele databron. Zie [Verbinding maken met een aangepaste SQL-query](https://help.tableau.com/current/pro/desktop/nl-nl/customsql.htm) voor meer informatie.

**Opmerking:** Tableau Desktop ondersteunt het datatype Microsoft SQL Server TIME niet.Velden van dit datatype worden niet geïmporteerd en verschijnen niet in Tableau Desktop.Als TIME-datatypevelden in opgeslagen procedures zijn opgenomen, worden ze niet weergegeven in Tableau Desktop.Zie [Een opgeslagen procedure gebruiken](https://help.tableau.com/current/pro/desktop/nl-nl/connect_basic_stored_procedures.htm) voor meer informatie.

## Aanmelden op een Mac

Als u Tableau Desktop op een Mac gebruikt, moet u bij het invoeren van de servernaam om verbinding te maken een volledig gekwalificeerde domeinnaam gebruiken, zoals mydb.test.ourdomain.lan, in plaats van een relatieve domeinnaam, zoals mydb of mydb.test.

U kunt het domein ook toevoegen aan de lijst met zoekdomeinen voor de Mac-computer. Wanneer u dan verbinding maakt, hoeft u alleen de servernaam op te geven. Als u de lijst met zoekdomeinen wilt bijwerken, gaat u naar Systeemvoorkeuren > Netwerk > Geavanceerd en opent u het tabblad DNS.

**Opmerking:** Azure Active Directory via OAuth (geïntegreerd) wordt niet ondersteund op een Mac

## Service-principals voor Azure

Tableau ondersteunt het gebruik van een service-principal met Azure Synapse- en Azure SQL Database-connectors.Een Azure service-principal is een beveiligingsidentiteit die gebruikers toegang geeft tot Azure-bronnen via gehoste services, toepassingen zoals Tableau en geautomatiseerde tools.Op rollen gebaseerde beperkingen worden gebruikt om de toegang tot bronnen te beheren. Zo kunnen gebruikers zelf het toegangsniveau bepalen en bepalen welke bronnen toegankelijk zijn.Service-principals zijn afkomstig uit Azure Active Directory en maken gebruik van op rollen gebaseerde toegangscontrole.Ze kunnen worden gebruikt om Tableau-toepassingen te verifiëren wanneer deze verbinding maken met Azure Synapse- of Azure SQL-databases.

[Volg deze instructies](https://learn.microsoft.com/nl-nl/entra/identity-platform/howto-create-service-principal-portal) van Microsoft als u een service-principal wilt maken voor verificatie in Microsoft Entra (voorheen bekend als Azure Active Directory).

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.