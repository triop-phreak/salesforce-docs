---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8175fd3f226f6d29a5aa0a4c7dbc88a19a0313bfa91170426487156ac3e28c7
title: Get Product Pricing Details (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/business-apis/resources/connect-resources-eu-product-pricing-details.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/connect-resources-eu-product-pricing-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f158614c6778d96845e6012be0089648c6e78d7e9820bb4e627bdb79301d8e80
products:
  - Energy and Utilities
---

# Get Product Pricing Details (POST)

Retrieve product pricing details, including child products and calculated pricing attributes, for a given product context.

## Resource


```nolang
/connect/eu-sales/product-pricing-details
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/68.0/connect/eu-sales/product-pricing-details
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
  "attributeValList": [
    {
      "attributeApiName": "CONTRACT_TERM",
      "attributeValue": "12",
      "serviceType": "Electricity"
    }
  ],
  "consumptionList": [
    {
      "frequency": "Monthly",
      "serviceType": "Electricity",
      "uom": "kWh",
      "value": "450"
    }
  ],
  "priceBookId": "01sxx0000004AbcAAE",
  "productId": "01txx0000000AbcAAE",
  "weightingParameters": []
}
            
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`attributeValList`|Object[]|Attribute overrides used to influence product pricing behavior.|Optional|68.0|
|`consumptionList`|Object[]|Consumption entries per service type and frequency.|Optional|68.0|
|`priceBookId`|String|Price book ID to use for calculating pricing.|Optional|68.0|
|`productId`|String|Product ID for which detailed pricing is requested.|Optional|68.0|
|`weightingParameters`|Object[]|Weighting parameters applied during product configuration and pricing.|Optional|68.0|

## Response Body for POST

[Product Pricing Details Response](https://developer.salesforce.com/docs/industries/eu-developer-guide/responses/connect-responses-eu-product-pricing-details-output.md)

