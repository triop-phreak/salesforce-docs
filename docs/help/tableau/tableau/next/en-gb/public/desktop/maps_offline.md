---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0946a55d2843bcc01cb7adba7e9791f98a68b3abf3f6be2f7f8f44a35daa768f
title: Map Storing
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/public/desktop/maps_offline.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/en-gb/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 789cfb38b0dac91d993fda603470ea5ab4f812f1ad74a3375993e7d3a5b9b840
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Map Storing

When you create map views using the online map provider, Tableau stores the images that make up the map in a cache. That way, as you continue your analysis you don’t have to wait for the maps to be retrieved. In addition, by storing the maps, you can do a certain amount of work when you are offline. For more information, see [Select Background Maps](https://help.tableau.com/v0.0/public/desktop/en-gb/maps_mapsources.htm).

The cache for the maps are stored with your temporary internet files and can be cleared at any time by deleting the temporary files from your browser.

Stored map images and legends remain valid for about thirty days. After that time, Tableau will not use the stored image; instead, it will require you to reconnect and fetch an updated map. This is to prevent the map images from becoming outdated.