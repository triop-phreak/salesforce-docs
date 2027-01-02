---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc7e859e460f81461763b6ea202af4de255a8ed7255a2b56df398461e5c4f424
title: Metadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-metadata-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-metadata-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1decc3df290afec8011c35ea5dab7c00ca13872b05a9ff0b60a6356a6ff5203f
products:
  - Revenue Cloud
---

# Metadata

Output representation of the metadata details for objects.

## JSON Example


```nolang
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
  }
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`objectInfos`|[Object Info](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-object-info-output.md)[]|Metadata details for objects.|Small, 62.0|62.0|

