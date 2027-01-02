---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 590b965d64714fcbdef9718a67cd705f862b05b7fd485a4245c323b59df6ecc8
title: Amazon EMR Hadoop Hive
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_amazonemr.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_amazonemr.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8f640f20fc042159888c5a5ee2f2e1bfabb98c8cca2f7792be372cb56d18ebe6
description: Connect Tableau to an Amazon EMR Hadoop Hive database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Amazon EMR Hadoop Hive

In dit artikel wordt beschreven hoe u Tableau met een Amazon EMR (Elastic MapReduce) Hadoop Hive-database verbindt en de databron instelt.

> [!WARNING]
> 
> **Belangrijk:** vanaf release 2026.1 is deze connector niet meer beschikbaar in Tableau Cloud voor liveverbindingen of webauthoring. We raden aan Tableau Bridge te gebruiken als u Amazon EMR Hadoop Hive-data moet gebruiken in Tableau Cloud.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Naam van de server die de database host waarmee u verbinding wilt maken en het poortnummer
- Verificatiemethode:
    
    - Geen verificatie
    - Kerberos
    - Gebruikersnaam
    - Gebruikersnaam en wachtwoord
    - Microsoft Azure HDInsight-service (vanaf versie 10.2.1)
- Transportopties zijn afhankelijk van de verificatiemethode die u kiest en kunnen het volgende omvatten:
    
    - Binair
    - SASL
    - HTTP
- Aanmeldreferenties zijn afhankelijk van de door u gekozen verificatiemethode en kunnen het volgende omvatten:
    
    - Gebruikersnaam
    - Wachtwoord
    - Realm
    - FQDN van host
    - Servicenaam
    - HTTP-pad
- Maakt u verbinding met een SSL-server?
- (Optioneel) Initiële SQL-instructie die elke keer wordt uitgevoerd wanneer Tableau verbinding maakt

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

Opmerking: zorg dat u de nieuwste beschikbare stuurprogramma's gebruikt. Zie [Amazon EMR Hadoop Hive](http://www.tableau.com/nl-nl/support/drivers#awshadoophive) op de downloadpagina voor Tableau-stuurprogramma's voor de nieuwste stuurprogramma's.

## Verbinding maken en de databron instellen

1. Start Tableau op en selecteer onder Verbinding maken Amazon EMR Hadoop Hive. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Ga dan als volgt te werk:
    
    1. Voer de naam in van de server waarop de database wordt gehost en het poortnummer dat moet worden gebruikt.
    2. Selecteer in de vervolgkeuzelijst Verificatie de verificatiemethode die u wilt gebruiken. Welke informatie u moet opgeven is afhankelijk van de verificatiemethode die u kiest.
    3. Selecteer het transporttype dat u wilt gebruiken, als de vervolgkeuzelijst Transport beschikbaar is.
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

## Aanmelden op een Mac

Als u Tableau Desktop op een Mac gebruikt, moet u bij het invoeren van de servernaam om verbinding te maken een volledig gekwalificeerde domeinnaam gebruiken, zoals mydb.test.ourdomain.lan, in plaats van een relatieve domeinnaam, zoals mydb of mydb.test.

U kunt het domein ook toevoegen aan de lijst met zoekdomeinen voor de Mac-computer. Wanneer u dan verbinding maakt, hoeft u alleen de servernaam op te geven. Als u de lijst met zoekdomeinen wilt bijwerken, gaat u naar Systeemvoorkeuren > Netwerk > Geavanceerd en opent u het tabblad DNS.

## Werken met Hadoop Hive-data

### Werken met datum-/tijddata

Tableau ondersteunt standaard de typen TIMESTAMP en DATE. Als u datum-/tijddata echter als tekenreeks in Hive opslaat, zorg er dan voor dat u deze in de ISO-indeling (JJJJ-MM-DD) opslaat. U kunt een berekend veld maken dat de functie DATEPARSE of DATE gebruikt om een tekenreeks naar een datum-/tijdnotatie te converteren. Gebruik DATEPARSE() wanneer u met een extract werkt. Gebruik in andere gevallen DATE(). Zie [Datumfuncties](https://help.tableau.com/current/pro/desktop/nl-nl/functions_functions_date.htm) voor meer informatie.

Zie [Datums](https://cwiki.apache.org/confluence/display/Hive/Languagemanual+Types#LanguageManualTypes-date) op de website van Apache Hive voor meer informatie over Hive-datatypen.

### ‘NULL'-waarde geretourneerd

Er wordt een NULL-waarde geretourneerd wanneer u in Tableau 9.0.1 en later en 8.3.5 en later een werkmap opent die in een eerdere versie is gemaakt en waarin datum-/tijddata als tekenreeks zijn opgeslagen in een indeling die Hive niet ondersteunt. Om dit probleem op te lossen, moet u het veldtype terugwijzigen in String en een berekend veld maken met behulp van DATEPARSE() of DATE() om de datum te converteren. Gebruik DATEPARSE() wanneer u met een extract werkt. Gebruik in andere gevallen de functie DATE().

### Hoge latentie is een beperking

Hive is een batchgericht systeem en is nog niet in staat om eenvoudige vragen snel te beantwoorden. Deze beperking kan het lastig maken om een nieuwe dataset te verkennen of te experimenteren met berekende velden. Sommige van de nieuwere SQL-on-Hadoop-technologieën (bijvoorbeeld het Impala-project van Cloudera en het Stringer-project van Hortonworks) zijn ontworpen om deze beperking aan te pakken.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.