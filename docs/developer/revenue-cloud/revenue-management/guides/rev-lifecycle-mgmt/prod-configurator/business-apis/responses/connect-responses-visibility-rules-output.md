---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 879926f69b45bf0a512f0b9bbd74ef50192733c13651ce97b450d4b4f0995555
title: Visibility Rules
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/responses/connect-responses-visibility-rules-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-visibility-rules-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e3234b5527b9c957bfab573be51f5d2021738e3332e106dd7cf7e042c9844f2
products:
  - Revenue Cloud
---

# Visibility Rules

Output representation of the details of the visibility rules.

## JSON Example


```nolang
{
  "visibilityRules": [
    {
      "message": "128GB LRDIMM disables 16GB RDIMM",
      "productIds": [
        "01tVW000003l7uaYAA"
      ],
      "scope": "virtual",
      "target": "product",
      "type": "disable"
    },
    {
      "message": "Additional API disables Additional API Gov",
      "productIds": [
        "01tVW000003l7tzYAA"
      ],
      "scope": "virtual",
      "target": "product",
      "type": "disable"
    },
    {
      "message": "Disable All other API Products",
      "productIds": [
        "01tVW000003l7u0YAA",
        "01tVW000003l7u1YAA"
      ],
      "scope": "virtual",
      "target": "product",
      "type": "disable"
    },
    {
      "message": "32GB RDIMM disables 128GB LRDIMM",
      "productIds": [
        "01tVW000003l7v5YAA"
      ],
      "scope": "virtual",
      "target": "product",
      "type": "disable"
    },
    {
      "message": "API Access Requests AEH disables Additional API Prod",
      "productIds": [
        "01tVW000003l7u1YAA"
      ],
      "scope": "virtual",
      "target": "product",
      "type": "disable"
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`attributeId`|String|ID of the attribute associated with this visibility rule.|Small, 67.0|67.0|
|`attribute​Picklist​ValueId`|String|ID of the attribute picklist value associated with this visibility rule.|Small, 67.0|67.0|
|`message`|String|Message to display when the visibility rule is applied.|Small, 67.0|67.0|
|`prcId`|String|ID of the Product Relationship Configuration (PRC) associated with this visibility rule.|Small, 67.0|67.0|
|`productIds`|String[]|List of product IDs affected by this visibility rule.|Small, 67.0|67.0|
|`scope`|String|Scope of the visibility rule. Valid values are `PRODUCT`, `BUNDLE`, or `VIRTUAL`.|Small, 67.0|67.0|
|`stiId`|String|ID of the sales transaction item associated with this visibility rule.|Small, 67.0|67.0|
|`target`|String|Target of the visibility rule. Valid values are `COMPONENT`, `QUANTITY`, `ATTRIBUTE`, `ATTRIBUTE_PICKLIST_VALUE`, or `PRODUCT`.|Small, 67.0|67.0|
|`type`|String|Type of visibility rule. Valid values are `HIDE` or `DISABLE`.|Small, 67.0|67.0|

