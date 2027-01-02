---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 38e4c074b3ff0db084ee0120e4d3fb4bf5042adc5d3a3f7cf9368be2dc70e991
title: Standardwerte für die Ausgangsknoteninstallation
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/single_server_install_defaults.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/single_server_install_defaults.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5764f76435b74ba2edde0b32673742ed040b84e95888f130d9123d6dc8f2fad5
description: Understand the default process configuration for the initial Tableau Server node.
---
[Zum Hauptinhalt springen](#main-content)

# Standardwerte für die Ausgangsknoteninstallation

Die Anzahl der in Tableau Server ausgeführten Prozessinstanzen wird mit dem Tableau Server\-Installationsprogramm standardmäßig gemäß der erkannten Hardware konfiguriert. Die Standardkonfiguration gilt für Einzelserverinstallationen und für den Ausgangsserver einer Installation mit mehreren Knoten.

Nach den folgenden Regeln für die einzelnen Prozesse können Sie die Standardkonfiguration berechnen. Dabei bezieht sich die Anzahl Kerne auf die Anzahl physischer Prozessoren:

| Prozessname | Anzahl der Prozesse |
| --- | --- |
| VizQL-Server | Die Anzahl der Kerne geteilt durch vier, bis zu maximal vier Prozessinstanzen. |
| Hintergrundprozesskomponente | Festgelegt auf zwei, es sei denn, die Anzahl der Kerne ist kleiner als acht. |
| Cacheserver | Festgelegt auf zwei, es sei denn, die Anzahl der Kerne ist kleiner als acht. |
| Datenserver | Festgelegt auf zwei, es sei denn, die Anzahl der Kerne ist kleiner als acht. |

Für alle anderen Prozesstypen ist die Anzahl der Prozessinstanzen auf eins festgelegt, unabhängig von der Hardware.

Hier sehen Sie ein Beispiel einer Standardkonfiguration für einen Computer mit 16 Kernen:

| Prozessname | Anzahl der Prozesse |
| --- | --- |
| VizQL-Server | 4 |
| Anwendungsserver | 1 |
| Hintergrundprozesskomponente | 2 |
| Cacheserver | 2 |
| Datenserver | 2 |
| Dateispeicher | 1 |
| Daten-Engine | 1 |