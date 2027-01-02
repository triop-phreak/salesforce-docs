---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71925987065c4a208f3e93574d7c5fb95ee82beee834e2cc5dd0d8735014f6fd
title: Reserving Basket Inventory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/inventory/b2c-reserving-basket-inventory.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-reserving-basket-inventory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50df025f3249c87bc5437a8285ad8d4d911d50323953090f1823e587d2fcaf26
products:
  - B2C Commerce
---
# Reserving Basket Inventory

In B2C Commerce, a basket reservation holds inventory for the items in a shopper's basket for a limited time, so the items are still available when the order is created. By default, reserve once, when the shopper commits to buying the basket contents. Reserving is an expensive operation, and calling it too often is a common cause of slow storefronts during high-traffic sales.

## How a Reservation Works

[`Basket.reserveInventory()`](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/scriptapi/html/api/class_dw_order_Basket.html#dw_order_Basket_reserveInventory_DetailAnchor) reserves the quantity of every product line item in the basket against the inventory list assigned to the site. The reservation lasts 10 minutes by default, or up to 240 minutes if you pass a duration. Each call replaces the previous reservation of the basket: new and changed items are reserved, and quantities that are no longer in the basket are released. The new reservation has a new expiry. If the basket hasn't changed since the last reservation, a repeated call within a short time is skipped. The existing reservation and its expiry stay unchanged, and a different duration passed on that call has no effect. [`Basket.getInventoryReservationExpiry()`](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/scriptapi/html/api/class_dw_order_Basket.html#dw_order_Basket_getInventoryReservationExpiry_DetailAnchor) returns when the reservation expires, or `null` if the basket has no valid reservation.

All APIs that create an order use the reservation: [`OrderMgr.createOrder(basket)`](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/scriptapi/html/api/class_dw_order_OrderMgr.html#dw_order_OrderMgr_createOrder_Basket_DetailAnchor) in the Script API, and `POST /orders` in the Shopper Orders API and OCAPI. If the basket isn't reserved, or the reservation has expired, order creation checks availability itself and fails if an item isn't available.

The maximum quantity you can reserve is the item's available-to-sell (ATS) quantity. Whether a basket reservation already reduces the ATS that other shoppers see depends on the inventory system, as this table shows. With B2C Commerce Inventory, only the order reduces ATS. With Omnichannel Inventory, the reservation reduces ATS, and [`ProductInventoryRecord.getReserved()`](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/scriptapi/html/api/class_dw_catalog_ProductInventoryRecord.html#dw_catalog_ProductInventoryRecord_getReserved_DetailAnchor) always returns zero. Omnichannel Inventory updates the ATS that B2C Commerce shows asynchronously, so for a short time after a reservation or an order, other baskets can still see the previous ATS. The reservation itself is always checked against the current inventory in Omnichannel Inventory.

|                                     | B2C Commerce Inventory                                                  | Omnichannel Inventory                  |
| ----------------------------------- | ----------------------------------------------------------------------- | -------------------------------------- |
| Reserving reduces ATS               | No. Other baskets still see the full ATS but can reserve only the rest. | Yes                                    |
| Creating the order reduces ATS      | Yes, by the reserved quantity                                           | No. The reservation already did.       |
| Example: ATS 5, basket A reserves 3 | Basket B sees ATS 5 and can reserve 2                                   | After the update, basket B sees ATS 2. |

## Reserve When the Shopper Commits to Buying

A reservation holds the basket's inventory from the moment the shopper commits to buying until the order is created. That moment depends on your storefront, not on a page type. In a standard flow, it's the request that starts checkout. In a buy-now or express checkout flow, it's the request of that flow, as long as the order is created in a later request.

Reserve again only if the shopper added an item or increased a quantity after the reservation, or if the reservation expired. Removing an item or reducing a quantity doesn't need a new reservation. Order creation rechecks the current basket and releases quantities that are no longer needed.

**important:** By default, don't reserve in requests that only show or edit the basket, such as cart and mini cart pages, product tiles, add to cart, and quantity changes. See [Best Practices](#best-practices) for the exception. Don't use a reservation to check availability. To show stock messages, use [`ProductAvailabilityModel`](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/scriptapi/html/api/class_dw_catalog_ProductAvailabilityModel.html) or [`ProductInventoryRecord.getATS()`](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/scriptapi/html/api/class_dw_catalog_ProductInventoryRecord.html#dw_catalog_ProductInventoryRecord_getATS_DetailAnchor).

[`ProductAvailabilityModel`](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/scriptapi/html/api/class_dw_catalog_ProductAvailabilityModel.html) is the product-level view for storefront messages. It returns the availability status, such as in stock, preorder, backorder, or not available, and, with [`getAvailabilityLevels(quantity)`](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/scriptapi/html/api/class_dw_catalog_ProductAvailabilityModel.html#dw_catalog_ProductAvailabilityModel_getAvailabilityLevels_Number_DetailAnchor), how much of a requested quantity has each status. Get it with `product.getAvailabilityModel()`. [`ProductInventoryRecord.getATS()`](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/scriptapi/html/api/class_dw_catalog_ProductInventoryRecord.html#dw_catalog_ProductInventoryRecord_getATS_DetailAnchor) returns only the ATS quantity of one inventory record, which you get with `ProductAvailabilityModel.getInventoryRecord()`. Use it when you need the number itself.

## Make One Inventory Call per Request

`reserveInventory()`, [`releaseInventory()`](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/scriptapi/html/api/class_dw_order_Basket.html#dw_order_Basket_releaseInventory_DetailAnchor), and `createOrder()` all work on the same inventory. A second call in the same request only repeats or reverts the work of the first, at full cost.

**important:** In one request, call at most one of `reserveInventory()`, `releaseInventory()`, and `createOrder()`, and call it once.

In the request that creates the order, don't call `reserveInventory()` or `releaseInventory()`. In that request, call only `createOrder()`. Order creation uses the reservation.

In a request that reserves, don't call `releaseInventory()`. The reserve call already replaces the previous reservation.

Call `releaseInventory()` only when you know that the checkout is abandoned and you want the inventory back before the reservation expires. You don't need it when an order fails or is canceled: [`OrderMgr.failOrder(Order, Boolean)`](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/scriptapi/html/api/class_dw_order_OrderMgr.html#dw_order_OrderMgr_failOrder_Order_Boolean_DetailAnchor) and [`OrderMgr.cancelOrder()`](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/scriptapi/html/api/class_dw_order_OrderMgr.html#dw_order_OrderMgr_cancelOrder_Order_DetailAnchor) release the inventory of the order themselves.

## Implement the Recommended Flow

1. By default, requests that only show or edit the basket do not reserve.
2. The request in which the shopper commits to buying reserves once and checks the returned status.
3. Later checkout requests reserve again only if items were added or quantities increased, or the reservation expired.
4. A later request creates the order, without reserving.

In a headless storefront, call `reserveInventory()` from a hook or Custom API. The same rules apply.

```javascript
// By default, a request that only edits the basket (for example, add to cart) does not reserve. See Best Practices for the exception.
Transaction.wrap(function () {
  var pli = basket.createProductLineItem("sku1", basket.defaultShipment);
  pli.setQuantityValue(2);
});

// Request in which the shopper commits to buying (for example, start checkout): reserve once and check the result.
var status = basket.reserveInventory(30);
if (status.error) {
  // the status does not say which items failed: show a general message, do not continue the checkout
}

// Later checkout request: reserve again only if items were added or quantities increased, or the reservation expired.
var expiry = basket.getInventoryReservationExpiry();
if (itemsAddedOrIncreased || expiry === null) {
  // null means not reserved or expired
  status = basket.reserveInventory(30);
  if (status.error) {
    // show a general message, do not continue the checkout
  }
}

// Place-order request: do not reserve again.
var order = Transaction.wrap(function () {
  return OrderMgr.createOrder(basket);
});
// createOrder() leaves the order in status CREATED. Authorize the payment, then call OrderMgr.placeOrder(order).
```

In this example, `itemsAddedOrIncreased` stands for your own check, for example a flag that your basket-editing code sets when it adds an item or increases a quantity during checkout.

Choose a duration that covers a typical checkout on your site, so the reservation doesn't expire while the shopper enters payment details. A longer duration than needed holds stock away from other shoppers.

`reserveInventory()` handles its own transaction, so calling it inside `Transaction.wrap()` throws an exception. In an OCAPI hook, which handles transactions itself, call it as the last step of the hook, so the inventory is locked for the shortest possible time.

## Handle a Failed Reservation

What the returned `Status` tells you depends on the `removeIfNotAvailable` argument.

With `removeIfNotAvailable = false`, the default for `reserveInventory()` and `reserveInventory(minutes)`, the reservation is all or nothing. If any item can't be reserved in full, the call returns an ERROR status. Existing valid reservations of the basket stay unchanged and no new reservations are made, so the basket can be partially reserved. The ERROR status has a single generic status item that has no code and doesn't identify any product. It looks the same for unavailable items and for unexpected errors, so show the shopper a general message, for example that some items in the basket are no longer available.

With `removeIfNotAvailable = true`, unavailable items don't cause an error. The call reduces each line item to the quantity that could be reserved. It removes items that couldn't be reserved at all, and it removes a bundle with its bundled items if the bundle can't be reserved completely. In the worst case, the basket ends up empty. The returned status is OK and has one status item for each changed line item, with the `sku` and `uuid` of the line item in its details. An ERROR status in this mode means an unexpected failure, again without item details.

| Status Item Code        | Meaning                                                |
| ----------------------- | ------------------------------------------------------ |
| `ITEM_QUANTITY_REDUCED` | The quantity of a line item was reduced.               |
| `ITEM_REMOVED`          | A product line item was removed.                       |
| `BUNDLE_REMOVED`        | A bundle line item was removed with its bundled items. |

The OK status can also contain a generic item without a code, so check the code of each item.

```javascript
var CHANGED = ["ITEM_REMOVED", "ITEM_QUANTITY_REDUCED", "BUNDLE_REMOVED"];
var status = basket.reserveInventory(30, true);
if (status.error) {
  // unexpected failure, no item details: show a general message, do not continue the checkout
} else {
  status.items.toArray().forEach(function (item) {
    if (CHANGED.indexOf(item.code) >= 0) {
      var sku = item.details.get("sku");
      // the item was removed or its quantity was reduced: tell the shopper
    }
  });
}
```

Some failures throw an exception instead of returning a status: a duration of zero or less, a duration above 240 minutes, a call inside a transaction, and an exceeded quota limit. For all conditions a reservation must meet, see [`Basket.reserveInventory(Integer, Boolean)`](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/scriptapi/html/api/class_dw_order_Basket.html#dw_order_Basket_reserveInventory_Number_Boolean_DetailAnchor).

## Why Reserving Is Expensive

- **B2C Commerce inventory:** A reservation locks the inventory records of the basket items. Other shoppers who reserve or order the same products wait until the lock is released. The cost grows with the number of line items, and it is highest for popular products during a sale, when many shoppers reserve the same records at the same time.
- **Omnichannel Inventory:** Each reservation is a remote call to Omnichannel Inventory, which adds network latency to the request.
- **Both:** Other requests of the same storefront session can also wait for it. A page whose remote includes or AJAX calls each reserve makes the shopper wait for all of them in turn.

Storefronts that reserve on cart pages or in page fragments can make dozens of reservations per completed checkout. The recommended flow needs one or two.

## Best Practices

| Do Not                                                                                             | Do Instead                                                                                                                                                                                                                                                                                |
| -------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Reserve while rendering the cart, the mini cart, product tiles, remote includes, or AJAX fragments | Reserve only when the shopper commits to buying.                                                                                                                                                                                                                                          |
| Reserve on every add-to-cart or quantity change                                                    | By default, change the basket only. If your business needs to hold stock from add to cart, for example for limited releases, reserve when an item is added or a quantity increases, use a short duration, and expect the cost of every call. Each call replaces the previous reservation. |
| Use a reservation as an availability check                                                         | Use `ProductAvailabilityModel` or `ProductInventoryRecord.getATS()`.                                                                                                                                                                                                                      |
| Combine `reserveInventory()`, `releaseInventory()`, or `createOrder()` in one request              | Call at most one of them per request. In the order request, call only `createOrder()`. Call `releaseInventory()` only when you know that the checkout is abandoned.                                                                                                                       |
| Call `releaseInventory()` before `reserveInventory()`                                              | Call `reserveInventory()` only. It replaces the previous reservation.                                                                                                                                                                                                                     |
| Reserve again in every checkout step                                                               | Reserve again only if items were added or quantities increased, or the reservation expired. Removing an item doesn't need a new reservation.                                                                                                                                              |
| Tell the shopper which items failed based on an ERROR status                                       | Show a general message, or use `removeIfNotAvailable = true`.                                                                                                                                                                                                                             |
| Call `reserveInventory()` inside `Transaction.wrap()`                                              | Call it outside a transaction, or as the last step of an OCAPI hook.                                                                                                                                                                                                                      |

## Find Reservation Calls in Your Code

Search your cartridges, including third-party and integration cartridges, for `reserveInventory(` and `releaseInventory(`, and check each call against the recommended flow.

- **Cart and mini cart display** (in SFRA, `Cart-Show`, `Cart-MiniCart`, and their remote includes and AJAX endpoints): no reservation calls.
- **Add to cart and quantity changes** (in SFRA, `Cart-AddProduct` and `Cart-UpdateQuantity`): by default, no reservation calls. See [Best Practices](#best-practices) for the exception.
- **Where the shopper commits to buying** (in SFRA, `Checkout-Begin`, and any buy-now or express checkout endpoint): one reservation, with the status checked.
- **Checkout steps** (shipping, billing, and payment submission): reserve again only if the step added items or increased quantities, or the reservation expired.
- **Place order** (in SFRA, `CheckoutServices-PlaceOrder`): no reservation and no release in the same request as `createOrder`.
- **Hooks and helper scripts** called from any of these, including calculate and validate hooks: no reservation.
- **Error handling:** no code that reads unavailable products from an ERROR status.

## Next Steps

- [`dw.order.Basket`](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/scriptapi/html/api/class_dw_order_Basket.html): `reserveInventory()`, `releaseInventory()`, `getInventoryReservationExpiry()`
- [`dw.order.OrderMgr`](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/scriptapi/html/api/class_dw_order_OrderMgr.html): `createOrder()`, `placeOrder()`, `failOrder(Order, Boolean)`, `cancelOrder()`
- [`dw.catalog.ProductAvailabilityModel`](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/scriptapi/html/api/class_dw_catalog_ProductAvailabilityModel.html)
- [Hybrid Storefront Baskets](https://developer.salesforce.com/docs/commerce-api/guides/hybrid-storefront-baskets.md)
