---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8d8db094eeb0f917706e3704176bbbaf8d0e9b75ecac33d26d67d4523a8d759
title: Product Set Quantity (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/resources/connect-resources-set-product-quantity.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-set-product-quantity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c706e855a6c2914e998a85ad9bde6a1ddeda8c77fe6732b03aad56733fff7ebd
products:
  - Revenue Cloud
---

# Product Set Quantity (POST)

Set the quantity of a product through the runtime system.

## Resource


```nolang
/connect/cpq/configurator/actions/set-product-quantity
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/cpq/configurator/actions/set-product-quantity
```

## Available Version

60.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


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

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`configurator​Options`|[Configurator Options Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-configurator-options-input.md)|List of the configuration options to execute.|Optional|60.0|
|`context​Id`|String|ID of the context object that’s being considered.|Required|60.0|
|`qualification​Context`|[User Context Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-configurator-user-context-input.md)|Context details that are used for the qualification rules.|Optional|60.0|
|`quantity`|Integer|Value of the product quantity.|Required|60.0|
|`transaction​Line​Path`|String[]|Path to the line item where the update to the quantity is applied. For example, Quote.QuoteLineItem.Quantity.|Required|60.0|

## Response Body for POST

[Product Quantity Set Configurator](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-set-product-quantity-configurator-output.md)

