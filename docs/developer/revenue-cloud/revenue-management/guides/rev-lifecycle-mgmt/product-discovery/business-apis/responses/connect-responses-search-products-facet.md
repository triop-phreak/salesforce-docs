---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e830b47a171e12eded02e2e4a746605247c63a74c15a8ce81e6050e93b232630
title: Search Products Facet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/responses/connect-responses-search-products-facet.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-search-products-facet.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0af07af709ec65c51eb033ef0e4a0d18b6919170901281ae022569ba914ca703
products:
  - Revenue Cloud
---

# Search Products Facet

Output representation of the details of the faceted search.

## JSON Example


```nolang
  "facets": [
    {
      "attributeType": "ProductStandard",
      "displayName": "Product Type",
      "displayRank": 2,
      "nameOrId": "Type",
      "values": [
        {
          "displayName": "Bundle",
          "nameOrId": "Bundle"
        }
      ]
    },
    {
      "attributeType": "ProductDynamicAttribute",
      "displayName": "Display",
      "displayRank": 3,
      "nameOrId": "0tjDU0000003K5BYAU",
      "values": [
        {
          "displayName": "1080p Built-in Display",
          "nameOrId": "1080p Built-in Display"
        },
        {
          "displayName": "2k Built-in Display",
          "nameOrId": "2k Built-in Display"
        },
        {
          "displayName": "4k Built-in Display",
          "nameOrId": "4k Built-in Display"
        }
      ]
    }
  ]
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`attribute​Type`|String|Search attribute type of the facet.|Small, 63.0|63.0|
|`display​Name`|String|Display name of the facet.|Small, 63.0|63.0|
|`display​Rank`|Integer|Display rank for the facet.|Small, 63.0|63.0|
|`nameOr​Id`|String|ID or the internal name of the facet.|Small, 63.0|63.0|
|`values`|[Facet Value](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-facet-value.md)[]|Values of the facet found in the search result. Sorted by display name in alphabetical order.|Medium, 63.0|63.0|

