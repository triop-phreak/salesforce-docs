---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 753a706873d25b64bea06f3a289c02483ee875ad94c83aa4f324bdb224d9cb80
title: Connectiviteit met Bridge
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/to_sync_local_data.md
canonical_url: https://help.tableau.com/current/online/nl-nl/to_sync_local_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7a41b50d2ca655da0ac5026a009fea7885a4d3396818a4af558da74a0821d41d
description: Understand Tableau Bridge connectivity with private network data.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Connectiviteit met Bridge

Wanneer databronnen of virtuele verbindingen verbinding maken met data in een privénetwerk dat Tableau Cloud niet rechtstreeks kan bereiken, wordt Tableau Bridge gebruikt om de connectiviteit mogelijk te maken.

## Verbindingstypen

Tableau Bridge ondersteunt data op locatie of data in een virtuele cloud die zich achter de firewall bevindt. De data kunnen bestaan uit csv-bestanden in uw privénetwerk of data die zijn opgeslagen in een datawarehouse.

Voor clouddata die Tableau Cloud rechtstreeks kan bereiken, is het vrijwel altijd beter om vernieuwingsschema's rechtstreeks via Tableau Cloud in te stellen. U kunt bijvoorbeeld verbinding maken met een MySQL-database die op een cloudplatform wordt gehost. In een dergelijk scenario kunt u met Tableau Cloud een vernieuwingsschema instellen voor extracten die rechtstreeks verbinding maken met dit type data.

**Extractvernieuwingen**

