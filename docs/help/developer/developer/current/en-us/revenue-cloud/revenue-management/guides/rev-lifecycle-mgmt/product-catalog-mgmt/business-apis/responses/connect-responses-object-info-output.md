---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07c74871d1d1e39bad52cde9d6be950e8a24cf7a5ea2956c95c8b03b2cb8a672
title: Object Info
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-object-info-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-object-info-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ed006e9229f26fda4053de62378f541d33de3d892671cdcedaccab80c5f2c63
products:
  - Revenue Cloud
---

# Object Info

Output representation of the object details along with its fields.

## JSON Example


```nolang
    "objectInfos": [
      {
        "fields": [
          {
            "dataType": "text",
            "isFacetableConfigurable": true,
            "isSearchableConfigurable": false,
            "label": "Product Name",
            "name": "Name",
            "type": "Standard"
          },
          {
            "dataType": "multilinetext",
            "isFacetableConfigurable": false,
            "isSearchableConfigurable": true,
            "label": "Product Description",
            "name": "Description",
            "type": "Standard"
          }
        ],
        "name": "Product2"
      },
      {
        "fields": [
          {
            "dataType": "stringplusclob",
            "label": "Description",
            "name": "Description",
            "type": "ProductAttributeDefinitionStandard"
          },
          {
            "dataType": "text",
            "label": "Name",
            "name": "Name",
            "type": "ProductAttributeDefinitionStandard"
          },
        ],
        "name": "ProductAttributeDefinition"
      }
    ]
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`fields`|[Fields Info](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-fields-info-output.md)[]|Fields of the object.|Small, 62.0|62.0|
|`name`|String|Name of the object.|Small, 62.0|62.0|

