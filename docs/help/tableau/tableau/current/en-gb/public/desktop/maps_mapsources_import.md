---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 04b7e2fd8890f2e053a58f74e63c3c02fc39395c209f274399de1fd075327cf4
title: Import a Map Source
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/maps_mapsources_import.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/maps_mapsources_import.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c60893ce37664c8706dc04f05fb076ec51fa54cb70ded39765426ac1afcef477
description: Import a Tableau map source (.tms) into a workbook to create custom map views.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Import a Map Source

You can import a Tableau Map Source (.tms) that someone has shared with you into a workbook, and then use it to create custom map views.

1. Select Map > Background Maps > Manage Maps...
    
    The Manage Maps dialog box appears.
2. Click Import.
    
    The Import Connection dialog box opens.
3. Navigate to the saved Tableau map source file (.tms) that you want to import, select it, and then click Open. This closes the Import Connection dialog box and adds the Tableau map source to the list of maps in the Map Services dialog box.
    
    If you want to edit the newly added Tableau map source, select it from the list, and then click Edit. Otherwise, click Close to return to the view.

You can import as many Tableau map sources as you want into a workbook. Each Tableau map source you add appears as a background map in the **Background Maps** menu and is automatically selected as the default background map until another Tableau map source is imported, until you connect to a WMS server or Mapbox map or until you select to use a different background map.

**Note:** When you create a new map view, the background map that is selected in the **Background Maps** menu is used to create the map for that view.

## See also:

[Save a Map Source](https://help.tableau.com/current/public/desktop/en-gb/maps_mapsources_export.htm)

[Select Background Maps](https://help.tableau.com/current/public/desktop/en-gb/maps_mapsources.htm)