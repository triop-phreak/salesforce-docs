---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cda91bcf8cc3be06f0b6886f9781094dbbeadb01f642d28e9c402df5b12ad30b
title: Connectors die zijn gemaakt met de Web Data Connector 3.0 SDK
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/examples_wdc_connector_sdk.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/examples_wdc_connector_sdk.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cc8c4ab95ac8e96e791731debd3d8544d9c01e761435dc769248d4d60f07fcb8
description: Use and build connectors with the Web Data Connector 3.0 SDK for web data and APIs.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# Connectors die zijn gemaakt met de Web Data Connector 3.0 SDK

Web Data Connector 3.0 is de nieuwste versie van de web data connector, de oplossing van Tableau voor een verbinding maken met data in webtoepassingen en -services die beschikbaar worden gesteld via API's in plaats van ODBC-/JDBC-stuurprogramma's.

De Web Data Connector 3.0 SDK biedt de hulpmiddelen die nodig zijn om uw eigen connector voor webdata te maken.Daarnaast kunnen door partners ontwikkelde connectors vanuit Tableau Exchange worden gebruikt.

**Opmerking:** Web Data Connector 3.0 maakte deel uit van de Tableau-release 2022.3.

## Over Web Data Connector 3.0

In tegenstelling tot eerdere versies van de web data connector en analoog aan de Tableau Connector SDK, kunt u met Web Data Connector 3.0 een aangepaste connector voor webdata maken en de connector verpakken als een .taco-bestand.WDC 3.0-connectors kunnen worden gebruikt zoals elke op stuurprogramma gebaseerde connector die is gemaakt met behulp van de Tableau Connector SDK en vereisen niet dat u de connector op uw eigen webserver host.

Net als andere .taco-connectors zijn WDC 3.0-connectors verpakte en ondertekende .jar-bestanden die een set XML- en Javascript/TypeScript-bestanden bevatten.Deze bestanden definiëren het uiterlijk en het gedrag van de connector, waaronder:

- Een webgebaseerde connector-UI
- API-aanroepen om data op te halen uit uw applicatie- of service-eindpunt
- Instructies om de opgehaalde data in Tableau-extracten toe te wijzen

### Beperkingen van de WDC 3.0-connector

- Wanneer u een WDC 3.0-databron gebruikt in een verbinding in Tableau, wordt het toevoegen van meerdere verbindingen met andere databronnen _niet_ ondersteund.
- Web Data Connector 3.0 is nog steeds alleen beschikbaar voor extractie, maar biedt u verder de mogelijkheid om uw data te visualiseren en uw analyses te publiceren, net als bij elke andere databron.

## Uw eigen connector maken

