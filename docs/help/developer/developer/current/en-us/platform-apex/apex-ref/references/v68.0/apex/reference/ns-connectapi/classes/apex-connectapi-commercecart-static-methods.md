---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c349cc7c580d1f5b8862f96f8dde29c1a61aa55fb9b12be8f34ef46dc8886a92
title: CommerceCart Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-commercecart-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-commercecart-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6b86dae12134d7d74c8e79f34dacd6ddb61c7a648238160a045d26357b4570e
products:
  - Salesforce Platform
---

# CommerceCart Class

Get, create, update, calculate, and delete carts. Get cart items, add items to carts, update and delete cart items.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## CommerceCart Methods

These methods are for `CommerceCart`. All methods are static.

-   **[addItemToCart(webstoreId, effectiveAccountId, activeCartOrId, cartItemInput, currencyIsoCode)](#additemtocartwebstoreid-effectiveaccountid-activecartorid-cartiteminput-currencyisocode)**  


    Add an item to a cart of a specific currency.

-   **[addItemToCart(webstoreId, effectiveAccountId, activeCartOrId, cartItemInput, currencyIsoCode, includeCartData)](#additemtocartwebstoreid-effectiveaccountid-activecartorid-cartiteminput-currencyisocode-includecartdata)**  


    Add an item to a cart of a specific currency.

-   **[addItemsToCart(webstoreId, effectiveAccountId, activeCartOrId, cartItems)](#additemstocartwebstoreid-effectiveaccountid-activecartorid-cartitems)**  


    Add a batch of up to 100 items to a cart.

-   **[addItemsToCart(webstoreId, effectiveAccountId, activeCartOrId, cartItems, currencyIsoCode)](#additemstocartwebstoreid-effectiveaccountid-activecartorid-cartitems-currencyisocode)**  


    Add a batch of up to 100 items to a cart of a specific currency.

-   **[addItemToCart(webstoreId, effectiveAccountId, activeCartOrId, cartItemInput)](#additemtocartwebstoreid-effectiveaccountid-activecartorid-cartiteminput)**  


    Add an item to a cart.

-   **[applyCartCoupon(webstoreId, effectiveAccountId, activeCartOrId, cartCouponInput)](#applycartcouponwebstoreid-effectiveaccountid-activecartorid-cartcouponinput)**  


     Apply a coupon to a cart. 

-   **[applyCartCoupon(webstoreId, effectiveAccountId, activeCartOrId, cartCouponInput, currencyIsoCode)](#applycartcouponwebstoreid-effectiveaccountid-activecartorid-cartcouponinput-currencyisocode)**  


    Apply a coupon to a cart.

-   **[copyCartToWishlist(webstoreId, effectiveAccountId, activeCartOrId, cartToWishlistInput)](#copycarttowishlistwebstoreid-effectiveaccountid-activecartorid-carttowishlistinput)**  


    Copy the products from a cart to a wishlist.

-   **[calculateCart(webstoreId, activeCartOrId, effectiveAccountId)](#calculatecartwebstoreid-activecartorid-effectiveaccountid)**  


    Calculate a cart.

-   **[calculateCart(webstoreId, activeCartOrId, effectiveAccountId, calculateCartInput)](#calculatecartwebstoreid-activecartorid-effectiveaccountid-calculatecartinput)**  


    Calculate a cart.

-   **[createCart(webstoreId, cart)](#createcartwebstoreid-cart)**  


    Create a cart.

-   **[createCartFromQuote(webstoreId, quoteId, cartFromQuoteInput)](#createcartfromquotewebstoreid-quoteid-cartfromquoteinput)**  


    Create a cart from an approved quote, or duplicate a draft quote into a cart by converting the quote into cart items.

-   **[createQuoteFromCart(webstoreId, activeCartOrId, createQuoteFromCartInput)](#createquotefromcartwebstoreid-activecartorid-createquotefromcartinput)**  


    Create a new quote from an active cart by converting cart items into quote line items.

-   **[cloneCart(webstoreId, activeCartOrId, targetEffectiveAccountId, targetType)](#clonecartwebstoreid-activecartorid-targeteffectiveaccountid-targettype)**  


    Clones an existing cart to create a secondary, read-only cart to support Pay Now functionality. Sets the guest cart status to `PendingDelete` in a B2B store.

-   **[deleteCart(webstoreId, effectiveAccountId, activeCartOrId)](#deletecartwebstoreid-effectiveaccountid-activecartorid)**  


    Delete a cart. Sets the guest cart status to `PendingDelete` in a B2B store or `Closed` in a D2C store.

-   **[deleteCartCoupon(webstoreId, effectiveAccountId, activeCartOrId, cartCouponId)](#deletecartcouponwebstoreid-effectiveaccountid-activecartorid-cartcouponid)**  


    Delete a coupon from a cart. 

-   **[deleteCartCoupon(webstoreId, effectiveAccountId, activeCartOrId, cartCouponId, currencyIsoCode)](#deletecartcouponwebstoreid-effectiveaccountid-activecartorid-cartcouponid-currencyisocode)**  


    Delete a coupon from a cart.

-   **[deleteCartItem(webstoreId, effectiveAccountId, activeCartOrId, cartItemId)](#deletecartitemwebstoreid-effectiveaccountid-activecartorid-cartitemid)**  


    Delete an item from a cart.

-   **[deleteInventoryReservation(webstoreId, activeCartOrId, effectiveAccountId) (Pilot)](#deleteinventoryreservationwebstoreid-activecartorid-effectiveaccountid-pilot)**  


    Delete an inventory reservation.

-   **[evaluateShipping(webstoreId, activeCartOrId, effectiveAccountId, cartEvaluateShippingInput)](#evaluateshippingwebstoreid-activecartorid-effectiveaccountid-cartevaluateshippinginput)**  


    Evaluate shipping costs for a cart.

-   **[evaluateTaxes(webstoreId, activeCartOrId, effectiveAccountId, cartEvaluateTaxInput)](#evaluatetaxeswebstoreid-activecartorid-effectiveaccountid-cartevaluatetaxinput)**  


    Evaluate taxes for a cart.

-   **[getCartCoupons(webstoreId, effectiveAccountId, activeCartOrId)](#getcartcouponswebstoreid-effectiveaccountid-activecartorid)**  


     Get coupons for a cart. 

-   **[getCartCoupons(webstoreId, effectiveAccountId, activeCartOrId, currencyIsoCode)](#getcartcouponswebstoreid-effectiveaccountid-activecartorid-currencyisocode)**  


    Get coupons for a cart.

-   **[getCartItemPromotion(webstoreId, effectiveAccountId, activeCartOrId, cartItemPromotionCollectionInput)](#getcartitempromotionwebstoreid-effectiveaccountid-activecartorid-cartitempromotioncollectioninput)**  


    Get promotions for a cart item.

-   **[getCartItemPromotion(webstoreId, effectiveAccountId, activeCartOrId, cartItemPromotionCollectionInput, currencyIsoCode)](#getcartitempromotionwebstoreid-effectiveaccountid-activecartorid-cartitempromotioncollectioninput-currencyisocode)**  


    Get a promotion for a cart item.

-   **[getCartItems(webstoreId, effectiveAccountId, activeCartOrId)](#getcartitemswebstoreid-effectiveaccountid-activecartorid)**  


    Get items in a cart.

-   **[getCartItems(webstoreId, effectiveAccountId, activeCartOrId, pageParam)](#getcartitemswebstoreid-effectiveaccountid-activecartorid-pageparam)**  


    Get a page of items in a cart.

-   **[getCartItems(webstoreId, effectiveAccountId, activeCartOrId, pageParam, sortParam)](#getcartitemswebstoreid-effectiveaccountid-activecartorid-pageparam-sortparam)**  


    Get a sorted page of items in a cart.

-   **[getCartItems(webstoreId, effectiveAccountId, activeCartOrId, pageParam, pageSize)](#getcartitemswebstoreid-effectiveaccountid-activecartorid-pageparam-pagesize)**  


    Get a specified size page of items in a cart.

-   **[getCartItems(webstoreId, effectiveAccountId, activeCartOrId, pageParam, pageSize, sortParam)](#getcartitemswebstoreid-effectiveaccountid-activecartorid-pageparam-pagesize-sortparam)**  


    Get a specified size, sorted page of items in a cart.

-   **[getCartItems(webstoreId, effectiveAccountId, activeCartOrId, productFields, pageParam, pageSize, sortParam)](#getcartitemswebstoreid-effectiveaccountid-activecartorid-productfields-pageparam-pagesize-sortparam)**  


    Get a specified size, sorted page of items filtered by product fields in a cart.

-   **[getCartItems(webstoreId, effectiveAccountId, activeCartOrId, productFields, pageParam, pageSize, sortParam, currencyIsoCode)](#getcartitemswebstoreid-effectiveaccountid-activecartorid-productfields-pageparam-pagesize-sortparam-currencyisocode)**  


    Get a specified size, sorted page of items filtered by product fields in a cart.

-   **[getCartItems(webstoreId, effectiveAccountId, activeCartOrId, productFields, pageParam, pageSize, sortParam, currencyIsoCode, includePromotions, includeCoupons)](#getcartitemswebstoreid-effectiveaccountid-activecartorid-productfields-pageparam-pagesize-sortparam-currencyisocode-includepromotions-includecoupons)**  


    Get a sorted page of items in a cart, including coupons and promotions.

-   **[getCartItems(webstoreId, effectiveAccountId, activeCartOrId, productFields, pageParam, pageSize, sortParam, currencyIsoCode, includePromotions, includeCoupons, pageNumber)](#getcartitemswebstoreid-effectiveaccountid-activecartorid-productfields-pageparam-pagesize-sortparam-currencyisocode-includepromotions-includecoupons-pagenumber)**  


    Get a specific, sorted page of items in a cart, including coupons and promotions.

-   **[getCartPromotions(webstoreId, effectiveAccountId, activeCartOrId)](#getcartpromotionswebstoreid-effectiveaccountid-activecartorid)**  


    Get promotions for a cart.

-   **[getCartPromotions(webstoreId, effectiveAccountId, activeCartOrId, currencyIsoCode)](#getcartpromotionswebstoreid-effectiveaccountid-activecartorid-currencyisocode)**  


    Get promotions for a cart in a specific currency.

-   **[getCartSummary(webstoreId, effectiveAccountId, activeCartOrId)](#getcartsummarywebstoreid-effectiveaccountid-activecartorid)**  


    Get a cart.

-   **[getCartSummary(webstoreId, effectiveAccountId, activeCartOrId, currencyIsoCode)](#getcartsummarywebstoreid-effectiveaccountid-activecartorid-currencyisocode)**  


    Get a cart in a specific currency.

-   **[getOrCreateActiveCartSummary(webstoreId, effectiveAccountId, activeCartOrId)](#getorcreateactivecartsummarywebstoreid-effectiveaccountid-activecartorid)**  


    Get a cart or create an active cart if one doesn’t exist.

-   **[getOrCreateActiveCartSummary(webstoreId, effectiveAccountId, activeCartOrId, currencyIsoCode)](#getorcreateactivecartsummarywebstoreid-effectiveaccountid-activecartorid-currencyisocode)**  


    Get a cart in a specific currency, or create an active cart if one doesn’t exist.

-   **[getProductCartItem(webstoreId, effectiveAccountId, activeCartOrId, productId, currencyIsoCode)](#getproductcartitemwebstoreid-effectiveaccountid-activecartorid-productid-currencyisocode)**  


    Get cart items of a specific product.

-   **[getProductCartItems(webstoreId, effectiveAccountId, activeCartOrId, pageSize, pageNumber, currencyIsoCode)](#getproductcartitemswebstoreid-effectiveaccountid-activecartorid-pagesize-pagenumber-currencyisocode)**  


    Get the items in a cart, sorted by product ID.

-   **[makeCartPrimary(webstoreId, activeCartOrId, effectiveAccountId)](#makecartprimarywebstoreid-activecartorid-effectiveaccountid)**  


    Make a secondary cart a primary cart.

-   **[preserveGuestCart(webstoreId, effectiveAccountId, activeCartOrId, currencyIsoCode)](#preserveguestcartwebstoreid-effectiveaccountid-activecartorid-currencyisocode)**  


    Preserve cart contents when a guest logs in as an authenticated customer. Sets the guest cart status to `PendingDelete` in a B2B store or `Closed` in a D2C store.

-   **[setCartMessagesVisibility(webstoreId, activeCartOrId, effectiveAccountId, messageVisibility)](#setcartmessagesvisibilitywebstoreid-activecartorid-effectiveaccountid-messagevisibility)**  


    Set the visibility for cart messages.

-   **[updateCartItem(webstoreId, effectiveAccountId, activeCartOrId, cartItemId, cartItem)](#updatecartitemwebstoreid-effectiveaccountid-activecartorid-cartitemid-cartitem)**  


    Update an item in a cart.

-   **[updateCartItem(webstoreId, effectiveAccountId, activeCartOrId, cartItemId, cartItem, currencyIsoCode)](#updatecartitemwebstoreid-effectiveaccountid-activecartorid-cartitemid-cartitem-currencyisocode)**  


    Update an item in a cart of a specific currency.

-   **[updateCartItem(webstoreId, effectiveAccountId, activeCartOrId, cartItemId, cartItem, currencyIsoCode, includeCartData)](#updatecartitemwebstoreid-effectiveaccountid-activecartorid-cartitemid-cartitem-currencyisocode-includecartdata)**  


    Update an item in a cart of a specific currency.

-   **[upsertInventoryReservation(webstoreId, activeCartOrId, effectiveAccountId, cartInventoryReservationInput) (Pilot)](#upsertinventoryreservationwebstoreid-activecartorid-effectiveaccountid-cartinventoryreservationinput-pilot)**  


    Create or update an inventory reservation.


### `addItemToCart(webstoreId, effectiveAccountId, activeCartOrId, cartItemInput, currencyIsoCode)`

Add an item to a cart of a specific currency.

#### API Version

57.0

#### Available to Guest Users

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartItem addItemToCart(String webstoreId, String effectiveAccountId, String activeCartOrId, ConnectApi.CartItemInput cartItemInput, String currencyIsoCode)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _activeCartOrId_

    - : Type: String Use active only for B2B Aura stores; all other stores must use current.

      ID of the cart, `active`, or `current`. The `current` value indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

- _cartItemInput_

    - : Type: [`ConnectApi.CartItemInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cart-item.md)

      A `ConnectApi.CartItemInput` object representing an item to add to the cart.

- _currencyIsoCode_

    - : Type: String

      The currency ISO code of the cart.

#### Return Value

Type: [`ConnectApi.CartItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-item.md)

#### Usage

Buyers with read access to carts can add, update, and delete items in carts.

This method respects buyer View Product entitlements and only users entitled to view product data can access it.

### `addItemToCart(webstoreId, effectiveAccountId, activeCartOrId, cartItemInput, currencyIsoCode, includeCartData)`

Add an item to a cart of a specific currency.

#### API Version

64.0

#### Available to Guest Users

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartItem addItemToCart(String webstoreId, String effectiveAccountId, String activeCartOrId, ConnectApi.CartItemInput cartItemInput, String currencyIsoCode, Boolean includeCartData)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

- _cartItemInput_

    - : Type: [`ConnectApi.CartItemInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cart-item.md)

      A `ConnectApi.CartItemInput` object representing an item to add to the cart.

- _currencyIsoCode_

    - : Type: String

      The currency ISO code of the cart.

- _includeCartData_

    - : Type: Boolean

      Specifies whether to return a collection of cart items in the response (`true`) or not (`false`). If unspecified, the default value is `false`. This parameter is supported for D2C stores with Faster Add-to-Cart disabled. The cart must also have fewer than 25 items.

#### Return Value

Type: [`ConnectApi.CartItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-item.md)

#### Usage

Buyers with read access to carts can add, update, and delete items in carts.

This method respects buyer View Product entitlements and only users entitled to view product data can access it.

### `addItemsToCart(webstoreId, effectiveAccountId, activeCartOrId, cartItems)`

Add a batch of up to 100 items to a cart.

#### API Version

49.0

#### Available to Guest Users

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.BatchResult[] addItemsToCart(String webstoreId, String effectiveAccountId, String activeCartOrId, List<ConnectApi.BatchInput> cartItems)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value is available in version 50.0 and later and indicates a cart with a status that isn’t `Closed` or `PendingDelete`.

- _cartItems_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.BatchInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-batch.md)>

      The list can contain up to 100 `ConnectApi.BatchInput` objects. In the `ConnectApi.BatchInput` constructor, the input object must be [`ConnectApi.CartItemInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cart-item.md).

#### Return Value

Type: [`ConnectApi.BatchResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-batch-result.md)[]

The `ConnectApi.BatchResult.getResult()` method returns a [`ConnectApi.CartItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-item.md) object.

The returned objects correspond to each of the input objects and are returned in the same order as the input objects.

The method call fails only if an error occurs that affects the entire operation (such as a parsing failure). If an individual object causes an error, the error is embedded within the `ConnectApi.BatchResult` list.

#### Usage

Buyers with read access to carts can add, update, and delete items in carts.

This method respects buyer View Product entitlements and only users entitled to view product data can access it.

### `addItemsToCart(webstoreId, effectiveAccountId, activeCartOrId, cartItems, currencyIsoCode)`

Add a batch of up to 100 items to a cart of a specific currency.

#### API Version

57.0

#### Available to Guest Users

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.BatchResult[] addItemsToCart(String webstoreId, String effectiveAccountId, String activeCartOrId, List<ConnectApi.BatchInput> cartItems, String currencyIsoCode)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value is available in version 50.0 and later and indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

- _cartItems_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.BatchInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-batch.md)>

      The list can contain up to 100 `ConnectApi.BatchInput` objects. In the `ConnectApi.BatchInput` constructor, the input object must be [`ConnectApi.CartItemInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cart-item.md).

- _currencyIsoCode_

    - : Type: String

      The currency ISO code of the cart.

#### Return Value

Type: [`ConnectApi.BatchResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-batch-result.md)[]

The `ConnectApi.BatchResult.getResult()` method returns a [`ConnectApi.CartItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-item.md) object.

The returned objects correspond to each of the input objects and are returned in the same order as the input objects.

The method call fails only if an error occurs that affects the entire operation (such as a parsing failure). If an individual object causes an error, the error is embedded within the `ConnectApi.BatchResult` list.

#### Usage

Buyers with read access to carts can add, update, and delete items in carts.

This method respects buyer View Product entitlements and only users entitled to view product data can access it.

### `addItemToCart(webstoreId, effectiveAccountId, activeCartOrId, cartItemInput)`

Add an item to a cart.

#### API Version

49.0

#### Available to Guest Users

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartItem addItemToCart(String webstoreId, String effectiveAccountId, String activeCartOrId, ConnectApi.CartItemInput cartItemInput)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value is available in version 50.0 and later and indicates a cart with a status that isn’t `Closed` or `PendingDelete`.

- _cartItemInput_

    - : Type: [`ConnectApi.CartItemInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cart-item.md)

      A `ConnectApi.CartItemInput` object representing an item to add to the cart.

#### Return Value

Type: [`ConnectApi.CartItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-item.md)

#### Usage

Buyers with read access to carts can add, update, and delete items in carts.

This method respects buyer View Product entitlements and only users entitled to view product data can access it.

### `applyCartCoupon(webstoreId, effectiveAccountId, activeCartOrId, cartCouponInput)`

 Apply a coupon to a cart. 

#### API Version

54.0

#### Available to Guest Users

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartCouponCollection applyCartCoupon(String webstoreId, String effectiveAccountId, String activeCartOrId, ConnectApi.cartCouponInput cartCouponInput)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value is available in version 50.0 and later and indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

- _cartCouponInput_

    - : Type: [`ConnectApi.cartCouponInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cart-coupon.md)

      Coupon code for the coupon.

#### Return Value

Type: [`ConnectApi.CartCouponCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-coupon-collection.md)

### `applyCartCoupon(webstoreId, effectiveAccountId, activeCartOrId, cartCouponInput, currencyIsoCode)`

Apply a coupon to a cart.

#### API Version

57.0

#### Available to Guest Users

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartCouponCollection applyCartCoupon(String webstoreId, String effectiveAccountId, String activeCartOrId, ConnectApi.cartCouponInput cartCouponInput, String currencyIsoCode)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

- _cartCouponInput_

    - : Type: [`ConnectApi.cartCouponInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cart-coupon.md)

      Coupon code for the coupon.

- _currencyIsoCode_

    - : Type: String

      Currency ISO code of the cart.

#### Return Value

Type: [`ConnectApi.CartCouponCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-coupon-collection.md)

### `copyCartToWishlist(webstoreId, effectiveAccountId, activeCartOrId, cartToWishlistInput)`

Copy the products from a cart to a wishlist.

#### API Version

50.0

#### Available to Guest Users

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartToWishlistResult copyCartToWishlist(String webstoreId, String effectiveAccountId, String activeCartOrId, ConnectApi.CartToWishlistInput cartToWishlistInput)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value is available in version 50.0 and later and indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

- _cartToWishlistInput_

    - : Type: [`ConnectApi.CartToWishlistInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cart-to-wishlist.md)

      A `ConnectApi.CartToWishlistInput` object indicating the wishlist to copy products to.

#### Return Value

Type: [`ConnectApi.CartToWishlistResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-to-wishlist-result.md)

### `calculateCart(webstoreId, activeCartOrId, effectiveAccountId)`

Calculate a cart.

#### API Version

62.0

#### Available to Guest Users

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CalculateCartResult calculateCart(String webstoreId, String activeCartOrId, String effectiveAccountId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

#### Return Value

Type: [`ConnectApi.CalculateCartResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-summary-result.md)

#### Usage

Buyers with read access to carts can add, update, and delete items in carts.

This method respects buyer View Product entitlements and only users entitled to view product data can access it.

### `calculateCart(webstoreId, activeCartOrId, effectiveAccountId, calculateCartInput)`

Calculate a cart.

#### API Version

63.0

#### Available to Guest Users

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CalculateCartResult calculateCart(String webstoreId, String activeCartOrId, String effectiveAccountId, ConnectApi.CalculateCartInput calculateCartInput)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _calculateCartInput_

    - : Type: [`ConnectApi.CalculateCartInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cart-calculate.md)

      A `ConnectApi.CalculateCartInput` object representing any custom fields for the cart.

#### Return Value

Type: [`ConnectApi.CalculateCartResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-summary-result.md)

#### Usage

Buyers with read access to carts can add, update, and delete items in carts.

This method respects buyer View Product entitlements and only users entitled to view product data can access it.

### `createCart(webstoreId, cart)`

Create a cart.

#### API Version

49.0

#### Available to Guest Users

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartSummary createCart(String webstoreId, ConnectApi.CartInput cart)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _cart_

    - : Type: [`ConnectApi.CartInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cart.md)

      A `ConnectApi.CartInput` object representing a cart.

#### Return Value

Type: [`ConnectApi.CartSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-summary.md)

#### Usage

Buyers with read access to carts can create and delete carts.

### `createCartFromQuote(webstoreId, quoteId, cartFromQuoteInput)`

Create a cart from an approved quote, or duplicate a draft quote into a cart by converting the quote into cart items.

This method performs one of the following operations based on the quote status:

-   Create Cart from Quote—

    -   Create a cart from a quote only when its status is Approved or Accepted, as initiated by the Accept & Buy action on the My Quotes page of the B2B storefront.
    -   All items are added at the negotiated and discounted prices.
    -   A quote can be converted to a cart only once if the resulting cart is used to place an order. After the order is placed, the same quote can't be reused.
    -   If the cart is cleared after conversion (before placing an order), the quote can be converted to a cart again.
-   Duplicate Quote to Cart—

    -   Duplicate the quote to cart, as initiated by the Duplicate to Cart action on the My Quotes page of the B2B storefront. This operation isn't supported only for quotes in Approved or Accepted status.
    -   All items are added at their original prices.

Duplicate-to-cart and convert-to-cart operations succeed only when the cart has no matching products. For example, if both the quote and the cart contain Product A, the API returns an error. Partial conversion or duplication, promotions, and bonus products aren't supported.

Supported product types by license:

-   Simple products: Supported with B2B Commerce only or B2B Commerce and Revenue Cloud licenses.
-   Static bundles: Supported only with the B2B Commerce and Revenue Cloud license.
-   Dynamic bundles: Supported only with the B2B Commerce and Revenue Cloud license.
-   Subscription products: Not supported with either B2B Commerce Only or B2B Commerce and Revenue Cloud licenses.

#### API Version

67.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartFromQuoteOutput createCartFromQuote(String webstoreId, String quoteId, ConnectApi.CartFromQuoteInput cartFromQuoteInput)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _quoteId_

    - : Type: String

      ID of the quote to convert to a cart.

- _cartFromQuoteInput_

    - : Type: [`ConnectApi.CartFromQuoteInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cart-from-quote.md)

      Representation for creating a cart from a quote.

#### Return Value

Type: [`ConnectApi.CartFromQuoteOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-from-quote-output.md)

### `createQuoteFromCart(webstoreId, activeCartOrId, createQuoteFromCartInput)`

Create a new quote from an active cart by converting cart items into quote line items.

To access the method, your org must have the B2B Commerce license. The method is available only to authenticated users.

This method is used to create a quote from an active cart, retaining pricing and customer details. Buyers can also specify an expiration date and add comments for negotiation.

**note:** Carts must contain at least one product to create a quote. Empty carts return an error. Promotions and bonus products aren't supported.

Supported product types by license:

-   Simple products—Supported with B2B Commerce Only or B2B Commerce and Revenue Cloud licenses.
-   Static bundles—Supported only with the B2B Commerce and Revenue Cloud licenses.
-   Dynamic bundles—Supported only with the B2B Commerce and Revenue Cloud licenses.
-   Subscription products—Not supported with either B2B Commerce Only or B2B Commerce and Revenue Cloud licenses.

#### API Version

66.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CreateQuoteFromCartOutput createQuoteFromCart(String webstoreId, String activeCartOrId, ConnectApi.CreateQuoteFromCartInput createQuoteFromCartInput)`



#### Parameters

- _webstoreId_

    - : Type: String

      Description

- _activeCartOrId_

    - : Type: String

      Description

- _createQuoteFromCartInput_

    - : Type: [`ConnectApi.CreateQuoteFromCartInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-create-quote-from-cart.md)

      Description

#### Return Value

Type: [`ConnectApi.CreateQuoteFromCartOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-create-quote-from-cart-output.md)

### `cloneCart(webstoreId, activeCartOrId, targetEffectiveAccountId, targetType)`

Clones an existing cart to create a secondary, read-only cart to support Pay Now functionality. Sets the guest cart status to `PendingDelete` in a B2B store.

#### API Version

60.0

#### Available to Guest Users

60.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartSummary cloneCart(String webstoreId, String activeCartOrId, String targetEffectiveAccountId, String targetType)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value is available in version 50.0 and later and indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

- _targetEffectiveAccountId_

    - : Type: String

      Effective Account ID associated with the cloned cart.

- _targetType_

    - : Type: String

      Type of the cloned cart. Value is `PayNowReadOnly`.

#### Return Value

Type: [`ConnectApi.CartSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-summary.md)

#### Usage

The cloneCart method is valid only for the Pay Now feature. See [Salesforce Pay Now for Embedded Payment Solutions](https://help.salesforce.com/s/articleView?language=en_US&id=sf.pay_now_intro_prereqs.htm).

### `deleteCart(webstoreId, effectiveAccountId, activeCartOrId)`

Delete a cart. Sets the guest cart status to `PendingDelete` in a B2B store or `Closed` in a D2C store.

#### API Version

49.0

#### Available to Guest Users

54.0

#### Requires Chatter

No

#### Signature

`public static Void deleteCart(String webstoreId, String effectiveAccountId, String activeCartOrId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value is available in version 50.0 and later and indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

#### Return Value

Type: Void

#### Usage

Buyers with read access to carts can create and delete carts.

### `deleteCartCoupon(webstoreId, effectiveAccountId, activeCartOrId, cartCouponId)`

Delete a coupon from a cart. 

#### API Version

54.0

#### Available to Guest Users

57.0

#### Requires Chatter

No

#### Signature

`public static Void deleteCartCoupon(String webstoreId, String effectiveAccountId, String activeCartOrId, String cartCouponId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value is available in version 50.0 and later and indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

- _cartCouponId_

    - : Type: String

      ID of the cart coupon.

#### Return Value

Type: Void

### `deleteCartCoupon(webstoreId, effectiveAccountId, activeCartOrId, cartCouponId, currencyIsoCode)`

Delete a coupon from a cart.

#### API Version

57.0

#### Available to Guest Users

57.0

#### Requires Chatter

No

#### Signature

`public static Void deleteCartCoupon(String webstoreId, String effectiveAccountId, String activeCartOrId, String cartCouponId, String currencyIsoCode)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

- _cartCouponId_

    - : Type: String

      ID of the cart coupon.

- _currencyIsoCode_

    - : Type: String

      Currency ISO code of the cart.

#### Return Value

Type: Void

### `deleteCartItem(webstoreId, effectiveAccountId, activeCartOrId, cartItemId)`

Delete an item from a cart.

#### API Version

49.0

#### Available to Guest Users

54.0

#### Requires Chatter

No

#### Signature

`public static Void deleteCartItem(String webstoreId, String effectiveAccountId, String activeCartOrId, String cartItemId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value is available in version 50.0 and later and indicates a cart with a status that isn’t `Closed` or `PendingDelete`.

- _cartItemId_

    - : Type: String

      ID of the cart item.

#### Return Value

Type: Void

#### Usage

Buyers with read access to carts can add, update, and delete items in carts.

### `deleteInventoryReservation(webstoreId, activeCartOrId, effectiveAccountId)` (Pilot)

Delete an inventory reservation.

#### API Version

**note:** This feature is not generally available and is being piloted with certain Customers subject to additional terms and conditions. It is not part of your purchased Services. This feature is subject to change, may be discontinued with no notice at any time in Salesforce’s sole discretion, and Salesforce may never make this feature generally available. Make your purchase decisions only on the basis of generally available products and features. This feature is made available on an AS IS basis and use of this feature is at your sole risk.

58.0

#### Available to Guest Users

58.0

#### Requires Chatter

No

#### Signature

`public static Void deleteInventoryReservation(String webstoreId, String activeCartOrId, String effectiveAccountId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

#### Return Value

Type: Void

### `evaluateShipping(webstoreId, activeCartOrId, effectiveAccountId, cartEvaluateShippingInput)`

Evaluate shipping costs for a cart.

#### API Version

63.0

#### Available to Guest Users

63.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CalculateCartResult evaluateShipping(String webstoreId, String activeCartOrId, String effectiveAccountId, ConnectApi.CartEvaluateShippingInput cartEvaluateShippingInput)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _cartEvaluateShippingInput_

    - : Type: [`ConnectApi.CartEvaluateShippingInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cart-evaluate-shipping.md)

      A `ConnectApi.CartEvaluateShippingInput` object representing a shipping address and any custom fields.

#### Return Value

Type: [`ConnectApi.CalculateCartResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-summary-result.md)

#### Usage

Buyers with read access to carts can add, update, and delete items in carts.

This method respects buyer View Product entitlements and only users entitled to view product data can access it.

### `evaluateTaxes(webstoreId, activeCartOrId, effectiveAccountId, cartEvaluateTaxInput)`

Evaluate taxes for a cart.

#### API Version

63.0

#### Available to Guest Users

63.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CalculateCartResult evaluateTaxes(String webstoreId, String activeCartOrId, String effectiveAccountId, ConnectApi.CartEvaluateTaxInput cartEvaluateTaxInput)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _cartEvaluateTaxInput_

    - : Type: [`ConnectApi.CartEvaluateTaxInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cart-evaluate-tax.md)

      A `ConnectApi.CartEvaluateTaxInput` object representing a shipping address and any custom fields.

#### Return Value

Type: [`ConnectApi.CalculateCartResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-summary-result.md)

#### Usage

Buyers with read access to carts can add, update, and delete items in carts.

This method respects buyer View Product entitlements and only users entitled to view product data can access it.

### `getCartCoupons(webstoreId, effectiveAccountId, activeCartOrId)`

 Get coupons for a cart. 

#### API Version

54.0

#### Available to Guest Users

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartCouponCollection getCartCoupons(String webstoreId, String effectiveAccountId, String activeCartOrId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value is available in version 50.0 and later and indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

#### Return Value

Type: [`ConnectApi.CartCouponCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-coupon-collection.md)

### `getCartCoupons(webstoreId, effectiveAccountId, activeCartOrId, currencyIsoCode)`

Get coupons for a cart.

#### API Version

57.0

#### Available to Guest Users

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartCouponCollection getCartCoupons(String webstoreId, String effectiveAccountId, String activeCartOrId, String currencyIsoCode)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

#### Return Value

Type: [`ConnectApi.CartCouponCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-coupon-collection.md)

### `getCartItemPromotion(webstoreId, effectiveAccountId, activeCartOrId, cartItemPromotionCollectionInput)`

Get promotions for a cart item.

#### API Version

52.0

#### Available to Guest Users

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartItemPromotionCollectionOutputRepresentation getCartItemPromotion(String webstoreId, String effectiveAccountId, String activeCartOrId, ConnectApi.CartItemPromotionCollectionInputRepresentation cartItemPromotionCollectionInput)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

- _cartItemPromotionCollectionInput_

    - : Type: [`ConnectApi.CartItemPromotionCollectionInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cart-item-promotion-collection.md)

      Promotions for a cart item.

#### Return Value

Type: [`ConnectApi.CartItemPromotionCollectionOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-item-promotion-collection-output.md)

### `getCartItemPromotion(webstoreId, effectiveAccountId, activeCartOrId, cartItemPromotionCollectionInput, currencyIsoCode)`

Get a promotion for a cart item.

#### API Version

57.0

#### Available to Guest Users

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartItemPromotionCollectionOutputRepresentation getCartItemPromotion(String webstoreId, String effectiveAccountId, String activeCartOrId, ConnectApi.CartItemPromotionCollectionInputRepresentation cartItemPromotionCollectionInput, String currencyIsoCode)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

- _cartItemPromotionCollectionInput_

    - : Type: [`ConnectApi.CartItemPromotionCollectionInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cart-item-promotion-collection.md)

      Promotions for a cart item.

- _currencyIsoCode_

    - : Type: String

      Currency ISO code of the cart.

#### Return Value

Type: [`ConnectApi.CartItemPromotionCollectionOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-item-promotion-collection-output.md)

### `getCartItems(webstoreId, effectiveAccountId, activeCartOrId)`

Get items in a cart.

#### API Version

49.0

#### Available to Guest Users

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartItemCollection getCartItems(String webstoreId, String effectiveAccountId, String activeCartOrId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value is available in version 50.0 and later and indicates a cart with a status that isn’t `Closed` or `PendingDelete`.

#### Return Value

Type: [`ConnectApi.CartItemCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-item-collection.md)

### `getCartItems(webstoreId, effectiveAccountId, activeCartOrId, pageParam)`

Get a page of items in a cart.

#### API Version

49.0

#### Available to Guest Users

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartItemCollection getCartItems(String webstoreId, String effectiveAccountId, String activeCartOrId, String pageParam)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value is available in version 50.0 and later and indicates a cart with a status that isn’t `Closed` or `PendingDelete`.

- _pageParam_

    - : Type: String

      Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

#### Return Value

Type: [`ConnectApi.CartItemCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-item-collection.md)

### `getCartItems(webstoreId, effectiveAccountId, activeCartOrId, pageParam, sortParam)`

Get a sorted page of items in a cart.

#### API Version

49.0

#### Available to Guest Users

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartItemCollection getCartItems(String webstoreId, String effectiveAccountId, String activeCartOrId, String pageParam, ConnectApi.CartItemSortOrder sortParam)`



#### Parameters

**_webstoreId_**

Type: String

ID of the webstore.

**_effectiveAccountId_**

Type: String

ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

**_activeCartOrId_**

Type: String

ID of the cart, `active`, or `current`. The `current` value is available in version 50.0 and later and indicates a cart with a status that isn’t `Closed` or `PendingDelete`.

**_pageParam_**

Type: String

Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_sortParam_**

Type: [`ConnectApi.CartItemSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicartitemsortorder)

Sort order for items in a cart. Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `NameAsc`—Sorts by name in ascending alphabetical order (A–Z).
-   `NameDesc`—Sorts by name in descending alphabetical order (Z–A).
-   `SalesPriceAsc`—Sorts from lowest to highest negotiated price.
-   `SalesPriceDesc`—Sorts from highest to lowest negotiated price.

If `null`, the default is `CreatedDateDesc`.

#### Return Value

Type: [`ConnectApi.CartItemCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-item-collection.md)

### `getCartItems(webstoreId, effectiveAccountId, activeCartOrId, pageParam, pageSize)`

Get a specified size page of items in a cart.

#### API Version

49.0

#### Available to Guest Users

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartItemCollection getCartItems(String webstoreId, String effectiveAccountId, String activeCartOrId, String pageParam, Integer pageSize)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value is available in version 50.0 and later and indicates a cart with a status that isn’t `Closed` or `PendingDelete`.

- _pageParam_

    - : Type: String

      Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.CartItemCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-item-collection.md)

### `getCartItems(webstoreId, effectiveAccountId, activeCartOrId, pageParam, pageSize, sortParam)`

Get a specified size, sorted page of items in a cart.

#### API Version

49.0

#### Available to Guest Users

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartItemCollection getCartItems(String webstoreId, String effectiveAccountId, String activeCartOrId, String pageParam, Integer pageSize, ConnectApi.CartItemSortOrder sortParam)`



#### Parameters

**_webstoreId_**

Type: String

ID of the webstore.

**_effectiveAccountId_**

Type: String

ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

**_activeCartOrId_**

Type: String

ID of the cart, `active`, or `current`. The `current` value is available in version 50.0 and later and indicates a cart with a status that isn’t `Closed` or `PendingDelete`.

**_pageParam_**

Type: String

Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.CartItemSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicartitemsortorder)

Sort order for items in a cart. Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `NameAsc`—Sorts by name in ascending alphabetical order (A–Z).
-   `NameDesc`—Sorts by name in descending alphabetical order (Z–A).
-   `SalesPriceAsc`—Sorts from lowest to highest negotiated price.
-   `SalesPriceDesc`—Sorts from highest to lowest negotiated price.

If `null`, the default is `CreatedDateDesc`.

#### Return Value

Type: [`ConnectApi.CartItemCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-item-collection.md)

### `getCartItems(webstoreId, effectiveAccountId, activeCartOrId, productFields, pageParam, pageSize, sortParam)`

Get a specified size, sorted page of items filtered by product fields in a cart.

#### API Version

49.0

#### Available to Guest Users

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartItemCollection getCartItems(String webstoreId, String effectiveAccountId, String activeCartOrId, String productFields, String pageParam, Integer pageSize, ConnectApi.CartItemSortOrder sortParam)`



#### Parameters

**_webstoreId_**

Type: String

ID of the webstore.

**_effectiveAccountId_**

Type: String

ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

**_activeCartOrId_**

Type: String

ID of the cart, `active`, or `current`. The `current` value is available in version 50.0 and later and indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

**_productFields_**

Type: String

Comma-separated list of up to 15 product fields. Results include fields that you have access to. Some product fields (such as `productName` and `sku`) are returned even when not included in the _productFields_ parameter.

**_pageParam_**

Type: String

Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.CartItemSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicartitemsortorder)

Sort order for items in a cart. Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `NameAsc`—Sorts by name in ascending alphabetical order (A–Z).
-   `NameDesc`—Sorts by name in descending alphabetical order (Z–A).
-   `SalesPriceAsc`—Sorts from lowest to highest negotiated price.
-   `SalesPriceDesc`—Sorts from highest to lowest negotiated price.

If `null`, the default is `CreatedDateDesc`.

#### Return Value

Type: [`ConnectApi.CartItemCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-item-collection.md)

### `getCartItems(webstoreId, effectiveAccountId, activeCartOrId, productFields, pageParam, pageSize, sortParam, currencyIsoCode)`

Get a specified size, sorted page of items filtered by product fields in a cart.

#### API Version

57.0

#### Available to Guest Users

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartItemCollection getCartItems(String webstoreId, String effectiveAccountId, String activeCartOrId, String productFields, String pageParam, Integer pageSize, ConnectApi.CartItemSortOrder sortParam, String currencyIsoCode)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value is available in version 50.0 and later and indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

- _productFields_

    - : Type: String

      Comma-separated list of up to 15 product fields. Results include fields that you have access to. Some product fields (such as `productName` and `sku`) are returned even when not included in the _productFields_ parameter.

- _pageParam_

    - : Type: String

      Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

- _currencyIsoCode_

    - : Type: String

      Currency ISO code of the cart.

#### Return Value

Type: [`ConnectApi.CartItemCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-item-collection.md)

### `getCartItems(webstoreId, effectiveAccountId, activeCartOrId, productFields, pageParam, pageSize, sortParam, currencyIsoCode, includePromotions, includeCoupons)`

Get a sorted page of items in a cart, including coupons and promotions.

#### API Version

59.0

#### Available to Guest Users

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartItemCollection getCartItems(String webstoreId, String effectiveAccountId, String activeCartOrId, String productFields, String pageParam, Integer pageSize, ConnectApi.CartItemSortOrder sortParam, String currencyIsoCode, Boolean includePromotions, Boolean includeCoupons)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value is available in version 50.0 and later and indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

- _productFields_

    - : Type: String

      Comma-separated list of up to 15 product fields. Results include fields that you have access to. Some product fields (such as `productName` and `sku`) are returned even when not included in the _productFields_ parameter.

- _pageParam_

    - : Type: String

      Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

- _includePromotions_

    - : Type: Boolean

      Indicates whether to include coupons (`True`) or not (`False`)

- _includeCoupons_

    - : Type: Boolean

      Indicates whether to include promotions (`True`) or not (`False`).

#### Return Value

Type: [`ConnectApi.CartItemCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-item-collection.md)

### `getCartItems(webstoreId, effectiveAccountId, activeCartOrId, productFields, pageParam, pageSize, sortParam, currencyIsoCode, includePromotions, includeCoupons, pageNumber)`

Get a specific, sorted page of items in a cart, including coupons and promotions.

#### API Version

60.0

#### Available to Guest Users

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartItemCollection getCartItems(String webstoreId, String effectiveAccountId, String activeCartOrId, String productFields, String pageParam, Integer pageSize, ConnectApi.CartItemSortOrder sortParam, String currencyIsoCode, Boolean includePromotions, Boolean includeCoupons, Integer pageNumber)`



#### Parameters

**_webstoreId_**

Type: String

ID of the webstore.

**_effectiveAccountId_**

Type: String

ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

**_activeCartOrId_**

Type: String

ID of the cart, `active`, or `current`. The `current` value is available in version 50.0 and later and indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

**_productFields_**

Type: String

Comma-separated list of up to 15 product fields. Results include fields that you have access to. Some product fields (such as `productName` and `sku`) are returned even when not included in the _productFields_ parameter.

**_pageParam_**

Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

Description

**_pageSize_**

Type: Integer

Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.CartItemSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicartitemsortorder)

Sort order for items in a cart. Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `NameAsc`—Sorts by name in ascending alphabetical order (A–Z).
-   `NameDesc`—Sorts by name in descending alphabetical order (Z–A).
-   `SalesPriceAsc`—Sorts from lowest to highest negotiated price.
-   `SalesPriceDesc`—Sorts from highest to lowest negotiated price.

If `null`, the default is `CreatedDateDesc`.

**_includePromotions_**

Type: Boolean

Indicates whether to include coupons (`True`) or not (`False`)

**_includeCoupons_**

Type: Boolean

Indicates whether to include promotions (`True`) or not (`False`).

**_pageNumber_**

Type: Integer

Specifies the requested page number.

#### Return Value

Type: [`ConnectApi.CartItemCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-item-collection.md)

### `getCartPromotions(webstoreId, effectiveAccountId, activeCartOrId)`

Get promotions for a cart.

#### API Version

53.0

#### Available to Guest Users

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartPromotionCollection getCartPromotions(String webstoreId, String effectiveAccountId, String activeCartOrId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

#### Return Value

Type: [`ConnectApi.CartPromotionCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-promotion-collection.md)

### `getCartPromotions(webstoreId, effectiveAccountId, activeCartOrId, currencyIsoCode)`

Get promotions for a cart in a specific currency.

#### API Version

57.0

#### Available to Guest Users

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartPromotionCollection getCartPromotions(String webstoreId, String effectiveAccountId, String activeCartOrId, String currencyIsoCode)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

- _currencyIsoCode_

    - : Type: String

      Currency ISO code of the cart.

#### Return Value

Type: [`ConnectApi.CartPromotionCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-promotion-collection.md)

### `getCartSummary(webstoreId, effectiveAccountId, activeCartOrId)`

Get a cart.

#### API Version

49.0

#### Available to Guest Users

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartSummary getCartSummary(String webstoreId, String effectiveAccountId, String activeCartOrId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value is available in version 50.0 and later and indicates a cart with a status that isn’t `Closed` or `PendingDelete`. If you specify `active` and there isn’t an active cart, you get an error.

#### Return Value

Type: [`ConnectApi.CartSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-summary.md)

### `getCartSummary(webstoreId, effectiveAccountId, activeCartOrId, currencyIsoCode)`

Get a cart in a specific currency.

#### API Version

57.0

#### Available to Guest Users

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartSummary getCartSummary(String webstoreId, String effectiveAccountId, String activeCartOrId, String currencyIsoCode)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value is available in version 50.0 and later and indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

- _currencyIsoCode_

    - : Type: String

      Currency ISO code of the cart.

#### Return Value

Type: [`ConnectApi.CartSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-summary.md)

### `getOrCreateActiveCartSummary(webstoreId, effectiveAccountId, activeCartOrId)`

Get a cart or create an active cart if one doesn’t exist.

#### API Version

49.0

#### Available to Guest Users

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartSummary getOrCreateActiveCartSummary(String webstoreId, String effectiveAccountId, String activeCartOrId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value is available in version 50.0 and later and indicates a cart with a status that isn’t `Closed` or `PendingDelete`. If you specify `active` and there isn’t an active cart, one is created.

#### Return Value

Type: [`ConnectApi.CartSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-summary.md)

#### Usage

Buyers with read access to carts can create and delete carts.

### `getOrCreateActiveCartSummary(webstoreId, effectiveAccountId, activeCartOrId, currencyIsoCode)`

Get a cart in a specific currency, or create an active cart if one doesn’t exist.

#### API Version

57.0

#### Available to Guest Users

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartSummary getOrCreateActiveCartSummary(String webstoreId, String effectiveAccountId, String activeCartOrId, String currencyIsoCode)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value is available in version 50.0 and later and indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

- _currencyIsoCode_

    - : Type: String

      Currency ISO code of the cart.

#### Return Value

Type: [`ConnectApi.CartSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-summary.md)

#### Usage

Buyers with read access to carts can create and delete carts.

### `getProductCartItem(webstoreId, effectiveAccountId, activeCartOrId, productId, currencyIsoCode)`

Get cart items of a specific product.

#### API Version

60.0

#### Available to Guest Users

60.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ProductCartItem getProductCartItem(String webstoreId, String effectiveAccountId, String activeCartOrId, String productId, String currencyIsoCode)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the web store.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If unspecified, the default value is determined from context.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value is available in version 50.0 and later and indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

- _currencyIsoCode_

    - : Type: String

      Currency ISO code of the cart.

- _webstoreId_

    - : Type: String

      ID of the product.

#### Return Value

Type: [`ConnectApi.ProductCartItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-product-cart-item.md)

### `getProductCartItems(webstoreId, effectiveAccountId, activeCartOrId, pageSize, pageNumber, currencyIsoCode)`

Get the items in a cart, sorted by product ID.

#### API Version

60.0

#### Available to Guest Users

60.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ProductCartItemCollection getProductCartItems(String webstoreId, String effectiveAccountId, String activeCartOrId, Integer pageSize, Integer pageNumber, String currencyIsoCode)`



#### Parameters

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value is available in version 50.0 and later and indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

- _currencyIsoCode_

    - : Type: String

      Currency ISO code of the cart.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If unspecified, the default value is determined from context.

- _pageNumber_

    - : Type: Integer

      Specifies the requested page number.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you don’t specify a value, the default size is 25.

- _webstoreId_

    - : Type: String

      ID of the web store.

#### Return Value

Type: [`ConnectApi.ProductCartItemCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-product-cart-item-collection.md)

### `makeCartPrimary(webstoreId, activeCartOrId, effectiveAccountId)`

Make a secondary cart a primary cart.

#### API Version

53.0

#### Available to Guest Users

56.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.CommerceActionResult makeCartPrimary(String webstoreId, String activeCartOrId, String effectiveAccountId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value is available in version 50.0 and later and indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

#### Return Value

Type: [`ConnectApi.CommerceActionResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-commerce-action-result.md)

### `preserveGuestCart(webstoreId, effectiveAccountId, activeCartOrId, currencyIsoCode)`

Preserve cart contents when a guest logs in as an authenticated customer. Sets the guest cart status to `PendingDelete` in a B2B store or `Closed` in a D2C store.

#### API Version

60.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.PreserveCart preserveGuestCart(String webstoreId, String effectiveAccountId, String activeCartOrId, String currencyIsoCode)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made. If null, the default value is determined from context.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value is available in version 50.0 and later and indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

- _currencyIsoCode_

    - : Type: String

      The currency ISO code of the cart.

#### Return Value

Type: [`ConnectApi.PreserveCart`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-preserve-cart-output.md)

### `setCartMessagesVisibility(webstoreId, activeCartOrId, effectiveAccountId, messageVisibility)`

Set the visibility for cart messages.

#### API Version

50.0

#### Available to Guest Users

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartMessagesVisibilityResult setCartMessagesVisibility(String webstoreId, String activeCartOrId, String effectiveAccountId, ConnectApi.CartMessagesVisibilityInput messageVisibility)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value is available in version 50.0 and later and indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _messageVisibility_

    - : Type: [`ConnectApi.CartMessagesVisibilityInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cart-messages-visibility.md)

      A `ConnectApi.CartMessagesVisibilityInput` object specifying the visibility setting.

#### Return Value

Type: [`ConnectApi.CartMessagesVisibilityResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-messages-visibility-result.md)

### `updateCartItem(webstoreId, effectiveAccountId, activeCartOrId, cartItemId, cartItem)`

Update an item in a cart.

#### API Version

49.0

#### Available to Guest Users

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartItem updateCartItem(String webstoreId, String effectiveAccountId, String activeCartOrId, String cartItemId, ConnectApi.CartItemInput cartItem)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value is available in version 50.0 and later and indicates a cart with a status that isn’t `Closed` or `PendingDelete`.

- _cartItemId_

    - : Type: String

      ID of the cart item.

- _cartItem_

    - : Type: [`ConnectApi.CartItemInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cart-item.md)

      A `ConnectApi.CartItemInput` object representing a cart item to update.

#### Return Value

Type: [`ConnectApi.CartItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-item.md)

#### Usage

Buyers with read access to carts can add, update, and delete items in carts.

This method respects buyer View Product entitlements and only users entitled to view product data can access it.

### `updateCartItem(webstoreId, effectiveAccountId, activeCartOrId, cartItemId, cartItem, currencyIsoCode)`

Update an item in a cart of a specific currency.

#### API Version

57.0

#### Available to Guest Users

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartItem updateCartItem(String webstoreId, String effectiveAccountId, String activeCartOrId, String cartItemId, ConnectApi.CartItemInput cartItem, String currencyIsoCode)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value is available in version 50.0 and later and indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

- _cartItemId_

    - : Type: String

      ID of the cart item.

- _cartItem_

    - : Type: [`ConnectApi.CartItemInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cart-item.md)

      A `ConnectApi.CartItemInput` object representing a cart item to update.

- _currencyIsoCode_

    - : Type: String

      The currency ISO code of the cart.

#### Return Value

Type: [`ConnectApi.CartItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-item.md)

#### Usage

Buyers with read access to carts can add, update, and delete items in carts.

This method respects buyer View Product entitlements and only users entitled to view product data can access it.

### `updateCartItem(webstoreId, effectiveAccountId, activeCartOrId, cartItemId, cartItem, currencyIsoCode, includeCartData)`

Update an item in a cart of a specific currency.

#### API Version

64.0

#### Available to Guest Users

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartItem updateCartItem(String webstoreId, String effectiveAccountId, String activeCartOrId, String cartItemId, ConnectApi.CartItemInput cartItem, String currencyIsoCode, Boolean includeCartData)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value is available in version 50.0 and later and indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

- _cartItemId_

    - : Type: String

      ID of the cart item.

- _cartItem_

    - : Type: [`ConnectApi.CartItemInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cart-item.md)

      A `ConnectApi.CartItemInput` object representing a cart item to update.

- _currencyIsoCode_

    - : Type: String

      The currency ISO code of the cart.

- _currencyIsoCode_

    - : Type: String

      Description

- _includeCartData_

    - : Type: Boolean

      Specifies whether to return a collection of cart items in the response (`true`) or not (`false`). If unspecified, the default value is `false`. This parameter is supported for D2C stores with Faster Add-to-Cart disabled. The cart must also have fewer than 25 items.

#### Return Value

Type: [`ConnectApi.CartItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-item.md)

#### Usage

Buyers with read access to carts can add, update, and delete items in carts.

This method respects buyer View Product entitlements and only users entitled to view product data can access it.

### `upsertInventoryReservation(webstoreId, activeCartOrId, effectiveAccountId, cartInventoryReservationInput)` (Pilot)

Create or update an inventory reservation.

#### API Version

**note:** This feature is not generally available and is being piloted with certain Customers subject to additional terms and conditions. It is not part of your purchased Services. This feature is subject to change, may be discontinued with no notice at any time in Salesforce’s sole discretion, and Salesforce may never make this feature generally available. Make your purchase decisions only on the basis of generally available products and features. This feature is made available on an AS IS basis and use of this feature is at your sole risk.

58.0

#### Available to Guest Users

58.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CartInventoryReservationOutputRepresentation upsertInventoryReservation(String webstoreId, String activeCartOrId, String effectiveAccountId, ConnectApi.CartInventoryReservationInputRepresentation cartInventoryReservationInput)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _activeCartOrId_

    - : Type: String

      ID of the cart, `active`, or `current`. The `current` value indicates a cart with a status that isn’t `Closed` or `PendingDelete`. Use active only for B2B Aura stores; all other stores must use current.

- _effectiveAccountId_

    - : Type: String

      ID of the buyer account or guest buyer profile for which the request is made.If `null`, the default value is determined from context.

- _cartInventoryReservationInput_

    - : Type: [`ConnectApi.CartInventoryReservationInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cart-inventory-reservation.md)

      A `ConnectApi.CartInventoryReservationInputRepresentation` input class indicating the reservation duration.

#### Return Value

Type: [`ConnectApi.CartInventoryReservationOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cart-inventory-reservation-output.md)

