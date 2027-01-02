---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d372faab525c2412abfcb477fe09b0a0358d688cfe1085c8d400df796fb98ca4
title: Facet Value
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-facet-value-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-facet-value-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0832f06750ee598b9d2b14d4e229dc63119474fcf684c39a8bba22f9d80a13a3
products:
  - Revenue Cloud
---

# Facet Value

Output representation of the facet values found in the search result.

## JSON Example


```nolang

      "values": [
        {
          "displayName": "Simple",
          "nameOrId": "Simple",
          "productCount": 9
        }
      ]
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`display​Name`|String|Display name of the facet value.|Small, 63.0|63.0|
|`nameOr​Id`|String|Facet value name or ID. Reserved for internal use.|Small, 63.0|63.0|
|`product​Count`| |Number of products in the search result that match the facet value.|Small, 63.0|63.0|

