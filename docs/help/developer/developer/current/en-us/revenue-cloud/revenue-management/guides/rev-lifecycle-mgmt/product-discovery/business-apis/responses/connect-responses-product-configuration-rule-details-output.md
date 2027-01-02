---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6885d0c0a92e34592bb104b4ff0575a7292c876e136d95f8049b94cfc9792d9f
title: Product Configuration Rule Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/responses/connect-responses-product-configuration-rule-details-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-product-configuration-rule-details-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 644c99b1c71475a00e3ed10fc391a3cc1bb829f94a7e7164e1c9472aa0e1a976
products:
  - Revenue Cloud
---

# Product Configuration Rule Details

Output representation of the product configuration rule details.

## JSON Example


```nolang
{
  "configurationRules": [
    {
      "details": [
        {
          "message": "recommend Mouse from monitor"
        }
      ],
      "type": "recommend"
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`message`|String|Message associated with the product configuration rule.|Small, 67.0|67.0|

