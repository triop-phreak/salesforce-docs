---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f30b6abbb22d9cbdd65805fab1ea124cd156ef8c24a806c8ff4e3727b95ab614
title: Cube Data Sources
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server/datasource_cube.md
canonical_url: https://help.tableau.com/v0.0/server/en-us/datasource_cube.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6c329f9abe2c1607c1a802b9c340ee67550e276e2f855a227ca8f4b72b37c021
description: Understand the limitations of publishing cube (multidimensional) data sources to Tableau Server.
---
[Skip to main content](#main-content)

# Cube Data Sources

Cube (multidimensional) data sources have certain characteristics that make them unique in Tableau.

Cube data sources do not support pass-through connections. This means that when a cube data source is published, you cannot make a connection from Tableau Server using the data source. It also means you cannot create a workbook using the data source in Tableau Server.

Publishing a cube data source to Tableau Server gives you the ability to store the data source on the server. However, to use the data source, you must download the data source to Tableau Desktop and use it locally. To download a published data source you need:

- The Download/Save As permission for the data source. For more information, see [Permissions](https://help.tableau.com/v0.0/server/en-us/permissions.htm#permissioncapabilities).
- Correct drivers installed and ports opened on computer running Tableau Desktop.

For information about using cube data sources with Tableau Desktop, see [Cube Data Sources](https://help.tableau.com/current/pro/desktop/en-us/cubes.htm).