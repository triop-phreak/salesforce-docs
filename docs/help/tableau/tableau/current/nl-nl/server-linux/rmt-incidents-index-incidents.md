---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 32309c76e8f55c53ae47c02e30c7f201e4285bedec78f024fa044ac747f5d6ed
title: "Resource Monitoring Tool van Tableau: incidenten"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/rmt-incidents-index-incidents.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/rmt-incidents-index-incidents.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 311d6d56b19447954d898bd8b33641c37a8e2c38632a1adff9f022e64e62398e
description: Understand system-defined and configurable incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Resource Monitoring Tool van Tableau: incidenten

Incidenten worden gemeld voor gebeurtenissen die ongebruikelijk zijn en mogelijk aandacht vereisen. Incidenten kunnen voor verschillende gebeurtenissen worden geconfigureerd, zowel op algemeen niveau als op maat voor elke omgeving.

Om de huidige incidenten te zien die voor een omgeving zijn gemeld, selecteert u een omgeving via het menu Incidenten en daarna Alle incidenten om een lijst te bekijken van alle geregistreerde en gemelde incidenten.

Afhankelijk van uw instellingen voor meldingen kunt u ook een melding ontvangen via e-mail of Slack. Zie [Meldingen](https://help.tableau.com/current/server-linux/nl-nl/rmt-config-configGui.htm#notifications) voor meer informatie over hoe meldingen werken.

Over het algemeen kunt u incidenten in twee typen indelen:

1. Incidenten die standaard zijn ingesteld en niet kunnen worden gewijzigd. We verwijzen hiernaar als ’**door het systeem gedefinieerde incidenten**’.
2. Incidenten die u zelf kunt configureren. We verwijzen hiernaar als ’**configureerbare incidenten**’.

Elk incident kent een ernstniveau. Het ernstniveau is specifiek gedefinieerd. Voor door het systeem gedefinieerde incidenten, stelt Resource Monitoring Tool de ernstniveaus in. Voor configureerbare incidenten stelt u het ernstniveau in op basis van wat het beste bij uw omgeving past.

Hier is de lijst met ernstniveaus:

| Ernstniveau | Sleutel | Beschrijving |
| --- | --- | --- |
| Info | `information` | Wanneer u op de hoogte wilt worden gesteld van een incident dat geen verstoring van services veroorzaakt. |
| Waarschuwing | `warning` | Incidenten die mogelijke verstoringen van services veroorzaken. |
| Kritiek | `critical` | Incidenten die een ernstige verstoring van services veroorzaken of waarbij services geheel uitvallen. |

## Door systeem gedefinieerde incidenten

Hieronder vindt u een lijst met systeemincidenten die standaard zijn ingesteld en niet kunnen worden gewijzigd.

<table class="simple-table"><thead><tr class="header"><th style="text-align: left;">Incident</th><th style="text-align: left;">Incidentniveau</th><th style="text-align: left;">Beschrijving</th></tr></thead><tbody><tr class="odd"><td style="text-align: left;">Agent uitgevallen</td><td style="text-align: left;"><p><code>warning</code></p></td><td style="text-align: left;">Er wordt een incident geregistreerd en gemeld wanneer een of meer agents niet beschikbaar zijn en de RMT-server niet met de agent kan communiceren.</td></tr><tr class="odd"><td style="text-align: left;">Agent zonder vergunning</td><td style="text-align: left;"><code>critical</code></td><td style="text-align: left;"><p>Dit kan gebeuren als Tableau Server niet over de juiste licentie beschikt om Tableau Resource Monitoring Tool te gebruiken, of als er verbindingsproblemen zijn. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/rmt-incidents-agents-unlicensed.htm" class="xref">Incidenten met agents</a> voor meer informatie over de mogelijke oorzaken.</p></td></tr><tr class="even"><td style="text-align: left;">Omgeving uitgevallen</td><td style="text-align: left;"><code>critical</code></td><td style="text-align: left;">Er wordt een incident geregistreerd en gemeld wanneer Tableau Server offline is.</td></tr></tbody></table>

## Configureerbare incidenten

Deze incidenten kunnen worden geconfigureerd op basis van de kenmerken van uw omgeving en de prioriteiten van uw organisatie. Hieronder staan de gebeurtenissen waarvoor u ernstniveaus en/of drempelwaarden kunt configureren. Via de links krijgt u meer informatie over wat u voor elk van de gebeurtenissen kunt configureren.

- [Incidenten met mislukte extractie](https://help.tableau.com/current/server-linux/nl-nl/rmt-incidents-extract-failure.htm)
- [Hardware-incidenten](https://help.tableau.com/current/server-linux/nl-nl/rmt-incidents-hardware.htm): omvat CPU- en geheugengebruik, beschikbaarheid van geheugen, schijfruimte en wachtrijlengte van de schijf.
- [Hyper Spooling-incidenten](https://help.tableau.com/current/server-linux/nl-nl/rmt-incidents-hyper-spooling.htm)
- [Incidenten door trage query’s](https://help.tableau.com/current/server-linux/nl-nl/rmt-incidents-slow-query.htm)
- [Incidenten door langzame weergaven](https://help.tableau.com/current/server-linux/nl-nl/rmt-incidents-slow-view.htm)

Om incidenten op algemeen niveau te configureren:

1. Selecteer vanuit het menu Beheer Algemene configuratie.
2. Configureer de drempelwaarden en ernstniveaus voor de incidenten in het tabblad Incidenten.

Algemene configuraties worden toegepast op bestaande omgevingen of op nieuwe omgevingen die worden gemaakt, tenzij de omgeving aangepaste drempelwaarden gebruikt.

## Andere artikelen in deze sectie