---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bd7d6cd6b3c538b8acd9e55fe58a297acce89a2d4904735920aa7ec9ce57a081
title: Cube Data Sources
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/datasource_cube.md
canonical_url: https://help.tableau.com/current/server/en-gb/datasource_cube.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 717a05778409b2184917c974f55dd3a936281ad2e41b05cb5828cb9583d81d78
description: Understand the limitations of publishing cube (multidimensional) data sources to Tableau Server.
---
[Skip to main content](#main-content)

# Cube Data Sources

Cube (multidimensional) data sources have certain characteristics that make them unique in Tableau.

Cube data sources do not support pass-through connections. This means that when a cube data source is published, you cannot make a connection from Tableau Server using the data source. It also means you cannot create a workbook using the data source in Tableau Server.

Publishing a cube data source to Tableau Server gives you the ability to store the data source on the server. However, to use the data source, you must download the data source to Tableau Desktop and use it locally. To download a published data source you need:

- The Download/Save As permission for the data source. For more information, see [Permissions](https://help.tableau.com/current/server/en-gb/permissions.htm#permissioncapabilities).
- Correct drivers installed and ports opened on computer running Tableau Desktop.

For information about using cube data sources with Tableau Desktop, see [Cube Data Sources](https://help.tableau.com/current/pro/desktop/en-gb/cubes.htm).