---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf2c133e86035970eab3cd1aef3eebdfe0dfd966f28633a0988e970ab7a912e4
title: Index Configuration Collection Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/requests/connect-requests-index-configuration-collection-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-index-configuration-collection-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 050b06e6216dc1ae838f550260ae16b277683cbb4e6f6f0d7e03eb215419c544
products:
  - Revenue Cloud
---

# Index Configuration Collection Input

Input representation of the collection of index configurations.

**JSON Example**


```nolang
{
  "correlationId": "8545b5aa-f3e6-429a-8f21-9cc4ce50b1d7",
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
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`correlationId`|String|Unique token to track and associate related events or transactions across different components of the application. If unspecified, a Universally Unique Identifier (UUID) is generated.|Optional|62.0|
|`index​Configurations`|[Index Configuration Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-index-configuration-input.md)[]|List of index configurations.|Required|62.0|

