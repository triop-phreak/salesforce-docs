---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: faf4a6265cf3de104cc51abbbcfddd014b0028261cb1d97a2fcb971bc85ed7a0
title: Save a Map Source
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/maps_mapsources_export.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/maps_mapsources_export.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 11732040e90464c2e119a926b79d1528fabd6094dc2e0c9239d0e7e9316e24bb
description: Save a Mapbox map or WMS server as a Tableau map source (.tms) to share.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Save a Map Source

After you add a Mapbox map or WMS server to your workbook, you can save it as a Tableau map source (.tms).

Saving a Mapbox map or WMS server as a Tableau Map Source allows you to share your map with others so they can quickly import it into their own workbooks and use it to create new map views. For more information about importing a Tableau Map Source into a workbook, see [Import a Map Source](https://help.tableau.com/current/public/desktop/en-gb/maps_mapsources_import.htm).

1. Select Map > Background Maps > Map Services. This opens the Map Services dialog box.
2. Select the map that you want to save as a Tableau map source, and then click Export. This opens the Export Connection dialog box.
3. Type a name for the file, choose a location, and then click Save.

The Tableau map source includes any default map layer settings you have specified in the workbook. For example, the map source will include any custom set of map layers you have specified to show by default. For more information, see [Customise How Your Map Looks](https://help.tableau.com/current/public/desktop/en-gb/maps_options.htm#SetDefaultMapLayers) in the Set Map Layers topic.

**Note:** If you change the default settings for the map layer options, you should export the map again to include the new settings in the Tableau map source file.

## See also:

[Select Background Maps](https://help.tableau.com/current/public/desktop/en-gb/maps_mapsources.htm)