---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3a196d34cbf875240f90480dd6e42da4a06c9c885df650f3b5e518953aaeb30
title: Ad Space Location Field Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/business-apis/requests/connect-requests-ad-space-location-field-input.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-requests-ad-space-location-field-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad8ffeb29e4dd8129b38dbf6ffc714d8294b162fc4b1ced938c0f83bc565c6ef
products:
  - Media
---

# Ad Space Location Field Input

Define one list-view column by identifying the entity and field API name to include in results.

## JSON Example


```nolang
{
  "entityName": "Location",
  "fieldApiName": "Name"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`entityName`|String|Object that owns the field, such as Product2, AdSpaceSpecLocation, AdSpaceSpecification, or Location.|Optional|68.0|
|`fieldApiName`|String|API name of the field to include as a list-view column.|Optional|68.0|

