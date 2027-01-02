---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21045569788d34fbb182f3f2cbffbf127d3aa3a5a5889a7347e2ff9f40f583ee
title: Repricing Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-repricing-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-repricing-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81f3263cd0b0060110f2b08766ca3ed57911a0550ff464040d99b559e71bdcc5
products:
  - Salesforce Platform
---

# Repricing Class

Perform functions related to repricing orders in Order Management.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## Repricing Methods

These methods are for `Repricing`. All methods are static.

-   **[productDetails(webstoreId, skuOrProductId, effectiveAccountId, currencyCode, locale)](#productdetailswebstoreid-skuorproductid-effectiveaccountid-currencycode-locale)**  


    Get details of a product in a web store.

-   **[searchProducts(webstoreId, searchTerm, pageParam, pageSize, effectiveAccountId, facets)](#searchproductswebstoreid-searchterm-pageparam-pagesize-effectiveaccountid-facets)**  


    Search products in a webstore.


### `productDetails(webstoreId, skuOrProductId, effectiveAccountId, currencyCode, locale)`

Get details of a product in a web store.

#### API Version

55.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ProductDetailsOutputRepresentation productDetails(String webstoreId, String skuOrProductId, String effectiveAccountId, String currencyCode, String locale)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the WebStore.

- _skuOrProductId_

    - : Type: String

      SKU or ID of the Product.

- _effectiveAccountId_

    - : Type: String

      Effective Account ID. Required for B2B stores. For other stores, pass null.

- _currencyCode_

    - : Type: String

      ISO currency code. If you pass null, the default store value is used.

- _locale_

    - : Type: String

      Locale. If you pass null, the default store value is used.

- _excludeAttributeSetInfo_

    - : Type: Boolean

      Specifies whether the attribute set information for the product is returned.

- _excludeBundleChildrenInfo_

    - : Type: Boolean

      Specifies whether the child product information for the product bundle is returned.

- _excludeMedia_

    - : Type: String

      Specifies whether the media groups and default images of the product are returned.

- _excludeQuantityRule_

    - : Type: Boolean

      Specifies whether the quantity rule information for the product is returned.

- _excludeVariationInfo_

    - : Type: Boolean

      Specifies whether the variation information for the product is returned.

- _excludePrices_

    - : Type: Boolean

      Specifies whether the prices for the product is returned.

#### Return Value

Type: [`ConnectApi.ProductDetailsOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-product-details-output.md)

### `searchProducts(webstoreId, searchTerm, pageParam, pageSize, effectiveAccountId, facets)`

Search products in a webstore.

#### API Version

59.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ProductSearchOutputRepresentation searchProducts(String webstoreId, String searchTerm, Integer pageParam, Integer pageSize, String effectiveAccountId, String facets)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _searchTerm_

    - : Type: String

      Term used for the search.

- _pageParam_

    - : Type: Integer

      Maximum number of search results pages to return. If you don't specify a value, the default is 1.

- _pageSize_

    - : Type: Integer

      Number of items per page. Valid values are from 1 through 100. If you don’t specify a value, the default size is 20.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If unspecified, defaults to the account ID for the context user.

- _facets_

    - : Type: String

      A list of facet names to filter the search.For example, `["size_medium", "color_red"]`is encoded to `WyJzaXplX21lZGl1bSIsICJjb2xvcl9yZWQiXQ==`

#### Return Value

Type: [`ConnectApi.ProductSearchOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-product-search-output.md)

