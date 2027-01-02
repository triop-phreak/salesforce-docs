---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc98eb39273be2f101e896551cc418187e14054179459f33dcd217ff845bea10
title: Fully Priced Product Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/business-apis/requests/connect-requests-eu-fully-priced-product-input.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/connect-requests-eu-fully-priced-product-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2f07c71e2796f78c7e76efb854742878847992f443a2564b0277ea9a0cb19a4
products:
  - Energy and Utilities
---

# Fully Priced Product Input

Provide product configuration context such as category, service points, and tariff attributes to price E&U products.

## JSON Example


```nolang

{
  "categoryCode": "RESIDENTIAL",
  "numberOfRecommendedProducts": 3,
  "priceBookId": "01sxx0000004AbcAAE",
  "servicePoints": [
    {
      "serviceType": "Electricity",
      "serviceZipCode": "94105"
    }
  ],
  "tariffAttributeValList": [
    {
      "attributeCode": "GREEN_ENERGY",
      "attributeValue": "true"
    }
  ]
}
            
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`categoryCode`|String|Category code for which fully priced products are requested.|Optional|67.0|
|`numberOfRecommendedProducts`|Integer|Maximum number of recommended parent products to return.|Optional|67.0|
|`priceBookId`|String|Price book ID used while computing fully priced products.|Optional|67.0|
|`servicePoints`|Object[]|Service point details with the context used for product pricing.|Optional|68.0|
|`tariffAttributeValList`|Object[]|Tariff attribute values applied during pricing calculations.|Optional|67.0|

