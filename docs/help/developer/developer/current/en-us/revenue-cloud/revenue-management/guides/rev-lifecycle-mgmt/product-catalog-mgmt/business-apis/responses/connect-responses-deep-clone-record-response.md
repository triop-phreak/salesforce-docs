---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01cb0bddc476f05c3acdcda7bcdeb3d2a1e7ece46825c086334809af450fdec2
title: Deep Clone Record Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-deep-clone-record-response.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-deep-clone-record-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75e89e8ee8478d4158e5672ac2f1e5a115ea67ff1f04cacae6e4c2d1775b1ab3
products:
  - Revenue Cloud
---

# Deep Clone Record Response

Output representation of the details of the cloned related records.

## JSON Example


```nolang
  "createdRecordList": [
    {
      "createdRecordId": "01tSG0000030Yb3YAE",
      "entityApiName": "Product2",
      "entityLabel": "Product"
    },
    {
      "createdRecordId": "0iOSG0000002rMn2AI",
      "entityApiName": "ProductSellingModelOption",
      "entityLabel": "Product Selling Model Option"
    },
    {
      "createdRecordId": "0v7SG0000001ktdYAA",
      "entityApiName": "ProductAttributeDefinition",
      "entityLabel": "Product Attribute Definition"
    }
  ]
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`created​RecordId`|String|ID of the created related record.|Small, 63.0|63.0|
|`entity​ApiName`|String|API name of the created object.|Small, 63.0|63.0|
|`entity​Label`|String|Label of the created object.|Small, 63.0|63.0|

