---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b1b02ba9c75998120f8f37ab68c9a81c54e9c2e26d2483cfebc62fe81a94915
title: Ad Space Location Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/business-apis/requests/connect-requests-ad-space-location-details-input.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-requests-ad-space-location-details-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 710907430335823fbbcc2875552738d96fbf2f37e24c28e10016a7818c0cc348
products:
  - Media
---

# Ad Space Location Details Input

Submit product, location, and field filters to retrieve paginated ad space location details for list view.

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

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`advanceFilters`|[Ad Space Location Advance Filter Input](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-requests-ad-space-location-advance-filter-input.md)[]|Additional field-level filter criteria.|Optional|68.0|
|`cursor`|String|Opaque pagination cursor returned as nextCursor from a previous response page.|Optional|68.0|
|`fields`|[Ad Space Location Field Input](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-requests-ad-space-location-field-input.md)[]|List-view column fields to return in each result row.|Optional|68.0|
|`groupLocation`|Boolean|When true, groups results by physical location.|Optional|68.0|
|`locations`|[Ad Space Location Filter Input](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-requests-ad-space-location-filter-input.md)[]|Center-point location filters and radius values.|Optional|68.0|
|`pageSize`|Integer|Maximum number of records per page (up to 100).|Optional|68.0|
|`products`|String[]|Product IDs used to filter ad space locations.|Optional|68.0|

