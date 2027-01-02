---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1e450eceea953bf7e33f0dbc3c6ce2fdd656f0b54d283af561a6833395858fb9
title: Location Data that Tableau Supports for Building Map Views
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/maps_data.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/maps_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dbcded3ee21036f8afade0dbb44e0d084a366c3009024d1b80c8d7f999382d5b
description: Understand the location data Tableau supports for building map views.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Location Data that Tableau Supports for Building Map Views

Tableau supports worldwide airport codes, cities, countries, regions, territories, states, provinces and some postcodes and second-level administrative districts (county-equivalents). US area codes, Core Based Statistical Areas (CBSA), Metropolitan Statistical Areas (MSA), Congressional districts and Zip codes are also supported by Tableau. Additionally, any latitude and longitude coordinates are supported, as long as they are in decimal degrees.

**Note:** See [About Tableau Maps](https://www.tableau.com/en-gb/mapdata#data) on the Tableau website for a complete list of location data by country that Tableau supports.

  

## What to do if Tableau doesn't recognise your location data

- **If Tableau recognises your location data and automatically assigns geographic roles to your fields** (you'll know this has happened because there will be a globe icon ![Globe icon indicating that the Geographic role has been applied to a field.](/tableau/current/en-gb/pro/desktop/en-gb/Img/geoicon.png) next to them in the **Data** pane), then you're ready to build a map view. Just double-click one of those geographic fields and you've got a map.
- **If Tableau does not immediately recognise your location data**, and you can't build a map view, you'll need to assign geographic roles to your fields. See the [Assign a geographic role to a field](https://help.tableau.com/current/pro/desktop/en-gb/maps_geographicroles.htm#AssignRole) section to learn how.
    
    **Note**: This procedure only works if your location data is supported by Tableau. If your data isn't supported by Tableau, there are a couple of things you can try in the meantime to map that data in Tableau:
    
    - [Edit location names in your data source to match Tableau location names](https://help.tableau.com/current/pro/desktop/en-gb/maps_editlocation.htm)
    - [Custom geocode your data](https://help.tableau.com/current/pro/desktop/en-gb/custom_geocoding.htm)
    - [Blend your geographic data](https://help.tableau.com/current/pro/desktop/en-gb/maps_customgeocode_ex_datablend.htm)
    - [Use spatial data to build a map view](https://help.tableau.com/current/pro/desktop/en-gb/maps_shapefiles.htm)
    
    **Note**: Connecting to spatial data is only supported on Tableau Desktop version 10.2 and later.

## See Also

[About Tableau Maps Data](https://www.tableau.com/en-gb/mapdata#data)

[About Tableau Maps Partners](https://www.tableau.com/en-gb/mapdata#vendors)

## Other articles in this section