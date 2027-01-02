---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cce8bd77ab82675af584e513e87553b12aa9d98bebf17e3f3970bcf6ad329f3f
title: Configurator Product Selling Model Option
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/responses/connect-responses-configurator-product-selling-model-option-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-configurator-product-selling-model-option-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1af73040bf4d09ee464475ead4a79fa6ac0aa9ef59dd0435032b179b8a9ecae
products:
  - Revenue Cloud
---

# Configurator Product Selling Model Option

Output representation of the product selling model option in a product configuration.

## JSON Example


```nolang

         "productSellingModelOptions": [
           {
             "id": "0iOxx000000009hEAA",
             "productId": "01txx0000006jmWAAQ",
             "productSellingModel": {
               "id": "0jPxx000000004rEAA",
            "name": "Termed Annually",
               "pricingTerm": 1,
               "pricingTermUnit": "Annual",
               "sellingModelType": "TermDefined",
               "status": "Active"
             },
             "productSellingModelId": "0jPxx000000004rEAA"
           },
           {
             "id": "0iOxx00000000PpEAI",
             "productId": "01txx0000006jmWAAQ",
             "productSellingModel": {
               "id": "0jPxx0000000085EAA",
               "name": "Evergreen Annually",
               "pricingTerm": 1,
               "pricingTermUnit": "Annual",
               "sellingModelType": "Evergreen",
               "status": "Active"
             },
             "productSellingModelId": "0jPxx0000000085EAA"
           }
         ]
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`id`|String|ID of the product selling model option.|Small, 60.0|60.0|
|`product​Id`|String|ID of the product that’s associated with the product selling model option.|Small, 60.0|60.0|
|`product​Selling​Model`|[Configurator Product Selling Model](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-configurator-product-selling-model-output.md)[]|Product selling model that’s associated with the product selling model option.|Small, 60.0|60.0|
|`product​Selling​ModelId`|String|ID of the product selling model that’s associated with the product selling model option.|Small, 60.0|60.0|

