---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 667abc3e4f4cd98663457576a13e693398c1fccc799ac2724e5e40edd196cfb0
title: Map Storing
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/maps_offline.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ba18573f91b37b31dd9809cd039950ee3b758153acd66284749a5043a3569e76
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Map Storing

When you create map views using the online map provider, Tableau stores the images that make up the map in a cache. That way, as you continue your analysis you don’t have to wait for the maps to be retrieved. In addition, by storing the maps, you can do a certain amount of work when you are offline. For more information, see [Select Background Maps](https://help.tableau.com/current/pro/desktop/en-gb/maps_mapsources.htm).

The cache for the maps are stored with your temporary internet files and can be cleared at any time by deleting the temporary files from your browser.

Stored map images and legends remain valid for about thirty days. After that time, Tableau will not use the stored image; instead, it will require you to reconnect and fetch an updated map. This is to prevent the map images from becoming outdated.