---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab7fde6be0e56bb04326b7bf8051b4299d5af5385f355ed54b16e1c061fd3e52
title: Include Object Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/requests/connect-requests-include-object-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-include-object-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a9aaedfd5b185029e33e32dc1ea551085d9c73477acd1de046378a3892e3fa9
products:
  - Revenue Cloud
---

# Include Object Input

Input representation of the object to include in the response.

**JSON Example**


```nolang
"includeObjects": 
[{
"objectName": "ProductCategory"
}]
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`objectName`|String|Name of the object to include in the response. The supported object is `ProductCategory`.|Required if the `options` property is specified.|60.0|

