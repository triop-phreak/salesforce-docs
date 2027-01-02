---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a8ec7e7c18cb6f581468f5f8c0fa441822a228f5ef811bf9fdc7b5a459a0b5db
title: Connectors die zijn gemaakt met de Tableau-connector-SDK
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_connector_sdk.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_connector_sdk.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 91897935ea664f8fbdd8a1b36d3262d323373617723a439fed879a81d34b71e2
description: Use and install connectors built with the Tableau Connector SDK from the Tableau Exchange.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# Connectors die zijn gemaakt met de Tableau-connector-SDK

Tableau beschikt over uitstekende verbindingsmogelijkheden, zodat u vrijwel vanaf elke plek data kunt visualiseren.Naast de tientallen ingebouwde connectors en aanvullende connectors die zijn gemaakt door partners (beschikbaar in [Tableau Exchange](https://extensiongallery.tableau.com/)), biedt Tableau u de tools om een aangepaste connector te maken met de Tableau-connector-SDK.

**Opmerking:** connectors die zijn gemaakt met de Tableau-connector-SDK worden soms plug-ins genoemd, omdat ze in Tableau worden 'ingeplugd', zodat u verbinding kunt maken met uw data.

## Tableau-connector-SDK en connectorbestanden

U kunt de Tableau-connector-SDK gebruiken om een connector te maken en aan te passen.Connectors die zijn gemaakt door partners (ongeacht of deze door uzelf of door iemand anders zijn gemaakt) ondersteunen doorgaans de meeste functies die ingebouwde Tableau-connectors ondersteunen.Hieronder vallen onder andere [een databron definiëren](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm), [uw data visualiseren](https://help.tableau.com/current/pro/desktop/nl-nl/getstarted_buildmanual_ex1basic.htm), [publiceren op een server](https://help.tableau.com/current/pro/desktop/nl-nl/publish_overview.htm) (als de server over de connector beschikt).

Elke connector bestaat uit een aantal XML- en JavaScript-bestanden, gezipt in één JAR-bestand en krijgt de bestandsextensie '.taco'.Dit TACO-bestand is door de ontwikkelaar ondertekend met behulp van een vertrouwde openbare certificeringsinstantie. De XML- en JavaScript-bestanden zijn configuratiebestanden waarin het volgende wordt beschreven:

- Gebruikersinterface-elementen die nodig zijn om gebruikersinvoer te verzamelen voor het maken van een verbinding met een databron
- Elk dialect of elke aanpassing die nodig is voor de verbinding
- Hoe u verbinding moet maken met behulp van het ODBC- of JDBC-stuurprogramma

Een connector die is ontwikkeld met behulp van de Tableau-connector-SDK kan verbinding maken met een ODBC- of JDBC-stuurprogramma die via SQL communiceert.De onderliggende technologie werkt goed met relatiedatabases.

## Ondersteuning voor connectors die door partners zijn gebouwd

Connectors die door partners zijn gemaakt, worden niet ondersteund door Tableau.Mocht u echter hulp nodig hebben, dan zijn er een aantal plekken waar u meer informatie kunt vinden.

- Pagina's van sommige partners op Tableau Exchange bieden een directe ondersteuningslink om u te helpen.
- Zoek naar een ondersteuningslink of README-bestand op de pagina Stuurprogramma downloaden die aan uw connector is gekoppeld.
- Neem contact op met de makers van de connector via de link Website van ontwikkelaar in Tableau Exchange.

## Uw eigen connector maken

Als u een eigen aangepaste connector wilt maken, gebruikt u de tools en instructies in de opslagplaats van de [Tableau-connector-SDK](https://github.com/tableau/connector-plugin-sdk) op GitHub.

**Opmerking:** als u een probleem ondervindt met de SDK of een van de ontwikkelaarsvoorbeelden, [dient u op GitHub een vraag in](https://github.com/tableau/connector-plugin-sdk/issues).

## Een connector indienen bij Tableau Exchange

Als u uw connector wilt indienen bij Tableau Exchange, volgt u de [stappen die worden beschreven in de Tableau-connector-SDK](https://tableau.github.io/connector-plugin-sdk/docs/gallery-submission).

## Een connector gebruiken die is gemaakt met de Tableau-connector-SDK

Nadat u een connector hebt gemaakt met de Tableau-connector-SDK, voert u de volgende stappen uit om de connector met Tableau te gebruiken:

1. Download het connectorbestand, \[connectornaam\].taco.
2. Plaats het .taco-bestand in de volgende directory (standaardlocatie):
    
    <table class="simple-table" style="width: 100%;"><colgroup><col style="width: 264px;"><col style="width: 33%;"><col></colgroup><tbody><tr><th>Voor <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></th><th>Voor Tableau Prep Builder</th><th>Voor Tableau Server, Tableau Prep Conductor, Tableau Prep - Flow-authoring</th></tr><tr><td><ul><li>Windows: C:\Gebruikers\[Windows-gebruiker]\Documenten\Mijn Tableau-opslagplaats\Connectors</li><li>macOS: /Gebruikers/[gebruiker]/Documenten/Mijn Tableau-opslagplaats/Connectors</li></ul></td><td><ul><li>Windows: C:\Gebruikers\[Windows-gebruiker]\Documenten\Mijn Tableau Prep-opslagplaats\Connectors</li><li>macOS: /Gebruikers//Documenten/Mijn Tableau Prep-opslagplaats/Connectors</li></ul></td><td><ul><li><p>Windows: C:\ProgramData\Tableau\Tableau Server\data\tabsvc\vizqlserver\Connectors</p></li><li><p>Windows: C:\ProgramData\Tableau\Tableau Server\data\tabsvc\flowminerva\Connectors</p></li><li><p>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\flowprocessor\Connectors</p></li><li><p>Linux: /opt/tableau/connectors</p></li></ul></td></tr></tbody></table>
3. Installeer het ODBC- of JDBC-stuurprogramma voordat u verbinding maakt.Volg de instructies voor de installatie van het stuurprogramma die door de bron van uw data worden verstrekt.

Nadat u de connector hebt geïnstalleerd, wordt deze weergegeven in de lijst met connectors in Tableau.

## Tableau verbinden met de data

1. Start Tableau, en selecteer onder Verbinding maken de naam van de connector die u zojuist hebt geïnstalleerd.Selecteer Meer onder Met een server voor een volledige lijst met dataconnectors.
2. Voer de gevraagde informatie in en selecteer vervolgens Aanmelden.
3. Wacht terwijl de connector uw data ophaalt in Tableau.
4. Selecteer het tabblad om uw analyse te starten.

## De laadvolgorde voor connectors

Als een connector dezelfde klasse heeft als een connector die al is geregistreerd, wordt de nieuwe connector afgewezen.Dit betekent dat de connectors die eerder zijn geladen voorrang hebben wanneer twee connectors dezelfde klassenaam delen.

Tableau laadt connectors per directory in de volgende volgorde:

1. Ingebouwde Tableau-connectors
2. Connectors die zich bevinden in `C:\Program Files\Tableau\Connectors` (Windows) of `/opt/tableau/connectors` (Linux)
3. Connectors die zich bevinden in `My Tableau Repository/Connectors`
4. (Optioneel) Connectors in het dev-pad dat is opgegeven door `-DConnectPluginsPath`

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.

- [Tableau-connector-SDK](https://github.com/tableau/connector-plugin-sdk): vind informatie en tools om uw eigen aangepaste connector te maken en testen.
- [Tableau Exchange-connectors gebruiken die door partners zijn ontwikkeld](https://help.tableau.com/current/pro/desktop/nl-nl/gallery_connectors.htm): zoek en installeer een connector uit Tableau Exchange.