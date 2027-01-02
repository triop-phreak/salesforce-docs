---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3056f1fdc8f0d5893bdf6399233780116d11d089a9d7e0c1a6a2d8996160b682
title: Salesforce Commerce Cart API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/guides/d2c-commerce/b2b-d2c-comm-cart-apis.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-d2c-comm-cart-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cbd82011ee77adaab79fc00055374e61607e279f3040e879854f1199f2e6f8e5
products:
  - B2B Commerce
---
# Salesforce Commerce Cart API

Use the Commerce Cart APIs to build and manage shopping carts in your B2B stores. Buyers can
add items, apply coupons, split a cart for delivery, and check out.

The APIs cover these areas:

| Area                  | What you can do                                                                                                                                                                                                      |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Carts**             | Create, update, and delete carts. Keep multiple carts for a buyer, list them, and set one as the primary cart. When a guest signs in, transfer applied coupons and only cart items of type `Product` to the buyer’s new cart. |
| **Items**             | Add, update, and remove items, or add up to 100 items in a single batch. Copy a cart's products to a wishlist.                                                                                                       |
| **Pricing**           | Apply and remove coupons, and get the promotions for a cart or its items. Calculate the cart, and evaluate its shipping costs and taxes.                                                                             |
| **Delivery**          | Split a cart into delivery groups to ship to multiple addresses.                                                                                                                                                     |
| **Messages**          | Control the visibility of cart messages so buyers see updates such as stock, price, and promotion changes.                                                                                                           |
| **Quotes**            | Create a quote from a cart. Create a cart from an approved or accepted quote at the negotiated prices, or duplicate a quote into a cart at the original prices.                                                      |
| **Collaboration**     | Share a cart with other buyers in the same account, set each person's View, Edit, or Checkout access, and review the cart's activity history.                                                                        |
| **Import and export** | Import cart items from a CSV file and export a cart's items to a CSV file. Both run as asynchronous jobs that you submit, check, and cancel.                                                                         |

