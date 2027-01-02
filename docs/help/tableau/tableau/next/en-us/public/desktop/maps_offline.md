---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c85a8faecf47a9de876ccfccdec26c37dfd836b970e373cbd18181735239c53a
title: Map Storing
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/public/desktop/maps_offline.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/en-us/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4493833196b8dde18f5047f1707b8e4e153c24ca1095d6af416347281e79a8df
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Map Storing

When you create map views using the online map provider, Tableau stores the images that make up the map in a cache. That way, as you continue your analysis you don’t have to wait for the maps to be retrieved. In addition, by storing the maps, you can do a certain amount of work when you are offline. For more information, see [Select Background Maps](https://help.tableau.com/v0.0/public/desktop/en-us/maps_mapsources.htm).

The cache for the maps are stored with your temporary internet files and can be cleared at any time by deleting the temporary files from your browser.

Stored map images and legends remain valid for about thirty days. After that time, Tableau will not use the stored image; instead, it will require you to reconnect and fetch an updated map. This is to prevent the map images from becoming outdated.