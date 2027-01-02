---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2475eb7ab512a30330e6215fcce766fe8f2b901f69722856a01c2fa65cd6805d
title: Ad Space Location Filter Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/business-apis/requests/connect-requests-ad-space-location-filter-input.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-requests-ad-space-location-filter-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e1225738d1cf6d09660430922cdc17df7819401dc5191e05018d6aebbc37420
products:
  - Media
---

# Ad Space Location Filter Input

Provide center-point location and radius criteria for distance-based ad space location filtering.

## JSON Example


```nolang
{
  "distanceUnit": "miles",
  "locationName": "San Francisco Downtown",
  "locationRecordId": "0LOxx0000001AbcGAE",
  "radiusValue": 25
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`distanceUnit`|String|Distance unit for the radius value, such as `miles` or `kms`.|Optional|68.0|
|`locationName`|String|Display name of the location center point.|Optional|68.0|
|`locationRecordId`|String|Location record ID used as the center point for radius filtering.|Optional|68.0|
|`radiusValue`|Integer|Search radius distance from the center location.|Optional|68.0|

