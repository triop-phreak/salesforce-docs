---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bd97c15088591a3c7d1aab3708c4c1ef0cf8878ced180fa6472186e8f4ac84f2
title: SAP HANA
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_saphana.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_saphana.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 860aac0626f7371a2dc110106a27a073ef42c5832980c99161e9ac5272e75ad1
description: Connect Tableau to an SAP HANA database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# SAP HANA

In dit artikel wordt beschreven hoe u Tableau verbindt met een SAP HANA-database en de databron instelt.

**Opmerking:** deze connector maakt gebruik van JDBC-stuurprogramma's voor Mac, Linux en Windows.Gebruik versie 2.7.15 of hoger van het JDBC-stuurprogramma om verbindingsproblemen te voorkomen.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Maakt u verbinding met één of meerdere knooppunten?
    - SingleNode: naam en poortnummer van de databaseserver.
    - MultiNode: naam van de databaseserver, hostnaam en poortnummers.

- Verificatie:
    - Windows-verificatie (alleen Windows)
    - Kerberos (alleen Mac)
    - Gebruikersnaam en wachtwoord
    - OAuth 2.0-/ OIDC.Zie [Externe OAuth configureren voor SAP HANA](https://help.tableau.com/current/pro/desktop/nl-nl/config_oauth_hana.htm) voor meer informatie over hoe u dit kunt configureren.
- Maakt u verbinding met een SSL-server?
- (Optioneel) Initiële SQL-statement die elke keer wordt uitgevoerd wanneer Tableau verbinding maakt

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken de optie SAP HANA.
    
    1. Selecteer het type verbinding:
        
        - SingleNode: voer de naam in van de server waarop de database staat waarmee u verbinding wilt maken. Als u een andere poort dan de standaardpoort gebruikt, voert u ook het poortnummer in.
        - MultiNode: voer de hostnaam en het poortnummer van elke server in, gescheiden door een komma.Bijvoorbeeld:
            
            `host1:30015,host2:30015,host3:30015`
    2. Selecteer hoe u wilt aanmelden bij de server:
        
        **Windows**:
        
        - Selecteer Windows-verificatie gebruiken als uw omgeving eenmalige aanmelding (SSO) ondersteunt.
        - Selecteer Specifieke gebruikersnaam en wachtwoord gebruiken. Als de server met een wachtwoord is beveiligd en u zich niet in een Kerberos-omgeving bevindt, moet u de gebruikersnaam en het wachtwoord invoeren.
        - Selecteer Aanmelden met OAuth als u OAuth 2.0/OIDC wilt gebruiken om de identiteit van een externe IdP te federeren naar HANA, en selecteer de OAuth-provider die u hebt geconfigureerd.Zie [Externe OAuth configureren voor SAP HANA](https://help.tableau.com/current/pro/desktop/nl-nl/config_oauth_hana.htm) voor meer informatie over hoe u dit kunt configureren.
        
        **Mac:**
        
        - Selecteer Kerberos
        - Selecteer Specifieke gebruikersnaam en wachtwoord gebruiken.
        - Selecteer Aanmelden met OAuth als u OAuth 2.0/OIDC wilt gebruiken om de identiteit van een externe IdP te federeren naar HANA, en selecteer de OAuth-provider die u hebt geconfigureerd.Zie [Externe OAuth configureren voor SAP HANA](https://help.tableau.com/current/pro/desktop/nl-nl/config_oauth_hana.htm) voor meer informatie over hoe u dit kunt configureren.
    3. Selecteer de optie SSL vereisen bij het verbinden met een SSL-server.
    4. Selecteer Initiële SQL om een SQL-opdracht op te geven die aan het begin van elke verbinding moet worden uitgevoerd. Bijvoorbeeld wanneer u de werkmap opent, een extract vernieuwt, zich aanmeldt bij Tableau Server of naar Tableau Server publiceert (optioneel). Zie [Initiële SQL uitvoeren](https://help.tableau.com/current/pro/desktop/nl-nl/connect_basic_initialsql.htm) voor meer informatie.
    5. Selecteer Aanmelden.
        
        Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of databasebeheerder voor hulp.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Selecteer in de vervolgkeuzelijst Schema het zoekpictogram of voer de schemanaam in het tekstvak in en selecteer het zoekpictogram. Selecteer vervolgens het schema.
    3. Selecteer in het tekstvak Tabel het zoekpictogram of voer de tabelnaam in, selecteer het zoekpictogram en selecteer vervolgens de tabel.
        
        Tableau Desktop ondersteunt ook het verbinden met SAP HANA-tabelfunctie. Deze worden weergegeven onder Opgeslagen procedures in het linkerdeelvenster van de pagina Databron.
    4. Sleep de tabel naar het canvas en selecteer vervolgens het tabblad van het werkblad om uw analyse te starten.
        
        Kolomlabels worden standaard weergegeven.
        
        Gebruik aangepaste SQL om verbinding te maken met een specifieke query in plaats van met de hele databron. Zie [Verbinding maken met een aangepaste SQL-query](https://help.tableau.com/current/pro/desktop/nl-nl/customsql.htm) voor meer informatie.
        
        Opmerking: wanneer u een self-join met analytische weergave maakt en een van de tabellen variabelen bevat, moet de tabel met variabelen aan de linkerkant staan.Anders kan het zijn dat de join niet de verwachte resultaten oplevert.

## Aanmelden op een Mac

Als u Tableau Desktop op een Mac gebruikt, moet u bij het invoeren van de servernaam om verbinding te maken een volledig gekwalificeerde domeinnaam gebruiken, zoals mydb.test.ourdomain.lan, in plaats van een relatieve domeinnaam, zoals mydb of mydb.test.

U kunt het domein ook toevoegen aan de lijst met zoekdomeinen voor de Mac-computer. Wanneer u dan verbinding maakt, hoeft u alleen de servernaam op te geven. Als u de lijst met zoekdomeinen wilt bijwerken, gaat u naar Systeemvoorkeuren > Netwerk > Geavanceerd en opent u het tabblad DNS.

## Een SAP HANA-niveauhiërarchie converteren naar een gebruikershiërarchie

Wanneer u een SAP HANA-databron of -werkmap maakt, kunt u uw eigen hiërarchie maken voor gebruik in Tableau.Tableau ondersteunt niveauhiërarchieën die in SAP HANA zijn gemaakt vanaf versie 2019.4.Wanneer u Tableau verbindt met een SAP HANA-berekeningsweergave met een niveauhiërarchie, wordt de structuur van de SAP HANA-niveauhiërarchie weergegeven in het deelvenster Data.Als u de SAP HANA-niveauhiërarchie in Tableau wilt wijzigen, moet u de SAP HANA-niveauhiërarchie converteren naar een gebruikershiërarchie.

> [!WARNING]
> 
> **Waarschuwing:** nadat u een SAP HANA-niveauhiërarchie naar een gebruikershiërarchie hebt geconverteerd, kunt u dit niet meer ongedaan maken.Als u besluit dat u de SAP HANA-niveauhiërarchie wilt gebruiken in plaats van de gebruikershiërarchie, moet u opnieuw beginnen.

Om naar een gebruikershiërarchie te converteren, voert u de volgende stappen uit:

1. Selecteer in het deelvenster Data de hiërarchie.
2. Selecteer in het vervolgkeuzemenu Converteren naar gebruikershiërarchie.

![Dimensieveldgroep met de optie om deze te converteren naar gebruikershiërarchie.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/sap_hana_hierarchy.png)

## JDBC-verbindingen aanpassen

Op Mac en Linux gebruikt SAP HANA een JDBC-verbinding.U kunt de JDBC-verbinding aanpassen met een eigenschappenbestand (.properties).Zie [JDBC-verbindingen aanpassen met een eigenschappenbestand](https://community.tableau.com/s/question/0D54T00000F339uSAB/customize-jdbc-connections-using-a-properties-file) in Tableau Community voor meer informatie.

## Vertrouwde SSL-certificaten installeren op een Mac

Als u SSL/TLS wilt gebruiken om de communicatie tussen Tableau Desktop en uw database te versleutelen, moet u certificaten toevoegen aan de vertrouwensopslag van het Java-certificaat.Dit is vereist als uw database zelfondertekende certificaten gebruikt.Voer de volgende stappen uit om Tableau Desktop met uw database te verbinden via SSL/TLS:

1. Start de Terminal-toepassing en ga naar uw Java Startpagina-directory.Deze bevindt zich in /Library/Internet Plug-Ins/JavaAppletPlugin.plugin/Contents/Home, tenzij u de JDK hebt geïnstalleerd of de omgevingsvariabele JAVA\_HOME hebt ingesteld.
2. Voer de volgende opdracht uit:
    
    bin/keytool -importcert -keystore cacerts -alias <certificate name>  -file <path to certificate file>

**Opmerking:** vanaf Tableau versie 2020.2 kunt u een aangepast certificaat importeren in de sleutelketen 'Systeem'.Zie [Eenzijdige SSL voor JDBC-verbindingen](https://help.tableau.com/current/pro/desktop/nl-nl/jdbc_ssl_config.htm) voor details.

## Variabelen en invoerparameters selecteren

Als de tabel die u gebruikt vereiste of optionele variabelen of parameters bevat, wordt het dialoogvenster Variabelen en invoerparameters geopend.In Tableau Prep moet u die data invoeren in het gedeelte Variabelen en parameters op het tabblad Instellingen in de invoerstap om deze waarden in te stellen.Zie Verbinding maken met SAP HANA-data in [Verbinding maken met data](https://help.tableau.com/current/prep/nl-nl/prep_connect.htm#connect-via-builtin-connectors-for-popular-data-types) voor meer informatie.

![Venster voor het invoeren van waarden voor variabelen en parameters of voor het toevoegen van een nieuwe variabele.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/example_variables_input_parameters.png)

- Vereiste variabelen en parameters geven hun huidige waarde weer of **\*Vereist**.
- Optionele variabelen en parameters geven hun huidige waarde weer of zijn leeg.
- Vraag om de variabele wanneer de werkmap wordt geopend door het selectievakje onder Prompt te selecteren.

Selecteer een variabele of parameter en typ of selecteer een waarde.Herhaal dit voor alle vereiste waarden en alle optionele waarden die u wilt opnemen en selecteer vervolgens **OK**.

Opmerking: u kunt op SQL-query's gebaseerde SAP HANA-prompts gebruiken.

## Ondersteuning voor eenmalige aanmelding (SSO) bij SAP HANA

U kunt toegang krijgen tot data, databronnen publiceren en werkmappen publiceren naar Tableau Server, zonder dat u uw gebruikersnaam en wachtwoord opnieuw hoeft in te voeren. Dit kunt u verzorgen door SAP HANA te configureren voor ondersteuning van eenmalige aanmelding (SSO).Om SSO te gebruiken, moet u databronnen en werkmappen publiceren naar Tableau Server met de verificatie Referenties voor Viewer.Om de verificatie Referenties voor Viewer in te schakelen, moet u verbinding maken met SAP HANA via Windows-verificatie op een Windows-computer of Kerberos op een Mac.Zie [Publiceren naar de server](#hana_publish_sso) voor meer informatie.

- Voor Tableau Desktop is versie 1.00.85 of hoger van het SAP HANA-stuurprogramma vereist.
- U moet Tableau Server zodanig instellen dat SSO voor SAP HANA wordt ondersteund.Zie [SAP HANA voor eenmalige aanmelding configureren](https://help.tableau.com/current/server/nl-nl/help.htm#config_sap_hana_sso.htm "SAP HANA SSO") in de hulpsectie van Tableau Server voor meer informatie.

### Aanmelden op de server

U kunt zich aanmelden bij de SAP HANA-server door de servernaam in te voeren.Of u kunt Windows-verificatie gebruiken selecteren op een Windows-computer of Kerberos op een Mac.Selecteer Aanmelden om te voltooien.

### Publiceren naar de server

U hoeft geen aanmeldreferenties in te voeren voor toegang tot een databron of een werkmap als u deze publiceert op Tableau Server met SSO ingeschakeld.Voer de volgende stappen uit om SSO in te schakelen wanneer u een databron of werkmap publiceert naar Tableau Server:

1. Selecteer Server, Databron publiceren of Server, Werkmap publiceren.
2. Kies onder **Databronnen** de optie Bewerken.
3. Voer het volgende uit in het dialoogvenster Databronnen beheren:
    
    - Selecteer het Publicatietype: Ingesloten in werkmap of Afzonderlijk gepubliceerd.
    - Selecteer Referenties voor Viewer voor Verificatie.
4. Kies Publiceren.

## HANA-extracten vernieuwen wanneer u SSO gebruikt

U kunt het Tableau-hulpprogramma voor data-extractie gebruiken om de extractvernieuwingstaak te automatiseren.Met de volgende opdracht vernieuwt u bijvoorbeeld een gepubliceerd SAP HANA-extract met de naam 'mydatasource'.Met deze opdracht wordt het volgende gespecificeerd:

- De naam van uw Tableau Server
- De naam van de te vernieuwen databron

`C:\Program Files\Tableau\Tableau 10.2\bin>tableau refreshextract --server https://mytableauserver --datasource mydatasource`

Zie [Tableau-opdrachtregelhulpprogramma voor data-extractie](https://help.tableau.com/current/pro/desktop/nl-nl/extracting_TDE.htm) voor meer informatie over het hulpprogramma.

## Prestatietips

### Verzamelen van kolommetadata gebruiken

Tableau ondersteunt het verzamelen van kolommetadata, wat de laadtijd voor sommige weergaven kan verbeteren.

Wanneer Tableau de kolommetadata voor een tabel of weergave leest, wordt standaard een voorbereide query op de tabel gebruikt.

**Opmerking:** het verzamelen van kolommetadata is doorgaans de meest nauwkeurige optie, maar de verwerking hiervan kan langer duren.

U kunt voorbereide querymetadata uitschakelen met een TDC-bestand.Wanneer u verzamelen van kolommetadata gebruikt, gebruikt Tableau de ODBC API, SQLColumns.Deze methode is weliswaar sneller, maar mogelijk niet zo nauwkeurig.Gebruik deze optie met zorg en alleen als deze een goede aanpak lijkt voor uw data.Gebruik de volgende mogelijkheden om kolommetadata via SQLColumns in te schakelen:

- CAP\_ODBC\_METADATA\_SUPPRESS\_EXECUTED\_QUERY
- CAP\_ODBC\_METADATA\_SUPPRESS\_PREPARED\_QUERY

**Opmerking:** om deze mogelijkheden op tijdelijke tabellen toe te passen, moet u Tableau Server 2019.3.6 of hoger installeren.

### TDC-voorbeeld voor SAP HANA

Uw TDC-bestand zou er als volgt uit moeten zien.

<?xml version='1.0' encoding='utf-8' ?>
<connection-customization class='saphana' enabled='true' version='9.3'>
<vendor name='saphana' />
<driver name='saphana' />
<customizations>
<customization name='CAP\_ODBC\_QUERY\_USE\_PREPARE\_PARAMETER\_MARKER' value='yes' />
</customizations>
</connection-customization>

Zie 'Een TDC-bestand maken' in het onderwerp [ODBC-verbindingen aanpassen en afstemmen](https://help.tableau.com/current/pro/desktop/nl-nl/odbc_customize.htm) voor meer informatie over het gebruik van TDC-bestanden.

> [!IMPORTANT]
> 
> **Belangrijk:** neem enabled='true' in uw verbindingsaanpassingsregel op.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.

- [Externe OAuth configureren voor SAP HANA](https://help.tableau.com/current/pro/desktop/nl-nl/config_oauth_hana.htm) - Configureer uw verbinding om een externe IdP te gebruiken.
- [SSL configureren voor JDBC-verbindingen](https://help.tableau.com/current/pro/desktop/nl-nl/jdbc_ssl_config.htm): algemene informatie over het installeren van vertrouwde SSL-certificaten voor JDBC-verbindingen.
- [SAP HANA-verbindingen aanpassen om SAML-versleuteling in te schakelen](https://community.tableau.com/s/question/0D54T00000G54siSAB/customize-sap-hana-connections-to-enable-saml-encryption): artikel over het inschakelen van versleuteling door een TDC-bestand te maken.
- [Tableau en JDBC](https://help.tableau.com/current/pro/desktop/nl-nl/jdbc_tableau.htm): tips voor probleemoplossing voor en het gebruiken van JDBC-stuurprogramma's met Tableau.
- [Een verbinding aanpassen en afstemmen](https://help.tableau.com/current/pro/desktop/nl-nl/connect_customize.htm): beschrijft hoe u TDC- en .properties-bestanden kunt gebruiken om verbindingen aan te passen.
- [Een TDC-bestand gebruiken met Tableau Server](https://kb.tableau.com/articles/howto/using-a-tdc-file-with-tableau-server?lang=nl-nl): Tableau Knowledgebase-artikel over het gebruik van een TDC-bestand met Tableau Server.

## Andere artikelen in deze sectie