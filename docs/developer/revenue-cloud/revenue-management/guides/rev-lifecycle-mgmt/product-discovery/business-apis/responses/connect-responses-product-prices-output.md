---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9160a5dacc21e049029e4256a0680296fe824b04620f3e8be81e7be57a1ba2af
title: Product Prices
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/responses/connect-responses-product-prices-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-product-prices-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a4fb1a1247a7b710b92ae87ad8328f25d91fce2b99ee15455f024351269b092
products:
  - Revenue Cloud
---

# Product Prices

Output representation of the details of the product prices.

## JSON Example


```nolang
{
  "prices": [
    {
      "currencyIsoCode": "USD",
      "isDefault": true,
      "isDerived": false,
      "isSelected": false,
      "price": 7.99,
      "priceBookEntryId": "01uSG000004wTsEYAU",
      "priceBookId": "01sSG00000DQCjhYAH",
      "pricingModel": {
        "id": "0jPSG000000Avcv2AC",
        "name": "One Time",
        "pricingModelType": "OneTime"
      }
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`currencyIsoCode`|String|Currency ISO code of the given price.|Small, 67.0|67.0|
|`effectiveFrom`|String|Date from when the given price is effective.|Small, 67.0|67.0|
|`effectiveTo`|String|Date until when the given price is effective.|Small, 67.0|67.0|
|`isDefault`|Boolean|Indicates whether the given price is default (`true`) or not (`false`).|Small, 67.0|67.0|
|`isDerived`|Boolean|Indicates whether the given price is derived (`true`) or not (`false`).|Small, 67.0|67.0|
|`isSelected`|Boolean|Indicates whether the given price is selected (`true`) or not (`false`).|Small, 67.0|67.0|
|`price`|Double|Price of the product.|Small, 67.0|67.0|
|`priceBookEntryId`|String|Price book entry ID of the given price.|Small, 67.0|67.0|
|`priceBookId`|String|Price book ID of the given price.|Small, 67.0|67.0|
|`pricingModel`|[Pricing Model](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-pricing-model-output.md)[]|Pricing model of the given price.|Small, 67.0|67.0|

