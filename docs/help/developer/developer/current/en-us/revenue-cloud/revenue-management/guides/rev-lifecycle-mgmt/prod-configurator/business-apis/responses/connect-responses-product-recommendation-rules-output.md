---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad2618910ccc0ab35e5ac1e6ccabfcd226d6e8c749417f4b540291e911c23c84
title: Product Recommendation Rules
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/responses/connect-responses-product-recommendation-rules-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-product-recommendation-rules-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36a382a6f4dfcd1c53ecf50eb11ed37695d341b4a6497b9e40fe19e65271c068
products:
  - Revenue Cloud
---

# Product Recommendation Rules

Output representation of the details of the product recommendation rules.

## JSON Example


```nolang
{
  "productRecommendationRules": [
    {
      "message": "32GB RDIMM recommends 16GB RDIMM",
      "productIds": [
        "01tVW000003l7uaYAA"
      ],
      "recordType": "Type",
      "referenceId": "0Q0VW000000z8yN0AQ"
    },
    {
      "message": "32GB RDIMM recommends 64GB RDIMM",
      "productIds": [
        "01tVW000003l7v6YAA"
      ],
      "recordType": "Type",
      "referenceId": "0Q0VW000000z8yN0AQ"
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`message`|String|Message to display with the product recommendation.|Small, 67.0|67.0|
|`productIds`|String[]|List of recommended Product IDs.|Small, 67.0|67.0|
|`recordType`|String|Record type associated with the recommendation.|Small, 67.0|67.0|
|`referenceId`|String|Reference ID of the product recommendation rule.|Small, 67.0|67.0|

