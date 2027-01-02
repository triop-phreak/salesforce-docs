---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d6edab643692c098e24c29c4f19c1cc0bb0dae156b5fd8f8dd326e0df5f06494
title: Cube Data Sources
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server-linux/datasource_cube.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-gb/datasource_cube.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e593792f0b8e3913d010a7d9964e5561825c76780d9440b93c4e5c47e8e43e6c
description: Understand the limitations of publishing cube (multidimensional) data sources to Tableau Server.
---
[Skip to main content](#main-content)

# Cube Data Sources

Cube (multidimensional) data sources have certain characteristics that make them unique in Tableau.

Cube data sources do not support pass-through connections. This means that when a cube data source is published, you cannot make a connection from Tableau Server using the data source. It also means you cannot create a workbook using the data source in Tableau Server.

Publishing a cube data source to Tableau Server gives you the ability to store the data source on the server. However, to use the data source, you must download the data source to Tableau Desktop and use it locally. To download a published data source you need:

- The Download/Save As permission for the data source. For more information, see [Permissions](https://help.tableau.com/v0.0/server-linux/en-gb/permissions.htm#permissioncapabilities).
- Correct drivers installed and ports opened on computer running Tableau Desktop.

For information about using cube data sources with Tableau Desktop, see [Cube Data Sources](https://help.tableau.com/current/pro/desktop/en-gb/cubes.htm).