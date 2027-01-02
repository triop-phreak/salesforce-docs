---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7eb156bf415c0ff32b3ae9966314621a581d7bbe99a0a2022568db65280b6f04
title: Save a Map Source
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/maps_mapsources_export.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/maps_mapsources_export.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9fc436cbe7f34fa0df507a0528f1f7f2977095636d7573fefb55a4acbcd41c3b
description: Save a Mapbox map or WMS server as a Tableau map source (.tms) to share.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Save a Map Source

After you add a Mapbox map or WMS server to your workbook, you can save it as a Tableau map source (.tms).

Saving a Mapbox map or WMS server as a Tableau Map Source allows you to share your map with others so they can quickly import it into their own workbooks and use it to create new map views. For more information about importing a Tableau Map Source into a workbook, see [Import a Map Source](https://help.tableau.com/current/public/desktop/en-us/maps_mapsources_import.htm).

1. Select Map > Background Maps > Map Services. This opens the Map Services dialog box.
2. Select the map that you want to save as a Tableau map source, and then click Export. This opens the Export Connection dialog box.
3. Type a name for the file, choose a location, and then click Save.

The Tableau map source includes any default map layer settings you have specified in the workbook. For example, the map source will include any custom set of map layers you have specified to show by default. For more information, see [Customize How Your Map Looks](https://help.tableau.com/current/public/desktop/en-us/maps_options.htm#SetDefaultMapLayers) in the Set Map Layers topic.

**Note:** If you change the default settings for the map layer options, you should export the map again to include the new settings in the Tableau map source file.

## See also:

[Select Background Maps](https://help.tableau.com/current/public/desktop/en-us/maps_mapsources.htm)