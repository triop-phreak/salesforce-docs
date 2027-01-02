---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6c653747497a74ed3f2d739237e3f37a2b7f5ee17cee6d893ba8ebdff0e3dd74
title: Kopplingar skapade med Webbdatakoppling 3.0 SDK
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/examples_wdc_connector_sdk.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/examples_wdc_connector_sdk.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 25178ccd6f60d4b113bd72ba6d5067f859409925a39f5d693fce2a3f49ec83fd
description: Use and build connectors with the Web Data Connector 3.0 SDK for web data and APIs.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Hoppa till huvudinnehåll](#main-content)

# Kopplingar skapade med Webbdatakoppling 3.0 SDK

Webbdatakoppling 3.0 är den senaste versionen av webbdatakopplingen, Tableaus lösning för att ansluta till data i webbprogram och tjänster som exponeras via API:er snarare än ODBC/JDBC-drivrutiner.

Webbdatakoppling 3.0 SDK tillhandahåller de verktyg du behöver för att bygga din egen anpassade koppling till webbdata.Dessutom kan partnerbyggda kopplingar användas från Tableau Exchange.

**Obs!** Webbdatakoppling 3.0 var en del av Tableau-versionen 2022.3.

## Om Webbdatakoppling 3.0

I en avvikelse från tidigare versioner av webbdatakopplingen, och analogt med Tableau Connector SDK, gör Webbdatakoppling 3.0 det möjligt för dig att skapa en anpassad anslutning till webbdata och paketera anslutningen som en .taco-fil.WDC 3.0-kopplingar kan användas som vilken drivrutinsbaserad koppling som helst som skapats med Tableau Connector SDK och kräver inte att du är värd för kopplingen på din egen webbserver.

Liksom andra .taco-kopplingar är WDC 3.0-kopplingar paketerade och signerade .jar-filer som innehåller en uppsättning XML- och Javascript/TypeScript-filer.Dessa filer definierar kopplingens utseende och beteende, inklusive följande:

- Användargränssnitt för en webbaserad koppling
- API-anrop för att hämta data från programmets eller tjänstens slutpunkt
- Instruktioner för hur du mappar hämtade data till Tableau-extrakt

### Begränsningar för WDC 3.0-kopplingar

- När du använder en WDC 3.0-datakälla i en anslutning i Tableau går det _inte_ att lägga till flera anslutningar till andra datakällor.
- Webbdatakoppling 3.0 är fortsatt endast avsett för extrakt, men du kan i övrigt visualisera data och publicera analyser som med vilken annan datakälla som helst.

## Skapa en egen koppling

För att komma igång med skapandet av din egen anpassade koppling, se den officiella [dokumentationen om Webbdatakoppling 3.0](https://help.tableau.com/current/api/webdataconnector/sv-se/index.html).

## Använda en koppling som skapats med Webbdatakoppling 3.0 SDK

När du har skapat en koppling med Webbdatakoppling 3.0 SDK följer du dessa steg för att använda den med Tableau:

1. Ladda ner kopplingsfilen, \[kopplingens namn\].taco.
2. Placera .taco-filen i följande katalog (standardplats):
    - För 2021.2 och senare:<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 264px;"><col style="width: 33%;"><col></colgroup><tbody><tr><th>För <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></th><th>För Tableau Prep Builder</th><th>För Tableau Server</th></tr><tr><td><ul><li>Windows - C:\Users\[Windows User]\Documents\My Tableau Repository\Connectors</li><li>macOS - /Users/[user]/Documents/My Tableau Repository/Connectors</li></ul></td><td><ul><li>Windows: C:\Användare\[Windows-användare]\Dokument\Min Tableau Prep-lagringsplats\Kopplingar</li><li>MacOS: /Användare/Dokument/Min Tableau Prep-lagringsplats/Kopplingar</li></ul></td><td><ul><li><p>Windows: C:\Program\Tableau\Kopplingar</p></li><li><p>Linux: /opt/tableau/kopplingar</p></li></ul></td></tr></tbody></table>
    - För 2021.1 och tidigare:<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 33%;"><col style="width: 33%;"><col></colgroup><tbody><tr><th>För <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></th><th>För Tableau Prep Builder</th><th>För Tableau Server, Tableau Prep Conductor, Tableau Prep Flow Authoring</th></tr><tr><td><ul><li>Windows - C:\Users\[Windows User]\Documents\My Tableau Repository\Connectors</li><li>macOS - /Users/[user]/Documents/My Tableau Repository/Connectors</li></ul></td><td><ul><li>Windows: C:\Användare\[Windows-användare]\Dokument\Min Tableau Prep-lagringsplats\Kopplingar</li><li>MacOS: /Användare/Dokument/Min Tableau Prep-lagringsplats/Kopplingar</li></ul></td><td><ul><li>Tableau Server:&nbsp;[Tableau_Server_Installation_Directory]/data/tabsvc/vizqlserver/Connectors</li></ul><p>För att aktivera din anslutning för Prep måste du också lägga till din taco på följande platser:</p><ul><li>Tableau Prep Conductor: [Tableau_Server_Installation_Directory]/data/tabsvc/flowprocessor/Connectors</li><li>Tableau Prep Flow Authoring: [Tableau_Server_Installation_Directory]/data/tabsvc/flowqueryservice/Connectors</li></ul></td></tr></tbody></table>

**Obs!** När du har installerat kopplingen visas den i listan över kopplingar i Tableau.

Om du stöter på problem med WDC-biblioteket, simulatorn eller något av utvecklarexemplen [skickar du in ett ärende på Github](https://github.com/tableau/wdc3/issues).

## Anslut Tableau till data

1. Starta Tableau. Under Anslut väljer du namnet på kopplingen du just installerade.För en fullständig lista över datakopplingar väljer du Mer under Till en server.
2. Ange den begärda informationen och välj sedan Logga in.
3. Vänta tills kopplingen hämtar dina data till Tableau.
4. Välj bladflik för att starta analysen.

## Inläsningsordning för kopplingar

Om en koppling har samma klass som en koppling som redan har registrerats, kommer den nya kopplingen att avvisas.Den först inlästa kopplingen har företräde när två kopplingar delar samma klassnamn.

Tableau läser in kopplingarna efter katalog i följande ordning:

1. Inbyggda Tableau-kopplingar
2. Kopplingar placerade i `C:\Program Files\Tableau\Connectors` (Windows) eller `/opt/tableau/connectors` (Linux)
3. Kontakter placerade i `My Tableau Repository/Connectors`
4. (Valfritt) Kopplingar i utvecklingssökvägen som anges av `-DConnectPluginsPath`

## Kända problem (endast Tableau Server)

När användare försöker ansluta till en WDC 3.0-baserad koppling i Tableau Server kan det visas ett felmeddelande som lyder ungefär så här: ”Tableau Server (version <versionsnummer>) råkade ut för ett fel med detta arbetsblad.”

Det här felet uppstår eftersom den WDC 3.0-baserade koppling som arbetsboken skapades med inte är kompatibel med en Tableau Server-miljö med flera noder.Det här har åtgärdats i en underhållsversion.Mer information finns i kunskapsartikeln [Vid webbredigering med WDC 3.0-baserade kopplingar tas HTTP 503 emot tillsammans med felet ”ett fel har inträffat”](https://issues.salesforce.com/issue/a028c00000yDv5zAAC/unable-to-use-the-connector-created-by-customers-as-the-taco-file-with-wdc-30-sdk-and-receiving-http-status-code-503).

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/public/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/public/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.

- [Tableau Connector SDK](https://github.com/tableau/connector-plugin-sdk) – Hitta information och verktyg för att skapa och testa din anpassade anslutning.
- [Använda partnerbyggda kopplingar från Tableau Exchange](https://help.tableau.com/current/public/desktop/sv-se/gallery_connectors.htm) – Hitta och installera en koppling från Tableau Exchange.