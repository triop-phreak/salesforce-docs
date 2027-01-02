---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 997e5c6c004c2d3883b7a774cd1c0d741a2ce3a69907a9d0e619b8cdc6f0e2bf
title: Attribute Category
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-attribute-category-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-attribute-category-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77e1afb7f6bca93f1beab9e195ef0a25b6a939839f25c62f31be25523f676c4a
products:
  - Revenue Cloud
---

# Attribute Category

Output representation of the attribute category.

## JSON Example


```nolang
"attributeCategory": [
        {
          "attributes": [
            {
              "additionalFields": {
                "scope": "Order"
              },
              "attributeNameOverride": "AD Text",
              "code": "AD02",
              "dataType": "Text",
              "defaultValue": "AD Text DV",
              "description": "AD Text Desc",
              "displayType": "Text",
              "helpText": "AD Text DHT",
              "id": "0tjT1000000002bIAA",
              "isHidden": false,
              "isPriceImpacting": true,
              "isReadOnly": true,
              "isRequired": true,
              "label": "AD Text Label",
              "maximumCharacterCount": "20",
              "maximumValue": "100",
              "minimumCharacterCount": "1",
              "minimumValue": "50",
              "name": "AD Text",
              "sequence": 1,
              "status": "Active",
              "valueDescription": "AD Text VD"
            }
          ],
          "code": "AC001",
          "id": "0v3T1000000000BIAQ",
          "name": "build and make",
          "sequence": 1
    }
]
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`attributes`|[Attribute Definition](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-attribute-definition-output.md)[]|List of categorized attributes associated with the product|Small, 60.0|60.0|
|`code`|String|Code of the attribute category|Small, 60.0|60.0|
|`id`|String|ID associated with the attribute category|Small, 60.0|60.0|
|`name`|String|Name of the attribute category. If data translation is set up and specified in the org, the translated description is available.|Small, 60.0|60.0|
|`sequence`|Integer|Display order of the attribute category in a product's details|Small, 68.0|68.0|

