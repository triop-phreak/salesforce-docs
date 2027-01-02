---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dedbd10b7752dc563499a45dc42bf6f06fd22392d3c8d4b05cb5a2deecd6dbb6
title: Cube-Datenquellen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/datasource_cube.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/datasource_cube.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cfc566a685c3461f1996f5234105784f3045adbb42273a19eec952bcf50ea54c
description: Understand the limitations of publishing cube (multidimensional) data sources to Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Cube-Datenquellen

Cube-Datenquellen (mehrdimensionale Datenquellen) haben charakteristische Eigenschaften, durch die sie in Tableau einzigartig sind.

Cube-Datenquellen unterstützen keine Pass-Through-Verbindungen. Das bedeutet, dass Sie nach dem Veröffentlichen der Cube-Datenquelle von Tableau Server aus keine Verbindung mithilfe dieser Datenquelle aufbauen können. Außerdem können Sie bei der Erstellung von Arbeitsmappen nicht die Datenquelle in Tableau Server verwenden.

Durch das Veröffentlichen einer Cube-Datenquelle auf Tableau Server haben Sie die Möglichkeit, die Datenquelle auf dem Server zu speichern. Wenn Sie die Datenquelle jedoch verwenden möchten, müssen Sie sie für Tableau Desktop herunterladen und lokal nutzen. Zum Herunterladen einer veröffentlichten Datenquelle müssen folgende Voraussetzungen erfüllt sein:

- Die Berechtigung Herunterladen/Speichern unter für die Datenquelle. Weitere Informationen finden Sie unter [Berechtigungen](https://help.tableau.com/current/server-linux/de-de/permissions.htm#permissioncapabilities).
- Auf dem Computer, auf dem Tableau Desktop ausgeführt wird, sind die passenden Treiber installiert und die richtigen Ports geöffnet.

Informationen zur Verwendung von Cube-Datenquellen in Tableau Desktop finden Sie unter [Cube-Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/cubes.htm).