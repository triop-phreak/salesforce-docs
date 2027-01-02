---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 724ad21eea149de3bcc0205073f5d187f17c0c2da69fedba0e5713e3116dd302
title: Edit Unknown or Ambiguous Locations
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/maps_editlocation.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/maps_editlocation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf2744fc231dfe66011b70021f3644f96d25ec9051f14bf9131d2228eb1a2bd0
description: Edit unknown or ambiguous locations that Tableau does not recognize on a map.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Edit Unknown or Ambiguous Locations

Sometimes Tableau will not recognize one or more of the location names in your data. When this happens those values are marked as **unknown** in the lower right corner of the map view. This may happen if there is a location or abbreviation that Tableau does not recognize, or if the location is ambiguous and could exist in multiple places.

When this happens, you can add additional information to the view to define locations, or can edit the unknown location names to map to known locations.

## Add more fields to view

If your data set includes ambiguous locations (for example, "Aberdeen," which could appear in multiple states or countries), adding another geographic field, like State or Country, to the view defines the correct location for that data. If there is a hierarchy in the data pane, Tableau will automatically use the appropriate levels of the hierarchy to solve location ambiguities.

## Edit locations in the Special Values menu

Sometimes, unknown locations can be prompted because there's a misspelling or another issue. When this happens, you can correct the unknown or ambiguous locations in your data using the Special Values menu. To do this: 

1. In the bottom right corner of the view, click the special values indicator that lists the number of unknown locations in your map. This opens the Special Values menu.
2. In the Special Values dialog box, select Edit Locations.
    
    ![A map of the United States with blue circles indicating data points, displaying a message about three unidentified locations.](/tableau/current/en-us/public/desktop/en-us/Img/editlocation1.png)

**Note:** If the special values indicator is not visible, you can also select Map \> Edit Locations

The Edit Locations dialog lets you clarify unrecognized and ambiguous values to locations in Tableau.

### Edit ambiguous locations

Both unrecognized and ambiguous locations can be listed in the Edit Locations dialog box.

You can fix some ambiguous locations by specifying the Country/Region and/or State/Province for each city from a specific field in your data, either by hard-coding a value if your data only spans one state or country, or by telling Tableau which fields to refer to for that information. This option is in the Geographic Roles section of the Edit Locations dialog box. For example, if you have several cities that are ambiguous, you can specify a State/Province to fix them.

![Edit Locations window with the State/Province dropdown list expanded, showing a change from None to From field (state or province).](/tableau/current/en-us/public/desktop/en-us/Img/editlocation4.png)

If there are ambiguous or unknown locations in the Country/Region or State/Province tabs in the Edit Locations menu, fixing those first may resolve some ambiguous locations in smaller geographic roles, such as cities.

### Edit unknown locations

In the Edit Locations dialog box, click on one of the Unrecognized cells to match a known location to your unknown data. When you click on an unrecognized cell, a search box appears. As you begin typing in the search box, Tableau generates a list of possible locations. Select a location from the list.

![Edit Locations window with options for setting geographic roles and a dropdown list with city options expanded in the Match Values to Locations section.](/tableau/current/en-us/public/desktop/en-us/Img/editlocation2_482x412.png)

Alternatively, you can enter latitude and longitude to manually map a value to a point location on the map. To do this, begin typing into the unrecognized cell and select Enter Latitude and Longitude from the drop-down menu.

![Enter Latitude and Longitude dialog for unrecognized geographic data.](/tableau/current/en-us/public/desktop/en-us/Img/maps_editlocation.png)

**Note:** When you type a latitude and longitude, enter the values in decimal format. For example, Addis Ababa is Latitude: 9.033140, Longitude: 38.750080.

### Restrict Locations in the List

By default, all possible locations are listed in the drop-down menu. To restrict the list to locations that have not yet been matched to your data, select the Show only unmatched locations in drop-down list option in the bottom left corner of the Edit Locations dialog box.

## See also:

[Assign Geographic Roles](https://help.tableau.com/current/public/desktop/en-us/maps_geographicroles.htm)

[Location Data that Tableau Supports for Building Map Views](https://help.tableau.com/current/public/desktop/en-us/maps_data.htm)