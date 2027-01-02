---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2d903e1ad46f98ff8fa11a4b9f80eca9a428a376b4ff0d06a554a8765a40f1b
title: Snowflake
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_snowflake.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_snowflake.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 67966e9b07123f438b4d913c0c4d863d58531d8bc7b96ae80f7940cb780eb7e1
description: Connect Tableau to a Snowflake data warehouse and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# Snowflake

In dit artikel wordt beschreven hoe u Tableau verbindt met een Snowflake-datawarehouse en de databron instelt.

## Gebruiksnotities: sleutelpaarverificatie met Snowflake

- Om sleutelpaarverificatie met Snowflake te kunnen gebruiken, moet u versie 3.4.0 of hoger van een ODBC-stuurprogramma van Snowflake installeren.
- Sleutelpaarverificatie is beschikbaar voor Tableau Desktop, Tableau Prep en Tableau Cloud vanaf versie 2024.3, en in versie 2025.1 van Tableau Server.
- Uw opgeslagen referenties moeten exact overeenkomen (inclusief de rol) om de optie voor een specifieke gebruikersnaam beschikbaar te maken bij het publiceren van een werkmap met een ingebedde Snowflake OAuth-verbinding naar Tableau Server. Als u een werkmap ontwikkelt met een verbinding die een rol bevat, maar de opgeslagen referenties op Tableau Server die rol niet bevatten, is de optie voor een specifieke gebruikersnaam niet beschikbaar.
- Het publiceren en bewerken van werkmappen en databronnen met Snowflake-sleutelpaarverificatie wordt niet ondersteund in webauthoring. U moet Tableau Desktop gebruiken om de werkmappen of databronnen te maken en te bewerken, die vervolgens kunnen worden gepubliceerd naar uw site.

