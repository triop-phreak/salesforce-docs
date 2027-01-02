---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 681100bc2d2770eeb8bc0c9250325db4a27356270048a2e70f3be62574c812e0
title: Resolve Ad Space Spec Locations Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/business-apis/requests/connect-requests-resolve-ad-space-spec-locations-input.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-requests-resolve-ad-space-spec-locations-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c52ba6ac6c103955cafcd99c1ffdf7638982a3511dee74ce93a9280df6b90a7e
products:
  - Media
---

# Resolve Ad Space Spec Locations Input

Provide product IDs and location IDs to resolve valid ad space specification location combinations.

## JSON Example


```nolang
{
  "locationIds": ["0LOxx0000001AbcGAE", "0LOxx0000001DefGAE"],
  "productIds": ["01txx0000000AbcAAE", "01txx0000000DefAAE"]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`locationIds`|String[]|IDs of physical locations selected on the map.|Optional|68.0|
|`productIds`|String[]|IDs of products for which ad space specification locations must be resolved.|Optional|68.0|

