---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9620f89809d3a1eed8f8a8ce53e1c65d350136cc1e0cbcb526fdd0d73266bbf
title: Index Configurations Update
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-index-configurations-update-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-index-configurations-update-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88cc3bf10a7eb9eb7d82092cd78a0c81d919fbbf60a3d6902958b1b1e1a3ab85
products:
  - Revenue Cloud
---

# Index Configurations Update

Output representation of the updated index configuration.

## JSON Example


```nolang
{
  "correlationId": "8545b5aa-f3e6-429a-8f21-9cc4ce50b1d7",
  "errors": [],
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
  ],
  "statusCode": "200"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`correlationId`|String|Unique token to track and associate related events or transactions across different components of the application. If unspecified, a Universally Unique Identifier (UUID) is generated.|Small, 62.0|62.0|
|`errors`|[Error Output](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-epc-error-output.md)[]|List of errors, if any.|Small, 62.0|62.0|
|`index​Configurations`|[Index Configuration Field](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-index-configuration-field-output.md)[]|Details of the index-configured fields.|Small, 62.0|62.0|
|`status​Code`|String|Code that indicates the status of the request.|Small, 62.0|62.0|

