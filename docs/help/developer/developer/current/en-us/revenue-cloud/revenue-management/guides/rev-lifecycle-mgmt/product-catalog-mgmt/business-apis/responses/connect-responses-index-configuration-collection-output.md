---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3dba6a1fe6289cb85eae741f71a63dbd732a95450d46e5ee8ba31a9222355146
title: Index Configuration Collection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-index-configuration-collection-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-index-configuration-collection-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ea87bbac6b8c4fe252756195dbca21dc1ea4476585f8ee33987f801139b3008
products:
  - Revenue Cloud
---

# Index Configuration Collection

Output representation of the collection of index configuration details.

## JSON Example


```nolang
{
  "correlationId": "ad960cb6-392d-4d11-bac3-3824baedf67e",
  "errors": [],
  "indexConfigurations": [
    {
      "isSearchable": true,
      "name": "Name",
      "type": "Standard"
    }
  ],
  "metadata": {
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
  },
  "statusCode": "200"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`correlationId`|String|Unique token to track and associate related events or transactions across different components of the application. If unspecified, a Universally Unique Identifier (UUID) is generated.|Small, 62.0|62.0|
|`errors`|[Error Output](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-epc-error-output.md)[]|List of errors, if any.|Small, 62.0|62.0|
|`index​Configurations`|[Index Configuration Field](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-index-configuration-field-output.md)[]|Details of the index-configured fields.|Small, 62.0|62.0|
|`metadata`|[Metadata](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-metadata-output.md)[]|Details of the metadata for objects.|Small, 62.0|62.0|
|`statusCode`|String|Code that indicates the status of the request.|Small, 62.0|62.0|

