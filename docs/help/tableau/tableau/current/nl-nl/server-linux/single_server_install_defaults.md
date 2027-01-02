---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4f488e04004ae1e2a21cdf5b846cd0f934650a55d457514a259f2b3a75059154
title: Standaardwaarden voor de installatie van het eerste knooppunt
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/single_server_install_defaults.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/single_server_install_defaults.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e9198b65568f548f7a93ed48e967aa2ce0aa7bdc8e526148ead0d7c1d72ad000
description: Understand the default process configuration for the initial Tableau Server node.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Standaardwaarden voor de installatie van het eerste knooppunt

Standaard configureert het Tableau Server\-installatieprogramma het aantal processen dat Tableau Server uitvoert op basis van de hardware die door het installatieprogramma wordt gedetecteerd. De standaardconfiguratie is van toepassing op installaties met één server en op de initiële server van een installatie met meerdere knooppunten.

U kunt de standaardconfiguratie berekenen op basis van de volgende regels voor elk proces, waarbij het 'aantal kernen' verwijst naar het aantal fysieke processors:

| Procesnaam | Aantal processen |
| --- | --- |
| VizQL Server | Gelijk aan het aantal kernen gedeeld door vier, tot een maximum van vier processen. |
| Backgrounder | Stel dit in op twee, tenzij het aantal kernen minder dan acht is. |
| Cacheserver | Stel dit in op twee, tenzij het aantal kernen minder dan acht is. |
| Data Server | Stel dit in op twee, tenzij het aantal kernen minder dan acht is. |

Voor alle andere procestypen is het aantal processen ingesteld op één, ongeacht de hardware.

Hier is een voorbeeld van een standaardconfiguratie voor een computer met 16 kernen:

| Procesnaam | Aantal processen |
| --- | --- |
| VizQL Server | 4 |
| Toepassingsserver | 1 |
| Backgrounder | 2 |
| Cacheserver | 2 |
| Data Server | 2 |
| Bestandsarchief | 1 |
| Data-engine | 1 |