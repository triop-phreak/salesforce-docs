---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 874afc6511a8b6366336704e5456469abd33a577c54b6f2a6f7fd465d32df3e1
title: Product Pricing Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/business-apis/requests/connect-requests-eu-product-pricing-details-input.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/connect-requests-eu-product-pricing-details-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db29a35c491d6ec1bf28353d62fd4dc3bf92793766039e1ccb7e4bf2388ab169
products:
  - Energy and Utilities
---

# Product Pricing Details Input

Submit product, consumption, and weighting parameters to calculate detailed pricing for a specific product.

## JSON Example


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

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`attributeValList`|Object[]|Attribute overrides used to influence product pricing behavior.|Optional|68.0|
|`consumptionList`|Object[]|Consumption entries per service type and frequency.|Optional|68.0|
|`priceBookId`|String|Price book ID to use for calculating pricing.|Optional|68.0|
|`productId`|String|Product ID for which detailed pricing is requested.|Optional|68.0|
|`weightingParameters`|Object[]|Weighting parameters applied during product configuration and pricing.|Optional|68.0|

