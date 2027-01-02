---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a42d442585a1e715e72cd2b8d4e0504047d5ed1c071ef85c1b0e01f223f1538b
title: Get Ad Space Locations (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/business-apis/resources/connect-resources-media-plan-ad-space-locations.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-resources-media-plan-ad-space-locations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 964d56d34457aea3f8169a27a2e2421dc167b17dedb32bc4805808719845f5c4
products:
  - Media
---

# Get Ad Space Locations (POST)

Filter ad space locations for map view by products, locations, and advanced field criteria.

## Resource


```nolang
/connect/media/asm/action/media-plan/ad-space-locations
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/68.0/connect/media/asm/action/media-plan/ad-space-locations
```

Where `YOUR_INSTANCE` is a variable.

## Available Version

68.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example


```nolang
{
  "products": ["01txx0000000AbcAAE"],
  "locations": [
    {
      "distanceUnit": "miles",
      "locationName": "San Francisco Downtown",
      "locationRecordId": "0LOxx0000001AbcGAE",
      "radiusValue": 25
    }
  ],
  "advanceFilters": [
    {
      "entityName": "AdSpaceSpecification",
      "fieldApiName": "MediaType__c",
      "fieldType": "String",
      "value": "Digital"
    }
  ],
  "groupLocation": false
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`advanceFilters`|[Ad Space Location Advance Filter Input](https://developer.salesforce.com/docs/industries/media-developer-guide/requests/connect-requests-ad-space-location-advance-filter-input.md)[]|Additional field-level filtering criteria.|Optional|68.0|
|`groupLocation`|Boolean|When true, groups returned results by physical location.|Optional|68.0|
|`locations`|[Ad Space Location Filter Input](https://developer.salesforce.com/docs/industries/media-developer-guide/requests/connect-requests-ad-space-location-filter-input.md)[]|Locations and radius values used for proximity-based filtering.|Optional|68.0|
|`products`|String[]|Product IDs used to resolve matching ad space locations.|Optional|68.0|

## Response Body for POST

[Ad Space Locations Response](https://developer.salesforce.com/docs/industries/media-developer-guide/responses/connect-responses-ad-space-location-output.md)

