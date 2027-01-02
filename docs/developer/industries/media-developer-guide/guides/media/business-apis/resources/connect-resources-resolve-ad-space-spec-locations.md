---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 619366b9efc59126d3f180783b5b0e34b12ad7c41197cfa3a195b98f9aa3d85d
title: Resolve Ad Space Spec Locations (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/business-apis/resources/connect-resources-resolve-ad-space-spec-locations.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-resources-resolve-ad-space-spec-locations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b37a568fd399564699c9870e7ba867c0b95e882a1b4c29365899645b31249e21
products:
  - Media
---

# Resolve Ad Space Spec Locations (POST)

Resolve selected products and physical locations into ad space specification location tuples for line-item creation.

## Resource


```nolang
/connect/media/asm/action/media-plan/resolve-ad-space-spec-locations
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/68.0/connect/media/asm/action/media-plan/resolve-ad-space-spec-locations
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
  "locationIds": ["0LOxx0000001AbcGAE", "0LOxx0000001DefGAE"],
  "productIds": ["01txx0000000AbcAAE", "01txx0000000DefAAE"]
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`locationIds`|String[]|IDs of physical locations selected on the map.|Optional|68.0|
|`productIds`|String[]|IDs of products for which ad space specification locations must be resolved.|Optional|68.0|

## Response Body for POST

[Resolve Ad Space Spec Locations Response](https://developer.salesforce.com/docs/industries/media-developer-guide/responses/connect-responses-resolve-ad-space-spec-locations-output.md)