Wanneer databronnen of virtuele verbindingen extracten gebruiken om verbinding te maken met data in een privénetwerk, kan Bridge worden gebruikt om geplande vernieuwingen van die extracten uit te voeren. Vernieuwingen kunnen in de meeste gevallen door de eigenaar van de inhoud worden gepland als onderdeel van het publicatieproces. Voor de vereisten voor het vernieuwen van extracten raadpleegt u [Aanvullende vereisten voor extractieverbindingen](https://help.tableau.com/current/online/nl-nl/to_bridge_client.htm#conn_extract).

**Liveverbindingen**

Bridge ondersteunt databronnen of virtuele verbindingen met liveverbindingen naar privénetwerkdata via de functie voor livequery's. Als de eigenaar van de inhoud een databron of virtuele verbinding publiceert die gebruikmaakt van een liveverbinding met data waarvan Tableau Cloud detecteert dat deze niet rechtstreeks bereikbaar zijn, worden automatisch live query's gebruikt. Voor livequeryvereisten raadpleegt u [Aanvullende vereisten voor liveverbindingen](https://help.tableau.com/current/online/nl-nl/to_bridge_client.htm#conn_live).

- Bridge ondersteunt voor sommige clouddatabronnen geen liveverbindingen. Dit betreft Google Cloud SQL, OData en Progress OpenEdge. Gebruik extractverbindingen om data actueel te houden.
- Bridge ondersteunt geen liveverbindingen voor sommige privécloudgebaseerde databronnen. Voorbeelden hiervan zijn Google Drive, Box, OneDrive, Dropbox en Azure Data Lake Storage Gen2. Gebruik extractverbindingen om data actueel te houden.
- Liveverbindingen met bestandsgebaseerde data zoals CSV, tekst, Excel en statistieken (.sas7bdat) worden niet ondersteund.

**Virtuele verbindingen**

Bridge ondersteunt virtuele verbindingen voor een deelbaar, centraal toegangspunt tot data.

- Snowflake wordt niet ondersteund voor gebruik met virtuele verbindingen.
- OAuth voor virtuele verbindingen wordt niet ondersteund bij gebruik met Tableau Bridge.

**Bestandsdata**

De nieuwste versie van Windows-client en Bridge voor Linux voor containers ondersteunt het extraheren van bestandsdata van onder andere csv-bestanden, Excel-bestanden, tekstbestanden, statistiekbestanden (.sas7bdat), PDF-bestanden en ruimtelijke bestanden.

- Extractvernieuwingen voor gepubliceerde databronbestanden worden ondersteund. Wij raden u aan de UNC-indeling te gebruiken voor bestandsdataverbindingen. Als u verbinding maakt met een lokaal bestandspad, moet u de standaardpool gebruiken.
- Extractvernieuwingen voor ingesloten databronbestanden worden ondersteund. U moet een geconfigureerde pool voor ingesloten databronnen gebruiken en voor het bestandspad moet de UNC-indeling worden gehanteerd.
- Extractvernieuwingen en live query's van Hyper-bestanden op een bestandsshare worden niet ondersteund.
- Extractvernieuwingen zijn niet mogelijk voor databronnen die verbinding maken met bestanden zonder opmaak wanneer de werkmap rechtstreeks via een browser wordt geüpload.
- Liveverbindingen met op bestanden gebaseerde data worden niet ondersteund.
- Het vernieuwen van bestandsdata zonder opmaak met behulp van Bridge wordt niet ondersteund voor Prep Conductor-flows. Om de Prep Conductor-flows te kunnen vernieuwen, verplaatst u het bestand zonder opmaak naar een locatie waartoe Tableau Cloud rechtstreeks toegang heeft (Google Drive, Box, Dropbox, enz.).

**Verbindingen met kubusgebaseerde data**

Kubusgebaseerde data worden niet ondersteund.

**Ingesloten databronnen**

Tableau Bridge ondersteunt databronnen die in werkmappen zijn ingesloten.

- Liveverbindingen voor bestandsdata zoals CSV, tekst, Excel of statistische data (.sas7bdat) worden niet ondersteund.
- De standaardpool ondersteunt geen ingesloten databronnen. U moet een pool gebruiken die is geconfigureerd. Zie [De Bridge-clientpool configureren](https://help.tableau.com/current/online/nl-nl/to_enable_bridge_live_connections.htm) voor meer informatie.

**Gepubliceerde databronnen**

Geplande extracten van gepubliceerde databronnen ondersteunen meerdere pools niet.

**Tableau Prep Builder**

Privénetwerkverbindingen voor Tableau Prep via Tableau Bridge worden ondersteund met ingang van versie 2025.1. De Tableau Bridge-client moet worden geconfigureerd om een Bridge-clientpool te gebruiken (niet de standaardpool). Zie [De Bridge-clientpool configureren](https://help.tableau.com/current/online/nl-nl/to_enable_bridge_live_connections.htm) voor meer informatie.

U kunt een Tableau Bridge-client gebruiken om verbinding te maken met uw data in Tableau Cloud en deze te vernieuwen. Zie 'Databases' in het Tableau Cloud-gedeelte van [Een flow publiceren vanuit Tableau Prep Builder](https://help.tableau.com/current/prep/nl-nl/prep_conductor_publish_flow.htm#publish-a-flow-from-tableau-prep-builder) voor meer informatie.

Vanaf versie 2026.2 kunt u bij het maken van Tableau Prep-flows op Tableau Cloud verbinding maken met on-premises SAP HANA-databronnen die variabelen en parameters bevatten via Tableau Bridge. Zie Verbinding maken met SAP HANA-data in [Verbinding maken met data](https://help.tableau.com/current/prep/nl-nl/prep_connect.htm#connect-via-builtin-connectors-for-popular-data-types) voor meer informatie.

Bridge ondersteunt het volgende niet:

- Het uitvoeren van Tableau Prep Conductor voor het vernieuwen van Tableau Prep-flows die verbinding maken met bestanden zonder opmaak.
    
    Om de Prep Conductor-flows te kunnen vernieuwen, verplaatst u het bestand zonder opmaak naar een locatie waartoe Tableau Cloud rechtstreeks toegang heeft (Google Drive, Box, Dropbox, enz.).
- [Uitvoerdata naar externe databases schrijven](https://help.tableau.com/current/prep/nl-nl/prep_save_share.htm#write_to_DB) met gebruik van Bridge voor Prep Conductor-flows.

**Functies voor gebruikerskenmerken**

[Functies voor gebruikerskenmerken](https://help.tableau.com/current/api/embedding_api/nl-nl/docs/embedding_api_user_attributes.html) worden niet ondersteund in Tableau Bridge-workflows.

## Connectors en datatypen

Bridge ondersteunt een combinatie van connectors die worden ondersteund door [Tableau Desktop](https://help.tableau.com/current/pro/desktop/nl-nl/exampleconnections_overview.htm) en [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/to_connect_live_sql.htm#connectors). Hieronder vindt u een overzicht van niet-ondersteunde connectors en beperkingen voor connectors en datatypen.

**Externe bestanden opnemen**

Het opnemen van externe bestanden wordt niet ondersteund. Zie [Verbinding maken met bestanden zonder opmaak en op bestanden gebaseerde extracten](#remote-share) hieronder.

**Privéclouddata**

In de meeste gevallen detecteert Tableau Cloud de Bridge-client automatisch. In sommige gevallen moet u de verbinding handmatig configureren om te zorgen dat Bridge wordt gebruikt. Zie [Verbinding maken met privéclouddata](https://help.tableau.com/current/online/nl-nl/to_bridge_vpc.htm) voor meer informatie.

**Niet-ondersteunde connectors**

- Connectors die door derden zijn gebouwd en niet op Tableau Exchange staan, worden niet ondersteund.
- Sommige Exchange-connectors worden niet ondersteund. Zie het onderstaande gedeelte.
- AWS S3
- Microsoft Analysis Services.
- Microsoft PowerPivot.
- Oracle Essbase.
- SAP NetWeaver Business Warehouse.

**Exchange-connectors**

Tableau Bridge kan worden gebruikt om data op te vragen met behulp van de geselecteerde connectors die beschikbaar zijn op de pagina met [Tableau Exchange-connectors](https://exchange.tableau.com/connectors). De volgende Exchange-connectors worden ondersteund:

- Actian JDBC
- Actian ODBC
- Altinity Connector for ClickHouse
- AtScale
- Clickhouse
- Couchbase Analytics
- Data Virtuality JDBC
- dbt Semantic Layer
- Denodo JDBC
- Dr.Sum JDBC
- Exasol JDBC
- Firebolt
- Guidanz BI Connector
- Incorta
- Jethro ODBC
- Looker
- MongoDB SQL Interface
- MotherDuck/DuckDB
- Oracle NetSuite
- Palantir Foundry
- REST API Connector
- Salesforce Commerce Cloud Intelligence
- Salesforce Marketing Cloud
- SAP SuccessFactors
- ServiceNow
- SharePoint-lijsten (JDBC)
- SingleStoreDB JDBC
- StarRocks
- Starburst
- Stratio Crossdata

Actian JDBC, Altinity Connector for ClickHouse, Guidanz BI Connector, Couchbase Analytics, Stratio Crossdata, Data Virtuality JDBC, Jethro ODBC, Oracle NetSuite, SAP SuccessFactors, ServiceNow en SingleStoreDB JDBC.

Als u Exchange-connectors met Tableau Bridge wilt gebruiken, moet u deze stappen voor elke Exchange-connector volgen en elke Bridge-client in de pool die toegang heeft tot de doeldatabron.

1. Download het .taco-bestand van de pagina met [Tableau Exchange-connectors](https://exchange.tableau.com/connectors).
2. Voeg het .taco-bestand toe aan de Tableau-directory waarin de connectors zijn opgeslagen:
    
    - In Windows: `C:\Users[Windows User]\Documents\My Tableau Bridge Repository\Connectors`
    - In Linux: `/root/Documents/My_Tableau_Bridge_Repository/Connectors`
    - Voor Data Connect voert u de volgende opdracht uit om de Connector-directory in uw basisimage te maken: `mkdir -p /home/tableau/Documents/My_Tableau_Bridge_Repository/Connectors`
3. Volg de instructies op de Tableau Exchange voor uw connector om het vereiste stuurprogramma te downloaden.
4. Installeer het stuurprogramma op de Bridge-client.
5. Start de Bridge-client opnieuw.

**Connectors die geen liveverbindingen ondersteunen**

- Google Cloud SQL
- OData
- Progress OpenEdge
- Bestanden zonder opmaak

**SAP HANA**

De standaardconfiguratie wordt ondersteund.

**Snowflake**

Snowflake wordt niet ondersteund voor gebruik met virtuele verbindingen.

**Data die worden gebruikt in een databron met meerdere verbindingen**

Met Tableau Bridge kunt u join-data op basis van meerdere databronnen vernieuwen. De databaseverbindingen die in de werkmap of databron zijn gedefinieerd, bepalen hoe u de data in Tableau Cloud kunt publiceren en actueel kunt houden. Zolang alle afzonderlijke dataverbindingen van een type zijn dat door Tableau Bridge kan worden vernieuwd, kunnen de join-data op basis van meerdere databronnen worden vernieuwd.

**Andere databases**

- Tableau biedt beperkte klantondersteuning voor verbindingen met behulp van JDBC. Zie [Tableau-ondersteuning voor andere databases (JDBC) connections](https://help.tableau.com/current/pro/desktop/nl-nl/examples_otherdatabases_jdbc.htm#tableau-support-for-other-databases-jdbc-connections).
- Tableau biedt beperkte klantondersteuning voor verbindingen met behulp van ODBC. Zie [Tableau-ondersteuning voor andere databases (ODBC) connections](https://help.tableau.com/current/pro/desktop/nl-nl/examples_otherdatabases.htm#tableau-support-for-other-databases-odbc-connections).

**Webdataconnectors**

- Bridge kan geen verbinding maken met data van Web Data Connector 3.0. Zie [Connectors die zijn gemaakt met de Web Data Connector 3.0-SDK](https://help.tableau.com/current/pro/desktop/nl-nl/examples_wdc_connector_sdk.htm) voor meer informatie.
- Waarschuwing: de Web Data Connector 2.0 is vanaf release 2023.1 afgeschaft. Zie [Web Data Connector 2.0](https://help.tableau.com/current/pro/desktop/nl-nl/examples_web_data_connector.htm).
- Tableau biedt geen ondersteuning voor connectors of voor andere programma's die zijn geschreven om te communiceren met de WDC API.

## Webauthoring met Tableau Bridge

Wanneer u authoringdataweergaven maakt of rechtstreeks op het web werkt binnen Tableau Cloud, biedt Tableau Bridge volledige queryondersteuning voor een breed scala aan databases en clouddataomgevingen:

- **Benoemde connectors**: u kunt tijdens webauthoringsessies rechtstreeks gloednieuwe dataverbindingen tot stand brengen voor alle ondersteunde benoemde connectors die beschikbaar zijn in het deelvenster Tableau Cloud-verbinding.
- **Niet-benoemde/generieke connectors**: webauthoring is volledig compatibel met bepaalde niet-benoemde databaseconnectors bij het wijzigen van inhoud die al verwijst naar een functionele, reeds bestaande architectuur die door Bridge wordt ondersteund. Dit omvat:
    
    - De optie Databron bewerken is mogelijk niet beschikbaar voor alle niet-benoemde connectors.
    - Het bewerken van een ingesloten databron in een bestaande, functionerende cloudwerkmap.

Tableau ondersteunt niet in alle scenario's het bewerken van gepubliceerde databronnen via webauthoring. De beperkingen zijn als volgt:

- De optie **Databron bewerken** is mogelijk niet beschikbaar voor gepubliceerde databronnen die niet-benoemde (generieke) connectors gebruiken. De knop wordt grijs weergegeven.
- Het bewerken van een live gepubliceerde databron die meerdere verbindingen met Bridge-databronnen bevat, wordt momenteel niet ondersteund en zal resulteren in een fout.

### Vereisten voor de Bridge-agent

Er moet een actieve Bridge-client zijn verbonden en toegewezen aan een pool om webauthoringsessies te laten functioneren. Als er geen agent beschikbaar is, kan Tableau Cloud proberen een directe verbinding met de database te maken.

Dit terugvalgedrag kan leiden tot:

- Activering van algemene verbindingsfouten die de ware oorzaak verdoezelen (een ontbrekende of offline Bridge-agent).
- Onverwachte storingen bij organisaties waarbij al het verkeer via Bridge moet worden gerouteerd voor de beveiliging van privénetwerken.

Om onverwachte fouten te voorkomen, controleert u of er ten minste één Bridge-client online is en dat er een pool is voordat u een webauthoringsessie start.

### Operationele vereisten

Voor naadloze webbewerkingsfunctionaliteit moeten sitebeheerders de volgende basisvereisten controleren:

- Afstemming van routeringsregels: in alle scenario's moet het doeldatabasedomein of hostadres actief worden geregistreerd in een expliciet gedefinieerde Bridge-benoemde pool.
- Beschikbaarheid van stuurprogramma's: voor databasebewerkingsscenario's moeten de overeenkomende databasestuurprogramma's die uw doelinfrastructuur nodig heeft, handmatig rechtstreeks worden geïnstalleerd op de fysieke hostcomputer waarop de actieve Bridge-client wordt uitgevoerd.
- Proxy- en netwerkregels: in gespecialiseerde of beperkte privécloudconfiguraties moet u de databronnen mogelijk publiceren. Zie [Verbinding maken met privéclouddata](https://help.tableau.com/current/online/nl-nl/to_bridge_vpc.htm) voor meer informatie.
- Time-outlimieten voor sessies: alle webauthoring-interacties, dataquery-sessies, en uitgebreide analytische wijzigingen op internet blijven onderworpen aan de standaard operationele beveiligingsmaatregelen van Tableau Cloud, waaronder een verwerkingstime-out van 2 uur.

### Fouten tijdens webauthoring met Bridge

Foutberichten die worden weergegeven tijdens mislukte webauthoringbewerkingen wijzen niet altijd duidelijk naar een probleem met Bridge. Veelvoorkomende scenario's zijn als volgt:

- Een netwerk- of time-outfout bij inloggen, bijvoorbeeld 'A network-related or instance-specific error has occurred' (Er is een netwerkgerelateerde of instantiespecifieke fout opgetreden) of 'Login timeout expired' (Time-out bij inloggen verlopen) kan erop duiden dat Tableau Cloud is teruggevallen op een directe verbindingspoging in plaats van routering via Bridge. Controleer of uw Bridge-client is verbonden en aan de juiste pool is toegewezen.
- De fout **NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POOL** geeft aan dat er geen Bridge-agents zijn toegewezen aan de benoemde pool die voor uw site is geconfigureerd. Wijs een actieve Bridge-client toe om dit op te lossen.
- Als de knop **Databron bewerken** grijs is, gebruikt de databron een niet-benoemde connector waarvoor bewerking via webauthoring momenteel niet wordt ondersteund.

## Bridge voor Linux

Tableau Bridge ondersteunt een Linux-gebaseerd besturingssysteem dat is ontworpen voor containerworkloads. Beperkingen en verschillen zijn onder meer:

- Bridge voor Linux ondersteunt geen verouderde planningen.
- Bridge voor Linux wordt op de achtergrond uitgevoerd, wat overeenkomt met de Service-modus in Tableau Bridge in Windows.
- Als u logbestanden wilt opslaan, kopieert u de bestanden of mappen tussen uw Docker-container en uw lokale bestandssysteem.
- Momenteel wordt Bridge voor Linux geïnstalleerd door opdrachten uit te voeren in een actieve container met behulp van uitvoerbare Docker-bestanden.
- Bridge voor Linux ondersteunt geïntegreerde Windows-verificatie niet.
- Bridge voor Linux ondersteunt alleen Exchange-connectors die over een Linux-stuurprogramma beschikken.

### Verbinding maken met bestanden zonder opmaak en op bestanden gebaseerde extracten

Vanaf de release van februari 2025 kunt u Bridge voor Linux configureren om verbinding te maken met externe shares.

In tegenstelling tot werkmappen, die soms 'Externe bestanden opnemen' als statische upload, vereisen gepubliceerde databronnen die zijn gekoppeld aan platte bestanden Tableau Bridge voor alle vernieuwingsactiviteiten:

- Tableau Cloud biedt geen ondersteuning voor het insluiten van fysieke platte bestanden in een zelfstandige, gepubliceerde databron.
- Zorg er bij het publiceren voor dat de databron verwijst naar een volledig UNC-pad (bijv. \\\\InternalServer\\Data\\file.xlsx). Als 'Externe bestanden opnemen' is geselecteerd tijdens het publiceren van een zelfstandige bron, kan Bridge het bestand zoeken in een tijdelijke cloudmap die niet bestaat, wat kan leiden tot fouten bij het vernieuwen.

Laat de optie 'Externe bestanden opnemen' altijd uitgeschakeld wanneer u zelfstandige databronnen publiceert die bedoeld zijn voor Bridge-vernieuwing.

![](/tableau/current/nl-nl/online/nl-nl/Img/to_bridge_liinux_map_drive_557x470.png "naar")

#### Externe share configureren

1. Toegangsmachtigingen maken en instellen voor de externe share. Bijvoorbeeld `SharedWB_1`. Het resulterende UNC-pad voor deze computer, host1, wordt dan `//host1/SharedWB_1`.
2. Koppel de externe share op het lokale bestandssysteem. Doe dit op de hostcomputer waarop u de Bridge-client uitvoert. Bijvoorbeeld `/mnt/remotes/H1_WB`.
3. Maak in een tekstbestand een UNC-map met de indeling: `//<remote UNC>:/<local mount>`. Bijvoorbeeld `//host1/SharedWB_1:/mnt/remotes/H1_WB`.
4. Configureer de externe share voor de Docker-inhoud door de volgende inhoud in het Docker-bestand op te nemen. De onderstaande voorbeeldconfiguratie voor de externe share komt overeen met het bovenstaande diagram.
    
    dnf install -y cifs-utils
    export CRED=/mnt/remotes/creds/
    mkdir -p $CRED && chmod 700 $CRED
    
    # Prepare credential files for host\_1 ($CRED/.h1) and host\_2 ($CRED/.h2)
    #    credential file format should be:
    #          username=...
    #          password=...
    chmod 600 $CRED/.h1
    chmod 600 $CRED/.h2
    
    # Add these CIFS entries to /etc/fstab (this will be automatically mounted on
    # reboot)
    cat >> /etc/fstab << EOE
    //host\_1/SharedWB\_1    /mnt/remotes/H1\_WB    cifs    credentials=/mnt/remotes/creds/.h1    0    0
    //host\_1/SharedDS\_1    /mnt/remotes/H1\_DS    cifs    credentials=/mnt/remotes/creds/.h1    0    0
    //host\_2/SharedWB\_1    /mnt/remotes/H2\_WB    cifs    credentials=/mnt/remotes/creds/.h2    0    0
    //host\_2/SharedDS\_1    /mnt/remotes/H2\_DS    cifs    credentials=/mnt/remotes/creds/.h2    0    0
    EOE
    
    # and mount fstab entries
    mount /mnt/remotes/H1\_WB
    mount /mnt/remotes/H1\_DS
    mount /mnt/remotes/H2\_WB
    mount /mnt/remotes/H2\_DS
    
    # Create the UNC map file
    cat > /mnt/remotes/uncmap << EOM
    //host\_1/SharedWB\_1:/mnt/remotes/H1\_WB
    //host\_1/SharedDS\_1:/mnt/remotes/H1\_DS
    //host\_2/SharedWB\_1:/mnt/remotes/H2\_WB
    //host\_2/SharedDS\_1:/mnt/remotes/H2\_DS
    EOM
    						
    
    De Bridge-client leest periodiek data uit het UNC-kaartbestand om te controleren op wijzigingen. Om te voorkomen dat Bridge na wijzigingen opnieuw wordt gestart, moet u de gekoppelde mappen en de locatie van het UNC-mapbestand in dezelfde map houden.
5. Voer de volgende opdracht uit om de configuratie te voltooien:
    
    docker container run \\
    ...
    -e TABLEAU\_BRIDGE\_UNC\_MAP\_OVERRIDE='/mnt/remotes/uncmap' \\
    --mount type=bind,source="/mnt/remotes",target=/mnt/remotes \\
    ...

## Verificatie

De optie voor verbonden clients moet zijn ingeschakeld voor de site om Tableau Bridge-clients onbeheerd te laten werken en, indien dit is ingeschakeld, meerstapsverificatie met Tableau-verificatie te ondersteunen. Als verbonden clients voor de site zijn uitgeschakeld, ondersteunt Bridge alleen verificatie op basis van Tableau-gebruikersnaam en -wachtwoord.

**OAuth**

- Tableau Bridge voor Windows en Bridge voor Linux ondersteunen geen OAuth voor Azure SQL, Azure Synapse en Dremio.
- OAuth met ingesloten databronnen en gepubliceerde databronnen voor Google Drive en OneDrive wordt niet ondersteund.
- Wanneer u uw eigen identiteitsprovider (IdP) gebruikt met de Amazon Athena-connector, moet u het OAuth-clientconfiguratiebestand instellen. Zie [De eigen identiteitsprovider gebruiken met Amazon Athena](https://help.tableau.com/current/pro/desktop/nl-nl/amazon_athena_idp.htm).

**Windows-verificatie**

Het Windows-gebruikersaccount moet lid zijn van de lokale beheerdersgroep om de client in de servicemodus te kunnen uitvoeren. Als de gebruiker geen lokale beheerder is, kan deze de Bridge-client in de toepassingsmodus uitvoeren, maar moet deze aangemeld blijven op de Windows-computer.

**Kerberos**

Bridge in Windows ondersteunt geïntegreerde Windows-verificatie via het 'run-as'-account, zowel voor bestanden als voor sommige databases.

**Opmerking:**Tableau Bridge ondersteunt geen SQL-imitatie met behulp van initiële SQL.

## Andere artikelen in deze sectie