---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57f4a7d45ec0337dc7af8c7adabfecd16eba512038424e26a6c10f4905e2195c
title: Configurator Product Recommendations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/responses/connect-responses-configurator-product-recommendation-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-configurator-product-recommendation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1546647331ba2980ecd3ca7c1cdaa01e4d078a4af5f21f66e178ee78494f5715
products:
  - Revenue Cloud
---

# Configurator Product Recommendations

Output representation of the details of the product recommendations.

## JSON Example


```nolang
{
  "productRecommendations": [
    {
      "referenceId": "CORE_BUNDLE_001",
      "productIds": [
        "01t000000001234",
        "01t000000005678"
      ]
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`productIds`|String[]|List of recommended product IDs.|Small, 65.0|65.0|
|`referenceId`|String|Reference ID for the recommendation.|Small, 65.0|65.0|

