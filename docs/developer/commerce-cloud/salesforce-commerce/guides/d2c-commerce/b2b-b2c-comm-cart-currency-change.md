---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a4892f5ca776f5fee0fde1011aa3c768df75b2b4340673b6df0506f5a23fae3
title: Handle Currency Changes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/guides/d2c-commerce/b2b-b2c-comm-cart-currency-change.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-cart-currency-change.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d69313e1fea2a18e580563e98071f3965b8839096f01673dca44032101c3e32
products:
  - B2B Commerce
---
# Handle Currency Changes

## Switch Currency for an Existing Active Cart

Commerce carts don’t automatically support currency changes. If your store supports multiple currencies, we recommend that you deactivate the currency picker when a customer places an item in the cart. However, you can create a custom process to handle currency changes when items are in the cart. First create a secondary cart to move existing items into, and then set the desired currency for the new cart.

Make sure that products and price books are set up correctly in each currency that your store supports.

1.  Create a new cart in the new currency. Use [Commerce Webstore Carts](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_carts.htm).

2.  Add items from the previous cart to the new cart. Use [Commerce Webstore Cart Items](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_cart_items.htm) or [Commerce Webstore Cart Items, Batch](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_cart_items_batch.htm).

3.  Delete the previous cart. Use the DELETE method on [Commerce Webstore Cart](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_cart.htm).

4.  Set the new cart as the primary cart. Use [Commerce Webstore Cart, Make Primary](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_commerce_webstore_cart_make_primary.htm).

## Set Currency When Creating a New Cart

To allow buyers to shop in a non-default currency, you can specify a currency when creating a new cart. This creates the cart in the user's preferred currency without changing the account's default currency.

**note:** Ensure that you provide the `currencyIsoCode` value in uppercase, for example, `EUR` when creating or retrieving the cart.

- When creating a cart using the [Commerce Webstore Carts](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartCollection) API, set the `currencyIsoCode` parameter to specify a currency different from the account’s default. This overrides the account’s default currency for that specific cart only.
- The account’s default currency remains unchanged, preventing conflicts when multiple users from the same account shop in different currencies.

  For example, your account Account1 defaults to `USD`, but you want to shop in `EUR`. Include `"currencyIsoCode": "EUR"` when creating the cart. The system creates your cart in `EUR`, while other users in Account1 continue shopping in `USD`.

- To retrieve a cart created with a non-default currency, include the same `currencyIsoCode` you used during creation in your GET request to the [Get Cart Item Collection](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=getCartItemCollection) API.
