---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 34721325387d043db6c1dd81b0b98eac252f76a255e2dc6f30f4dd439eba8f7b
title: Cube Data Sources
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/datasource_cube.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/datasource_cube.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 423056c3bc2509557ba5390732cb9d162312811c6efa76ed6c909df339977fc1
description: Understand the limitations of publishing cube (multidimensional) data sources to Tableau Server.
---
[Skip to main content](#main-content)

# Cube Data Sources

Cube (multidimensional) data sources have certain characteristics that make them unique in Tableau.

Cube data sources do not support pass-through connections. This means that when a cube data source is published, you cannot make a connection from Tableau Server using the data source. It also means you cannot create a workbook using the data source in Tableau Server.

Publishing a cube data source to Tableau Server gives you the ability to store the data source on the server. However, to use the data source, you must download the data source to Tableau Desktop and use it locally. To download a published data source you need:

- The Download/Save As permission for the data source. For more information, see [Permissions](https://help.tableau.com/current/server-linux/en-us/permissions.htm#permissioncapabilities).
- Correct drivers installed and ports opened on computer running Tableau Desktop.

For information about using cube data sources with Tableau Desktop, see [Cube Data Sources](https://help.tableau.com/current/pro/desktop/en-us/cubes.htm).