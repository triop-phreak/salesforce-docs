---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 93453a1ab0300999c83ef9475c7e0c9b8efd8242d063b38cd64e13a1e288d165
title: Extractvernieuwingen inplannen terwijl u een werkmap publiceert
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/publish_workbooks_schedules.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/publish_workbooks_schedules.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f605d4b6b544736c35e81216787830ba640fb41cee791a4965af84105db8f58e
description: Schedule extract refreshes when publishing a workbook that uses extracts.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Extractvernieuwingen inplannen terwijl u een werkmap publiceert

Wanneer u werkmappen publiceert die verbinding maken met extracten, kunt u een schema instellen voor updates (vernieuwingen) voor die extracten, zodat de weergaven in die werkmappen actueel blijven.

De manieren waarop u extractvernieuwingsschema's kunt instellen en beheren, zijn afhankelijk van waar u publiceert en van het oorspronkelijke datatype.

- Wanneer u publiceert naar **Tableau-server**, wordt het schema uitgevoerd en beheerd op de server.
- Wanneer u naar **Tableau Cloud** publiceert:
    
    - Als extracten afkomstig zijn uit clouddata (bijvoorbeeld Google Analytics of Salesforce), worden schema's uitgevoerd en beheerd in Tableau Cloud.
    - Als extracten afkomstig zijn van on-premises data of data van een Web Data Connector (WDC), kunt u vernieuwingsschema's instellen en beheren met Tableau Bridge.

**Opmerking:** In veel organisaties worden alle vernieuwingsschema's beheerd door een serverinhoudsmanager of -beheerder. Wij adviseren u om, voordat u iets publiceert, bij uw beheerder na te vragen of er richtlijnen zijn voor deze schema's.

## Een schema opstellen terwijl u inhoud publiceert

Wanneer u tijdens het publicatieproces op de knop Publiceren klikt, verschijnen de schema-opties die geschikt zijn voor uw datatypen en publicatiebestemming.

Als u een databron met meerdere verbindingen publiceert, moet u een vernieuwingsschema instellen voor elke extractieverbinding in de databron.

Om vernieuwingsschema's te gebruiken bij verbindingen met een database waarvoor een aanmelding nodig is, moet u de referenties van een databasegebruiker bij de verbinding opslaan (insluiten). Zie [Referenties instellen voor toegang tot uw gepubliceerde data](https://help.tableau.com/current/public/desktop/nl-nl/publishing_sharing_authentication.htm) voor meer informatie.

**Publiceren en vernieuwen in Tableau Cloud** 

Zie [Data actueel houden](https://help.tableau.com/current/online/nl-nl/help.htm#to_keep_data_fresh.htm) voor de bijzonderheden rondom het vernieuwen van elk type data dat u publiceert naar Tableau Cloud. Hier zijn voorbeelden van dingen die u moet weten:

- Als uw werkmap verbinding maakt met clouddata, voegt u Tableau Cloud toe aan de geautoriseerde lijst (toelatingslijst) van uw clouddataprovider. Het IP-adresbereik voor uw sitelocatie staat vermeld in [Toegang autoriseren tot data die worden gepubliceerd naar Tableau Cloud](https://help.tableau.com/current/public/desktop/nl-nl/publish_tableau_online_ip_authorization.htm).
- Tableau Bridge wordt gestart tijdens het publicatieproces als uw databron of werkmap verbinding maakt met on-premises data.
    
    Tableau Bridge ondersteunt standaard databaseautorisatie en kan geen data vernieuwen waarmee u verbinding maakt via OAuth. Zie [Tableau Bridge gebruiken om de opties voor nieuwheid van data uit te breiden](https://help.tableau.com/current/online/nl-nl/help.htm#to_sync_local_data.htm) voor meer informatie.
- Wanneer u een databron met meerdere verbindingen publiceert naar Tableau Cloud moet u Bridge gebruiken om _alle_ verbindingen in de databron te vernieuwen als een van de verbindingen het gebruik van Tableau Bridge vereist.
    
    Stel bijvoorbeeld dat u een databron publiceert met een extractieverbinding naar MySQL-data die in de cloud worden gehost, en een liveverbinding naar een on-premises SQL Server-database. Hoewel Tableau Cloud het vernieuwen van gehoste MySQL-data ondersteunt, moet u in dit geval de Bridge-client gebruiken om zowel de verbinding met de SQL Server als die met MySQL actueel te houden.
    
    Zie [Over het werken met databronnen met meerdere verbindingen](https://help.tableau.com/current/pro/desktop/nl-nl/joining_tables.html%23aboutmulticonnection) voor informatie over het gebruik van zowel live- als extractverbindingen in een databron.

### Web Data Connector-extracten vernieuwen

Wanneer u een werkmap publiceert met een WDC-databron (Web Data Connector), moet u de Web Data Connector naar Tableau Server _importeren_ voordat u een vernieuwingsschema kunt instellen. Dit is alleen mogelijk op Tableau Server. Zie [Web Data Connectors in Tableau Server](https://help.tableau.com/current/server/nl-nl/help.htm#datasource_wdc.htm#refreshing_extracts) in de Help van Tableau Server voor meer informatie.

Zie [Tableau Bridge gebruiken om de opties voor nieuwheid van data uit te breiden](https://help.tableau.com/current/online/nl-nl/help.htm#to_sync_local_data.htm) in de Help bij Tableau Cloud voor informatie over het vernieuwen van Web Data Connector-databronnen die zijn gepubliceerd naar Tableau Cloud.