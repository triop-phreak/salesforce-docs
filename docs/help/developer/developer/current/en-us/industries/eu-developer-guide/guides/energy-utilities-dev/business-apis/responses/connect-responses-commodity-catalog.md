---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51c54d8d008cd5748da4ef1898cfa0b86c7cb8d34fc0a9f995ec0990d366964a
title: Commodity Catalog Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/business-apis/responses/connect-responses-commodity-catalog.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/connect-responses-commodity-catalog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fdfcd3e509775ff36eb563357a5cbe734c773c960f3d36b7d6e654237ecf4046
products:
  - Energy and Utilities
---

# Commodity Catalog Details

Review commodity catalog metadata returned for tariff comparison.

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`catalogCode`|String|Catalog code defined in PCM.|Optional|67.0|
|`categoryList`|[Category Details[]](connect-responses-category.md)|Categories defined for this catalog.|Optional|67.0|

