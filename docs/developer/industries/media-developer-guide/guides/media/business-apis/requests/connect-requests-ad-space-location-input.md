---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f708de0d0852be23167feba7e73d24456c4bc5d70e51f7f4a0b21ed1a4eb9b1
title: Ad Space Location Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/business-apis/requests/connect-requests-ad-space-location-input.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-requests-ad-space-location-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ffeb764707e84786a2c99c05de46cb4f1b6edb28eeee9bde0ce2aba8777d286
products:
  - Media
---

# Ad Space Location Input

Submit product and location filters to return ad space locations for map-based selection workflows.

## JSON Example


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

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`advanceFilters`|[Ad Space Location Advance Filter Input](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-requests-ad-space-location-advance-filter-input.md)[]|Additional field-level filtering criteria.|Optional|68.0|
|`groupLocation`|Boolean|When true, groups returned results by physical location.|Optional|68.0|
|`locations`|[Ad Space Location Filter Input](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-requests-ad-space-location-filter-input.md)[]|Locations and radius values used for proximity-based filtering.|Optional|68.0|
|`products`|String[]|Product IDs used to resolve matching ad space locations.|Optional|68.0|