For the operations behind each area, see the [Resources](#resources) table.

## Before You Begin

Multiple carts, cart sharing, and cart import and export are part of Advanced Cart Management,
which is available only for authenticated buyers. Cart sharing and import and export each have
their own store setting. To enable the feature and its settings, see
[Enable Advanced Carts for B2B Buyers](https://help.salesforce.com/s/articleView?id=commerce.comm_customize_enablemulticart.htm).
For requirements and considerations, such as licenses, permission sets, and supported product
types, see [Advanced Cart Management](https://help.salesforce.com/s/articleView?id=commerce.comm_customize_multicart.htm&type=5).

## Use Cases

These use cases follow one buyer journey: find or create a cart, build it, price it and arrange
delivery, and check out. Along the way, the journey can branch. When a guest signs in, Preserve Cart transfers applied coupons and only cart items of type
`Product`. A buyer can also choose among several carts, share a cart with a team, import or
export items in bulk, or request a quote. Each section covers one part of the
journey and uses only some of the Commerce Cart APIs. For every operation, see the
[Resources](#resources) table.

![Diagram of the buyer journey across the Commerce Cart API use cases, with optional branches for multiple carts, bulk import and export, cart sharing, and quotes](https://developer.salesforce.com/media/d2c-commerce/cart_apis_overview_journey.png '{"class": "image-lg", "title": "Commerce Cart API Use Cases Overview"}')

### Shop with a Single Cart

This flow covers a buyer with one cart, from adding a product to checkout.

![Diagram of the cart management API workflow for B2B Commerce](https://developer.salesforce.com/media/d2c-commerce/cart_apis_single_cart_workflow.png '{"class": "image-full", "title": "Cart Management Workflow"}')

1. **Add a product.** From the Product Listing Page (PLP) or Product Details Page (PDP), add a
   product with a POST on [Add Item to Cart](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartItemCollection). To add up to 100 products at once, use a POST on [Add Items to Cart in a Batch](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartItemBatchCollection).
2. **Open the cart.** When the buyer opens the cart, create one if none exists with a POST on
   [Create Cart](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartCollection). Then get the cart's items with a GET on [Get Cart Items](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=getCartItemCollection).
3. **Update items.** Change quantities with a PATCH on [Update Cart Item](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=patchCartItem), or remove items with a DELETE on [Delete Cart Item](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=deleteCartItem). To copy the cart's products to a wishlist, use a POST on [Copy Cart to Wishlist](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartToWishlist).
4. **Apply pricing.** Get the promotions for the cart with a GET on [Get Cart Promotions](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=getCartPromotionCollection), and for its items with a POST on [Get Cart Item Promotions](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartItemPromotionCollection). Apply a coupon with a POST on [Apply Coupon](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartCouponCollection).
5. **Split for delivery.** Arrange items into delivery groups with a POST on [Arrange Cart Items](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartItemArrange) to ship from different locations or to different addresses.
6. **Calculate totals (optional).** Calculate the cart with a POST on [Calculate Cart](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartCalculate), or evaluate its shipping costs and taxes with a POST on [Evaluate Shipping](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartEvaluateShipping) and [Evaluate Taxes](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartEvaluateTax).
7. **Request a quote (optional).** If request for quote (RFQ) is enabled, an
   authenticated buyer can ask for negotiated pricing. Create a quote from the cart with a POST on
   [Create Quote from Cart](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=createQuoteFromCart). After the quote is approved or accepted, create a cart from it with a POST on [Create Cart from Quote](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartFromQuote). The items are added at the negotiated prices. The same API can also duplicate a quote into a cart at the original prices.
8. **Check out.** When the cart is final, proceed to checkout.

To remove all items and keep the cart, use [Clear Cart](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartClear).
If the API returns `202 Accepted`, poll the cart URL in the `Location` response header until the
cart status is `Active`. To stop a clear that's still running, use
[Abort Cart Operation](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartAbortOperation).
Pass `lastOperationJobId` from the cart summary at that URL as `jobId` and set `type` to `ClearCart`.

### Manage Multiple Carts

A buyer can keep several carts. One cart is primary, and the others are secondary.

![Diagram of the multiple-cart management API workflow for B2B Commerce](https://developer.salesforce.com/media/d2c-commerce/cart_apis_multicart_workflow_v3.png '{"class": "image-lg", "title": "Multiple Cart Management Workflow"}')

1. **List the buyer's carts.** Show the buyer's carts with a GET on [List Carts](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=getCartCollection). By default, the response includes the carts that the buyer owns and the carts shared with them. Sort by created date, page through the results, and filter by collaboration relationship with `collaborationFilter`. To show up to four product thumbnails for each cart, set `includeCartPreview` to `true`.
2. **Create a cart (optional).** If the buyer needs another cart, create one with a POST on [Create Cart](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartCollection). To create it as a secondary cart, set `isSecondary` to `true`.
3. **Switch the primary cart.** To make a secondary cart primary, use a POST on [Make Cart Primary](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartMakePrimary). To convert a primary cart to a secondary cart, update it with a PATCH on [Update Cart](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=patchCartSummary) and set `shouldConvertToSecondary` to `true`.

A buyer can have up to 100 saved carts. The buyer can check out any saved cart or use it to request a
quote, not just the primary cart.

When a guest buyer signs in, use a POST on [Preserve Cart](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postPreserveCart)
to transfer applied coupons and cart items of type `Product` to a new cart. The API skips all
other item types, including `Charge`.
The transfer doesn't include delivery details, tax calculations, or custom fields. After a
successful transfer, the guest cart is deleted. If the buyer already has a cart from an earlier
session, the new cart becomes primary and the earlier cart becomes secondary.

### Buy as a Team

A cart owner can share a cart with up to 10 other buyers in the same account. Each
collaborator gets an access level, and each level includes the access of the level before it:

- **View:** See the cart's items, prices, and activity history.
- **Edit:** Also add and remove items and change quantities.
- **Checkout:** Also check out the cart.

![Diagram of the cart collaboration API workflow for B2B Commerce](https://developer.salesforce.com/media/d2c-commerce/cart_apis_collaboration_workflow.png '{"class": "image-lg", "title": "Cart Collaboration Workflow"}')

The cart owner shares and manages access:

1. **Share the cart.** Add one or more collaborators with a POST on [Add Cart Collaborators](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartCollaboratorCollection). For each collaborator, specify the user ID and the access level. Each collaborator must be a buyer in the cart's account. If any collaborator isn't valid, the request fails and no collaborators are added.
2. **Change access (optional).** Change access levels with a PATCH on [Update Cart Collaborators](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=patchCartCollaboratorCollection). Each collaborator in the request must already be an active collaborator on the cart. If any entry isn't valid, no changes are applied.
3. **Remove a collaborator (optional).** Remove a collaborator with a DELETE on [Remove Cart Collaborator](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=deleteCartCollaborator). Specify the collaborator's user ID.

The collaborator works on the shared cart:

1. **Find shared carts.** Get the buyer's carts with a GET on [List Carts](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=getCartCollection). By default, the response includes the carts shared with the buyer. To filter by collaboration relationship, use `collaborationFilter`.
2. **Open the cart.** Get the cart with a GET on [Get Cart](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=getCartSummary), and set `includeCollaborators` to `true`. The response includes the collaborators and the buyer's own access level in `currentUserAccessLevel`. `collaborationStatus` shows whether the cart is shared or locked. If it's locked, `collaborationLockDetail` shows who locked it and when.

   When the owner or a collaborator starts checkout, the cart is locked for everyone else. The lock
   is released when the checkout session expires after 48 hours, or earlier if the buyer who started
   checkout edits the cart. The buyer who checks out owns the resulting order.

3. **Work on the cart.** Use the Commerce Cart APIs that the access level allows. For example, with Edit access, add items, remove items, and change quantities.
4. **Review the history.** Get the cart's recent actions with a GET on [Get Cart History](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=getCartHistory). The response includes up to the 20 most recent actions, newest first. Each action shows who did it, when, and details such as a quantity or access change. The cart owner and active collaborators can view the history.

### Import and Export Items in Bulk

Import cart items from a CSV file, or export a cart's items to a CSV file. Both run as
asynchronous jobs. A buyer can import into up to 15 carts every 48 hours. An account can create
up to 1,000 exports a day, and export files are available for 48 hours.

![Diagram of the cart item import and export API workflow for B2B Commerce](https://developer.salesforce.com/media/d2c-commerce/cart_apis_import_export_workflow.png '{"class": "image-lg", "title": "Cart Item Import and Export Workflow"}')

To import cart items:

1. **Upload the CSV file.** Upload the file as a `ContentVersion` record.
2. **Submit the import job.** Use a POST on [Submit Cart Item Import Job](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartItemImportJob). Specify the `ContentVersion` ID, the delimiter, and the column mappings, which map each CSV column header to a `CartItem` field, such as `StockKeepingUnit` or `Quantity`. To delete the uploaded file after the job completes, set `deleteContentVersion` to `true`. The response contains the job ID.
3. **Check the job status.** Use a GET on [Get Cart Item Import Job](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=getCartItemImportJob). The response shows the job's status, the number of rows imported and failed, and the number of cart items added and updated. After the job completes, fails, or is canceled, the response includes an error for each failed row.
4. **Cancel the job (optional).** To cancel a job in progress, use a PATCH on [Cancel Cart Item Import Job](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=cancelCartItemImportJob) and set `status` to `CANCELLED`. Items processed before the job is canceled stay in the cart.

To export cart items:

1. **Get the export fields (optional).** Get the fields the buyer can include in the export with a GET on [Get Cart Export Fields](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=getCartExportFieldSelection). The response groups the fields by entity, such as `cartItem`, and includes only the fields that an admin enabled. It also gives the maximum number of optional fields the buyer can select.
2. **Submit the export job.** Use a POST on [Submit Cart Item Export Job](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartItemExportJob). Optionally, specify the file name and the fields to include. The response contains the job ID.
3. **Check the job status.** Get the export jobs with a GET on [Get Cart Item Export Jobs](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=getCartItemExportJobs). Each job shows its status in `jobStatus` and, after it completes, the files it created in `fileInfos`.
4. **Download the file.** Each file in `fileInfos` has a `downloadUrl`, the relative URL to download the file.
5. **Cancel or delete jobs (optional).** To cancel a job in progress, use a PATCH on [Cancel Cart Item Export Job](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=cancelCartItemExportJob) and set `status` to `cancel`. To delete a job and its files, use a DELETE on [Delete Cart Item Export Job](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=deleteCartItemExportJob). To delete all export jobs in the web store and their files, use a DELETE on [Delete All Cart Item Export Jobs](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=deleteAllCartItemExportJobs).

## Resources

The Commerce Cart API resources are grouped by area. All paths are relative to
`/commerce/webstores/{webstoreId}`.

### Carts

| Resource                                                                                                                                                               | Method | Description                                                                                           |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------- |
| [`/carts`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartCollection)                                        | POST   | Create a cart.                                                                                        |
| [`/carts`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=getCartCollection)                                         | GET    | Get a list of carts.                                                                                  |
| [`/carts/{activeCartOrId}`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=getCartSummary)                           | GET    | Get a cart.                                                                                           |
| [`/carts/{activeCartOrId}`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=putCartSummary)                           | PUT    | Create an active cart if one doesn't exist.                                                           |
| [`/carts/{activeCartOrId}`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=patchCartSummary)                         | PATCH  | Update a cart's name and description, or convert it to a secondary cart.                              |
| [`/carts/{activeCartOrId}`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=deleteCartSummary)                        | DELETE | Delete a cart.                                                                                        |
| [`/carts/compact-summary`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=getCartBadge)                              | GET    | Get a compact summary of an existing cart.                                                            |
| [`/carts/{activeCartOrId}/actions/make-primary`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartMakePrimary) | POST   | Make a secondary cart a primary cart.                                                                 |
| [`/carts/{activeCartOrId}/actions/clone`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartClone)              | POST   | Clone a cart to create a secondary, read-only cart to support Pay Now functionality.                  |
| [`/carts/{activeCartOrId}/actions/preserve`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postPreserveCart)        | POST   | When a guest signs in, transfer applied coupons and only cart items of type `Product` to the buyer’s new cart. |
| [`/carts/{activeCartOrId}/actions/clear`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartClear)             | POST   | Remove all items from a cart while keeping the cart.                                                  |
| [`/carts/{activeCartOrId}/actions/abort`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartAbortOperation)   | POST   | Abort an in-progress asynchronous cart operation.                                                     |

### Items

| Resource                                                                                                                                                                                            | Method | Description                                                             |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | ----------------------------------------------------------------------- |
| [`/carts/{activeCartOrId}/cart-items`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=getCartItemCollection)                                      | GET    | Get the items in a cart.                                                |
| [`/carts/{activeCartOrId}/cart-items`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartItemCollection)                                     | POST   | Add an item to a cart.                                                  |
| [`/carts/{activeCartOrId}/cart-items/batch`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartItemBatchCollection)                          | POST   | Add a batch of up to 100 items to a cart.                               |
| [`/carts/{activeCartOrId}/cart-items/{cartItemId}`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=patchCartItem)                                 | PATCH  | Update an item in a cart.                                               |
| [`/carts/{activeCartOrId}/cart-items/{cartItemId}`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=deleteCartItem)                                | DELETE | Delete an item from a cart.                                             |
| [`/carts/{activeCartOrId}/cart-items/{cartItemId}/children`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=getChildCartItemCollection)           | GET    | Get the child items of a cart item. Supported only for product bundles. |
| [`/carts/{activeCartOrId}/cart-items/actions/apply-configuration`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartItemsFromConfiguration) | POST   | Apply a saved configuration context to a cart item.                     |
| [`/carts/{activeCartOrId}/products`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=getProductCartItemCollection)                                 | GET    | Get the items in a cart, sorted by product ID.                          |
| [`/carts/{activeCartOrId}/products/{productId}`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=getProductCartItem)                               | GET    | Get cart items of a specific product.                                   |
| [`/carts/{activeCartOrId}/actions/add-cart-to-wishlist`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartToWishlist)                       | POST   | Copy the products from a cart to a wishlist.                            |

### Pricing

| Resource                                                                                                                                                                            | Method | Description                                     |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | ----------------------------------------------- |
| [`/carts/{activeCartOrId}/promotions`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=getCartPromotionCollection)                 | GET    | Get promotions associated with a cart.          |
| [`/carts/{activeCartOrId}/cart-items/promotions`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartItemPromotionCollection) | POST   | Get promotions associated with items in a cart. |
| [`/carts/{activeCartOrId}/cart-coupons`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=getCartCouponCollection)                  | GET    | Get coupons associated with a cart.             |
| [`/carts/{activeCartOrId}/cart-coupons`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartCouponCollection)                 | POST   | Apply a coupon code to a cart.                  |
| [`/carts/{activeCartOrId}/cart-coupons/{cartCouponId}`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=deleteCartCoupon)          | DELETE | Delete a coupon from a cart.                    |
| [`/carts/{activeCartOrId}/actions/calculate`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartCalculate)                   | POST   | Calculate a cart based on its status.           |
| [`/carts/{activeCartOrId}/actions/evaluate-shipping`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartEvaluateShipping)    | POST   | Evaluate the shipping costs for a cart.         |
| [`/carts/{activeCartOrId}/actions/evaluate-taxes`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartEvaluateTax)            | POST   | Evaluate taxes for a cart.                      |

### Delivery and Inventory

| Resource                                                                                                                                                                                 | Method | Description                                           |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | ----------------------------------------------------- |
| [`/carts/{activeCartOrId}/delivery-groups`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=getDeliveryGroupCollection)                 | GET    | Get a collection of delivery groups in a cart.        |
| [`/carts/{activeCartOrId}/delivery-groups`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postDeliveryGroupCollection)                | POST   | Create a collection of delivery groups in a cart.     |
| [`/carts/{activeCartOrId}/delivery-groups/{deliveryGroupId}`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=getDeliveryGroup)         | GET    | Get a delivery group in a cart.                       |
| [`/carts/{activeCartOrId}/delivery-groups/{deliveryGroupId}`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=patchDeliveryGroup)       | PATCH  | Update a delivery group in a cart.                    |
| [`/carts/{activeCartOrId}/delivery-groups/{deliveryGroupId}`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=deleteDeliveryGroup)      | DELETE | Delete a delivery group in a cart.                    |
| [`/carts/{activeCartOrId}/delivery-groups/actions/arrange-items`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartItemArrange)  | POST   | Arrange cart items into delivery groups.              |
| [`/carts/{activeCartOrId}/delivery-groups/actions/itemDistributions`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartItemMove) | POST   | Distribute cart items into delivery groups.           |
| [`/carts/{activeCartOrId}/inventory-reservations`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=putCartInventoryReservation)         | PUT    | Create or update an inventory reservation for a cart. |
| [`/carts/{activeCartOrId}/inventory-reservations`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=deleteCartInventoryReservation)      | DELETE | Delete an inventory reservation from a cart.          |

### Messages

| Resource                                                                                                                                                                                 | Method | Description                           |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | ------------------------------------- |
| [`/carts/{activeCartOrId}/messages/actions/set-visibility`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartMessagesVisibility) | POST   | Set the visibility for cart messages. |

### Quotes

| Resource                                                                                                                                                 | Method | Description                                                                                                                 |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------- |
| [`/carts/{activeCartOrId}/quotes`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=createQuoteFromCart) | POST   | Create a quote from an active cart by converting its items into quote line items.                                           |
| [`/quotes/{quoteId}/cart`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartFromQuote)           | POST   | Create a cart from an approved or accepted quote, or duplicate a quote into a cart by converting the quote into cart items. |
| [`/quotes`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-quotes-ref?meta=getQuotes)                                | GET    | Get all quotes for an account.                                                                                              |
| [`/quotes/{quoteId}`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-quotes-ref?meta=getQuoteDetails)                | GET    | Get the details of a quote.                                                                                                 |
| [`/quotes/{quoteId}`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-quotes-ref?meta=updateQuote)                    | PATCH  | Renegotiate or decline a quote. Pass `effectiveAccountId` to act on behalf of a buyer account.                                |

### Collaboration

| Resource                                                                                                                                                                            | Method | Description                           |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | ------------------------------------- |
| [`/carts/{activeCartOrId}/collaborators`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartCollaboratorCollection)          | POST   | Add collaborators to a cart.          |
| [`/carts/{activeCartOrId}/collaborators`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=patchCartCollaboratorCollection)         | PATCH  | Update collaborator access on a cart. |
| [`/carts/{activeCartOrId}/collaborators/{collaboratorId}`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=deleteCartCollaborator) | DELETE | Remove a collaborator from a cart.    |
| [`/carts/{activeCartOrId}/cart-history`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=getCartHistory)                           | GET    | Get a cart's activity history.        |

### Import and Export

| Resource                                                                                                                                                        | Method | Description                                    |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | ---------------------------------------------- |
| [`/carts/{activeCartOrId}/import-jobs`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartItemImportJob) | POST   | Submit a cart item import job.                 |
| [`/carts/import-jobs/{jobId}`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=getCartItemImportJob)           | GET    | Get the status of a cart item import job.      |
| [`/carts/import-jobs/{jobId}`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=cancelCartItemImportJob)        | PATCH  | Cancel a cart item import job.                 |
| [`/carts/export/fields`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=getCartExportFieldSelection)          | GET    | Get the fields available for cart item export. |
| [`/carts/{activeCartOrId}/export-jobs`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=postCartItemExportJob) | POST   | Submit a cart item export job.                 |
| [`/carts/export-jobs`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=getCartItemExportJobs)                  | GET    | Get cart item export jobs.                     |
| [`/carts/export-jobs/{jobId}`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=cancelCartItemExportJob)        | PATCH  | Cancel a cart item export job.                 |
| [`/carts/export-jobs/{jobId}`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=deleteCartItemExportJob)        | DELETE | Delete a cart item export job.                 |
| [`/carts/export-jobs`](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-cart-ref?meta=deleteAllCartItemExportJobs)            | DELETE | Delete all cart item export jobs.              |

**See Also**

- [_B2B Commerce Developer Guide_: Cart Data Model](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-data-model-cart.html)
- [_B2B Commerce Developer Guide_: Cart Data Limits](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-data-model-cart-limits.html)
