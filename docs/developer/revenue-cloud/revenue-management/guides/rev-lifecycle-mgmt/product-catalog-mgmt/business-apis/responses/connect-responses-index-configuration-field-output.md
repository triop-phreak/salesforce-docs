---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8af348bbd84cc7ecad395ca5817f917f8d1b9d3775de47a6218c3d82e1286284
title: Index Configuration Field
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-index-configuration-field-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-index-configuration-field-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c40b72123d87dda6a7482e0d42d10751640934c9739541c0f3b66358fc7b1a8c
products:
  - Revenue Cloud
---

# Index Configuration Field

Output representation of the details of the index-configured field.

## JSON Example


```nolang
  "indexConfigurations": [
    {
      "attributeDefinitionId": "0tjT1000000002bIAA",
      "name": "Color",
      "type": "ProductDynamicAttribute",
      "isSearchable": true
    },
    {
      "attributeFieldId": "00Nxx000001FwnABII",
      "name": "Message__c",
      "type": "Custom",
      "isSearchable": true
    },
    {
      "name": "Code",
      "type": "Standard",
      "isSearchable": true
    },
    {
      "facetDisplayRank": 1,
      "isFacetable": false,
      "isSearchable": true,
      "name": "Family",
      "type": "Standard"
    }
  ]
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`attribute​DefinitionId`|String|ID of the attribute definition.|Small, 62.0|62.0|
|`attribute​FieldId`|String|ID of the attribute field.|Small, 62.0|62.0|
|`facetDisplay​Rank`|Integer|Sort order for displaying the facets at run time.|Small, 63.0|63.0|
|`is​Facetable`|Boolean|Indicates whether the field is facetable (`true`) or not (`false`).|Small, 63.0|63.0|
|`is​Searchable`|Boolean|Indicates whether the index-configured field is searchable (`true`) or not (`false`).|Small, 62.0|62.0|
|`name`|String|Name of the index-configured field.|Small, 62.0|62.0|
|`type`|String|Type of the index-configured field.|Small, 62.0|62.0|

