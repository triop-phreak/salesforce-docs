---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5599003d059b0b5c12d6262dd5e96b799f47ba15f58e01bdb1e44b92461de411
title: deleteCart(cartInput)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/commerce-cart/reference-lightning-commerce-cart-delete-cart.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-commerce-cart-delete-cart.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f97c35738df4e8581ba1f973e4db438fcf61d92c16a7c92790dfdece2e7b2fc3
products:
  - Salesforce Platform
---
# `deleteCart(cartInput)`

Deletes a cart in a webstore.

## Syntax

```javascript
import { deleteCart } from 'lightning/commerceCartApi';
deleteCart(cartInput: object): Promise<void>
```

## Commerce API Resource

```
DELETE /commerce/webstores/{webstoreId}/carts/{activeCartOrId}
```

`deleteCart` uses this [Commerce API resource](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_carts_cart.htm).

## Parameters

- `webstoreId`—(Required) The ID of the webstore. The ID prefix is `0ZE`.
- `activeCartOrId`—(Required) The ID of the cart to delete, or the string `active` to target the buyer's active cart.
- `version`—(Required) The API version for the adapter, for example, `v62.0`. Without this parameter, the call doesn't fire.
- `effectiveAccountId`—(Optional) The effective account ID for the cart operation.

## Returns

The return type is `void`. On success, the server returns `204 No Content`. On error, the `Promise` rejects with an error object containing an `errorCode` and a `message`.

## Usage

`deleteCart` is an imperative function, not a `@wire` adapter. Call it in response to a user action.

```javascript
import { LightningElement, api } from 'lwc';
import { deleteCart } from 'lightning/commerceCartApi';

export default class DeleteCartExample extends LightningElement {
  @api webstoreId;
  @api cartId;

  async handleDeleteCart() {
    try {
      await deleteCart({
        webstoreId: this.webstoreId,
        activeCartOrId: this.cartId,
        version: 'v62.0',
      });
      console.log('Cart deleted successfully');
    } catch (error) {
      console.error('Error deleting cart:', error);
    }
  }
}
```

## Error Handling

If the call fails, the `Promise` rejects with an error object containing an `errorCode` and a `message`.

**See Also**

- [`createCart(cartInput)`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-commerce-cart-create-cart.md)
