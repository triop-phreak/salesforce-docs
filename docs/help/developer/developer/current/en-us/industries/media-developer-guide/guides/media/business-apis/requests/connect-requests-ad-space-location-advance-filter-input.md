---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5f4b897a3f2f95ce6903ff2964aabb8702dc6aa1daf3f20c51e0eb69bc0c670
title: Ad Space Location Advance Filter Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/business-apis/requests/connect-requests-ad-space-location-advance-filter-input.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-requests-ad-space-location-advance-filter-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b1fa38ffa71e27fc764d6f1f05e6cacf2274ad7af7d3ddda506c4fe0555ddc3
products:
  - Media
---

# Ad Space Location Advance Filter Input

Specify field-level filter criteria by object, field API name, field type, and value.

## JSON Example


```nolang
{
  "entityName": "AdSpaceSpecification",
  "fieldApiName": "MediaType__c",
  "fieldType": "String",
  "value": "Digital"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`entityName`|String|Object name for the field filter, such as AdSpaceSpecLocation, AdSpaceSpecification, Location, or Product2.|Optional|68.0|
|`fieldApiName`|String|API name of the field to filter on.|Optional|68.0|
|`fieldType`|String|Field data type used to choose the correct filter operator.|Optional|68.0|
|`value`|Object|Value to match against the specified field.|Optional|68.0|

