---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 528a07219ef643a8f263afa5e9692aa9474ac69d42f962bcc2a5e81e4e45d30c
title: Microsoft SQL Server
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_sqlserver.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_sqlserver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3bf408724ffed1481f4a8922dae9de1d09f7af953e3731f961c1d5d64a8ff3f9
description: Connect Tableau to a Microsoft SQL Server database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# Microsoft SQL Server

In dit artikel wordt beschreven hoe u Tableau verbindt met een Microsoft SQL Server-database en de databron instelt.

Opmerking: gebruik de Microsoft SQL Server-connector om verbinding te maken met Microsoft SQL Server Parallel Data Warehouse (PDW), Microsoft Azure Synapse Analytics (voorheen Azure SQL Data Warehouse) of Microsoft Azure SQL-database.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Naam van de server waarmee u verbinding wilt maken
- (Optioneel) Poortnummer als u verbinding wilt maken met een niet-standaardpoort
- (Optioneel) Databasenaam als u verbinding wilt maken met een opgenomen database
- Verificatiemethode: Windows-verificatie of gebruikersnaam en wachtwoord
- Maakt u verbinding met een SSL-server?
- Wilt u het database-isolatieniveau instellen om niet-vastgelegde data te lezen?
- (Optioneel) Initiële SQL-instructie die elke keer wordt uitgevoerd wanneer Tableau verbinding maakt

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken de optie Microsoft SQL Server.Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen.Ga dan als volgt te werk:
    
    1. Voer de naam in van de server waarmee u verbinding wilt maken.
        
        Om verbinding te maken met een niet-standaardpoort, gebruikt u de opmaak `<server name>, <port number>` bij het invoeren van de servernaam.Bijvoorbeeld `ExampleServer, 8055`.
    2. (Optioneel) Voer een databasenaam in als u verbinding wilt maken met een opgenomen database.
    3. Selecteer hoe u zich bij de server wilt aanmelden.Geef op of u Windows-verificatie of een specifieke gebruikersnaam en wachtwoord wilt gebruiken.Als de server met een wachtwoord is beveiligd en u zich niet in een Kerberos-omgeving bevindt, moet u de gebruikersnaam en het wachtwoord invoeren.
        
        Schakel het selectievakje SSL vereisen in wanneer u verbinding maakt met een SSL-server.
    4. Geef aan of u kiest voor Niet-vastgelegde data lezen.Met deze optie kan Tableau worden uitgevoerd op het isolatieniveau 'read-uncommitted'.Lange query's van andere transacties, waaronder extractvernieuwingen, kunnen de database blokkeren en de transacties van Tableau vertragen.Selecteer deze optie om toe te staan dat query's rijen lezen die door andere transacties zijn gewijzigd, zelfs als deze nog niet zijn vastgelegd. Wanneer deze optie is uitgeschakeld, gebruikt Tableau het standaardisolatieniveau dat door de database is opgegeven.
    5. Selecteer Initiële SQL om een SQL-opdracht op te geven die aan het begin van elke verbinding moet worden uitgevoerd. Bijvoorbeeld wanneer u de werkmap opent, een extract vernieuwt, zich aanmeldt bij Tableau Server of naar Tableau Server publiceert (optioneel). Zie [Initiële SQL uitvoeren](https://help.tableau.com/current/pro/desktop/nl-nl/connect_basic_initialsql.htm) voor meer informatie.
    6. Selecteer Aanmelden.
        
        Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of databasebeheerder voor hulp.
        
        **Opmerking voor Ubuntu-gebruikers**: als u problemen ondervindt bij het maken van SSL-verbindingen op een Ubuntu-distributie, moet u mogelijk de CA-certificeringspaden configureren.Zie [SSL voor JDBC-verbindingen configureren](https://help.tableau.com/current/pro/desktop/nl-nl/jdbc_ssl_config.htm) voor meer informatie.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Selecteer uit de vervolgkeuzelijst Database een database of gebruik het tekstvak om op naam naar een database te zoeken.
    3. Selecteer onder Tabel een tabel of gebruik het tekstvak om op naam naar een tabel te zoeken.
        
        U kunt ook een opgeslagen procedure in de database opgeven.Zie [Een opgeslagen procedure gebruiken](https://help.tableau.com/current/pro/desktop/nl-nl/connect_basic_stored_procedures.htm) voor meer informatie over opgeslagen procedures, inclusief een lijst met beperkingen die specifiek zijn voor SQL Server-databases.
    4. Sleep de tabel of opgeslagen procedure naar het canvas en selecteer vervolgens het tabblad van het werkblad om uw analyse te starten.
        
        Gebruik aangepaste SQL om verbinding te maken met een specifieke query in plaats van met de hele databron. Zie [Verbinding maken met een aangepaste SQL-query](https://help.tableau.com/current/pro/desktop/nl-nl/customsql.htm) voor meer informatie.U kunt ook aangepaste SQL gebruiken om geavanceerde ruimtelijke analyses uit te voeren op ruimtelijke kolommen in Microsoft SQL Server.Zie [Aangepaste SQL en RAWSQL gebruiken om geavanceerde ruimtelijke analyses uit te voeren](https://help.tableau.com/current/pro/desktop/nl-nl/maps_spatial_sql.htm#Use) voor meer informatie.

**Opmerking:** Tableau Desktop ondersteunt het datatype Microsoft SQL Server TIME niet.Velden van dit datatype worden niet geïmporteerd en worden niet in Tableau Desktop weergegeven.Als TIME-datatypevelden in opgeslagen procedures zijn opgenomen, worden ze niet weergegeven in Tableau Desktop.Zie [Een opgeslagen procedure gebruiken](https://help.tableau.com/current/pro/desktop/nl-nl/connect_basic_stored_procedures.htm) voor meer informatie.

## Aanmelden op een Mac

Als u Tableau Desktop op een Mac gebruikt, moet u bij het invoeren van de servernaam om verbinding te maken een volledig gekwalificeerde domeinnaam gebruiken, zoals mydb.test.ourdomain.lan, in plaats van een relatieve domeinnaam, zoals mydb of mydb.test.

U kunt het domein ook toevoegen aan de lijst met zoekdomeinen voor de Mac-computer. Wanneer u dan verbinding maakt, hoeft u alleen de servernaam op te geven. Als u de lijst met zoekdomeinen wilt bijwerken, gaat u naar Systeemvoorkeuren > Netwerk > Geavanceerd en opent u het tabblad DNS.

## Verbinding maken met clusters met hoge beschikbaarheid

Wanneer u verbinding maakt met een SQL-server die deel uitmaakt van een cluster met hoge beschikbaarheid, kan het nuttig zijn om uw verbinding aan te passen zodat u de parameter `MultiSubnetFailover` kunt gebruiken.Als een verbinding verloren gaat, kunt u met deze parameter de verbinding sneller herstellen. Hiermee wordt namelijk geprobeerd om verbinding te maken met alle opgegeven IP-adressen voor de server totdat er een verbinding is gemaakt.

U maakt eerst een TDC-bestand (of u werkt uw bestaande TDC-bestand bij) om de verbindingsreeks en de gebruikte ODBC-extras-aanpassingen op maat te maken.U moet de volgende aanpassing opnemen:

<customization name='odbc-connect-string-extras' value='MultiSubnetFailover=yes;' />

Zie [De verbindingsreeks voor een systeemeigen connector aanpassen](https://help.tableau.com/current/pro/desktop/nl-nl/connect_string_custom.htm) en [Een verbinding aanpassen en afstemmen](https://help.tableau.com/current/pro/desktop/nl-nl/connect_customize.htm) voor meer informatie over het configureren van deze optie voor uw SQL Server-verbinding.

Zie [SQL Server-ondersteuning voor hoge beschikbaarheid en noodherstel](https://learn.microsoft.com/en-us/sql/relational-databases/native-client/features/sql-server-native-client-support-for-high-availability-disaster-recovery?view=sql-server-ver15) voor meer informatie over het optimaliseren van uw verbinding met clusters met hoge beschikbaarheid.

**Opmerking**: Bij het gebruik van ODBC-extras-aanpassingen op Tableau Server moeten de parameters (in dit geval `MultiSubnetFailover`) worden toegevoegd aan de ODBC-extras-toelatingslijst.Zie [De verbindingsreeks voor een systeemeigen connector aanpassen](https://help.tableau.com/current/pro/desktop/nl-nl/connect_string_custom.htm) voor instructies.Tableau Cloud ondersteunt deze eigenschap van het stuurprogramma al als u een werkmap publiceert die een TDC van Tableau Desktop bevat.

## Het foutbericht 'Werkblad niet beschikbaar' oplossen

Wanneer u een werkmap opent, ziet u mogelijk de foutmelding 'Werkblad niet beschikbaar'. Wanneer u vervolgens Verbinding bewerken selecteert, wordt u gevraagd uw aanmeldreferenties op te geven.Deze fout treedt meestal op bij een van de twee volgende omstandigheden:

- U hebt geen toegang tot een dataverbinding die in de werkmap wordt gebruikt.
- Uw aanmeldreferenties zijn ongeldig, bijvoorbeeld omdat uw wachtwoord is verlopen.

Om dit probleem op te lossen, controleert u of uw aanmeldreferenties juist zijn.Als dat het geval is, neem dan contact op met de Tableau-beheerder om toegang tot de dataverbinding te verzoeken.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.

[Verbinding maken met ruimtelijke data in een database](https://help.tableau.com/current/pro/desktop/nl-nl/maps_spatial_sql.htm)