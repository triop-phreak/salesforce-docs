---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 140179f572e0d036e1bf1282eb192451b85fb0392c16eef8a3e874f187d5b17c
title: Map Storing
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/maps_offline.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ab38efefe21d26b81978bfb20e02a72115f52ee9bc1dddfe85d0d976a9ed2d5
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Map Storing

When you create map views using the online map provider, Tableau stores the images that make up the map in a cache. That way, as you continue your analysis you don’t have to wait for the maps to be retrieved. In addition, by storing the maps, you can do a certain amount of work when you are offline. For more information, see [Select Background Maps](https://help.tableau.com/current/pro/desktop/en-us/maps_mapsources.htm).

The cache for the maps are stored with your temporary internet files and can be cleared at any time by deleting the temporary files from your browser.

Stored map images and legends remain valid for about thirty days. After that time, Tableau will not use the stored image; instead, it will require you to reconnect and fetch an updated map. This is to prevent the map images from becoming outdated.