---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06417fca20dbc0824da6d84f13a8b7a5642ababc19fd96bb880e6368a110fa45
title: Search Facet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-search-facet-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-search-facet-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9efb59a80594e79a237e16af52714cce376b57035fd342f6740ce110a3f141f7
products:
  - Revenue Cloud
---

# Search Facet

Output representation of the details of the faceted search.

## JSON Example


```nolang

  "facets":[
    {
      "attributeType": "ProductStandard",
      "displayName": "Product Type",
      "displayRank": 1,
      "displayType": "MultiSelect",
      "nameOrId": "Type",
      "values": [
        {
          "displayName": "Simple",
          "nameOrId": "Simple",
          "productCount": 9
        }
      ]
    },
    {
      "attributeType": "ProductStandard",
      "displayName": "Active",
      "displayRank": 2,
      "displayType": "MultiSelect",
      "nameOrId": "IsActive",
      "values": [
        {
          "displayName": "true",
          "nameOrId": "true",
          "productCount": 47
        }
      ]
    }
  ]
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`attribute​Type`|String|Search attribute type of the facet.|Small, 63.0|63.0|
|`display​Name`|String|Display name of the facet.|Small, 63.0|63.0|
|`display​Rank`|Integer|Display rank of the facet.|Small, 63.0|63.0|
|`display​Type`|String|Display type of the face.|Small, 63.0|63.0|
|`nameOr​Id`|String|Facet name or ID. Reserved for internal use.|Small, 63.0|63.0|
|`values`|[Facet Value](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-facet-value-output.md)[]|Values of the facet found in the search result. Sorted by display name in alphabetical order.|Small, 63.0|63.0|

