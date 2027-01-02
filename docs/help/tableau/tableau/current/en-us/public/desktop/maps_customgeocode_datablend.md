---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: febe542111fb2292c65de7b448761fb46bd279b580346f8eda99885375b45c05
title: Data Blending vs. Custom Geocoding
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/maps_customgeocode_datablend.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/maps_customgeocode_datablend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ba4125761d7178a10e67e051495d1acf6e32ea091a260c54f7093e1315bae34c
description: Compare data blending and custom geocoding for plotting your own locations on a map.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Data Blending vs. Custom Geocoding

If you have geographic locations in your data that are not automatically geocoded in Tableau, there are two ways to plot them on a map view–data blending and custom geocoding. Both data blending and custom geocoding allow you to plot your own locations on a map. Data blending is easier to set up and you can work with data from any data source. Custom geocoding lets you add to existing roles, and create hierarchies. Custom geocoding can be easier to use once it is set up and imported.

This topic explains the difference between blending geographic information with another data source and importing custom geocoding data into Tableau.

The following is a quick comparison of data blending and custom geocoding.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"> <col class="Column-Column1"> <col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>Capability</b></td><td class="BodyE-Column1-Body1"><b>Data Blending</b></td><td class="BodyD-Column1-Body1"><b>Custom Geocoding</b></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Plot your own locations on a map view</td><td class="BodyE-Column1-Body2">Yes</td><td class="BodyD-Column1-Body2">Yes</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Use any data</td><td class="BodyE-Column1-Body1">Yes</td><td class="BodyD-Column1-Body1">No, text files only</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Add new geographic roles</td><td class="BodyE-Column1-Body2">No</td><td class="BodyD-Column1-Body2">Yes</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Add to an existing geographic role</td><td class="BodyE-Column1-Body1">No</td><td class="BodyD-Column1-Body1">Yes</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Create new geographic hierarchies</td><td class="BodyE-Column1-Body2">No</td><td class="BodyD-Column1-Body2">Yes</td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1">Can be reused for other workbooks</td><td class="BodyB-Column1-Body1">No</td><td class="BodyA-Column1-Body1">Yes</td></tr></tbody></table>

## Data Blending

Data blending is the easiest way to plot your data on a map view. Data blending works great if you are adding a single level of geographic information with a latitude and longitude. You can use any data source, unlike Custom geocoding where you can only use text files. You can share the geographic data source with other workbooks on Tableau Server. You can also speed up your map performance by creating an extract that contains only your geocoding data.

The following is a high-level procedure for blending geographic data. For a more detailed example, see [Blend Geographic Data](https://help.tableau.com/current/public/desktop/en-us/maps_customgeocode_ex_datablend.htm) .

### To blend geographic data

1. Create a data source that defines your geographic data.
2. In Tableau Desktop, connect to the original data you want to map, and then connect to the data source that defines your geographic data.
3. Blend the two data sources together. For more information, see [Blend Your Data](https://help.tableau.com/current/public/desktop/en-us/multiple_connections.htm).
4. Plot the data on a map view.

## Custom Geocoding

Custom geocoding is a more flexible way to plot your data on a map. Custom geocoding is available for all workbooks on a computer once the custom geocoding data is imported. The custom geocoding data will be copied into any packaged workbook (.twbx) or published workbook that uses a custom geographic role. This will make the workbooks about 40 MB larger.

If you upgrade Tableau Desktop, you may need to refresh your custom geocoding to take advantage of any fixes made to the geocoding data in Tableau.

In custom geocoding, you can use additional columns to define larger geographic locations. For instance, if you are creating a set of US census tracts, you may need to define which US county they fall in. You can include additional columns to define larger geographic locations in the import file.

You can also use multiple files for multiple geographic roles that have a matching relationship, meaning they share larger geographic data, such as country or state/province. Once the custom geocoding data is imported, you will see additional geographic roles that can be assigned to your geographic data.

Finally, custom geocoding lets you add additional places to an existing geographic role, such as adding new cities to the city role. It also allows you to define a hierarchy of geographic roles that extends the built-in hierarchies (e.g. census tracts in counties) or defines a new hierarchy (e.g. sub-territories in territories).

For more information about custom geocoding, see [Geocode Locations Tableau Does Not Recognize and Plot Them on a Map](https://help.tableau.com/current/public/desktop/en-us/custom_geocoding.htm).

## See also

[Assign Geographic Roles](https://help.tableau.com/current/public/desktop/en-us/maps_geographicroles.htm)