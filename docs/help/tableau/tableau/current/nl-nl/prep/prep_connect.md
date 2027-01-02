---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b60d92846041156e7d181acda52dfa725eace936e1efd3be4e46396d819e24c2
title: Tableau Prep verbinden met uw data
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/prep/prep_connect.md
canonical_url: https://help.tableau.com/current/prep/nl-nl/prep_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ff55dbddcd4ce01632895056fbd29edcb8da312699217ec4b28c13f6ea075e3
description: Connect Tableau Prep to your data using built-in, custom, and published connectors.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Verbinding maken met data

> [!WARNING]
> 
> Vanaf 14 oktober 2025 is de naam van Data Cloud gewijzigd naar Data 360. In deze overgangsperiode kunt u verwijzingen naar Data Cloud tegenkomen in onze applicatie en documentatie. De naam is nieuw, maar de functionaliteit en inhoud blijven ongewijzigd.

Met Tableau Prep kunt u uw data opschonen en vormgeven voor analyse.De eerste stap in dit proces is het identificeren van de data waarmee u gaat werken.

De informatie in dit onderwerp is van toepassing op alle platforms, tenzij specifiek anders vermeld.Zie [Tableau Prep op het web](https://help.tableau.com/current/server/nl-nl/prep_web_auth.htm) in de Help van Tableau Server voor meer informatie over het maken van flows op het web.

U kunt op een van de volgende manieren verbinding maken met uw data:

- [Systeemeigen connectors voor populaire datatypen](#AboutConnectors)
- [Aangepaste connectors voor andere datatypen](#custom-connectors)
- [Gepubliceerde databronnen](#published_datasource)
- [Tableau-data-extracten](#data_extract)
- [Tableau Catalog](#catalog)

## Verbinding maken via systeemeigen connectors voor populaire datatypen

De meest gebruikelijke manier om verbinding te maken met data is door gebruik te maken van de systeemeigen connectors in Tableau Prep Builder.Deze zijn beschikbaar voor de meest populaire datatypen en er worden regelmatig nieuwe connectors toegevoegd bij nieuwe versies van Tableau Prep Builder.Voor een lijst met beschikbare connectors, opent u Tableau Prep Builder of start u een flow op het web en klikt u vervolgens op de knop Verbinding toevoegen![Een knop om een dataverbinding toe te voegen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addconnection.png). Dan ziet u de beschikbare connectors onder Verbinding maken in het linkerdeelvenster.

De meeste systeemeigen connectors werken op al onze platforms hetzelfde. Deze worden beschreven in het onderwerp [Ondersteunde connectors](https://help.tableau.com/current/pro/desktop/nl-nl/exampleconnections_overview.htm) in de Help bij Tableau Desktop.

**Opmerking**: wanneer u verbinding maakt met een databron, mag u de gereserveerde naam 'Aantal records' niet gebruiken voor een veldnaam of een berekend veld.Als u deze gereserveerde naam gebruikt, ontstaat er een machtigingsfout.

### Overwegingen bij het gebruik van systeemeigen connectors

- De datatypen VARBINARY of BINARY worden niet ondersteund.Als u verbinding maakt met een databron die dit type data bevat, worden deze velden niet opgenomen in de veldlijst in de invoerstap.Zie [Tableau Prep Builder: VARBINARY- en BINARY-kolommen worden stil uitgesloten tijdens opname van data](https://help.salesforce.com/s/articleView?id=005390299&type=1) in de Knowledgebase voor meer informatie.
- Als u een flow opent in een versie waarin de connector niet wordt ondersteund, wordt de flow mogelijk wel geopend. Maar er kunnen fouten optreden of de flow wordt niet uitgevoerd, tenzij de dataverbindingen worden verwijderd.
- Wanneer u een MySQL-connector gebruikt, is de standaardinstelling dat de verbinding beveiligd is wanneer SSL is ingeschakeld.Tableau Prep Builder ondersteunt echter geen aangepaste, op certificaten gebaseerde SSL-verbindingen voor op MySQL gebaseerde connectors.
- Vanaf versie 2025.1 kunt u verbinding maken met databronnen op locatie, uw flow publiceren naar Tableau Cloud en deze volgens een schema uitvoeren.Vanaf versie 2026.3.1 omvat dit ook Snowflake via een privénetwerkverbinding.Hiervoor is een Tableau Bridge-client vereist die is geconfigureerd in een Bridge-clientpool, waarbij uw database- of serverdomein is toegevoegd aan de Toelatingslijst van privénetwerk.Wanneer u in Tableau Prep Builder of op internet verbinding maakt, moet u ervoor zorgen dat uw server-URL overeenkomt met het domein dat is geconfigureerd in uw Bridge-clientpool.Zie de sectie [Databases](https://help.tableau.com/current/prep/nl-nl/prep_conductor_publish_flow.htm#cloud_databases) in het onderwerp 'Een flow publiceren op Tableau Server of Tableau Cloud' voor meer informatie.
- Het uitvoeren van Tableau Prep Conductor voor het vernieuwen van Tableau Prep-flows die via Bridge verbinding maken met bestanden zonder opmaak wordt niet ondersteund.Om de Prep Conductor-flows te kunnen vernieuwen, verplaatst u het bestand zonder opmaak naar een locatie waartoe Tableau Cloud rechtstreeks toegang heeft (Google Drive, Box, Dropbox, enz.).
- Voor sommige connectors, die in de onderstaande secties worden beschreven, gelden andere vereisten bij gebruik met Tableau Prep Builder.
- Vanaf versie 2025.3 kunt u, wanneer u vanuit Tableau Prep Builder verbinding maakt met Tableau Server of Tableau Cloud, selecteren of u wilt verifiëren via de ingesloten browser die bij Tableau Prep is meegeleverd, of dat u de standaardbrowser van uw computer wilt gebruiken.Zie [Een flow publiceren op Tableau Server of Tableau Cloud](https://help.tableau.com/current/prep/nl-nl/prep_conductor_publish_flow.htm#before-you-publish) voor meer informatie.
- Als u de instellingen voor flowoptimalisatie hebt ingeschakeld voor Alle optimalisatiefuncties inschakelen of Federatief maken van tabellen binnen dezelfde databaseverbinding toestaan, draagt Tableau Prep vanaf versie 2026.3 zoveel mogelijk verwerkingstaken direct over aan uw brondatabase-engine in plaats van dit op uw lokale computer of in Tableau Server met Hyper uit te voeren.Zie [Flowprestaties optimaliseren](https://help.tableau.com/current/prep/nl-nl/prep_optimize_performance.htm) voor meer informatie.
    
    - **Houd deze opties ingeschakeld wanneer**: u werkt met grote, geïndexeerde databasetabellen en wilt dat Tableau Prep gebruikmaakt van systeemeigen database-indexering en rekenkracht om lokaal geheugengebruik en netwerkoverdracht tot een minimum te beperken.
    - **Overschakelen naar Aanpassen of uitschakelen wanneer**:
        
        - U time-outs bij databasequery's of fouten door overbelasting van de server ervaart.
        - U onverwachte join-resultaten of aan sortering gerelateerde fouten voor tekenreeksvelden ziet.
        - Uw databasestuurprogramma moeite heeft met complexe gegenereerde SQL-subquery's.

Verbinding maken met clouddatabronnen via Tableau Server of Tableau Cloud

In Tableau Prep kunt u verbinding maken met clouddatabronnen, net als in Tableau Desktop. Als u echter van plan bent om flows te publiceren die verbinding maken met clouddatabronnen en deze volgens een schema op uw server uit te voeren, moet u uw referenties configureren in Tableau Server of Tableau Cloud.

U kunt uw referenties instellen op het tabblad Instellingen op de pagina Mijn accountinstellingen en met dezelfde referenties verbinding maken met de invoer van uw cloudconnector.

#### Tableau Prep Builder

Klik bij het publiceren van de flow op het dialoogvenster Publiceren en dan op Bewerken om de verbinding te bewerken. Selecteer vervolgens in de vervolgkeuzelijstVerificatie <uw referenties>Insluiten.

U kunt ook rechtstreeks vanuit het dialoogvenster Publiceren referenties toevoegen (Tableau Prep Builder versie 2020.1.1 en later) bij het publiceren van uw flow en deze vervolgens automatisch in uw flow insluiten wanneer u publiceert.Zie [Een flow van Tableau Prep Builder publiceren](https://help.tableau.com/current/prep/nl-nl/prep_conductor_publish_flow.htm#Publish) voor meer informatie.

Als u geen opgeslagen referenties hebt ingesteld en Gebruiker vragen selecteert in de vervolgkeuzelijst Verificatie, nadat u de flow hebt gepubliceerd, moet u de verbinding bewerken en uw referenties invoeren in het tabblad Verbindingen in Tableau Server of Tableau Cloud. Anders mislukt de flow tijdens het uitvoeren.

#### Tableau Prep op het web

Bij het maken van websites kunt u referenties insluiten via het bovenste menu onder Bestand > Verbindingsreferenties.Zie [Flows publiceren](https://help.tableau.com/current/server/nl-nl/prep_web_auth.htm#publishing-flows) in de Help bij Tableau Server voor meer informatie.

![Het menu Bestand met het submenu Verbindingsreferenties, Insluiten in gepubliceerde flow om uw dataverbindingsreferenties bij publicatie in te sluiten in een flow.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_embed_credentials.png)

In Tableau Prep Builder versie 2019.4.1 zijn de volgende cloudconnectors zijn toegevoegd. Deze zijn ook beschikbaar bij het maken of bewerken van flows op het web:

- Box
- DropBox
- Google Drive
- OneDrive

Zie het [connectorspecifieke](https://help.tableau.com/current/pro/desktop/nl-nl/exampleconnections_overview.htm) Help-onderwerp in de Help bij Tableau Desktop voor meer informatie over hoe u verbinding kunt maken met uw data met deze connectors.

Verbinding maken met SalesForce-data

_Ondersteund in Tableau Prep Builder versie 2020.2.1 en later en bij het maken van flows op het web vanaf Tableau Server en Tableau Cloud versie 2020.4._

Tableau Prep Builder ondersteunt verbinding maken met data via de Salesforce-connector, net als Tableau Desktop. Maar er zijn een paar verschillen.

- Tableau Prep Builder ondersteunt elk type join dat u wilt.
- Aangepaste SQL kan in Tableau Prep Builder 2022.1.1 of later worden gemaakt.Flows die aangepaste SQL gebruiken, kunnen worden uitgevoerd en bestaande stappen kunnen in 2020.2.1 of later worden bewerkt.
- Het gebruik van een standaardverbinding om uw eigen aangepaste verbinding te maken, wordt momenteel niet ondersteund.
- U kunt de standaardnaam van de databron niet wijzigen in een unieke of aangepaste naam.
- Als u van plan bent om flows te publiceren op Tableau Server en opgeslagen referenties wilt gebruiken, moet de serverbeheerder Tableau Server configureren met een OAuth-client-ID en -geheim op de connector.Zie [Salesforce.com OAuth veranderen in opgeslagen referenties](https://help.tableau.com/current/server/nl-nl/config_oauth_sfdc.htm) in de Help bij Tableau Server voor meer informatie.
- Als u incrementele vernieuwing wilt uitvoeren op flowinvoer die gebruikmaakt van de Salesforce-connector, moet u Tableau Prep Builder versie 2021.1.2 of hoger gebruiken.Zie[Flowdata vernieuwen met incrementele vernieuwing](https://help.tableau.com/current/prep/nl-nl/prep_incremental_refresh.htm) voor meer informatie over het gebruik van incrementele vernieuwing.

Tableau Prep importeert de data door een extract te maken.Momenteel worden extracten alleen ondersteund voor Salesforce.Het laden van het eerste extract kan enige tijd duren, afhankelijk van de hoeveelheid opgenomen data.Terwijl de data worden geladen, ziet u een timer in de invoerstap.

Zie [Salesforce](https://help.tableau.com/current/pro/desktop/nl-nl/examples_salesforce.htm) in de Help bij Tableau Desktop en Webauthoring voor gedetailleerde informatie over de Salesforce-connector.

Verbinding maken met de Salesforce Data Cloud

Met de Salesforce Data Cloud-connector (uitgebracht in Tableau Cloud in oktober 2023) kunt u verbinding maken met data die Salesforce Data Cloud gebruiken.Zie [Tableau Cloud-webauthoring verbinden met Salesforce Data Cloud](https://help.tableau.com/current/online/nl-nl/config_oauth_sfdc_cdp_online.htm) voor meer informatie.

Gebruik de Salesforce Data Cloud-connector om verbinding te maken met Salesforce Data Cloud-data.De Salesforce Data Cloud-connector herkent dataruimten, presenteert duidelijkere objectlabels en wordt aangestuurd door versnelde query's.

1. Selecteer in het deelvenster Verbindingen Salesforce Data Cloud uit de lijst Serverconnector.
2. Klik in het dialoogvenster Salesforce Data Cloud op Aanmelden.
3. Meld u aan bij Salesforce met uw gebruikersnaam en wachtwoord.
4. Selecteer Toestaan.
5. Sluit het browservenster.
6. Selecteer in Tableau Prep een dataruimte om tabellen te bekijken.
7. Selecteer een tabel.

Verbinding maken met Google BigQuery-data

Tableau Prep Builder ondersteunt verbinding maken met data via Google BigQuery, net als Tableau Desktop.

U moet referenties configureren zodat Tableau Prep met Google BigQuery kan communiceren.Als u van plan bent om flows te publiceren naar Tableau Server of Tableau Cloud, moeten voor deze toepassingen ook OAuth-verbindingen worden geconfigureerd.

**Opmerking**: Tableau Prep ondersteunt momenteel geen aanpassing van Google BigQuery-kenmerken.

- [OAuth voor Google instellen](https://help.tableau.com/current/server/nl-nl/config_oauth_google.htm): OAuth-verbindingen configureren voor Tableau Server.
- [OAuth-verbindingen](https://help.tableau.com/current/online/nl-nl/protected_auth.htm): OAuth-verbindingen configureren voor Tableau Cloud.

#### SSL configureren om verbinding te maken met Google BigQuery (alleen MacOS)

Als u Tableau Prep Builder op Mac gebruikt en een proxy gebruikt om verbinding te maken met Big Query, moet u mogelijk de SSL-configuratie aanpassen om verbinding te maken met Google BigQuery

**Opmerking**: Windows-gebruikers hoeven geen extra stappen te ondernemen.

Voer de volgende stappen uit om SSL te configureren voor OAuth-verbindingen met Google BigQuery:

1. Exporteer het SSL-certificaat voor uw proxy naar een bestand, bijvoorbeeld proxy.cer.U kunt uw certificaat vinden in `Applications > Utilities > Keychain Access >System > Certificates (under Category)`.
2. Zoek de versie van Java die u gebruikt om Tableau Prep Builder uit te voeren.Bijvoorbeeld: `/Applications/Tableau Prep Builder 2020.4.app/Plugins/jre/lib/security/cacerts`
3. Open de terminalopdrachtprompt en voer de volgende opdracht uit voor uw versie van Tableau Prep Builder:
    
    **Opmerking**: de opdracht keytool moet worden uitgevoerd vanuit de map die de versie van Java bevat die u gebruikt om Tableau Prep Builder uit te voeren.Mogelijk moet u van directory veranderen voordat u deze opdracht kunt uitvoeren.Bijvoorbeeld `cd /Users/tableau_user/Desktop/SSL.cer -keystore Tableau Prep Builder 2020.1.1/Plugins/jre/bin`.Voer vervolgens de opdracht keytool uit.
    
    `keytool –import –trustcacerts –file /Users/tableau_user/Desktop/SSL.cer -keystore Tableau Prep Builder <version>/Plugins/jre/lib/security/cacerts -storepass changeit`
    
    **Voorbeeld**: `keytool –import –trustcacerts –file /Users/tableau_user/Desktop/SSL.cer -keystore Tableau Prep Builder 2020.4.1/Plugins/jre/lib/security/cacerts -storepass changeit`

Als de uitzondering FileNotFoundException (Toegang geweigerd) optreedt tijdens het uitvoeren van de opdracht voor de sleuteltool, moet u proberen om de opdracht met verhoogde machtigingen uit te voeren.Bijvoorbeeld `sudo keytool –import –trustcacerts –file /Users/tableau_user/Desktop/SSL.cer -keystore Tableau Prep Builder 2020.4.1/Plugins/jre/lib/security/cacerts -storepass changeit`.

#### Uw Google BigQuery-referenties instellen en beheren

De referenties die u gebruikt om verbinding te maken met Google BigQuery in uw invoerstap, moeten overeenkomen met de referenties die zijn ingesteld op het tabblad Instellingen op de pagina Mijn accountinstellingen voor Google BigQuery in Tableau Server of Tableau Cloud.

Als u bij het publiceren van uw flow andere referenties of geen referenties selecteert in uw instelling voor verificatie, mislukt de flow met een verificatiefout totdat u de verbinding voor de flow in Tableau Server of Tableau Cloud bewerkt.

Om uw referenties te bewerken, doet u het volgende:

1. Klik in Tableau Server of Tableau Cloud op het tabblad Verbindingen, in de Google BigQuery-verbinding, op Meer acties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png).
2. Selecteer Verbinding bewerken.
3. Selecteer de opgeslagen referenties die zijn ingesteld op het tabblad Instellingen op de pagina Mijn accountinstellingen.

#### Aanmelden met serviceaccountbestand (.json)

_Ondersteund in Tableau Prep Builder versie 2021.3.1 en later.Toegang tot serviceaccounts is niet beschikbaar bij het maken van flows op het web_.

1. Een serviceaccount toevoegen als opgeslagen referentie.Zie [Google OAuth wijzigen naar opgeslagen referenties](https://help.tableau.com/current/server/nl-nl/config_oauth_google.htm) voor meer informatie.
2. Meld u aan bij Google BigQuery met uw e-mailadres of telefoonnummer en selecteer vervolgens Volgende.
3. Selecteer in Verificatie Aanmelden met serviceaccountbestand (.json).
4. Voer het bestandspad in of gebruik de knop Bladeren om hiernaar te zoeken.
5. Klik op Aanmelden.
6. Voer uw wachtwoord in om verder te gaan.
7. Selecteer Accepteren om Tableau toegang te geven tot uw Google BigQuery-data.U wordt gevraagd de browser te sluiten.

#### Aanmelden met OAuth

_Ondersteund in Tableau Prep Builder versie 2020.2.1 en later en bij het maken van flows op het web vanaf Tableau Server en Tableau Cloud versie 2020.4._

1. Meld u aan bij Google BigQuery met uw e-mailadres of telefoonnummer en selecteer vervolgens Volgende.
2. Selecteer in Verificatie Aanmelden met OAuth.
3. Klik op Aanmelden.
4. Voer uw wachtwoord in om verder te gaan.
5. Selecteer Accepteren om Tableau toegang te geven tot uw Google BigQuery-data.U wordt gevraagd de browser te sluiten.

Zie de volgende onderwerpen voor meer informatie over het instellen en beheren van uw referenties:

[Uw accountinstellingen beheren](https://help.tableau.com/current/pro/desktop/nl-nl/useracct.htm) in de Help bij Tableau Desktop en Webauthoring.

[Een flow van Tableau Prep Builder publiceren](https://help.tableau.com/current/prep/nl-nl/prep_conductor_publish_flow.htm#Publish) voor informatie over het instellen van verificatie-opties bij het publiceren van een flow.

[Fouten bekijken en oplossen](https://help.tableau.com/current/server/nl-nl/prep_conductor_monitor_flow.htm#view-and-resolve-errors) voor informatie over het oplossen van verbindingsfouten in Tableau Server of Tableau Cloud.

Verbinding maken met Snowflake

_Ondersteund in Tableau Prep Builder en Tableau Cloud vanaf versie 2026.3.1._

In Tableau Prep kunt u verbinding maken met Snowflake-instanties in privénetwerken of met Snowflake-instanties die Private Link gebruiken.Wanneer u Prep-flows in Tableau Cloud uitvoert, worden query's veilig via uw Tableau Bridge-clientpool gerouteerd in plaats van via internet.

#### Vereisten

1. Zorg er onder Instellingen > Bridge voor dat de Tableau Bridge-client in Tableau Cloud is geconfigureerd voor het gebruik van een Bridge-clientpool (niet de standaardpool).
2. Voeg uw Snowflake-serveradres toe (bijvoorbeeld: privatelink.snowflakecomputing.com) aan de Toelatingslijst van privénetwerk voor uw benoemde Tableau Bridge-clientpool.

Zie [Pools configureren](https://help.tableau.com/current/online/nl-nl/to_enable_bridge_live_connections.htm) voor meer informatie.

#### Verbinding maken en publiceren

1. Meld u in Tableau Prep Builder aan bij Tableau Cloud (Server > Aanmelden).
2. Selecteer Snowflake in het deelvenster Verbindingen.Voer vervolgens uw serverreferenties in en selecteer uw database en schema.
3. Stel uw flow samen en selecteer in de uitvoerstap Uitvoergegevens opslaan in de optie Gepubliceerde databron.
4. Selecteer Server > Flow publiceren in het bovenste menu.
5. Selecteer in het dialoogvenster Flow publiceren onder de sectie Verbindingen de optie Bewerken.
6. Selecteer het selectievakje Directe verbinding, sluit uw referenties in en publiceer de flow.
7. Open de flow in Tableau Cloud en voer de flow vervolgens uit.

Verbinding maken met SAP HANA-data

_Ondersteund in Tableau Prep Builder versie 2019.2.1 en later en bij het maken van flows op het web vanaf Tableau Server en Tableau Cloud versie 2020.4._

Tableau Prep Builder, Tableau Server en Tableau Cloud ondersteunen net als Tableau Desktop het maken van een verbinding met data via SAP HANA. Maar er zijn een paar verschillen.

Maak verbinding met de database via dezelfde procedure die u in Tableau Desktop zou gebruiken.Zie [SAP HANA](https://help.tableau.com/current/pro/desktop/nl-nl/examples_saphana.htm) voor meer informatie.Nadat u verbinding hebt gemaakt en naar uw tabel hebt gezocht, sleept u de tabel naar het canvas om te beginnen met opbouwen van uw flow.

**Opmerking**: voor deze connector is Tableau Server versie 2019.2 en hoger vereist om de flow volgens een schema uit te voeren.Als u een eerdere serverversie gebruikt, kunt u de flowdata vernieuwen via de opdrachtregelinterface.Zie [Uitvoerbestanden van een flow vernieuwen vanaf de opdrachtregel](https://help.tableau.com/current/prep/nl-nl/prep_run_commandline.htm) voor meer informatie over het uitvoeren van flows via de opdrachtregel.Zie [Versiecompatibiliteit met Tableau Prep](https://help.tableau.com/current/prep/nl-nl/prep_conductor_compatibility.htm) voor meer informatie over compatibiliteit van versies.

- Als uw SAP HANA-database variabelen en parameters bevat, moet u deze data invoeren in de sectie Variabelen en parameters op het tabblad Instellingen in de invoerstap om deze waarden in te stellen.Voor oudere Tableau Prep-versies (2026.1 en eerder) navigeert u naar het tabblad Variabele en Parameters in de invoerstap.
- Het verbinden met SAP HANA-databronnen die variabele en parameterwaarden gebruiken, wordt alleen ondersteund voor livedatabronnen.Deze optie wordt niet ondersteund voor gepubliceerde SAP HANA-databronnen.
- Vanaf Tableau Cloud-versie 2026.2 kunt u via Tableau Bridge verbinding maken met SAP HANA-databronnen op locatie die variabelen en parameters bevatten.
- Vanaf Tableau Prep Builder-versie 2019.2.2 en op internet vanaf versie 2020.4.1 kunt u Initiële SQL gebruiken om query's uit te voeren op uw verbinding.Als u meerdere waarden voor een variabele hebt, kunt u de gewenste waarde selecteren uit een vervolgkeuzelijst.

**Variabelen en parameters invoeren**

1. Maak verbinding met uw SAP HANA-databron.
2. Selecteer in het deelvenster Invoer op het tabblad Instellingen de variabelen en operanden die u wilt gebruiken.
    
    ![SAP HANA-invoer voor parameters en variabelen](/tableau/current/nl-nl/prep/nl-nl/Img/prep_SAPHANA_262.png)
    
    In eerdere versies (2026.1 en eerder) selecteert u eerst het tabblad Variabelen en parameters en vervolgens de variabelen en operanden die u wilt gebruiken.
    
    ![Als u meerdere waarden voor een variabele hebt, kunt u de gewenste waarde selecteren uit een vervolgkeuzelijst.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_SAPHANA.png)
3. Selecteer uit een lijst met vooraf ingestelde waarden, voer aangepaste waarden in om uw database te doorzoeken en de waarden te retourneren die u nodig hebt, of voeg aanvullende variabelen toe.Klik op de plusknop ![Een knop met een plusteken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addicon.png) in de sectie Variabelen, selecteer een variabele en operand en voer vervolgens een aangepaste waarde in om variabelen toe te voegen.
    
    ![Voeg aanvullende waarden toe door op de plusknop te klikken in het gedeelte Variabelen, en selecteer vervolgens een variabele en operand, en voer vervolgens een aangepaste waarde in.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_SAPHANA2.png)

Verbinding maken met ruimtelijke bestanden en databases

_Ondersteund in Tableau Prep Builder versie 2020.4.1 en later en bij het maken van flows op het web vanaf Tableau Server en Tableau Cloud versie 2020.4._

In Tableau Prep Builder of bij het maken of bewerken van flows op het web kunt u verbinding maken met ruimtelijke bestanden en ruimtelijke databronnen.

**Opmerking**: het .shp-bestandstype wordt momenteel niet ondersteund op het web.Als u verbinding moet maken met dit bestandstype, doet u dat in Tableau Prep Builder. Vervolgens publiceert u de flow naar uw server.

Tableau Prep ondersteunt de volgende verbindingstypen:

- Indelingen van ruimtelijke bestanden
    - Tableau Prep Builder: Esri Shapefiles, Esri File Geodatabases, KML, TopoJSON, GeoJSON, extracten, MapInfo MID/MIF, TAB-bestanden en shapefiles in .zip-bestanden.
    - Tableau Server En Tableau Cloud: shapefiles in .zip-bestanden, KML, TopoJSON, GeoJSON, Esri File Geodatabases en extracten.
- Ruimtelijke databases (Amazon Redshift, Microsoft SQL Server, Oracle en PostgreSQL).

Vanaf versie 2026.1 kunt u berekende velden maken met behulp van ruimtelijke functies, en ruimtelijke data via een join samenvoegen in de stap 'Een join maken' via de operator Snijpunten.Zie [Ruimtelijke berekeningen en joins maken](https://help.tableau.com/current/prep/nl-nl/prep_spatial_calculations_and_joins.htm) voor meer informatie.

U kunt ruimtelijke tabellen ook combineren met niet-ruimtelijke tabellen via een standaardkoppeling en ruimtelijke data uitvoeren naar een extractbestand (.hyper).De visualisatie van ruimtelijke data in een kaartweergave in Tableau Prep wordt momenteel niet ondersteund.

#### Ondersteunde opschoonbewerkingen

Bij het werken met ruimtelijke bestandsdata worden sommige opschoonbewerkingen niet ondersteund.Alleen de volgende opschoonbewerkingen zijn beschikbaar in Tableau Prep wanneer u met ruimtelijke bestanddata werkt.

- Filters: alleen om null- of onbekende waarden te verwijderen
- Veldnaam wijzigen
- Dubbel veld
- Alleen veld behouden
- Veld verwijderen
- Berekend veld maken

#### Voordat u verbinding maakt

Voordat u verbinding maakt met ruimtelijke bestanden, moet u zorgen dat de volgende bestanden zich in dezelfde map bevinden:

- **Esri-shapefiles**: de map moet .shp-, .shx-, .dbf- en .prj-bestanden bevatten en ook .zip-bestanden van het Esri-shapefile-bestand.
- **Esri File Geodatabases**: de map moet het .gdb-bestand van de geodatabase bevatten of het .zip-bestand van het .gdb-bestand van de geodatabase.
- **KML-bestanden**: de map moet de volgende informatie bevatten: .kml-bestand.(Er zijn geen andere bestanden vereist.)
- **GeoJSON-bestanden**: de map moet de volgende informatie bevatten: het .geojson-bestand. (Er zijn geen andere bestanden vereist.)
- **TopoJSON-bestanden**: De map moet de volgende informatie bevatten: het .json- of het .topojson-bestand.(Er zijn geen andere bestanden vereist.)

#### Verbinding maken met ruimtelijke bestanden

1. Voer een van de volgende handelingen uit:
    
    - Open Tableau Prep Builder en klik op de knop Verbinding toevoegen![Een knop om een dataverbinding toe te voegen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addconnection.png).
    - Open Tableau Server of Tableau Cloud.Klik vanuit het menu Verkennen op Nieuw > Flow.
2. Selecteer uit de lijst met connectors Ruimtelijk bestand.
    
    Aan ruimtelijke velden wordt een ruimtelijk datatype toegewezen en dit kan niet worden gewijzigd.Als de velden afkomstig zijn uit een ruimtelijk bestand, wordt aan het veld de standaard veldnaam 'Geometrie' toegewezen.Als de velden afkomstig zijn uit een ruimtelijke database, worden de namen van de databasevelden weergegeven.Als Tableau het type data niet kan bepalen, wordt het veld weergegeven als 'Null'.
    
    ![Tableau Prep met ruimtelijke data.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_spatial.png)

Verbinding maken met ODBC

_Ondersteund in Tableau Prep Builder versie 2019.2.2 en later.Dit connectortype wordt nog niet ondersteund bij het maken van flows op het web._

Als u verbinding moet maken met databronnen die niet zijn opgenomen in het Verbindingen, kunt u verbinding maken met elke databron met de connector Andere databases (ODBC). Deze ondersteunt de SQL-standaard en implementeert de ODBC API.Verbinding maken met data via de connector Andere databases (ODBC) werkt op dezelfde manier als hoe u deze zou gebruiken in Tableau Desktop. Er zijn echter een paar verschillen:

- U kunt alleen verbinding maken via de optie DSN (databronnaam).
- Om uw flow in Tableau Server te publiceren en uit te voeren, moet de server worden geconfigureerd met een overeenkomende DSN.
    
    **Opmerking**: het uitvoeren van flows via de opdrachtregel die de connector Andere databases (ODBC) bevatten, wordt momenteel niet ondersteund.
- Er is één enkele verbindingservaring voor Windows en MacOS.Het vragen om verbindingskenmerken voor ODBC-stuurprogramma's (Windows) wordt niet ondersteund.
- Alleen stuurprogramma's van 64 bits worden door Tableau Prep Builder ondersteund.

#### Voordat u verbinding maakt

Om verbinding te maken met uw data via de connector Andere databases (ODBC), moet u het stuurprogramma van de database installeren en uw DSN (databronnaam) instellen en configureren.Om flows in Tableau Server te publiceren en uit te voeren, moet de server worden geconfigureerd met een overeenkomende DSN.

> [!IMPORTANT]
> 
> **Belangrijk**: Tableau Prep Builder ondersteunt alleen stuurprogramma's van 64 bits.Als u al een stuurprogramma van 32 bits hebt geïnstalleerd en geconfigureerd, moet u deze mogelijk verwijderen en vervolgens de versie van 64 bits installeren als het stuurprogramma niet toestaat dat beide versies tegelijkertijd worden geïnstalleerd.

1. Maak een DSN met de ODBC-databronbeheerder (64 bits) (Windows) of met een ODBC Manager-hulpprogramma (MacOS).
    
    Als u het hulpprogramma niet op uw Mac hebt geïnstalleerd, kunt u het (bijvoorbeeld) downloaden via ([www.odbcmanager.net](http://www.odbcmanager.net/) of het bestand odbc.ini handmatig bewerken.
2. Voeg in de ODBC-databronbeheerder (64 bits) (Windows) of het ODBC Manager-hulpprogramma (MacOS) een nieuwe databron toe en selecteer vervolgens het stuurprogramma voor de databron en klik dan op Voltooien.
    
    ![Lijst met stuurprogramma's voor het instellen van een nieuwe databron in Tableau Prep.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_odbc_driver_setup.png)
3. Voer in het dialoogvenster ODBC-stuurprogramma installeren de configuratiedata in, zoals de servernaam, poort, gebruikersnaam en het wachtwoord.Klik op Testen (als uw dialoogvenster deze optie biedt) om te controleren of uw verbinding correct is ingesteld. Sla uw configuratie vervolgens op.
    
    **Opmerking**: Tableau Prep Builder ondersteunt het vragen om verbindingskenmerken niet. U moet deze informatie dus instellen bij het configureren van de DNS.
    
    Dit voorbeeld toont het dialoogvenster voor configuratie voor een MySQL-connector.
    
    ![Configuratievenster voor de databron van MySWL Connector.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_odbc_driver_setup2.png)

#### Verbinding maken met andere databases (ODBC)

1. Open Tableau Prep Builder en klik op de knop Verbinding toevoegen![Een knop om een dataverbinding toe te voegen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addconnection.png).
2. Selecteer uit de lijst met connectors Andere databases (ODBC).
3. Selecteer in het dialoogvenster Andere databases (ODBC) een DSN uit de vervolgkeuzelijst en voer de gebruikersnaam en het wachtwoord in.Klik dan op Aanmelden.
    
    ![Het venster Andere databases aanmelden.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_ODBC_signin.png)
4. Selecteer uw database uit de vervolgkeuzelijst in het deelvenster Verbindingen.
    
    ![Tableau Prep-verbindingslijst met andere databases.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_ODBC_connection.png)

Maak verbinding met Microsoft Excel-data en schoon deze op met Data Interpreter

_Alleen ondersteund voor directe Microsoft Excel-verbindingen.Data Interpreter is momenteel niet beschikbaar voor Excel-bestanden die zijn opgeslagen op cloudstations._

**Opmerking**: Het uitvoeren van Tableau Prep Conductor voor het vernieuwen van Tableau Prep-flows die via Bridge verbinding maken met bestanden zonder opmaak wordt niet ondersteund.Om de Prep Conductor-flows te kunnen vernieuwen, verplaatst u het bestand zonder opmaak naar een locatie waartoe Tableau Cloud rechtstreeks toegang heeft (Google Drive, Box, Dropbox, enz.).

Wanneer u met Microsoft Excel-bestanden werkt, kunt u Data Interpreter gebruiken om subtabellen in uw data te detecteren en overbodige informatie te verwijderen. Zo kunt u uw data beter voorbereiden op analyse.Wanneer u Data Interpreter inschakelt, worden deze subtabellen gedetecteerd en weergegeven als nieuwe tabellen in het deel Tabellen van het deelvenster Verbindingen.U kunt ze vervolgens verslepen naar het deelvenster Flow.

Als u Data Interpreter uitschakelt, worden deze tabellen verwijderd uit het deelvenster Verbindingen.Als deze tabellen al in de flow worden gebruikt, resulteert dit vanwege ontbrekende data in flowfouten.

**Opmerking**: Data Interpreter detecteert momenteel alleen subtabellen in uw Excel-spreadsheets en biedt geen ondersteuning voor het opgeven van de beginrij voor tekstbestanden en spreadsheets.Bovendien worden tabellen die Data Interpreter heeft gedetecteerd, niet opgenomen in de zoekresultaten bij Met jokerteken verenigen.

Het onderstaande voorbeeld toont de resultaten van het gebruik van Data Interpreter op een Excel-spreadsheet in het deelvenster Verbindingen.Data Interpreter heeft twee extra subtabellen gedetecteerd.

<table><tbody><tr><th>Vóór Data Interpreter</th><th>Na Data Interpreter</th></tr><tr><td><img src="https://help.tableau.com/current/prep/nl-nl/Img/prep_DIbefore.png" alt="Het selectievakje Data Interpreter gebruiken in het deelvenster Verbindingen in Tableau Prep."></td><td><img src="https://help.tableau.com/current/prep/nl-nl/Img/prep_DIafter.png" alt="De resultaten van Data Interpreter worden weergegeven in het gedeelte Tabellen van het deelvenster Verbindingen in Tableau Prep, met een lijst van de gevonden subtabellen."></td></tr></tbody></table>

Om Data Interpreter te gebruiken, voert u de volgende stappen uit:

1. Selecteer Verbinding maken met data en dan Microsoft Excel.
2. Selecteer uw bestand en klik op Openen.
3. Vink het selectievakje Data Interpreter gebruiken aan.
4. Sleep de nieuwe tabel naar het deelvenster **Flow** om deze in uw flow op te nemen.Om de oude tabel te verwijderen, klikt u met de rechtermuisknop op de invoerstap voor de oude tabel en selecteert u Verwijderen.

## Verbinding maken met aangepaste connectors

Wanneer Tableau Prep geen ingebouwde connector voor uw ODBC- en JDBC-data biedt, kunt u een aangepaste connector gebruiken.U kunt:

- Een door een partner gemaakte connector gebruiken.Zie [Door partners gebouwde connectors gebruiken](#partner_connect) voor meer informatie over connectors in de exchange.
- Een aangepaste connector gebruiken die is gemaakt met de Tableau Connector-SDK.De Connector-SDK biedt hulpmiddelen om een aangepaste connector te bouwen voor op ODBC of JDBC gebaseerde data.Zie [Connectors gebouwd met de Tableau-connector-SDK](https://help.tableau.com/current/pro/desktop/nl-nl/examples_connector_sdk.htm) in de Help bij Tableau Desktop voor meer informatie.

Aangepaste connectors voor op ODBC en JDBC gebaseerde data worden ondersteund in Tableau Prep Builder versie 2020.4.1 en later.

Zie [Uw connector uitvoeren](https://tableau.github.io/nl-nl/connector-plugin-sdk/docs/run-taco) voor meer informatie voor connectorontwikkelaars.

Voor sommige aangepaste connectors is de installatie van een extra stuurprogramma vereist.Als u tijdens het verbindingsproces hierom wordt gevraagd, volgt u de aanwijzingen om het vereiste stuurprogramma te downloaden en te installeren.Aangepaste connectors kunnen momenteel niet worden gebruikt met Tableau Cloud.

#### Door partners gebouwde connectors gebruiken

In het deelvenster Verbinding maken zijn connectors beschikbaar die door partners zijn gemaakt en andere aangepaste connectors.Deze connectors staan vermeld onder Extra verbindingen en zijn ook beschikbaar op de pagina [Tableau Exchange-connectors](https://extensiongallery.tableau.com/nl-nl/connectors).

1. Klik op Verbindingen in het linkerdeelvenster.
2. Ga naar het gedeelte Extra connectors van het deelvenster Verbinding maken en klik op de connector die u wilt gebruiken.
3. Klik op Installeren en Tableau opnieuw opstarten.
    
    Na installatie wordt de connector weergegeven in het gedeelte **Naar een server** van het deelvenster Verbinding maken.

**Opmerking**: Als u een waarschuwing krijgt dat de connectors niet kunnen worden geladen, installeert u het benodigde .taco-bestand vanaf de pagina [Tableau Exchange-connectors](https://extensiongallery.tableau.com/nl-nl/connectors).Als u wordt gevraagd om de stuurprogramma's te installeren, ga dan naar [Tableau Exchange](https://extensiongallery.tableau.com/nl-nl/connectors) voor instructies en locaties voor het downloaden van stuurprogramma's.

## Verbinding maken met gepubliceerde databronnen

Gepubliceerde databronnen zijn bronnen die u met anderen kunt delen.Wanneer u een databron beschikbaar wilt maken voor andere gebruikers, kunt u deze vanaf Tableau Prep Builder (versie 2019.3.1 en later) publiceren naar Tableau Server of Tableau Cloud, of als uitvoer van uw flow.

U kunt een gepubliceerde databron gebruiken als invoerdatabron voor uw flow, ongeacht of u in Tableau Prep Builder of op het web werkt.

**Opmerking**: wanneer u een flow publiceert die een gepubliceerde databron als invoer bevat, wordt de uitgever toegewezen als de standaard floweigenaar.Wanneer de flow wordt uitgevoerd, gebruikt deze de floweigenaar voor de account Uitvoeren als.Zie [’Uitvoeren als service'-account](https://help.tableau.com/current/server/nl-nl/runas.htm) voor meer informatie over de account Uitvoeren als.Alleen de site- of serverbeheerder kan de eigenaar van de flow wijzigen in Tableau Server of Tableau Cloud en alleen voor zichzelf.

Tableau Prep Builder ondersteunt:

- Gepubliceerde databronnen met gebruikersfilters of functies vanaf Tableau Prep Builder versie 2021.1.3.
- Verbindingen met één server en site.Aanmelden op een andere server of op dezelfde server en een andere site wordt niet ondersteund.U moet dezelfde server- of siteverbinding gebruiken om het volgende te doen:
    
    - Verbinding maken met de gepubliceerde databron.
    - De uitvoer van de flow publiceren naar Tableau Server of Tableau Cloud.
    - De flow plannen voor uitvoeren op Tableau Server of Tableau Cloud.
    
    Als uw flow gepubliceerde databronnen gebruikt en u zich afmeldt bij de server, wordt de flowverbinding verbroken.De flow bevindt zich in een foutstatus en u kunt de data uit de gepubliceerde databron niet zien in het deelvenster Profiel of het dataraster.

**Opmerking:** Tableau Prep Builder ondersteunt geen gepubliceerde databronnen met multidimensionale (kubus-)data, verbindingen met meerdere servers of gepubliceerde databronnen met gerelateerde tabellen.

Tableau Server en Tableau Cloud ondersteunen:

- Gepubliceerde databronnen met gebruikersfilters of functies die beginnen in Tableau Server en Tableau Cloud versie 2021.2.
- Een flow op het web maken of bewerken met een gepubliceerde databron (Tableau Server of Tableau Cloud versie 2020.4 en later)
- Verbinding maken met gepubliceerde databronnen (Tableau Server en Tableau Cloud versie 2019.3 en later)
    
    **Opmerking:** eerdere versies van Tableau Server ondersteunen mogelijk niet alle functies van de gepubliceerde databron.

#### Over referenties en machtigingen:

- U moet de rol Explorer of hoger hebben op de serversite waar u bent aangemeld om verbinding te kunnen maken met gepubliceerde databronnen.Alleen Creators kunnen flows op het web maken of bewerken.Zie [Siterollen van gebruiker instellen](https://help.tableau.com/current/server/nl-nl/users_site_roles.htm) in de Help bij Tableau Server voor meer informatie over siterollen.
- In Tableau Prep Builder wordt toegang tot de databron geautoriseerd op basis van de identiteit van de gebruiker die is aangemeld op de server.U ziet alleen de data waartoe u toegang heeft.
- Bij webauthoring in Prep (Tableau Server en Tableau Cloud) wordt de toegang tot de databron ook geautoriseerd op basis van de identiteit van de gebruiker die is aangemeld bij de server.U ziet alleen de data waartoe u toegang heeft.
    
    Wanneer u de flow handmatig of volgens een schema uitvoert, wordt de toegang tot de databron echter geautoriseerd op basis van de identiteit van de floweigenaar.De laatste gebruiker die een flow publiceert, wordt de nieuwe floweigenaar.
- Site- en serverbeheerders kunnen de floweigenaar wijzigen, maar alleen in zichzelf.
- Om verbinding te kunnen maken met de gepubliceerde databron, moeten de referenties worden ingesloten.
    
    **Tip:** als er geen referenties voor de databron zijn ingesloten, werkt u de databron bij met de ingesloten referenties.

### Gepubliceerde databronnen gebruiken in uw flow

Volg de instructies voor uw Tableau Prep-versie om verbinding te maken met een gepubliceerde databron en deze in uw flow te gebruiken:

Tableau Prep Builder versie 2020.2.2 en later en op het web

Vanuit het deelvenster Verbinding kunt u rechtstreeks verbinding maken met gepubliceerde databronnen en meer die zijn opgeslagen in Tableau Server of Tableau Cloud.Als u de [Databeheer](https://www.tableau.com/nl-nl/products/add-ons/data-management) met Tableau Catalog hebt ingeschakeld, kunt u ook zoeken naar databases en tabellen en hier verbinding mee maken. Ook kunt u metadata over de databronnen bekijken of filteren, zoals beschrijvingen, datakwaliteitswaarschuwingen en certificeringen.

Zie 'Over Tableau Catalog' in de Help van [Tableau Server](https://help.tableau.com/current/server/nl-nl/dm_catalog_overview.htm) of [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/dm_catalog_overview.htm) voor meer informatie over Tableau Catalog.

1. Open Tableau Prep Builder en klik op de knop Verbinding toevoegen![Een knop om een dataverbinding toe te voegen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addconnection.png).
    
    Ga in webauthoring naar de Startpagina en klik op Maken > Flow, of ga naar de pagina Verkennen en klik op Nieuw > Flow.Klik vervolgens op Verbinding maken met data.
2. Selecteer in het deelvenster Verbinding maken, onder Zoeken naar data, Tableau Server.
    
    ![Tableau Prep-verbinding met Tableau Server.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_SearchDataCatalog.png)
3. Meld u aan om verbinding te maken met uw server of site.
    
    Bij webauthoring wordt een dialoogvenster Zoeken naar data geopend voor de server waarop u bent aangemeld.Vanaf versie 2025.3 kunt u ook de verificatiemethode voor de server selecteren (geïntegreerde browser of standaardbrowser).Zie [Een flow publiceren op Tableau Server of Tableau Cloud](https://help.tableau.com/current/prep/nl-nl/prep_conductor_publish_flow.htm#before-you-publish) voor meer informatie.
4. Zoek in het dialoogvenster Zoeken naar data in een lijst met beschikbare gepubliceerde databronnen.Gebruik de optie Filteren om te filteren op verbindingstype en gecertificeerde databronnen.
5. Selecteer de databron die u wilt gebruiken en klik vervolgens op Verbinding maken.
    
    Als u geen toestemming hebt om verbinding te maken met een databron, worden de rij en de knop Verbinding maken grijs.
    
    **Opmerking**: de vervolgkeuzelijst Inhoudstype wordt niet weergegeven als Databeheer met Tableau Catalog niet is ingeschakeld.In de lijst worden alleen gepubliceerde databronnen weergegeven.
    
    ![Het deelvenster Zoeken naar data met het inhoudstype Databronnen geselecteerd.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_SearchDataCatalog2.png)
6. De databron wordt toegevoegd aan het deelvenster FlowIn het deelvenster Verbindingen kunt u extra databronnen selecteren of de zoekoptie gebruiken om uw databron te vinden en deze naar het deelvenster Flow te slepen om uw flow te bouwen.Op het tabblad Tableau Server worden in het deelvenster Invoer details over de gepubliceerde databron weergegeven.
    
    ![Een Tableau Prep-flow met een lijst met doorzoekbare databronnen in het deelvenster Verbindingen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_dai_metadata.png)
7. (Optioneel) Als u Databeheer met Tableau Catalog heeft ingeschakeld, gebruikt u het vervolgkeuzemenu Inhoudstype om te zoeken naar databases en tabellen.
    
    ![Het deelvenster Zoeken naar data met het inhoudstype Databronnen geselecteerd.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_SearchDataCatalog3.png)
    
    Met de filteroptie in de rechterbovenhoek kunt u uw resultaten filteren op verbindingstype, datakwaliteitswaarschuwingen en certificeringen.
    
    ![Een zoekbalk met filters voor verbindingstype, meldingen over de datakwaliteit en certificering.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_connectto_filter.png)

Tableau Prep Builder-versie 2020.2.1 en eerder

1. Open Tableau Prep Builder en klik op de knop Verbinding toevoegen![Een knop om een dataverbinding toe te voegen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addconnection.png).
2. Selecteer uit de lijst met connectors Tableau Server.
    
    ![In het deelvenster Tableau Prep Connect ziet u de Tableau Server-verbinding gemarkeerd.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_connect_dai.png)
3. Meld u aan om verbinding te maken met uw server of site.
4. Selecteer uw databron of gebruik de zoekoptie om uw databron te vinden en sleep deze naar het deelvenster Flow om uw flow te starten.Op het tabblad Tableau Server worden in het deelvenster Invoer details over de gepubliceerde databron weergegeven.
    
    ![Een Tableau Prep-flow met een lijst met doorzoekbare databronnen in het deelvenster Verbindingen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_dai_metadata.png)

## Verbinding maken met virtuele verbindingen

_Ondersteund in Tableau Prep Builder-versie 2021.4.1 en hoger, en in Tableau Server- en Tableau Cloud-versie 2021.4 en hoger.Databeheer is vereist om deze functie te gebruiken._

U kunt verbinding maken met data via virtuele verbindingen voor uw flows.Virtuele verbindingen zijn bronnen die kunnen worden gedeeld en een centraal toegangspunt tot data bieden.

#### Overwegingen bij verbinden met virtuele verbindingen:

- Databasereferenties zijn in de virtuele verbinding ingesloten.U hoeft zich alleen maar aan te melden bij uw server voor toegang tot de tabellen in de virtuele verbinding.
- Databeleid dat beveiliging op rijniveau toepast, kan in de virtuele verbinding worden opgenomen.Wanneer u met uw flows werkt en deze uitvoert, worden alleen de tabellen, velden en waarden weergegeven waartoe u toegang hebt.
- Beveiliging op rijniveau in virtuele verbindingen is niet van toepassing op de uitvoer van flows.Alle gebruikers met toegang tot de flowuitvoer zien dezelfde data.
- Aangepaste en initiële SQL worden niet ondersteund.
- Parameters worden niet ondersteund.Zie [Parameters in flows maken en gebruiken](https://help.tableau.com/current/prep/nl-nl/prep_parameters.htm) voor meer informatie over het gebruik van parameters in uw flow.

Zie de Help bij [Tableau Server](https://help.tableau.com/current/server/nl-nl/dm_vconn_overview.htm) of [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/dm_vconn_overview.htm) voor meer informatie over virtuele verbindingen en databeleid.

1. Open Tableau Prep Builder en klik op de knop Verbinding toevoegen![Een knop om een dataverbinding toe te voegen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addconnection.png).
    
    Ga in webauthoring naar de Startpagina en klik op Maken > Flow, of ga naar de pagina Verkennen en klik op Nieuw > Flow.Klik vervolgens op Verbinding maken met data.
2. Selecteer in het deelvenster Verbinding maken, onder Zoeken naar data, Tableau Server.
    
    ![Tableau Prep-verbinding met Tableau Server.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_SearchDataCatalog.png)
3. Meld u aan om verbinding te maken met uw server of site.
    
    Bij webauthoring wordt een dialoogvenster Zoeken naar data geopend voor de server waarop u bent aangemeld.
4. Klik op Type Alles.
    
    ![](/tableau/current/nl-nl/prep/nl-nl/Img/prep_search_vconn.png)
5. Selecteer Virtuele verbindingen.
    
    ![](/tableau/current/nl-nl/prep/nl-nl/Img/prep_select_vconn.png)
6. Selecteer de databron die u wilt gebruiken en klik vervolgens op Verbinding maken.
7. De databron wordt toegevoegd aan het deelvenster FlowIn het deelvenster Verbindingen kunt u een selectie maken uit de lijst met tabellen die zijn opgenomen in de virtuele verbinding en deze naar het deelvenster Flow slepen om uw flow te starten.
    
    ![Tableau Prep-tabellen en datavoorbeeld.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_virtual_connections3.png)

**Opmerking**: als u bewerkinge voor Naam wijzigen ziet in het deelvenster Wijzigingen wanneer u verbinding maakt met een virtuele verbinding, verwijder deze dan niet.Tableau Prep genereert deze bewerkingen automatisch, zodat ze worden gekoppeld aan de gebruiksvriendelijke naam van het veld en zodat deze naam wordt weergegeven.

## Verbinding maken met Tableau-data-extracten

U kunt een data-extract gebruiken als invoer voor uw dataflow.Extracten zijn opgeslagen subsets van data die u kunt maken door filters te gebruiken en andere limieten te configureren.Uittreksels worden opgeslagen als .hyper-bestanden.

Zie [Uw werk opslaan en delen](https://help.tableau.com/current/prep/nl-nl/prep_save_share.htm) voor meer informatie over het gebruik van extracten met Tableau Prep Builder.

## Verbinding maken met data via Tableau Catalog

Als u de [Databeheer](https://www.tableau.com/nl-nl/products/add-ons/data-management) hebt met Tableau Catalog ingeschakeld, kunt u ook zoeken naar en verbinding maken met databases en tabellen die zijn opgeslagen in Tableau Server of Tableau Cloud.

Zie ’Over Tableau Catalog’ in de Help bij [Tableau Server](https://help.tableau.com/current/server/nl-nl/dm_catalog_overview.htm) of [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/dm_catalog_overview.htm) voor meer informatie over Tableau Catalog.

## Andere verbindingsopties

Wanneer u verbinding maakt, ziet u mogelijk ook de volgende opties, afhankelijk van de verbinding die u kiest.

### Aangepaste SQL gebruiken om verbinding te maken met data

Als u precies weet welke informatie u uit een database nodig hebt en weet hoe u SQL-query's schrijft, kunt u aangepaste SQL-query's gebruiken om verbinding te maken met data, net zoals u dat in Tableau Desktop kunt doen.U kunt een aangepaste SQL onder andere gebruiken om uw data in tabellen te verenigen, velden te herschikken om joins op basis van meerdere databases uit te voeren, uw data te herstructureren of de omvang ervan te verkleinen voor analyse.

1. Maak verbinding met uw databron en selecteer een database in het veld Database in het deelvenster Verbindingen.
2. Klik op de link Aangepaste SQL om het tabblad Aangepaste SQL te openen.
    
    ![Het tabblad Aangepaste SQL in een invoerstap van de Tableau Prep-flow, waar u een SQL-query kunt invoeren om verbinding te maken met data.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_custom_sql.png)
3. Typ of plak de query in het tekstvak en klik vervolgens op Uitvoeren om de query uit te voeren.
    
    ![Het aangepaste SQL-tabblad in een invoerstap van een Tableau Prep-flow met een voorbeeld van een SQL-query.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_custom_SQL2.png)
4. Voeg een opschoningsstap stap toe in het deelvenster Flow, zodat u ziet dat alleen relevante velden uit de aangepaste SQL-query aan uw flow worden toegevoegd.

### Initiële SQL gebruiken voor query’s voor uw verbindingen

_Ondersteund in Tableau Prep Builder versie 2019.2.2 en later en bij het maken van flows op het web vanaf versie 2020.4.1_

U kunt een initiële SQL-opdracht opgeven die wordt uitgevoerd wanneer verbinding wordt gemaakt met een database die deze opdracht ondersteunt.Wanneer u bijvoorbeeld verbinding maakt met Amazon Redshift, kunt u een SQL-instructie invoeren om een filter toe te passen bij het verbinden met de database. Dit werkt op dezelfde manier als waarop u filters toevoegt in de invoerstap.De SQL-opdracht wordt toegepast voordat steekproeven worden uitgevoerd voor data en in Tableau Prep worden geladen.

Vanaf Tableau Prep Builder (versie 2020.1.3) en op het web kunt u ook parameters opnemen om de toepassingsnaam, versie en flownaam door te geven. Dan worden trackingdata opgenomen wanneer u een query uitvoert op uw databron.

### Initiële SQL uitvoeren

Om uw data te vernieuwen en de Initiële SQL-opdracht uit te voeren, voert u een van de volgende handelingen uit:

- Wijzig de initiële SQL-opdracht en vernieuw de invoerstap door de verbinding opnieuw tot stand te brengen.
- Voer de flow uit.De opdracht Initiële SQL wordt uitgevoerd voordat alle data zijn verwerkt.
- De flow uitvoeren in Tableau Server of Tableau Cloud.De initiële SQL wordt elke keer uitgevoerd dat de flow wordt uitgevoerd als onderdeel van de ervaring met het laden van data

**Opmerking**: [Databeheer](https://www.tableau.com/nl-nl/products/add-ons/data-management) is vereist om uw flow volgens een schema uit te voeren in Tableau Server of Tableau Cloud.Zie [Over Databeheer](https://help.tableau.com/current/server/nl-nl/dm_overview.htm)voor meer informatie over de Databeheer.

![Een formulier voor verbinding met Amazon Redshift.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_initialSQL.png)

1. Selecteer in het deelvenster Verbindingen een connector in de lijst die Initiële SQL ondersteunt.
2. Klik op de link Initiële SQL weergeven om het dialoogvenster uit te vouwen en uw SQL-instructies in te voeren.

### Parameters opnemen in een instructie voor initiële SQL

_Wordt ondersteund in Tableau Prep Builder versie 2020.1.3 en later en bij het maken van flows op het web vanaf versie 2020.4.1._

U kunt de volgende parameters doorgeven aan uw databron om extra details toe te voegen over uw Tableau Prep-toepassing, -versie en -flownaam.De parameters TableauServerUser en TableauServerUserFull worden momenteel niet ondersteund.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><th>Parameter</th><th>Beschrijving</th><th>Geretourneerde waarde</th></tr><tr><td>TableauApp</td><td>De toepassing die wordt gebruikt om toegang te krijgen tot uw databron.</td><td><p>Prep Builder</p><p>Prep Conductor</p></td></tr><tr><td>TableauVersion</td><td>Het versienummer van de toepassing.</td><td><p><span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span>: retourneert de exacte versie.Bijvoorbeeld 2020.4.1.</p><p>Tableau Prep Conductor: Retourneert de versie van de hoofdserver waarop Tableau Prep Conductor is ingeschakeld.Bijvoorbeeld 2020.4</p></td></tr><tr><td>FlowName</td><td>De naam van het .tfl-bestand in <span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span></td><td>Voorbeeld: Entertainment Data_Cleaned</td></tr></tbody></table>

## Andere artikelen in deze sectie