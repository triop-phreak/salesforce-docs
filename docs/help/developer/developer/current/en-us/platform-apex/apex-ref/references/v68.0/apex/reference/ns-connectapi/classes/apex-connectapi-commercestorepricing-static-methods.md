---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94155952def5f346510050c3cdde58c4050774177402b3d63666922d22511971
title: CommerceStorePricing Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-commercestorepricing-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-commercestorepricing-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e69107936d6235879a1705d007a16f6e10bef242421e23472b902802bf402b2a
products:
  - Salesforce Platform
---

# CommerceStorePricing Class

Get product prices.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## CommerceStorePricing Methods

These methods are for `CommerceStorePricing`. All methods are static.

-   **[getProductPrice(webstoreId, productId, effectiveAccountId)](#getproductpricewebstoreid-productid-effectiveaccountid)**  


    Get the list and buyer price for a product.

-   **[getProductPrice(webstoreId, productId, effectiveAccountId, productSellingModelIds)](#getproductpricewebstoreid-productid-effectiveaccountid-productsellingmodelids)**  


    Get a product’s list and buyer price for specified product selling models.

-   **[getProductPrices(webstoreId, effectiveAccountId, productIds)](#getproductpriceswebstoreid-effectiveaccountid-productids)**  


    Get the prices for multiple products using multiple product IDs.

-   **[getProductPrices(webstoreId, effectiveAccountId, productIds, currencyIsoCode)](#getproductpriceswebstoreid-effectiveaccountid-productids-currencyisocode)**  


    Get the prices for multiple products using multiple product IDs and a currency ISO code.

-   **[getProductPrices(webstoreId, effectiveAccountId, pricingInput)](#getproductpriceswebstoreid-effectiveaccountid-pricinginput)**  


    Get the prices for multiple products.

-   **[getProductPrices(webstoreId, effectiveAccountId, pricingInput, currencyIsoCode)](#getproductpriceswebstoreid-effectiveaccountid-pricinginput-currencyisocode)**  


    Get the prices for multiple products using a currency ISO code.


### `getProductPrice(webstoreId, productId, effectiveAccountId)`

Get the list and buyer price for a product.

#### API Version

49.0

#### Available to Guest Users

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ProductPrice getProductPrice(String webstoreId, String productId, String effectiveAccountId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _productId_

    - : Type: String

      ID of the product.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.

#### Return Value

Type: [`ConnectApi.ProductPrice`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-product-price.md)

#### Usage

This method respects buyer entitlements and only users entitled to view product and price data can access it.

If a store is segmented into markets, this API looks at the language parameter appended to the URL to determine the shopper’s locale and returns the appropriate values.

### `getProductPrice(webstoreId, productId, effectiveAccountId, productSellingModelIds)`

Get a product’s list and buyer price for specified product selling models.

#### API Version

56.0

#### Available to Guest Users

56.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ProductPrice getProductPrice(String webstoreId, String productId, String effectiveAccountId, List<String> productSellingModelIds)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _productId_

    - : Type: String

      ID of the product.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.

- _productSellingModelIds_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of product selling model IDs for the product.

#### Return Value

Type: [`ConnectApi.ProductPrice`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-product-price.md)

### `getProductPrices(webstoreId, effectiveAccountId, productIds)`

Get the prices for multiple products using multiple product IDs.

#### API Version

54.0

#### Available to Guest Users

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.PricingResult getProductPrices(String webstoreId, String effectiveAccountId, List<String> productIds)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made. If `null`, the default value is determined from context.

- _productIds_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of product IDs for which you want to get prices.

#### Return Value

Type: [`ConnectApi.PricingResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-pricing-result.md)

#### Usage

This method respects buyer entitlements and only users entitled to view product and price data can access it.

If a store is segmented into markets, this API looks at the language parameter appended to the URL to determine the shopper’s locale and returns the appropriate values.

### `getProductPrices(webstoreId, effectiveAccountId, productIds, currencyIsoCode)`

Get the prices for multiple products using multiple product IDs and a currency ISO code.

#### API Version

57.0

#### Available to Guest Users

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.PricingResult getProductPrices(String webstoreId, String effectiveAccountId, List<String> productIds, String currencyIsoCode)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made. If `null`, the default value is determined from context.

- _productIds_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      List of product IDs for which you want to get prices.

- _currencyIsoCode_

    - : Type: String

      The currency ISO code of the products.

#### Return Value

Type: `ConnectApi.PricingResult`

#### Usage

This method respects buyer entitlements and only users entitled to view product and price data can access it.

If a store is segmented into markets, this API looks at the language parameter appended to the URL to determine the shopper’s locale and returns the appropriate values.

### `getProductPrices(webstoreId, effectiveAccountId, pricingInput)`

Get the prices for multiple products.

#### API Version

49.0

#### Available to Guest Users

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.PricingResult getProductPrices(String webstoreId, String effectiveAccountId, ConnectApi.PricingInput pricingInput)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made. If `null`, the default value is determined from context.

- _pricingInput_

    - : Type: [`ConnectApi.PricingInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-pricing.md)

      A `ConnectApi.PricingInput` body with the list of line items to price.

#### Return Value

Type: [`ConnectApi.PricingResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-pricing-result.md)

#### Usage

This method respects buyer entitlements and only users entitled to view product and price data can access it.

If a store is segmented into markets, this API looks at the language parameter appended to the URL to determine the shopper’s locale and returns the appropriate values.

### `getProductPrices(webstoreId, effectiveAccountId, pricingInput, currencyIsoCode)`

Get the prices for multiple products using a currency ISO code.

#### API Version

57.0

#### Available to Guest Users

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.PricingResult getProductPrices(String webstoreId, String effectiveAccountId, ConnectApi.PricingInput pricingInput, String currencyIsoCode)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made. If `null`, the default value is determined from context.

- _pricingInput_

    - : Type: [`ConnectApi.PricingInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-pricing.md)

      A `ConnectApi.PricingInput` body with the list of line items to price.

- _currencyIsoCode_

    - : Type: String

      The currency ISO code of the products.

#### Return Value

Type: `ConnectApi.PricingResult`

#### Usage

This method respects buyer entitlements and only users entitled to view product and price data can access it.

If a store is segmented into markets, this API looks at the language parameter appended to the URL to determine the shopper’s locale and returns the appropriate values.

