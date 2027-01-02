---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ef657f7c230014abafa2fffa8459225dbedce569d97d45f4253e140d01c886b
title: Get Ad Space Location Details (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/business-apis/resources/connect-resources-media-plan-ad-space-location-details.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-resources-media-plan-ad-space-location-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66e3ece4338924e9863f0f3c9f311d53b96625bbed6beae2d539bc398cb18d1a
products:
  - Media
---

# Get Ad Space Location Details (POST)

Filter ad space locations and return paginated list-view details with configurable location attributes.

## Resource


```nolang
/connect/media/asm/action/media-plan/ad-space-location-details
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/68.0/connect/media/asm/action/media-plan/ad-space-location-details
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
  "fields": [
    {
      "entityName": "Location",
      "fieldApiName": "Name"
    }
  ],
  "groupLocation": false,
  "pageSize": 25
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`advanceFilters`|[Ad Space Location Advance Filter Input](https://developer.salesforce.com/docs/industries/media-developer-guide/requests/connect-requests-ad-space-location-advance-filter-input.md)[]|Additional field-level filter criteria.|Optional|68.0|
|`cursor`|String|Opaque pagination cursor returned as nextCursor from a previous response page.|Optional|68.0|
|`fields`|[Ad Space Location Field Input](https://developer.salesforce.com/docs/industries/media-developer-guide/requests/connect-requests-ad-space-location-field-input.md)[]|List-view column fields to return in each result row.|Optional|68.0|
|`groupLocation`|Boolean|When true, groups results by physical location.|Optional|68.0|
|`locations`|[Ad Space Location Filter Input](https://developer.salesforce.com/docs/industries/media-developer-guide/requests/connect-requests-ad-space-location-filter-input.md)[]|Center-point location filters and radius values.|Optional|68.0|
|`pageSize`|Integer|Maximum number of records per page (up to 100).|Optional|68.0|
|`products`|String[]|Product IDs used to filter ad space locations.|Optional|68.0|

## Response Body for POST

[Ad Space Location Details Response](https://developer.salesforce.com/docs/industries/media-developer-guide/responses/connect-responses-ad-space-location-details-output.md)

