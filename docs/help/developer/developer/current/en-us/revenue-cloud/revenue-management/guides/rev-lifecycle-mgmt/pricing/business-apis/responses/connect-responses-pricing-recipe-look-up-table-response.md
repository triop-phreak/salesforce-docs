---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38bdcb255b725dc96a98daae71cf9e49216449d80b1f07657c3df3140a883503
title: Pricing Recipe LookUp Table Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/responses/connect-responses-pricing-recipe-look-up-table-response.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-pricing-recipe-look-up-table-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3f392b57cccc8ecb6b9841447ff10f53f8c7a331e6fa6b5e8c76397e865f2f9
products:
  - Revenue Cloud
---

# Pricing Recipe LookUp Table Response

Output representation of a pricing recipe lookup table.

## JSON Example


```nolang

      "decisionTables": [
        {
          "id": "0lDxx00000000T3EAI",
          "isInternal": true,
          "pricingComponentType": "ListPrice"
        },
        {
          "id": "0lDxx00000000T4EAI",
          "isInternal": true,
          "pricingComponentType": "VolumeDiscount"
        },
        {
          "id": "0lDxx00000000HlEAI",
          "isInternal": false,
          "pricingComponentType": "CustomDiscount"
        }
      ]
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`id`|String|ID of the pricing recipe table mapping.|Small, 60.0|60.0|
|`is​Internal`|Boolean|Indicates if the decision table is available (`true`) or not (`false`).|Small, 60.0|60.0|
|`pricing​Component​Type`|String|Price component types such as, custom discount, volume discount, attribute-based discount, bundle-based discount, and list price.|Small, 60.0|60.0|

