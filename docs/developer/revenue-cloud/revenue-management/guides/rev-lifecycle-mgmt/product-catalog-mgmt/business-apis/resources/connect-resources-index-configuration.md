---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68d9a5036111af709d15e9c78316487eacf11fe30e0a15a50e3f72999dd2bee2
title: Index Configuration Collection (GET, PUT)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/resources/connect-resources-index-configuration.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-index-configuration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e30a50a59023fc020bd2903d2f5ca4bd4a8c17709f47d4a81d35540386c748b
products:
  - Revenue Cloud
---

# Index Configuration Collection (GET, PUT)

Retrieve the saved index configurations. Additionally, you can persist the index configuration.

**Resource**


```nolang
/connect/pcm/index/configurations
```

**Resource Example**


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/pcm/index/configurations
```


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/pcm/index/configurations?includeMetadata=false&fieldTypes=Standard,Custom
```

**Available Version:** 62.0

**HTTP Methods:** GET, PUT

**Request Parameters for GET**

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`correlationId`|String|Unique token to track and associate related events or transactions across different components of the application. If unspecified, a Universally Unique Identifier (UUID) is generated.|Optional|62.0|
|`field​Types`|String[]|Filters and returns only the persisted index configurations, based on the index configuration type specified in the query parameters. The supported types of filters are `STANDARD`, `CUSTOM`, `ProductDynamicAttribute`, `ProductAttributeDefinitionStandard`, or `ProductAttributeDefinitionCustom`.|Optional|62.0|
|`include​Metadata`|Boolean|Indicates whether to include metadata (`true`) or not (`false`).|Optional|62.0|

**Response Body for GET:** [Index Configuration Collection](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-index-configuration-collection-output.md)

**Request Body for PUT**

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
|`index​Configurations`|[Index Configuration Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-index-configuration-input.md)[]|List of index configurations.|Required|62.0|

**Response Body for PUT:** [Index Configurations Update](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-index-configurations-update-output.md)

