---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83bbf1aa62249998b09058023e7db32f7d0ed651583a0791a0c06b5a59076906
title: Resolve Ad Space Spec Locations Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/business-apis/responses/connect-responses-resolve-ad-space-spec-locations-output.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-responses-resolve-ad-space-spec-locations-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1eb047b6b61fa04b3709cc1a1d2bddb20a8e82f04987061c193efbbdff5d79f
products:
  - Media
---

# Resolve Ad Space Spec Locations Response

Review resolved combinations of products, locations, and ad space specification location records.

## JSON Example


```nolang
{
  "results": [
    {
      "adSpaceSpecLocationId": "0ASxx0000001AbcGAE",
      "locationId": "0LOxx0000001AbcGAE",
      "productId": "01txx0000000AbcAAE"
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`results`|[Resolved Ad Space Spec Location Result](https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-responses-resolve-ad-space-spec-location-result-output.md)[]|Resolved product-location tuples and their mapped ad space specification location IDs.|Optional|68.0|

