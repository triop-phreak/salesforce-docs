---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3040d4828a45680bbe10b4a4de449a038ca92c951b6a825c7096667d9b83817
title: Search Products Facet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/responses/connect-responses-search-products-facet.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-search-products-facet.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2b481229e67588e3451571c66647b5ef48aa903afd5ef4af814dee529630a60
products:
  - Industry Solutions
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
|`values`|[Facet Value](https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-facet-value.md)[]|Values of the facet found in the search result. Sorted by display name in alphabetical order.|Medium, 63.0|63.0|

