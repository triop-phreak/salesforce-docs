---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd156d80a2e7771caf3df249dbd56393c19988cc26260028120bd21a563a9e61
title: Retrieve the Geographical Data of Country-Specific Shapes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/maps-dev-guide/guides/maps/maps-apex-getboundarygeojson.md
canonical_url: https://developer.salesforce.com/docs/sales/maps-dev-guide/guide/maps-apex-getboundarygeojson.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b508199de281779727b30e010fcacb9a4f420a33555efb2e4df994db65293bd2
products:
  - Salesforce Maps
---



# Retrieve the Geographical Data of Country-Specific Shapes

The `GetBoundaryGeoJSON()` Apex method returns the geographical data, area, and perimeter for a list of geographical IDs.

## Signature

```apex
Map<String, Object> maps.API.GetBoundaryGeoJSON(List<String> geoIds, Boolean mergeShape)
```

Where,

-   `maps` is the namespace that's available after you install Salesforce Maps.
-   `API` is the class that contains the global methods exposed to developers.
-   `GetBoundaryGeoJSON()` is the method.

## Sample Code

This code takes two geographical IDs and returns their total and individual geometric data, area, and perimeter.

**warning:** If you invoke methods within a flow, process builder, or trigger, avoid uncommitted work errors when you perform one of the following.

-   Call the methods through a future method
-   Call the methods as queueable

Uncommitted work errors can also arise if calling out to Salesforce Maps methods more than one time in a single transaction and the Salesforce Maps token hasn’t refreshed in the last 24 hours. If these errors occur, separate each callout into individual transactions.

Different processes refresh the token, such as plotting a route or schedule. The refresh process is almost immediate after each qualifying action occurs.


**Input Format of the Parameters**

-   A list of geographical IDs with the format `{countrycode}-{level}-{id}`.
-   A Boolean that determines whether the returned information of the shape is merged (`true`) or separated (`false`).

**Example**

```apex
// Create a list of geographical IDs and set the shape merging parameter.
List<String> geoIds = new List<String>{'CAN-5-24360123', 'CAN-5-24360125'};
Boolean mergeShape = false;

// Call the GetBoundaryGeoJSON() method with the geographical IDs and shape merging parameter.
Map<String, Object> response = maps.API.GetBoundaryGeoJSON(geoIds, mergeShape);

// Log the resulting boundary.
system.debug(response);
```

## Sample Response

Although the return value is an Apex `Map<String, Object>` object, this JSON response illustrates the essential data you receive in the resulting map.

```nolang
{
  "total": {
    "perimeter": 76052.889956049, // Total length in meters of all boundary perimeters.
    "area": 92743880.3549741 // Total area in square meters inside of all boundaries.
  },
  "unit": "meters",
  "geometries": {
    "CAN-5-24360125": {
      "perimeter": 64556.086852368, // Length in meters of the boundary perimeter.
      "area": 88393467.4191344 // Area in square meters inside the boundary.
    },
    "CAN-5-24360123": {
      "perimeter": 11496.803103681,
      "area": 4350412.93583968
    }
  },
  "count": 2,
  "custom": false
}
```