**Opmerking:** Snowflake maakt sinds mei 2025 geen gebruik meer van enkelvoudige verificatie (gebruikersnaam en wachtwoord).  
\- Meer informatie vindt u hier: [Snowflake heeft eerder dan gepland MFA nodig](https://docs.snowflake.com/en/user-guide/security-mfa-rollout#requiring-mfa-ahead-of-schedule "link naar Snowflake-gebruikersdocumentatie over MFA").  
\- Bekijk dit Tableau Knowledge Base-artikel om actie te ondernemen en ervoor te zorgen dat uw Snowflake-verbindingen in Tableau ononderbroken zijn: [Snowflake-afschaffing van enkelvoudige verificatie](https://help.salesforce.com/s/articleView?id=004810953&type=1 "link naar Knowledge Base-artikel ")

**Belangrijk:** In bepaalde gevallen kan er een foutmelding worden weergegeven:  
\[Snowflake\]\[Support\] (40470) Conversiefout in kolom... numerieke waarde buiten bereik. Foutcode: A3E43C3B  
\- Bekijk dit Tableau Knowledge Base-artikel om actie te ondernemen en ervoor te zorgen dat uw Snowflake-verbindingen in Tableau ononderbroken zijn: [Snowflake-afschaffing van enkelvoudige verificatie](https://help.salesforce.com/s/articleView?id=004810953&type=1 "link naar Knowledge Base-artikel ")

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Naam van de server waarmee u verbinding wilt maken
- Verificatiemethode:
    
    - **OAuth**: gebruik deze methode als u federatie vanuit een IdP wilt inschakelen.
    - **OAuth-clientreferenties**: gebruik een client-ID en geheim om gebruikscases van het type computer-naar-computer mogelijk te maken. Zie [Externe OAuth configureren voor Snowflake: flow voor clientreferenties](https://help.tableau.com/current/pro/desktop/nl-nl/config_oauth_snowflake_client_creds.htm) voor meer informatie over Snowflake-clientreferenties. **Opmerking**: deze optie is toegevoegd in versie 2026.2.
    - **Gebruikersnaam en wachtwoord**: gebruik deze methode als u gebruikersreferenties in Snowflake wilt opslaan.
    - **Okta-gebruikersnaam en wachtwoord**: gebruik deze methode als u van plan bent Okta te gebruiken om uw verificatie te beheren.
    - Sleutelpaarverificatie: gebruik openbare en persoonlijke sleutelpaarreferenties voor een sterkere beveiligingsverbinding.
    - Programmatisch toegangstoken: Zie de [Snowflake-vereisten](https://docs.snowflake.com/en/user-guide/programmatic-access-tokens#prerequisites "Vereisten voor Snowflake om programmatische toegangstokens te gebruiken voor verificatie") om te controleren of het Snowflake-account dat u gebruikt voldoet aan alle gedocumenteerde vereisten voor het gebruik van programmatische toegangstokens. Zie [Een programmatisch toegangstoken genereren](https://docs.snowflake.com/en/user-guide/programmatic-access-tokens#generating-a-programmatic-access-token "Een programmatische toegangstoken maken in Snowflake") voor meer informatie over hoe u een programmatisch toegangstoken van Snowflake kunt maken.

- De aanmeldreferenties zijn afhankelijk van de verificatiemethode die u kiest.
    
    **Opmerking**: Als u sleutelpaarverificatie gebruikt, moet u OpenSSL versie 3.x of nieuwer gebruiken om de sleutels te maken.
- (Optioneel) Initiële SQL-statement die elke keer wordt uitgevoerd wanneer Tableau verbinding maakt.
- (Optioneel) Eventuele aangepaste stuurprogrammaparameters of een nieuwe standaard VARCHAR-grootte voor gebruik met deze verbinding.

**Opmerking**: om Tableau Cloud of Tableau Server met sleutelpaarverificatie te gebruiken, moet u ook referenties opslaan in Tableau Cloud of Tableau Server voordat u werkmappen kunt publiceren om te delen. Zie [Tableau configureren voor Snowflake-sleutelpaarverificatie](https://help.tableau.com/current/pro/desktop/nl-nl/snowflake_key_pair_auth.htm) voor meer informatie.

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

**Opmerking:** om sleutelpaarverificatie met Snowflake te kunnen gebruiken, moet u versie 3.4.0 of hoger van een ODBC-stuurprogramma van Snowflake installeren.

## Verbinding maken en de databron instellen

Nadat u Snowflake als uw verbinding hebt geselecteerd, wordt er een dialoogvenster getoond met drie tabbladen. Gebruik het tabblad Algemeen om de server, het warehouse en het verificatietype te selecteren. Met het tabblad Initiële SQL kunt u desgewenst aan het begin van elke verbinding een SQL-opdracht uitvoeren. Zie [Initiële SQL uitvoeren](https://help.tableau.com/current/pro/desktop/nl-nl/connect_basic_initialsql.htm) voor meer informatie. Ten slotte kunt u met het tabblad Geavanceerd desgewenst aangepaste stuurprogrammaparameters en een standaard VARCHAR-grootte toevoegen.

Zie [OAuth configureren voor Snowflake-verbindingen](https://help.tableau.com/current/pro/desktop/nl-nl/snowflake_oauth.htm) en [Externe OAuth voor Snowflake](https://help.tableau.com/current/pro/desktop/nl-nl/snowflake_oauth_idp.htm) voor informatie over het configureren van OAuth voor verbindingen tussen Tableau en Snowflake.

### Tableau verbinden met uw data

1. Ga op het scherm Verbinding maken naar de optie Naar een server, selecteer Meer en selecteer vervolgens Snowflake.
2. Ga naar het tabblad Algemeen en voer de naam in van de server waarmee u verbinding wilt maken.
3. (Optioneel) Voer de gewenst opties in voor Rol en Warehouse.
4. Selecteer de verificatiemethode die u wilt gebruiken: Aanmelden via OAuth, Gebruikersnaam en wachtwoord, Okta-gebruikersnaam en -wachtwoord of Aanmelden met behulp van een sleutelpaar.
5. (Optioneel) Selecteer Initiële SQL als u aan het begin van elke verbinding een SQL-opdracht wilt uitvoeren. Zie [Initiële SQL uitvoeren](https://help.tableau.com/current/pro/desktop/nl-nl/connect_basic_initialsql.htm) voor meer informatie.
6. (Optioneel) Voer voor Tableau Desktop en Server op het tabblad Geavanceerd eventuele aangepaste parameters in die u voor deze verbinding wilt gebruiken. (Niet beschikbaar op Tableau Cloud)
7. Voltooi de inlogstappen voor de geselecteerde verificatiemethode:
    - Aanmelden met OAuth:
        
        1. Klik op Aanmelden.
        2. Op de webpagina die wordt geopend logt u in bij Snowflake door uw gebruikersnaam en wachtwoord in te voeren en vervolgens Inloggen te selecteren. Of selecteer Eenmalige aanmelding als Snowflake is geconfigureerd om SSO te ondersteunen.
        3. Klik op OK om te bevestigen dat u toestemming hebt voor toegang tot uw Snowflake-data.
    - Meld u aan met OAuth-clientreferenties (deze optie is beschikbaar vanaf versie 2026.2):
        
        1. Voer de client-ID in als Gebruikersnaam en het clientgeheim als het Wachtwoord.
        2. Voer de URL voor OAuth-tokenaanvraag en het OAuth-bereik in (meestal zijn deze vereist).
        3. Klik op Aanmelden.
    - Gebruikersnaam en wachtwoord:
        
        1. Voer de gebruikersnaam en (optioneel) een wachtwoord in.
        2. Klik op Aanmelden.
    - Gebruikersnaam en wachtwoord (met behulp van een programmatisch toegangstoken):
        
        1. Typ de tokenreeks en de gebruikersnaam die aan het token is gekoppeld in het veld Wachtwoord .
        2. Klik op Aanmelden.
    - Okta-gebruikersnaam en -wachtwoord:
        
        1. Voer de gebruikersnaam en (optioneel) een wachtwoord in.
        2. Voer de optionele SAML-IdP in (de URL voor uw Okta-server).
        3. Klik op Aanmelden.
    - Aanmelden met behulp van een sleutelpaar:
        
        1. Ga naar Server en voer het Snowflake-serveradres in.
        2. Ga naar de Warehouse en selecteer (optioneel) de Rol.
        3. Bij Verificatie selecteert u de optie Aanmelden met sleutelpaar.
        4. Voer de Gebruikersnaam in die aan dit sleutelpaar is gekoppeld.
        5. Ga naar Privésleutelbestand en blader naar het .p8-bestand met uw persoonlijke sleutel.
        6. (Optioneel) Voer het Wachtwoord van privé-sleutelbestand in als het bestand is beveiligd met een wachtwoord.
8. Volg vervolgens de instructies onder De databron instellen.

Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of databasebeheerder voor hulp.

### Time-out van toegangstoken: valideer altijd de TDC van het toegangstoken

Het Snowflake-toegangstoken verloopt na 10 minuten. Bij bepaalde processen voor extractvernieuwing worden later in de taak nieuwe verbindingen tot stand gebracht, wanneer het toegangstoken al is verlopen. Om dit probleem aan te pakken, hebben we een nieuwe functionaliteit toegevoegd. Deze is vanaf Tableau 2024.2 standaard ingeschakeld. Om deze mogelijkheid in oudere versies in te schakelen, kunt u de volgende TDC gebruiken.

```
<connection-customization class='snowflake' enabled='true' version='10.0'>    <vendor name='snowflake' />    <driver name='snowflake' />    <customizations>        <customization name='CAP_OAUTH_VALIDATE_ALWAYS' value='yes'/>    </customizations></connection-customization>
```

Deze TDC kan worden gebruikt met Tableau Desktop of Tableau Server door deze op te nemen in de map Datasources van de Tableau-repository. Voor Tableau Cloud kunt u Bridge gebruiken en een aangepaste TDC configureren door via Bridge verbinding te maken. Zie [Een verbinding aanpassen en afstemmen](https://help.tableau.com/current/pro/desktop/nl-nl/connect_customize.htm) voor meer informatie.

**Opmerking:** ingesloten TDC's worden niet ondersteund met flows.

### De verbinding aanpassen met stuurprogrammaparameters

U kunt de verbinding die met de Snowflake-connector is gemaakt, wijzigen door op het tabblad Geavanceerd stuurprogrammaparameters toe te voegen aan de verbindingsreeks.

**Opmerking:** u kunt de door Tableau gegenereerde stuurprogrammaparameters niet wijzigen. U kunt alleen parameters toevoegen.

Deze syntaxis geeft bijvoorbeeld een proxyserver aan die moet worden gebruikt wanneer de waarden `no_proxy` niet worden gehaald en hostnamen de proxyserver mogen omzeilen:

Proxy=http://proxyserver.company:80;no\_proxy=.trustedserver.com;

Zie [Een proxy voor Snowflake gebruiken](#Use) voor een ander voorbeeld van aangepaste stuurprogrammaparameters.

U kunt ook een alternatieve grootte voor VARCHAR invoeren in het veld Standaard VARCHAR-grootte (bytes). Raadpleeg de Snowflake ODBC-documentatie voor meer informatie over het gebruik van dit veld en de gevolgen voor de prestaties.

**Opmerking:** als u aanpassingen wilt doorvoeren zonder deze in de databron in te sluiten, kunt u parameters configureren in het register op Windows (alleen parameters die zijn gemarkeerd als 'Configuratieparameters' zijn beschikbaar). Zie [ODBC-configuratie en verbindingsparameters](https://docs.snowflake.com/nl/user-guide/odbc-parameters.html) op de Snowflake-website voor meer informatie over stuurprogrammaparameters.

### De databron instellen

Doe het volgende op de databronpagina:

1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
2. Selecteer uit de vervolgkeuzelijst Warehouse het warehouse of gebruik het tekstvak om op naam naar een warehouse te zoeken.
    
    **Opmerking:** als u dit leeg laat en geen warehouse selecteert, gebruikt Tableau uw standaard virtuele Snowflake-warehouse.
    
    Zie [Standaard virtuele warehouses in Snowflake](#Default) voor meer informatie.
3. Selecteer uit de vervolgkeuzelijst Database een database en open deze. Of gebruik het tekstvak om op naam naar een database te zoeken.
4. Selecteer uit de vervolgkeuzelijst Schema een schema of gebruik het tekstvak om op naam naar een schema te zoeken.
5. Selecteer onder Tabel een tabel of gebruik het tekstvak om op naam naar een tabel te zoeken.
6. Sleep een tabel naar het canvas en selecteer vervolgens het tabblad van het werkblad om uw analyse te starten.

**Opmerking**: Als u uw werkmappen publiceert met behulp van sleutelpaarverificatie, zorg er dan voor dat u het juiste verificatietype selecteert in de sectie **Databronnen beheren** van het venster **Werkmap publiceren**.

## Aanmelden op een Mac

Als u Tableau Desktop op een Mac gebruikt, moet u bij het invoeren van de servernaam om verbinding te maken een volledig gekwalificeerde domeinnaam gebruiken, zoals mydb.test.ourdomain.lan, in plaats van een relatieve domeinnaam, zoals mydb of mydb.test.

U kunt het domein ook toevoegen aan de lijst met zoekdomeinen voor de Mac-computer. Wanneer u dan verbinding maakt, hoeft u alleen de servernaam op te geven. Als u de lijst met zoekdomeinen wilt bijwerken, gaat u naar Systeemvoorkeuren > Netwerk > Geavanceerd en opent u het tabblad DNS.

## Standaard virtuele warehouses in Snowflake

Wanneer u een Snowflake-databron maakt, maakt u een Snowflake-warehouse (voor rekenhulpbronnen) en Snowflake-databases (voor datahulpbronnen). Voor toegang tot warehouses en databases zijn machtigingen vereist. U kunt verschillende warehouses gebruiken voor toegang tot dezelfde database, afhankelijk van de rekenkracht die u nodig hebt. Hierbij geldt wel dat u voor elk warehouse en elke database de juiste machtigingen dient te hebben.

Wanneer u een databron maakt, kunt u een warehouse selecteren uit een vervolgkeuzelijst. Als u dit leeg laat en geen warehouse selecteert, gebruikt Tableau uw standaard virtuele Snowflake-warehouse. Als u die databron of werkmap vervolgens publiceert, gebruikt Tableau de standaard virtuele Snowflake-warehouse van die persoon wanneer deze verbinding maakt.

Aan elke gebruiker moet een standaardwarehouse zijn toegewezen, zodat Tableau deze als standaardwarehouse kan gebruiken om een werkmap te openen vanuit een Snowflake-databron.

## Een proxy voor Snowflake gebruiken

U kunt vanuit Tableau via een proxy verbinding maken met Snowflake. Als u Tableau versie 2019.4 of hoger gebruikt, kunt u deze configureren met het dialoogvenster Connector door de vereiste parameters in te typen op het tabblad **Geavanceerd**.

Bijvoorbeeld:

`proxy=http://proxyserver.company:80`

Zie de [Snowflake-documentatie](https://docs.snowflake.net/manuals/user-guide/odbc-parameters.html) voor informatie over de parameters die u moet gebruiken.

**Opmerking:** Tableau gebruikt geen DSN om verbinding te maken met Snowflake. U kunt de instructies in de Snowflake-documentatie over het gebruik van een DSN dus negeren.

Als u een versie van Tableau van vóór 2019.4 gebruikt, kunt u deze configureren door de parameters in een TDC-bestand in te voeren met `odbc-connect-string-extras`.

Bijvoorbeeld:

Kopiëren

```
<connection-customization class='snowflake' enabled='true' version='19.1'> <vendor name='snowflake' /> <driver name='snowflake' />    <aanpassingen>    <aanpassingen naam='odbc-connect-string-extras' waarde='proxy=http://proxyserver.company:80' />    </aanpassingen></connection-customization>
```

Zie [De verbindingstekenreeks aanpassen voor systeemeigen connectors](https://help.tableau.com/current/pro/desktop/nl-nl/connect_string_custom.htm) voor meer informatie.

## Problemen oplossen

Een goede referentiebron is [Best practices voor het gebruik van Tableau met Snowflake](https://resources.snowflake.com/ebooks/best-practices-for-using-tableau-with-snowflake) op de Snowflake-website (registratie vereist).

### Prestaties en ophaalgrootte

Voor de beste prestaties, vooral bij extracten, moet Tableau een optimale ophaalgrootte bepalen. Dit kan worden verbeterd door limieten in te stellen voor velden met variabele lengte.

Daarnaast blijft Tableau prestatieverbeteringen doorvoeren met betrekking tot de ophaalgrootte voor Snowflake-verbindingen, te beginnen met Tableau Desktop en Tableau Server in 2024.3 en Tableau Cloud vanaf 2025.1.

#### De huidige ophaalgrootte bepalen

De gebruikte ophaalgrootte wordt vastgelegd in de tabprotosrv-logboeken. Tabprotosrv is het sandboxproces voor het stuurprogramma. Hier is een voorbeeld:

ODBCRowsetSource::ODBCRowsetSource: Er wordt geprobeerd de rijophaalgrootte in te stellen op 4128 rijen, met 254 bytes per rij

#### Limieten voor variabele veldlengte

Bij gebruik van niet-gebonden VARCHAR- of VARBINARY-velden retourneert het stuurprogramma de veldgrootte als 16 MB. Hierdoor wijst Tableau geheugen toe op basis van de opgegeven maximale lengte, niet op basis van de werkelijke datagrootte. Als gevolg hiervan gebruikt Tableau een kleine ophaalgrootte om binnen de geheugenlimieten te blijven, wat aanzienlijke prestatie- en geheugenproblemen veroorzaakt.

Er zijn verschillende manieren om dit aan te pakken:

- Voeg een limiet toe aan de kolomdefinitie in de database, zoals VARCHAR(256), of wikkel de tabel in een weergave die hetzelfde doet.
- Gebruik het veld 'Standaard VARCHAR-grootte (bytes)' op het tabblad Geavanceerd wanneer u verbinding maakt met Snowflake in Tableau Desktop. In Tableau 2024.3 is de naam gewijzigd. Deze was eerder 'Max. VARCHAR-grootte', maar de functionaliteit is hetzelfde. Hiermee wordt `default_varchar_size parameter` voor het ODBC-stuurprogramma ingesteld, waardoor de veldgrootte die naar Tableau wordt geretourneerd, wordt beperkt. Zie [ODBC-configuratie en verbindingsparameters](https://docs.snowflake.com/en/developer-guide/odbc/odbc-parameters "Externe link naar Snowflake-documenten") in de Snowflake-documentatie voor meer informatie.

### Fout: \[Snowflake\]\[Support\] (40470) Conversiefout in kolom... numerieke waarde buiten bereik. Foutcode: A3E43C3B

Deze foutmelding is toegevoegd om klanten te waarschuwen wanneer een Snowflake-databron een `NUMERIC` datatypeveld heeft dat een numerieke waarde bevat die buiten het toegestane `Number (Whole)` bereik valt dat wordt ondersteund door Tableau.

In Snowflake-verbindingen met Tableau worden `NUMERIC` datatypevelden opgehaald als `SQL_C_SBIGINT` velden wanneer `Number (Whole)` wordt gebruikt. De waarden van het `Number (Whole)` bereik lopen van `-9,223,372,036,854,775,808` tot `9,223,372,036,854,775,807`. `NUMERIC` datatypen hebben een maximale precisie van 38 cijfers.

U kunt dit oplossen door het datatype van het (de) problematische veld(en) te wijzigen van `Number (Whole)` in `Number (Decimal)` of `String`.

- Werk samen met uw databasebeheerder om te achterhalen welk veld mogelijk een waarde bevat die buiten het toegestane bereik valt.
- U kunt ook velden met het datatype `Number (Whole)` in uw dataverbinding één voor één wijzigen in `Number (Decimal)` of `String` totdat de fout niet meer wordt weergegeven.

Zie [Datatypen](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_typesandroles_datatypes.htm "Veldtypen wijzigen in Tableau") voor meer informatie over het wijzigen van velddatatypen.

### Fout: PROGRAMMATIC\_ACCESS\_TOKEN NO 390422 INCOMING\_REQUEST\_BLOCKED

Als u inhoud opent die via een ingesloten programmatisch toegangstoken verbinding maakt met Snowflake, geeft deze fout aan dat het IP-adres van de client niet op de toelatingslijst staat.

Om dit te verhelpen, moet u ervoor zorgen dat het IP-adres van de client in de foutmelding wordt toegevoegd aan de toelatingslijst van Snowflake. Zie de Snowflake documentatie over het [gebruik van programmatische toegangstokens voor verificatie](https://docs.snowflake.com/en/user-guide/programmatic-access-tokens#label-pat-prerequisites-network) voor meer informatie.

## Veelgestelde vragen

Ik krijg de foutmelding 'Dit veld XXX bestaat niet'. Wat moet ik doen?

Deze fout treedt op wanneer u een berekend veld gebruikt, het toevoegt aan het werkblad en de databron vervangt door de Snowflake-data (CustomSQL).

Gebruik de functie **Veldverwijzingen vervangen** om de fout op te lossen. Zie [Veldverwijzingen vervangen](https://help.tableau.com/current/pro/desktop/nl-nl/howto_connect.htm) voor aanvullende informatie over het vervangen van veldverwijzingen.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.

## Andere artikelen in deze sectie