---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb81d773bd110ea67830837280553b9a2039da60b7719bce224b2d8952dfb4a3
title: Catalog Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/responses/connect-responses-product-discovery-catalog-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-product-discovery-catalog-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 89ab5b2c26877e1abc69781460ac182e19a3a6929d78dd95062f8d9ab00d6004
products:
  - Revenue Cloud
---

# Catalog Details

Output representation of the details of a catalog definition.

## JSON Example


```nolang
{
  "catalogs": [
    {
      "customFields": {},
      "id": "0ZSSG000001875O4AQ",
      "name": "Hardware Catalog",
      "numberOfCategories": 4
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`catalogCode`|String|Unique ID associated with the catalog.|Small, 67.0|67.0|
|`catalogType`|String|Category of an entry in the catalog, which is customizable. For example, catalog types, such as sellable products, services, parts, technical services, or technical resources.|Small, 67.0|67.0|
|`customFields`|Map\<String, Object>|Details of the custom fields associated with a catalog.|Small, 67.0|67.0|
|`description`|String|Description of the catalog.|Small, 67.0|67.0|
|`effectiveEndDate`|String|Date and time from when the catalog isn’t available to the end users.|Small, 67.0|67.0|
|`effectiveStartDate`|String|Date and time from when the catalog is available to the end users.|Small, 67.0|67.0|
|`id`|String|ID of the catalog.|Small, 67.0|67.0|
|`name`|String|Name of the catalog.|Small, 67.0|67.0|
|`numberOfCategories`|Integer|Number of categories in the catalog.|Small, 67.0|67.0|
|`status`|String|Status of the catalog.|Small, 67.0|67.0|

