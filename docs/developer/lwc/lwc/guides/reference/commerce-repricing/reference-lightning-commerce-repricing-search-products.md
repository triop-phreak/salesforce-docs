---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc743e123fd788433d1a12fe9c788b9ed8463271028c1e26c4d5ef3088242268
title: searchProducts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/commerce-repricing/reference-lightning-commerce-repricing-search-products.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-commerce-repricing-search-products.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a072f605869a8b41add65124a66f0d36eae7c8591f7a2417c6149598400ef914
products:
  - Salesforce Platform
---
# `searchProducts`

Searches for products in a webstore. Use this wire adapter in Order Management repricing scenarios.

## Syntax

```javascript
import { LightningElement, wire } from 'lwc';
import { searchProducts } from 'lightning/commerceRepricingApi';

@wire(searchProducts, { webstoreId: string, version: string })
propertyOrFunction
```

## Commerce API Resource

```
GET /commerce/order-management/webstores/{webstoreId}/products
```

`searchProducts` uses this [Commerce API resource](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_search.htm).

## Parameters

- `webstoreId`—(Required) The ID of the webstore. The ID prefix is `0ZE`.
- `version`—(Required) The API version for the adapter, for example, `v62.0`. Without this parameter, the wire doesn't fire.
- `searchTerm`—(Optional) A keyword to search products by.
- `page`—(Optional) The page number of results to return.
- `pageSize`—(Optional) The number of results per page.
- `effectiveAccountId`—(Optional) The effective account ID for buyer-specific results.
- `facets`—(Optional) Facets to apply to the search.

## Returns

- `data`—A `ProductSearchOutputRepresentation` object with these fields:
  - `pageSize`—The number of results per page.
  - `totalRecordsFound`—The total number of products matching the search.
  - `pageNumber`—The current page number.
  - `products`—A list of matching products.
  - `facets`—A list of facets for the result set.
  - `success`—Indicates whether the request was successful.
  - `errors`—A list of errors, if any. Each error has `errorCode`, `message`, and `errorEntityId` fields.
- `error`—[`FetchResponse`](https://developer.salesforce.com/docs/platform/data/data-error.md)

## Usage

```javascript
import { LightningElement, wire } from 'lwc';
import { searchProducts } from 'lightning/commerceRepricingApi';

export default class SearchProductsExample extends LightningElement {
  webstoreId = '0ZExx0000000001';
  searchTerm = 'widget';

  @wire(searchProducts, {
    webstoreId: '$webstoreId',
    version: 'v62.0',
    searchTerm: '$searchTerm',
    page: 1,
    pageSize: 25,
  })
  searchResults;

  get products() {
    return this.searchResults?.data?.products;
  }

  get totalCount() {
    return this.searchResults?.data?.totalRecordsFound;
  }
}
```

## Error Handling

If the wire adapter encounters an error, `data` is `undefined` and `error` contains the error details.

**See Also**

- [`productDetails`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-commerce-repricing-product-details.md)