Om te beginnen met het maken van uw eigen aangepaste connector, raadpleegt u de officiële [Web Data Connector 3.0-documentatie](https://help.tableau.com/current/api/webdataconnector/nl-nl/index.html).

## Een connector gebruiken die is gemaakt met de Web Data Connector 3.0 SDK

Nadat u een connector hebt gemaakt met de Web Data Connector 3.0-SDK, voert u de volgende stappen uit om de connector met Tableau te gebruiken:

1. Download het connectorbestand, \[connectornaam\].taco.
2. Plaats het .taco-bestand in de volgende directory (standaardlocatie):
    - Voor 2021.2 en hoger:<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 264px;"><col style="width: 33%;"><col></colgroup><tbody><tr><th>Voor <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></th><th>Voor Tableau Prep Builder</th><th>Voor Tableau Server</th></tr><tr><td><ul><li>Windows: C:\Gebruikers\[Windows-gebruiker]\Documenten\Mijn Tableau-opslagplaats\Connectors</li><li>macOS: /Gebruikers/[gebruiker]/Documenten/Mijn Tableau-opslagplaats/Connectors</li></ul></td><td><ul><li>Windows: C:\Gebruikers\[Windows-gebruiker]\Documenten\Mijn Tableau Prep-opslagplaats\Connectors</li><li>macOS: /Gebruikers//Documenten/Mijn Tableau Prep-opslagplaats/Connectors</li></ul></td><td><ul><li><p>Windows: C:\Program Files\Tableau\Connectors</p></li><li><p>Linux: /opt/tableau/connectors</p></li></ul></td></tr></tbody></table>
    - Voor 2021.1 en lager:<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 33%;"><col style="width: 33%;"><col></colgroup><tbody><tr><th>Voor <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></th><th>Voor Tableau Prep Builder</th><th>Voor Tableau Server, Tableau Prep Conductor, Tableau Prep - Flow-authoring</th></tr><tr><td><ul><li>Windows: C:\Gebruikers\[Windows-gebruiker]\Documenten\Mijn Tableau-opslagplaats\Connectors</li><li>macOS: /Gebruikers/[gebruiker]/Documenten/Mijn Tableau-opslagplaats/Connectors</li></ul></td><td><ul><li>Windows: C:\Gebruikers\[Windows-gebruiker]\Documenten\Mijn Tableau Prep-opslagplaats\Connectors</li><li>macOS: /Gebruikers//Documenten/Mijn Tableau Prep-opslagplaats/Connectors</li></ul></td><td><ul><li>Tableau Server:&nbsp;[Tableau_Server_Installation_Directory]/data/tabsvc/vizqlserver/Connectors</li></ul><p>Als u uw connector met Prep wilt gebruiken, moet u uw taco-bestand ook aan de volgende locaties toevoegen:</p><ul><li>Tableau Prep Conductor: [Tableau_Server_Installation_Directory]/data/tabsvc/flowprocessor/Connectors</li><li>Tableau Prep - Flow-authoring: [Tableau_Server_Installation_Directory]/data/tabsvc/flowqueryservice/Connectors</li></ul></td></tr></tbody></table>

**Opmerking:** nadat u de connector hebt geïnstalleerd, wordt deze weergegeven in de lijst met connectors in Tableau.

Als u een probleem ondervindt met de WDC-bibliotheek, de simulator of een van de ontwikkelaarsvoorbeelden, [dient u een probleem in op Github](https://github.com/tableau/wdc3/issues).

## Tableau verbinden met de data

1. Start Tableau, en selecteer onder Verbinding maken de naam van de connector die u zojuist hebt geïnstalleerd.Selecteer Meer onder Met een server voor een volledige lijst met dataconnectors.
2. Voer de gevraagde informatie in en selecteer vervolgens Aanmelden.
3. Wacht terwijl de connector uw data ophaalt in Tableau.
4. Selecteer het tabblad om uw analyse te starten.

## Laadvolgorde voor connectors

Als een connector dezelfde klasse heeft als een connector die al is geregistreerd, wordt de nieuwe connector afgewezen.Connectors die als eerste worden geladen, hebben voorrang wanneer twee connectors dezelfde klassenaam hebben.

Tableau laadt connectors per directory in de volgende volgorde:

1. Ingebouwde Tableau-connectors
2. Connectors die zich bevinden in `C:\Program Files\Tableau\Connectors` (Windows) of `/opt/tableau/connectors` (Linux)
3. Connectors die zich bevinden in `My Tableau Repository/Connectors`
4. (Optioneel) Connectors in het dev-pad dat is opgegeven door `-DConnectPluginsPath`

## Bekende problemen (alleen Tableau Server)

Wanneer gebruikers verbinding proberen te maken met een WDC 3.0-connector op Tableau Server, zien ze mogelijk de foutmelding 'Tableau Server (versie <versienummer>) heeft een fout aangetroffen tijdens het werken met dit werkblad'.

Deze fout treedt op omdat de Web Data Connector 3.0-connector waarmee de werkmap is gemaakt, niet compatibel is met Tableau Server met meerdere knooppunten.Dit probleem is opgelost in een onderhoudsrelease.Zie het kennisartikel [Bij het maken van webpagina's met behulp van WDC 3.0-connectors, is HTTP 503 samen ontvangen met de fout 'Er is een fout opgetreden'](https://issues.salesforce.com/issue/a028c00000yDv5zAAC/unable-to-use-the-connector-created-by-customers-as-the-taco-file-with-wdc-30-sdk-and-receiving-http-status-code-503).

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/public/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/public/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.

- [Tableau-connector-SDK](https://github.com/tableau/connector-plugin-sdk): vind informatie en tools om uw eigen aangepaste connector te maken en testen.
- [Tableau Exchange-connectors gebruiken die door partners zijn ontwikkeld](https://help.tableau.com/current/public/desktop/nl-nl/gallery_connectors.htm): zoek en installeer een connector uit Tableau Exchange.