---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43ccf097de00cc61032eacf1dbf906220f4e6b91700ad5681fed22a1bf8c0851
title: Index Configuration Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/requests/connect-requests-index-configuration-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-index-configuration-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c918345883dceb0719936228069c5717c82a432ce307a259d1c9ff267d6719f
products:
  - Revenue Cloud
---

# Index Configuration Input

Input representation of the request to persist the index configuration.

**JSON Example**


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

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`attribute​DefinitionId`|String|ID of the attribute definition.|Required if the `attribute​FieldId` property isn’t specified.|62.0|
|`attribute​FieldId`|String|ID of the attribute field.|Required if the `attribute​DefinitionId` property isn’t specified.|62.0|
|`facet​DisplayRank`|Integer|Sort order for displaying the facets at run time.|Optional|63.0|
|`is​Facetable`|Boolean|Indicates whether the field is facetable (`true`) or not (`false`).|Optional|63.0|
|`is​Searchable`|Boolean|Indicates whether the index-configured field is searchable (`true`) or not (`false`).|Optional|62.0|
|`name`|String|Name of the index-configured field.|Required|62.0|
|`type`|String|Type of the index-configured field.|Required|62.0|

