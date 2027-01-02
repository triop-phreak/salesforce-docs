---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0cd39f966eec4b2ff2a8b275a4abe397594fc6a8df3ef463975e9f6768b31979
title: CommerceWishlist Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-commercewishlist-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-commercewishlist-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9dbfb8dc5651b13b821a1f0ecacef064831e536710125661611a7e039f619c3
products:
  - Salesforce Platform
---

# CommerceWishlist Class

Get, create, update, and delete wishlists. Add wishlists to carts. Get wishlist items, add items to wishlists, and delete wishlist items.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## CommerceWishlist Methods

These methods are for `CommerceWishlist`. All methods are static.

-   **[addItemToWishlist(webstoreId, wishlistId, wishlistItemInput)](#additemtowishlistwebstoreid-wishlistid-wishlistiteminput)**  


    Add an item to a wishlist for the context user.

-   **[addItemToWishlist(webstoreId, effectiveAccountId, wishlistId, wishlistItemInput)](#additemtowishlistwebstoreid-effectiveaccountid-wishlistid-wishlistiteminput)**  


    Add an item to a wishlist.

-   **[addWishlistToCart(webstoreId, wishlistId)](#addwishlisttocartwebstoreid-wishlistid)**  


    Add a wishlist to the active cart for the context user.

-   **[addWishlistToCart(webstoreId, wishlistId, effectiveAccountId)](#addwishlisttocartwebstoreid-wishlistid-effectiveaccountid)**  


    Add a wishlist to the active cart.

-   **[addWishlistToCartWithCartId(webstoreId, wishlistId, cartId)](#addwishlisttocartwithcartidwebstoreid-wishlistid-cartid)**  


    Add a wishlist to a cart.

-   **[addWishlistToCartWithCartId(webstoreId, wishlistId, cartId, effectiveAccountId)](#addwishlisttocartwithcartidwebstoreid-wishlistid-cartid-effectiveaccountid)**  


    Add a wishlist to a cart.

-   **[createWishlist(webstoreId, wishlistInput)](#createwishlistwebstoreid-wishlistinput)**  


    Create a wishlist for the context user.

-   **[createWishlist(webstoreId, effectiveAccountId, wishlistInput)](#createwishlistwebstoreid-effectiveaccountid-wishlistinput)**  


    Create a wishlist.

-   **[deleteWishlist(webstoreId, wishlistId)](#deletewishlistwebstoreid-wishlistid)**  


    Delete a wishlist for the context user.

-   **[deleteWishlist(webstoreId, effectiveAccountId, wishlistId)](#deletewishlistwebstoreid-effectiveaccountid-wishlistid)**  


    Delete a wishlist.

-   **[getWishlist(webstoreId, effectiveAccountId, wishlistId, productFields, sortItemsBy)](#getwishlistwebstoreid-effectiveaccountid-wishlistid-productfields-sortitemsby)**  


    Get a wishlist with product fields sorted by items.

-   **[getWishlist(webstoreId, effectiveAccountId, wishlistId, productFields, pageSize, sortItemsBy)](#getwishlistwebstoreid-effectiveaccountid-wishlistid-productfields-pagesize-sortitemsby)**  


    Get a wishlist with product fields sorted by items with a specified number of items per page.

-   **[getWishlistItems(webstoreId, effectiveAccountId, wishlistId, productFields, pageParam, sortItemsBy)](#getwishlistitemswebstoreid-effectiveaccountid-wishlistid-productfields-pageparam-sortitemsby)**  


    Get a page of sorted wishlist items with product fields.

-   **[getWishlistItems(webstoreId, effectiveAccountId, wishlistId, productFields, pageParam, pageSize, sortItemsBy)](#getwishlistitemswebstoreid-effectiveaccountid-wishlistid-productfields-pageparam-pagesize-sortitemsby)**  


    Get a page of specified size of sorted wishlist items with product fields.

-   **[getWishlistSummaries(webstoreId, effectiveAccountId, includeDisplayedList)](#getwishlistsummarieswebstoreid-effectiveaccountid-includedisplayedlist)**  


    Get wishlist summaries.

-   **[getWishlistSummaries(webstoreId, effectiveAccountId, includeDisplayedList, productFields, sortItemsBy)](#getwishlistsummarieswebstoreid-effectiveaccountid-includedisplayedlist-productfields-sortitemsby)**  


    Get wishlist summaries with product fields sorted by items.

-   **[getWishlistSummaries(webstoreId, effectiveAccountId, includeDisplayedList, productFields, pageSize, sortItemsBy)](#getwishlistsummarieswebstoreid-effectiveaccountid-includedisplayedlist-productfields-pagesize-sortitemsby)**  


    Get wishlist summaries with product fields sorted by items with a specified number of items per page.

-   **[removeWishlistItem(webstoreId, effectiveAccountId, wishlistId, wishlistItemId)](#removewishlistitemwebstoreid-effectiveaccountid-wishlistid-wishlistitemid)**  


    Remove an item from a wishlist.

-   **[updateWishlist(webstoreId, wishlistId, wishlistUpdateInput)](#updatewishlistwebstoreid-wishlistid-wishlistupdateinput)**  


    Update the name of a wishlist for the context user.

-   **[updateWishlist(webstoreId, effectiveAccountId, wishlistId, wishlistUpdateInput)](#updatewishlistwebstoreid-effectiveaccountid-wishlistid-wishlistupdateinput)**  


    Update the name of a wishlist.


### `addItemToWishlist(webstoreId, wishlistId, wishlistItemInput)`

Add an item to a wishlist for the context user.

#### API Version

49.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.WishlistItem addItemToWishlist(String webstoreId, String wishlistId, ConnectApi.WishlistItemInput wishlistItemInput)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _wishlistId_

    - : Type: String

      ID of the wishlist.

- _wishlistItemInput_

    - : Type: [`ConnectApi.WishlistItemInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-wishlist-item.md)

      A `ConnectApi.WishlistItemInput` body with the item to add to the wishlist.

#### Return Value

Type: [`ConnectApi.WishlistItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-wishlist-item.md)

#### Usage

This method respects buyer View Product entitlements and only users entitled to view product data can access it.

### `addItemToWishlist(webstoreId, effectiveAccountId, wishlistId, wishlistItemInput)`

Add an item to a wishlist.

#### API Version

49.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.WishlistItem addItemToWishlist(String webstoreId, String effectiveAccountId, String wishlistId, ConnectApi.WishlistItemInput wishlistItemInput)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

- _wishlistId_

    - : Type: String

      ID of the wishlist.

- _wishlistItemInput_

    - : Type: [`ConnectApi.WishlistItemInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-wishlist-item.md)

      A `ConnectApi.WishlistItemInput` body with the item to add to the wishlist.

#### Return Value

Type: [`ConnectApi.WishlistItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-wishlist-item.md)

#### Usage

This method respects buyer View Product entitlements and only users entitled to view product data can access it.

### `addWishlistToCart(webstoreId, wishlistId)`

Add a wishlist to the active cart for the context user.

#### API Version

49.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.WishlistToCartResult addWishlistToCart(String webstoreId, String wishlistId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _wishlistId_

    - : Type: String

      ID of the wishlist.

#### Return Value

Type: [`ConnectApi.WishlistToCartResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-wishlist-to-cart-result.md)

#### Usage

This method respects buyer View Product entitlements and only users entitled to view product data can access it.

### `addWishlistToCart(webstoreId, wishlistId, effectiveAccountId)`

Add a wishlist to the active cart.

#### API Version

49.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.WishlistToCartResult addWishlistToCart(String webstoreId, String wishlistId, String effectiveAccountId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _wishlistId_

    - : Type: String

      ID of the wishlist.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

#### Return Value

Type: [`ConnectApi.WishlistToCartResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-wishlist-to-cart-result.md)

#### Usage

This method respects buyer View Product entitlements and only users entitled to view product data can access it.

### `addWishlistToCartWithCartId(webstoreId, wishlistId, cartId)`

Add a wishlist to a cart.

#### API Version

49.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.WishlistToCartResult addWishlistToCartWithCartId(String webstoreId, String wishlistId, String cartId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _wishlistId_

    - : Type: String

      ID of the wishlist.

- _cartId_

    - : Type: String

      ID of the cart. If `null`, wishlist items are added to the active cart.

#### Return Value

Type: [`ConnectApi.WishlistToCartResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-wishlist-to-cart-result.md)

#### Usage

This method respects buyer View Product entitlements and only users entitled to view product data can access it.

### `addWishlistToCartWithCartId(webstoreId, wishlistId, cartId, effectiveAccountId)`

Add a wishlist to a cart.

#### API Version

49.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.WishlistToCartResult addWishlistToCartWithCartId(String webstoreId, String wishlistId, String cartId, String effectiveAccountId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _wishlistId_

    - : Type: String

      ID of the wishlist.

- _cartId_

    - : Type: String

      ID of the cart. If `null`, wishlist items are added to the active cart.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

#### Return Value

Type: [`ConnectApi.WishlistToCartResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-wishlist-to-cart-result.md)

#### Usage

This method respects buyer View Product entitlements and only users entitled to view product data can access it.

### `createWishlist(webstoreId, wishlistInput)`

Create a wishlist for the context user.

#### API Version

49.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.Wishlist createWishlist(String webstoreId, ConnectApi.WishlistInput wishlistInput)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _wishlistInput_

    - : Type: [`ConnectApi.WishlistInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-wishlist.md)

      A `ConnectApi.WishlistInput` body that includes the wishlist name and items.

#### Return Value

Type: [`ConnectApi.Wishlist`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-wishlist.md)

### `createWishlist(webstoreId, effectiveAccountId, wishlistInput)`

Create a wishlist.

#### API Version

49.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.Wishlist createWishlist(String webstoreId, String effectiveAccountId, ConnectApi.WishlistInput wishlistInput)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

- _wishlistInput_

    - : Type: [`ConnectApi.WishlistInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-wishlist.md)

      A `ConnectApi.WishlistInput` body that includes the wishlist name and items.

#### Return Value

Type: [`ConnectApi.Wishlist`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-wishlist.md)

### `deleteWishlist(webstoreId, wishlistId)`

Delete a wishlist for the context user.

#### API Version

49.0

#### Requires Chatter

No

#### Signature

`public static Void deleteWishlist(String webstoreId, String wishlistId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _wishlistId_

    - : Type: String

      ID of the wishlist.

#### Return Value

Type: Void

### `deleteWishlist(webstoreId, effectiveAccountId, wishlistId)`

Delete a wishlist.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static Void deleteWishlist(String webstoreId, String effectiveAccountId, String wishlistId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

- _wishlistId_

    - : Type: String

      ID of the wishlist.

#### Return Value

Type: Void

### `getWishlist(webstoreId, effectiveAccountId, wishlistId, productFields, sortItemsBy)`

Get a wishlist with product fields sorted by items.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.Wishlist getWishlist(String webstoreId, String effectiveAccountId, String wishlistId, String productFields, ConnectApi.WishlistItemSortOrder sortItemsBy)`



#### Parameters

**_webstoreId_**

Type: String

ID of the webstore.

**_effectiveAccountId_**

Type: String

ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

**_wishlistId_**

Type: String

ID of the wishlist.

**_productFields_**

Type: String

Comma-separated list of custom product fields. Fields aren’t case-sensitive. For example, `ProductCode` and `productcode` return the same results.

**_sortItemsBy_**

Type: [`ConnectApi.WishlistItemSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiwishlistitemsortorder)

Sort order for wishlist items. Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date.
-   `CreatedDateDesc`—Sorts by most recent creation date.

The default sort order is `CreatedDateDesc`.

#### Return Value

Type: [`ConnectApi.Wishlist`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-wishlist.md)

### `getWishlist(webstoreId, effectiveAccountId, wishlistId, productFields, pageSize, sortItemsBy)`

Get a wishlist with product fields sorted by items with a specified number of items per page.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.Wishlist getWishlist(String webstoreId, String effectiveAccountId, String wishlistId, String productFields, Integer pageSize, ConnectApi.WishlistItemSortOrder sortItemsBy)`



#### Parameters

**_webstoreId_**

Type: String

ID of the webstore.

**_effectiveAccountId_**

Type: String

ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

**_wishlistId_**

Type: String

ID of the wishlist.

**_productFields_**

Type: String

Comma-separated list of custom product fields. Fields aren’t case-sensitive. For example, `ProductCode` and `productcode` return the same results.

**_pageSize_**

Type: Integer

Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortItemsBy_**

Type: [`ConnectApi.WishlistItemSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiwishlistitemsortorder)

Sort order for wishlist items. Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date.
-   `CreatedDateDesc`—Sorts by most recent creation date.

The default sort order is `CreatedDateDesc`.

#### Return Value

Type: [`ConnectApi.Wishlist`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-wishlist.md)

### `getWishlistItems(webstoreId, effectiveAccountId, wishlistId, productFields, pageParam, sortItemsBy)`

Get a page of sorted wishlist items with product fields.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.WishlistItemCollection getWishlistItems(String webstoreId, String effectiveAccountId, String wishlistId, String productFields, String pageParam, ConnectApi.WishlistItemSortOrder sortItemsBy)`



#### Parameters

**_webstoreId_**

Type: String

ID of the webstore.

**_effectiveAccountId_**

Type: String

ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

**_wishlistId_**

Type: String

ID of the wishlist.

**_productFields_**

Type: String

Comma-separated list of custom product fields. Fields aren’t case-sensitive. For example, `ProductCode` and `productcode` return the same results.

**_pageParam_**

Type: String

Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_sortItemsBy_**

Type: [`ConnectApi.WishlistItemSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiwishlistitemsortorder)

Sort order for wishlist items. Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date.
-   `CreatedDateDesc`—Sorts by most recent creation date.

The default sort order is `CreatedDateDesc`.

#### Return Value

Type: [`ConnectApi.WishlistItemCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-wishlist-item-collection.md)

### `getWishlistItems(webstoreId, effectiveAccountId, wishlistId, productFields, pageParam, pageSize, sortItemsBy)`

Get a page of specified size of sorted wishlist items with product fields.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.WishlistItemCollection getWishlistItems(String webstoreId, String effectiveAccountId, String wishlistId, String productFields, String pageParam, Integer pageSize, ConnectApi.WishlistItemSortOrder sortItemsBy)`



#### Parameters

**_webstoreId_**

Type: String

ID of the webstore.

**_effectiveAccountId_**

Type: String

ID of the account for which the request is made. If `null`, defaults to the account ID for the context user.

**_wishlistId_**

Type: String

ID of the wishlist.

**_productFields_**

Type: String

Comma-separated list of custom product fields. Fields aren’t case-sensitive. For example, `ProductCode` and `productcode` return the same results.

**_pageParam_**

Type: String

Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of items per page. Valid values are from 1 through 200. If you pass in `null`, the default size is 25.

**_sortItemsBy_**

Type: [`ConnectApi.WishlistItemSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiwishlistitemsortorder)

Sort order for wishlist items. Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date.
-   `CreatedDateDesc`—Sorts by most recent creation date.

The default sort order is `CreatedDateDesc`.

#### Return Value

Type: [`ConnectApi.WishlistItemCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-wishlist-item-collection.md)

### `getWishlistSummaries(webstoreId, effectiveAccountId, includeDisplayedList)`

Get wishlist summaries.

#### API Version

49.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.WishlistsSummary getWishlistSummaries(String webstoreId, String effectiveAccountId, Boolean includeDisplayedList)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

- _includeDisplayedList_

    - : Type: Boolean

      Specifies whether to include the displayed list (`true`) or not (`false`). If `null`, defaults to `false`.

#### Return Value

Type: [`ConnectApi.WishlistsSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-wishlist-summaries.md)

### `getWishlistSummaries(webstoreId, effectiveAccountId, includeDisplayedList, productFields, sortItemsBy)`

Get wishlist summaries with product fields sorted by items.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.WishlistsSummary getWishlistSummaries(String webstoreId, String effectiveAccountId, Boolean includeDisplayedList, String productFields, ConnectApi.WishlistItemSortOrder sortItemsBy)`



#### Parameters

**_webstoreId_**

Type: String

ID of the webstore.

**_effectiveAccountId_**

Type: String

ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

**_includeDisplayedList_**

Type: Boolean

Specifies whether to include the displayed list (`true`) or not (`false`).

**_productFields_**

Type: String

Comma-separated list of custom product fields. Fields aren’t case-sensitive. For example, `ProductCode` and `productcode` return the same results.

If _includeDisplayedList_ is `false`, _productFields_ is ignored.

**_sortItemsBy_**

Type: [`ConnectApi.WishlistItemSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiwishlistitemsortorder)

Sort order for wishlist items. Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date.
-   `CreatedDateDesc`—Sorts by most recent creation date.

The default sort order is `CreatedDateDesc`.

If _includeDisplayedList_ is `false`, _sortItemsBy_ is ignored.

#### Return Value

Type: [`ConnectApi.WishlistsSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-wishlist-summaries.md)

### `getWishlistSummaries(webstoreId, effectiveAccountId, includeDisplayedList, productFields, pageSize, sortItemsBy)`

Get wishlist summaries with product fields sorted by items with a specified number of items per page.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.WishlistsSummary getWishlistSummaries(String webstoreId, String effectiveAccountId, Boolean includeDisplayedList, Integer pageSize, String productFields, pageSize, ConnectApi.WishlistItemSortOrder sortItemsBy)`



#### Parameters

**_webstoreId_**

Type: String

ID of the webstore.

**_effectiveAccountId_**

Type: String

ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

**_includeDisplayedList_**

Type: Boolean

Specifies whether to include the displayed list (`true`) or not (`false`).

**_productFields_**

Type: String

Comma-separated list of custom product fields. Fields aren’t case-sensitive. For example, `ProductCode` and `productcode` return the same results.

If _includeDisplayedList_ is `false`, _productFields_ is ignored.

**_pageSize_**

Type: Integer

Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortItemsBy_**

Type: [`ConnectApi.WishlistItemSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiwishlistitemsortorder)

Sort order for wishlist items. Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date.
-   `CreatedDateDesc`—Sorts by most recent creation date.

The default sort order is `CreatedDateDesc`.

If _includeDisplayedList_ is `false`, _sortItemsBy_ is ignored.

#### Return Value

Type: [`ConnectApi.WishlistsSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-wishlist-summaries.md)

### `removeWishlistItem(webstoreId, effectiveAccountId, wishlistId, wishlistItemId)`

Remove an item from a wishlist.

#### API Version

49.0

#### Requires Chatter

No

#### Signature

`public static Void removeWishlistItem(String webstoreId, String effectiveAccountId, String wishlistId, String wishlistItemId)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

- _wishlistId_

    - : Type: String

      ID of the wishlist.

- _wishlistItemId_

    - : Type: String

      ID of the wishlist item to remove.

#### Return Value

Type: Void

### `updateWishlist(webstoreId, wishlistId, wishlistUpdateInput)`

Update the name of a wishlist for the context user.

#### API Version

50.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.WishlistSummary updateWishlist(String webstoreId, String wishlistId, ConnectApi.WishlistUpdateInput wishlistUpdateInput)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _wishlistId_

    - : Type: String

      ID of the wishlist.

- _wishlistUpdateInput_

    - : Type: [`ConnectApi.WishlistUpdateInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-wishlist-update.md)

      A `ConnectApi.WishlistUpdateInput` body with the wishlist name to update.

#### Return Value

Type: [`ConnectApi.WishlistSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-wishlist-summary.md)

### `updateWishlist(webstoreId, effectiveAccountId, wishlistId, wishlistUpdateInput)`

Update the name of a wishlist.

#### API Version

50.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.WishlistSummary updateWishlist(String webstoreId, String effectiveAccountId, String wishlistId, ConnectApi.WishlistUpdateInput wishlistUpdateInput)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _effectiveAccountId_

    - : Type: String

      ID of the account for which the request is made.If `null`, defaults to the account ID for the context user.

- _wishlistId_

    - : Type: String

      ID of the wishlist.

- _wishlistUpdateInput_

    - : Type: [`ConnectApi.WishlistUpdateInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-wishlist-update.md)

      A `ConnectApi.WishlistUpdateInput` body with the wishlist name to update.

#### Return Value

Type: [`ConnectApi.WishlistSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-wishlist-summary.md)

