---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c0ea006c38f1c5e9541eb0bbeb1606eb51596579af21e79c9a49482971194e1
title: Get Fully Priced Products (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/business-apis/resources/connect-resources-eu-fully-priced-products.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/connect-resources-eu-fully-priced-products.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68763d1b3cd0d140142199a074c14b8da0018b087e06cc96833d56a88f1c86b5
products:
  - Energy and Utilities
---

# Get Fully Priced Products (POST)

Retrieve fully priced energy and utilities products by submitting service, consumption, and tariff inputs.

## Resource


```nolang
/connect/eu-sales/fully-priced-products
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/68.0/connect/eu-sales/fully-priced-products
```

Where `YOUR_INSTANCE` is a variable.

## Available Version

67.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example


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

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`categoryCode`|String|Category code for which fully priced products are requested.|Optional|67.0|
|`numberOfRecommendedProducts`|Integer|Maximum number of recommended parent products to return.|Optional|67.0|
|`priceBookId`|String|Price book ID used while computing fully priced products.|Optional|67.0|
|`servicePoints`|Object[]|Service point details with the context used for product pricing.|Optional|68.0|
|`tariffAttributeValList`|Object[]|Tariff attribute values applied during pricing calculations.|Optional|67.0|

## Response Body for POST

[Fully Priced Product Response](https://developer.salesforce.com/docs/industries/eu-developer-guide/responses/connect-responses-eu-fully-priced-product-output.md)

