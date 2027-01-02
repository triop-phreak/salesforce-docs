---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8eebda1ed619d7b39528a30bcc4c9d4dfc98c7e1d4502ee5ae3bd92f4391ab6
title: Tableau-versiecompatibiliteit
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/desktopdeploy/desktop_deploy_version_compat_top.md
canonical_url: https://help.tableau.com/v0.0/desktopdeploy/nl-nl/desktop_deploy_version_compat_top.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 021d4171a3ead30f3da0d4c22e6f611ec1e77f34415249fb0e3afb87de5d28a9
description: Understand Tableau version number formats and how to find your product version.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau-versiecompatibiliteit

In dit artikel worden de verschillende notaties van versienummers beschreven en hoe u uw versienummer kunt vinden. Zie [Compatibiliteitsproblemen vinden en oplossen](https://help.tableau.com/v0.0/desktopdeploy/nl-nl/desktop_deploy_compatibility.htm) voor meer informatie.

## Notatie van versienummer

Een _release-upgrade_ is wanneer Tableau nieuwe functies aanbiedt en de look en feel van het product bijwerkt. Een _onderhoudsupgrade_ bevat beveiligingsverbeteringen en bugfixes voor het product.

Vanaf 2022.3 volgen de versienummers voor Tableau Desktop, Tableau Server en Tableau Prep Builder dezelfde volgorde.

In eerdere releases hadden versienummers niet dezelfde volgorde. Bijvoorbeeld:

|   | Voorbeeld van release-upgrade | Voorbeeld van eerste onderhoudsrelease |
| --- | --- | --- |
| Prep Builder | 2022.1.1 | 2022.1.2 |
| Desktop en Server | 2022.1 | 2022.1.1 |

Releaseversies bevatten vaak een reeks nieuwe functies en updates. Als u een bijgewerkte werkmap of flow probeert te publiceren op een eerdere versie van Tableau Server, waar deze functies niet bestaan, wordt de werkmap of flow incompatibel.

Er zijn geen compatibiliteitsproblemen met _onderhoudsverklaringen_ of patchreleaseversies, bijvoorbeeld tussen Tableau Desktop\-versie 2022.2.1 en Tableau Desktop 2022.2.2 of Tableau Desktop 2022.1.4 en Tableau Server-versie 2022.1.7.

Er is één uitzondering. Tableau brengt soms nieuwe connectorondersteuning met een onderhoudsrelease uit. Dit kan compatibiliteitsproblemen tussen Tableau Desktop en Tableau Server veroorzaken als Tableau Desktop is geüpgraded, maar Tableau Server niet.

## De versie opzoeken

U kunt de geïnstalleerde primaire en secundaire versie van uw Tableau-product vinden door het releasenummer in de gebruikersinterface te controleren.

### Tableau Prep Builder

Om de releaseversie voor uw product te vinden, opent u Tableau Prep Builder en voert u in het bovenste menu een van de volgende handelingen uit:

- **Windows**: Klik in het bovenste menu op Help > Over Tableau Prep Builder of Over Tableau Prep.
- **Mac**: Klik in het bovenste menu op Tableau Prep Builder > Over Tableau Prep Builder of Tableau Prep > Over Tableau Prep.

### Tableau Prep Conductor

Tableau Prep Conductor werd uitgebracht als onderdeel van Databeheer in Tableau Server-versie 2019.1. Als u flows wilt plannen voor uitvoering op Tableau Server, moet u Tableau Server versie 2019.1 of hoger gebruiken en moet Tableau Prep Conductor zijn ingeschakeld.

### Tableau Desktop

Als Tableau Desktop geopend is, kunt u als volgt identificeren welke versie u gebruikt:

**Windows**

Selecteer Help >Over Tableau in het bovenste menu.

**Mac**

Selecteer Tableau >Over Tableau in het bovenste menu.

### Tableau Server

Open Tableau Server in uw webbrowser om uw Tableau Server-versie te vinden. Klik in de bovenste menubalk op het informatiepictogram ![Een vraagteken in een cirkel.](/tableau/next/nl-nl/desktopdeploy/nl-nl/Img/prep_info_icon_server.png) in de rechterbovenhoek en selecteer Over Tableau Server. Er wordt een dialoogvenster geopend waarin u kunt zien welke versie van Tableau Server u gebruikt.

### Tableau Cloud

Om de versie van Tableau Cloud te vinden opent u Tableau Cloud in de webbrowser. Klik in de bovenste menubalk op het informatiepictogram in de rechterbovenhoek en selecteer Over Tableau Cloud. Er wordt een dialoogvenster geopend waarin staat welke versie van Tableau Cloud u gebruikt.

Tableau Prep Conductor werd als onderdeel van Databeheer in Tableau Cloud\-versie 2019.3 uitgebracht. Als u flows wilt plannen voor uitvoering op Tableau Cloud, moet u Tableau Cloud versie 2019.3 of hoger gebruiken en moet Tableau Prep Conductor zijn ingeschakeld.

## Andere artikelen in deze sectie