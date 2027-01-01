---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c256dd041ab089aa3e90ed5d062a2f6d2913fa733f26b628e3d5b4b2278af7af
title: Retrieve the Geographical Data of Polygons
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/maps-dev-guide/guides/maps/maps-apex-getpolygongeometry.md
canonical_url: https://developer.salesforce.com/docs/sales/maps-dev-guide/guide/maps-apex-getpolygongeometry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af2ff528f25cad8599620de17cd212b90154e332e269bd1b1522e1eb4c20c44b
products:
  - Salesforce Maps
---



# Retrieve the Geographical Data of Polygons

The `getPolygonGeometry()` Apex method returns the geometric data, such as the area and perimeter, for the requested geographical shape or custom polygon.

## Signature

```apex
Map<String, Object> maps.API.getPolygonGeometry(Map<String, Object> polygon)
```

Where,

-   `maps` is the namespace that's available after you install Salesforce Maps.
-   `API` is the class that contains the global methods exposed to developers.
-   `getPolygonGeometry()` is the method.

## Sample Code of a Circle

This code passes a circular geographical region to the Salesforce Maps API.

**warning:** If you invoke methods within a flow, process builder, or trigger, avoid uncommitted work errors when you perform one of the following.

-   Call the methods through a future method
-   Call the methods as queueable

Uncommitted work errors can also arise if calling out to Salesforce Maps methods more than one time in a single transaction and the Salesforce Maps token hasn’t refreshed in the last 24 hours. If these errors occur, separate each callout into individual transactions.

Different processes refresh the token, such as plotting a route or schedule. The refresh process is almost immediate after each qualifying action occurs.


**Input Format of a Circle**

```nolang
{
   type: 'circle', // Shape.
   radius: Decimal, // Radius in meters from the center of the polygon.
   lat: Decimal, // Latitude coordinate of the center of the circle.
   lng: Decimal // Longitude coordinate of the center of the circle.
}
```

**Example**

```apex
// Create a circular geographical region.
Map<String,Object> polygon = new Map<String,Object>{
    'type' => 'circle',
    'radius' => 50,
    'lat' => 33.917760,
    'lng' => -84.379750
};

// Call the getPolygonGeometry() method with the new polygon.
Map<String,Object> response = maps.API.getPolygonGeometry(polygon);

// Log the information about the resulting polygon.
system.debug(response);
```

## Sample Code of a Rectangle

This code passes a rectangular geographical region to the Salesforce Maps API.

**Input Format of a Rectangle**

```nolang
{
   type: 'rectangle', // Shape.
   NE: Map<String,Decimal>, // North-Eastern corner of the rectangle.
   SW: Map<String,Decimal> // South-Western corner of the rectangle.
}
```

**Example**

```apex
// Add the geographical coordinates of the North-Eastern and South-Western corners.
Map<String,Decimal> northEast = new Map<String,Decimal>{
    'lat' => 33.943360,
    'lng' => -84.515541
};

Map<String,Decimal> southWest = new Map<String,Decimal>{
    'lat' => 33.559707,
    'lng' => -84.101929
};

// Create the rectangular geographical region.
Map<String,Object> polygon = new Map<String,Object>{
    'type' => 'rectangle',
    'NE' => northEast,
    'SW' => southWest
};

// Call the getPolygonGeometry() method with the new polygon.
Map<String,Object> response = maps.API.getPolygonGeometry(polygon);

// Log the information about the resulting polygon.
system.debug(response);
```

## Sample Code of a Polygon

This code passes a polygonal geographical region to the Salesforce Maps API.

**Input Format of a Polygon**

```nolang
{
   type: 'polygon', // Shape.
   points: List<Map<String,Decimal>> // List of latitude and longitude coordinates of the polygon corners.
}
```

**Example**

```apex
// Create an array with the geographical coordinates of the corners of the polygon.
String pointsArray = '[{"lat":34.29494470071453,"lng":-83.86492811369591},{"lat":34.167779992443144,"lng":-85.15032850432091},{"lat":32.80256665568334,"lng":-84.63397108244591},{"lat":33.32736906742004,"lng":-82.72234998869591}]';

// Create the polygonal geographical region.
Map<String,Object> polygon = new Map<String,Object>{
    'type' => 'polygon',
    'points'=> JSON.deserializeUntyped(pointsArray)
};

// Call the getPolygonGeometry() method with the new polygon.
Map<String,Object> response = maps.API.getPolygonGeometry(polygon);

// Log the information about the resulting polygon.
system.debug(response);
```

## Sample Response

Although the return value is an Apex `Map<String, Object>` object, this JSON response illustrates the essential data you receive in the resulting map.

```nolang
{
  "unit": "meters",
  "geometries": {
    "custom": {
      "area": 7803.6128806207,
      "perimeter": 313.654849054103
    }
  },
  "count": 1,
  "custom": true
}
```

