---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75a581f4e60254dece685af3c9936ffdf8a4e7fd28466ecacd4ed248a4284b64
title: Category Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/business-apis/responses/connect-responses-category.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/connect-responses-category.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c7375534fffb13ade683c4e4eac7d3b600d3a233b492edd1c25a00616704463
products:
  - Energy and Utilities
---

# Category Details

Review category attributes and applicable service types for tariff comparison.

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`categoryCode`|String|Category code as defined in PCM.|Optional|67.0|
|`label`|String|Display label for the category.|Optional|67.0|
|`serviceTypes`|String[]|Service types supported by this category.|Optional|67.0|

