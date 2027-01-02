---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96e275bead48e4496fc06d1468a66c6e964cf5178c736aaff0f00904af9d9958
title: Resolved Ad Space Spec Location Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/business-apis/responses/connect-responses-resolve-ad-space-spec-location-result-output.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-responses-resolve-ad-space-spec-location-result-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5547d034ac15ef52ce33ac07fb84ce5d15d1f40cde80fd66ce911ec71eed667e
products:
  - Media
---

# Resolved Ad Space Spec Location Result

Review each resolved product-to-location tuple with the corresponding ad space specification location ID.

## JSON Example


```nolang
{
  "adSpaceSpecLocationId": "0ASxx0000001AbcGAE",
  "locationId": "0LOxx0000001AbcGAE",
  "productId": "01txx0000000AbcAAE"
}
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`adSpaceSpecLocationId`|String|ID of the resolved ad space specification location record.|Optional|68.0|
|`locationId`|String|ID of the associated physical location record.|Optional|68.0|
|`productId`|String|ID of the resolved product in this tuple.|Optional|68.0|

