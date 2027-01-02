---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8fb53e6654028f6d76e1b6490070155587999bcaa2fd808f854b895b9837311a
title: Oracle
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_oracle.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_oracle.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9c5b1b7f73805e88b436f67c30fc225b1b4803f4ff4dff3df3a1e01d32db2a7e
description: Connect Tableau to an Oracle database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Oracle

In dit artikel wordt beschreven hoe u Tableau verbindt met een Oracle-database en de databron instelt.

**Opmerking:** als u vanaf Tableau 2020.2 een databron of werkmap wilt publiceren met net\_service\_names naar Tableau Server, moet u de wijzigingen doornemen die worden beschreven in het Knowledgebase-artikel: [Een Oracle-verbinding instellen voor gebruik van TNSNames.ora of LDAP.ora](https://kb.tableau.nl/articles/howto/setting-an-oracle-connection-to-use-tnsnames-ora-or-ldap-ora).

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Naam van de server die de database host waarmee u verbinding wilt maken en de naam en poort van de Oracle-service, of de TNS-naam
- Verificatiemethode: geïntegreerde verificatie of gebruikersnaam en wachtwoord
- Maakt u verbinding met een SSL-server?U moet de Oracle-client configureren voordat u SSL met Tableau kunt gebruiken.
    
    Zie [SSL vereisen voor Oracle JDBC-verbindingen](https://help.tableau.com/current/pro/desktop/nl-nl/jdbc_oracle_ssl_config.htm) als u versie 2020.2 of later gebruikt.
- (Optioneel) Initiële SQL-instructie die elke keer wordt uitgevoerd wanneer Tableau verbinding maakt

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

### JDBC-stuurprogramma versus OCI-stuurprogramma

Vanaf versie 2020.2 raadt Tableau aan om het JDBC-stuurprogramma te gebruiken (beschikbaar via de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers)) met deze connector.Het nieuwere JDBC-stuurprogramma lost een aantal beperkingen op die werden aangetroffen bij het OCI-stuurprogramma, zoals geen ruimtelijke ondersteuning of Kerberos-delegatie op Linux.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding makenOracle.Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen.Ga dan als volgt te werk:

1. Voer de servernaam of de TNS-naam in.
    
    - Als u de servernaam invoert, moet u ook de Oracle-servicenaam en het poortnummer invoeren.
        
        **Opmerking:** om de juiste servicenaam te vinden, opent u het bestand tnsnames.ora (standaard in de map ORACLE\_HOME/network/admin) en zoekt u naar de sectie **net\_service\_name**.Gebruik de vermelde waarde voor **service\_name**.
    - Als u de TNS-naam invoert, **voer** dan niet de Oracle-servicenaam en het poortnummer in.
2. Selecteer hoe u zich bij de server wilt aanmelden.Geef op of u Geïntegreerde verificatie of een specifieke gebruikersnaam en wachtwoord wilt gebruiken.
    
    Selecteer het selectievakje SSL vereisen wanneer u verbinding maakt met een SSL-server.
3. Selecteer Initiële SQL om een SQL-opdracht op te geven die aan het begin van elke verbinding moet worden uitgevoerd. Bijvoorbeeld wanneer u de werkmap opent, een extract vernieuwt, zich aanmeldt bij Tableau Server of naar Tableau Server publiceert (optioneel). Zie [Initiële SQL uitvoeren](https://help.tableau.com/current/pro/desktop/nl-nl/connect_basic_initialsql.htm) voor meer informatie.
4. Selecteer Aanmelden.
    
    Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of databasebeheerder voor hulp.

3. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Selecteer in de vervolgkeuzelijst Schema het zoekpictogram of voer de schemanaam in het tekstvak in en selecteer het zoekpictogram. Selecteer vervolgens het schema.Opmerking: bij het zoeken wordt onderscheid gemaakt tussen hoofd- en kleine letters.
    3. Selecteer onder Tabel het zoekpictogram of voer de tabelnaam in en selecteer het zoekpictogram, en selecteer vervolgens de tabel.
        
        Opmerking: bij het zoeken wordt onderscheid gemaakt tussen hoofd- en kleine letters.
        
        Tableau Desktop ondersteunt ook het verbinden met Oracle-tabelfuncties, die worden weergegeven onder Opgeslagen procedures in het linkerdeelvenster van de pagina Databron.
        
        Vanaf Tableau versie 2020.2 kunt u verbinding maken met ruimtelijke kolommen.Zie [Verbinding maken met ruimtelijke data in een database](https://help.tableau.com/current/pro/desktop/nl-nl/maps_spatial_sql.htm) voor meer informatie.
    4. Sleep een tabel naar het canvas en selecteer vervolgens het tabblad van het werkblad om uw analyse te starten.
        
        Gebruik aangepaste SQL om verbinding te maken met een specifieke query in plaats van met de hele databron. Zie [Verbinding maken met een aangepaste SQL-query](https://help.tableau.com/current/pro/desktop/nl-nl/customsql.htm) voor meer informatie.

## Aanmelden op een Mac

Als u Tableau Desktop op een Mac gebruikt, moet u bij het invoeren van de servernaam om verbinding te maken een volledig gekwalificeerde domeinnaam gebruiken, zoals mydb.test.ourdomain.lan, in plaats van een relatieve domeinnaam, zoals mydb of mydb.test.

U kunt het domein ook toevoegen aan de lijst met zoekdomeinen voor de Mac-computer. Wanneer u dan verbinding maakt, hoeft u alleen de servernaam op te geven. Als u de lijst met zoekdomeinen wilt bijwerken, gaat u naar Systeemvoorkeuren > Netwerk > Geavanceerd en opent u het tabblad DNS.

## Definities voor net services in Tableau gebruiken

Om uw definities voor net services in Tableau te gebruiken, moet u `TNS_ADMIN` of `ORACLE_HOME` instellen als omgevingsvariabele.Om `TNS_ADMIN` in te stellen als de omgevingsvariabele, gebruikt u het volledige pad gebruikt van de directory die het bestand `tnsnames.ora` bevat.Om `ORACLE_HOME` als omgevingsvariabele in te stellen, gebruikt u het pad naar de hoofddirectory van Oracle.

## Werkmap migreren van Oracle OCI-connector naar Oracle JDBC-connector

Als u een werkmap maakt met de Oracle OCI-connector met SSL en deze later probeert te openen met de op JDBC gebaseerde Oracle-connector, kan Tableau het bijbehorende SSL-certificaat niet vinden.

#### Om een werkmap te migreren

1. Converteer het certificaat van PKCS12-opmaak (gebruikt door Oracle Wallet) naar JKS-opmaak.Gebruik deze opdracht:
    
    keytool -importkeystore -srckeystore PFX\_P12\_FILE\_NAME -srcstoretype pkcs12 -srcstorepass PFX\_P12\_FILE -srcalias SOURCE\_ALIAS -destkeystore KEYSTORE\_FILE -deststoretype jks -deststorepass PASSWORD -destalias ALIAS\_NAME
2. Wijzig oracle.properties om deze verbinding als volgt aan te passen:
    
    javax.net.ssl.trustStore = <new jks file path>  
    javax.net.ssl.trustStoreType = JKS  
    javax.net.ssl.trustStorePassword = <new jks file password>

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.

- [Tableau en JDBC](https://help.tableau.com/current/pro/desktop/nl-nl/jdbc_tableau.htm): tips vinden voor het gebruiken en oplossen van problemen met JDBC-stuurprogramma's met Tableau.
- [SSL vereisen voor Oracle JDBC-verbindingen](https://help.tableau.com/current/pro/desktop/nl-nl/jdbc_oracle_ssl_config.htm): vertrouwde SSL-certificaten toevoegen aan uw Oracle JDBC-verbinding.
- [Problemen met Oracle-verbindingsfouten oplossen](https://kb.tableau.nl/articles/Issue/troubleshooting-oracle-connection-errors): bekijk het Tableau Knowledgebase-artikel over het oplossen van fouten.