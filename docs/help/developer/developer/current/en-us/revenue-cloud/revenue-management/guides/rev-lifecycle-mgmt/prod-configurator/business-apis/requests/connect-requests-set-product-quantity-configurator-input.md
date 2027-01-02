---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9af9953391ffce5a91d409567bd09d4a4d0d105dbf3f5e4cb51a7a96ce1d1e7c
title: Product Quantity Set Configurator Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/requests/connect-requests-set-product-quantity-configurator-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-set-product-quantity-configurator-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ada2a1863c2fa9accb498cf68e096d7b330e43fff74781b85b309808e848187
products:
  - Revenue Cloud
---

# Product Quantity Set Configurator Input

Input representation of the request to set the quantity of a product.

## JSON Example


```nolang
{
    "configuratorOptions": {
        "executePricing": true,
        "returnProductCatalogData": true,
        "qualifyAllProductsInTransaction": true,
        "validateProductCatalog": true,
        "validateAmendRenewCancel": true,
        "executeConfigurationRules": true,
        "addDefaultConfiguration": true
    },
    "qualificationContext": {
        "accountId": "001xx0000000001AAA",
        "contactId": "003xx00000000D7AAI"
    },
    "contextId": "008d27d7-e004-4906-a949-ee7d7c323c77",
    "quantity": 20,
    "transactionLinePath": "Quote.QuoteLineItem.Quantity"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`configurator​Options`|[Configurator Options Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-configurator-options-input.md)|List of the configuration options to execute.|Optional|60.0|
|`context​Id`|String|ID of the context object that’s being considered.|Required|60.0|
|`qualification​Context`|[User Context Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-configurator-user-context-input.md)|Context details that are used for the qualification rules.|Optional|60.0|
|`quantity`|Integer|Value of the product quantity.|Required|60.0|
|`transaction​Line​Path`|String[]|Path to the line item where the update to the quantity is applied. For example, Quote.QuoteLineItem.Quantity.|Required|60.0|

