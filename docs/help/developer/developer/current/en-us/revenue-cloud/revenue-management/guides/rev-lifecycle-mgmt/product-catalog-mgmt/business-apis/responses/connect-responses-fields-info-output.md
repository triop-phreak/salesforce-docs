---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a11d5475206150597754202d27487f8d1e0975fb02f73ef86632c8e025dccb1
title: Fields Info
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-fields-info-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-fields-info-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ce78cb916ec44d5aca8e5eaac87728a1df413c2dfb8549558ad7e9ef03a6365
products:
  - Revenue Cloud
---

# Fields Info

Output representation of the metadata fields in an object.

## JSON Example


```nolang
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
        ]
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`customField​Id`|String|ID of the custom field.|Small, 62.0|62.0|
|`dataType`|String|Type of data.|Small, 62.0|62.0|
|`is​Configurable`|Boolean|Reserved for internal use.|Small, 62.0|62.0|
|`isFacetable​Configurable`|Boolean|Indicates whether the field is facetable (`true`) or not (`false`).|Small, 63.0|Small, 63.0|
|`isSearchable​Configurable`|Boolean|Indicates whether the field is searchable (`true`) or not (`false`).|Small, 63.0|Small, 63.0|
|`label`|String|Label of the object field.|Small, 62.0|62.0|
|`name`|String|Name of the object field.|Small, 62.0|62.0|
|`type`|String|Type of the object field.|Small, 62.0|62.0|

