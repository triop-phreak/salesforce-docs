---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40c9a783b894fb2f422cc9c852e969661da8f1978c395b7ef07473b9b30f6e45
title: Product Configuration Rules
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/responses/connect-responses-product-configuration-rules-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-product-configuration-rules-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 880a9068c6c13a8abf37fe28472339284d700c05b9948fd416a3b395afe72cd9
products:
  - Revenue Cloud
---

# Product Configuration Rules

Output representation of the details of the product configuration rules.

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
|`details`|[Product Configuration Rule Details](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-product-configuration-rule-details-output.md)[]|Details of the product configuration rule.|Small, 67.0|67.0|
|`type`|String|Type of the product configuration rule.|Small, 67.0|67.0|

