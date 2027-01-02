---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17dd7deebc29398d454629b0d381b7a1240099e225bb91c1071bb91d31e802c7
title: productDetails
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/commerce-repricing/reference-lightning-commerce-repricing-product-details.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-commerce-repricing-product-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 622624571e3674383a64834b5f4440b486430fcf6c77f372199352bf251d0586
products:
  - Salesforce Platform
---
# `productDetails`

Gets pricing and product details for a specific product in a webstore. Use this wire adapter in Order Management repricing scenarios.

## Syntax

```javascript
import { LightningElement, wire } from 'lwc';
import { productDetails } from 'lightning/commerceRepricingApi';

@wire(productDetails, { webstoreId: string, skuOrProductId: string, version: string })
propertyOrFunction
```

## Commerce API Resource

```
GET /commerce/order-management/webstores/{webstoreId}/products/{skuOrProductId}
```

`productDetails` uses this [Commerce API resource](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_product.htm).

## Parameters

- `webstoreId`—(Required) The ID of the webstore. The ID prefix is `0ZE`.
- `skuOrProductId`—(Required) The SKU or product ID to look up.
- `version`—(Required) The API version for the adapter, for example, `v62.0`. Without this parameter, the wire doesn't fire.
- `effectiveAccountId`—(Optional) The effective account ID for buyer-specific pricing and entitlements.
- `currencyCode`—(Optional) The ISO currency code for pricing, for example, `USD`.
- `locale`—(Optional) The locale for localized product content, for example, `en-US`.
- `excludeAttributeSetInfo`—(Optional) Set to `true` to exclude attribute set information from the response. Available in API version 44.0 and later.
- `excludeMedia`—(Optional) Set to `true` to exclude media from the response. Available in API version 44.0 and later.
- `excludeQuantityRule`—(Optional) Set to `true` to exclude the purchase quantity rule from the response. Available in API version 44.0 and later.
- `excludeVariationInfo`—(Optional) Set to `true` to exclude variation information from the response. Available in API version 44.0 and later.
- `excludePrices`—(Optional) Set to `true` to exclude prices from the response. Available in API version 44.0 and later.
- `excludeBundleChildrenInfo`—(Optional) Set to `true` to exclude bundle children information from the response. Available in API version 56.0 and later.

## Returns

- `data`—A `ProductDetailsOutputRepresentation` object with these fields:
  - `productId`—The product ID.
  - `stockKeepingUnit`—The SKU.
  - `name`—The product name.
  - `description`—The product description.
  - `productClass`—The product class. Valid values: `Bundle`, `Simple`, `Variation`, `VariationParent`, `Set`.
  - `totalChildrenCount`—The number of children for a bundle product.
  - `fields`—A map of requested product fields.
  - `variants`—A list of product variants.
  - `imageGroups`—A list of product media image groups.
  - `unitPrice`—The unit price.
  - `listPrice`—The list price.
  - `attributes`—A list of variation attributes.
  - `currencyIsoCode`—The ISO currency code.
  - `productQuantityRule`—The purchase quantity rule.
  - `childItems`—A list of bundle child items.
  - `success`—Indicates whether the request was successful.
  - `errors`—A list of errors, if any. Each error has `errorCode`, `message`, and `errorEntityId` fields.
- `error`—[`FetchResponse`](https://developer.salesforce.com/docs/platform/data/data-error.md)

## Usage

```javascript
import { LightningElement, wire } from 'lwc';
import { productDetails } from 'lightning/commerceRepricingApi';

export default class ProductDetailsExample extends LightningElement {
  webstoreId = '0ZExx0000000001';
  skuOrProductId = '01t000000000001';

  @wire(productDetails, {
    webstoreId: '$webstoreId',
    skuOrProductId: '$skuOrProductId',
    version: 'v62.0',
    effectiveAccountId: '$effectiveAccountId',
  })
  product;

  get productName() {
    return this.product?.data?.name;
  }

  get unitPrice() {
    return this.product?.data?.unitPrice;
  }
}
```

## Error Handling

If the wire adapter encounters an error, `data` is `undefined` and `error` contains the error details.

**See Also**

- [`searchProducts`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-commerce-repricing-search-products.md)
