---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b6eae70796eb97d1ddf9c1cf253e9cf3ff19c4fc1d7fa67d886217d4da6a22e
title: Catalog Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-catalog-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-catalog-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e655a28795f9da77e42cfde8fce267039aaecdeed83ae734a2ff4b894abc6b10
products:
  - Revenue Cloud
---

# Catalog Output

Output representation of the catalog definition.

## JSON Example


```nolang
catalogs": [
    {
      "catalogType": "Sales",
      "code": "CAT009",
      "description": "SmartBytes B2B Catalog",
      "effectiveEndDate": "31-07-2023",
      "effectiveStartDate": "24-07-2023",
      "id": "0ZS1Q000000XbZAWA0",
      "name": "SmartBytes B2B Catalog",
      "numberOfCategories": 8
    }
]
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`catalog​Type`|String|The category of an entry in the catalog, which is customizable. For example, catalog types, such as sellable products, services, parts, technical services, or technical resources.|Small, 60.0|60.0|
|`code`|String|Unique ID associated with the catalog.|Small, 60.0|60.0|
|`description`|String|Description of the catalog. If data translation is set up and specified in the org, the translated description is available.|Small, 60.0|60.0|
|`effective​EndDate`|String|Date and time from when the catalog isn't available to the end users.|Small, 60.0|60.0|
|`effective​Start​Date`|String|Date and time from when the catalog is available to the end users.|Small, 60.0|60.0|
|`id`|String|ID of the catalog.|Small, 60.0|60.0|
|`name`|String|Name of the catalog. If data translation is set up and specified in the org, the translated description is available.|Small, 60.0|60.0|
|`numberOf​Categories`|Integer|Number of categories in the catalog.|Small, 60.0|60.0|

