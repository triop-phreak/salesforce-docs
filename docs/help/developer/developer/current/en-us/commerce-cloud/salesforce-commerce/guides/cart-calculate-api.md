---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 830294daebaf4d7c483b3696c16f4d54a19d880e20b56173e8dd4ef691a29c3a
title: Cart Calculate API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/guides/cart-calculate-api.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/cart-calculate-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67f191a3e4f932f3c06f2c9abdf4d7821d5e5fc088fc171399da7af735f724eb
products:
  - B2B Commerce
---
# Cart Calculate API

The Cart Calculate API (CCA) enables you to customize cart calculation, including calculations that occur during checkout.

The Cart Calculate API provides more control and flexibility with common integrations used in cart and checkout, including tax, inventory, pricing, promotions, and shipping. The Cart Calculate API contains individual calculators for each integration that can be configured and extended based on your business needs.

With the Cart Calculate API, you have granular control over selective integrations. You can easily turn off entire services that aren't needed. For example, if you only sell digital products, you don’t need a shipping service. In addition, you can control integrations at the step level. For example, you only want to show estimated tax in cart, but callout to your tax integration to display calculated tax in checkout. With full control over your integrations, cart and checkout can be optimized to run only the integrations you need, when you need them, optimizing both your storefront and API performance.

The Cart Calculate API consists of three levels of control:

- Orchestrators -- control which calculators are invoked and when they’re invoked.
- Calculators -- control cart calculations, such as those needed for shipping and tax.
- Services -- control specific calculations but aren’t necessarily limited to use cases involving cart calculation. For example, the Pricing service, which is used in cart calculations, also affects your store's PDP (Product Detail Page) pages.

**note:** By default, the Cart Calculate API is enabled for new webstores created in Spring '24 and later releases. See [Enable and Disable the Cart Calculate API for a Webstore](#enable-and-disable-the-cart-calculate-api-for-a-webstore) to toggle the Cart Calculate API on and off. If the Cart Calculate API is off and your store has customizations that trigger cart item changes using SObject, Apex DML, or Delivery Group APIs then you must configure the [Apex Price integration](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/pricing-reference.html). If the Cart Calculate API is off and pricing integration isn’t configured, re-pricing won’t occur during checkout.

## Orchestrators and Calculators

With a custom orchestrator, you can control which calculators are invoked and when they’re invoked. If you implement a custom orchestrator, the system invokes your orchestrator whenever cart calculations are needed.

For example, if the buyer adds a product to the cart, the system invokes your custom orchestrator, assuming that your custom orchestrator is both available and registered with the system.

Custom orchestrators extend the `CartExtension.CartCalculate` class and are registered for the `Commerce_Domain_Cart_Calculate` extension point.

### Default Calculator Invocation Order

By default, the system invokes calculators in the following order, but your orchestrator can modify this order or even skip one or more calculators:

| Order | Calculator         | Invoked for Cart | Invoked for Checkout | EPN/Base Class                                                                                    |
| ----- | ------------------ | ---------------- | -------------------- | ------------------------------------------------------------------------------------------------- |
| 1     | pricing            | Yes              | Yes                  | <p>`Commerce_Domain_Pricing_CartCalculator`</p><p>`CartExtension.PricingCartCalculator`</p>       |
| 2     | promotions         | Yes              | Yes                  | <p>`Commerce_Domain_Promotions_CartCalculator`</p><p>`CartExtension.PromotionsCartCalculator`</p> |
| 3     | inventory          | Yes              | Yes                  | <p>`Commerce_Domain_Inventory_CartCalculator`</p><p>`CartExtension.InventoryCartCalculator`</p>   |
| 4     | shipping           | No               | Yes                  | <p>`Commerce_Domain_Shipping_CartCalculator`</p><p>`CartExtension.ShippingCartCalculator`</p>     |
| 5     | shippingPromotions | No               | Yes                  | N/A                                                                                               |
| 6     | postShipping       | No               | Yes                  | N/A                                                                                               |
| 7     | taxes              | No               | Yes                  | <p>`Commerce_Domain_Tax_CartCalculator`</p><p>`CartExtension.TaxCartCalculator`</p>               |

For the buyer actions described below, the default orchestrator runs shipping, shipping promotions, postShipping, and taxes during checkout. An explicit request to evaluate shipping also runs shipping promotions. See [Default Calculator Invocation Logic](#default-calculator-invocation-logic) for more information about default behavior. Also see [Custom Invocation Logic Example](#custom-invocation-logic-example) for an example of how to customize the default behavior.

**note:** The postShipping calculator selects the least expensive delivery method and adds a shipping charge for the method. You can't modify this behavior with a custom calculator. Your custom orchestrator, however, can skip this calculator if that's appropriate for your use case.

### Default Calculator Invocation Logic

The following example is based on the [CartCalculateSample.cls](https://github.com/forcedotcom/commerce-extensibility/blob/main/commerce/domain/orchestrators/classes/CartCalculateSample.cls) sample orchestrator.

The sample uses buyer actions to decide which calculators to run. During checkout, a delivery group change or a coupon change triggers shipping promotions. Selecting a delivery method alone triggers postShipping and taxes.

```java
CartExtension.BuyerActions buyerActions = request.getBuyerActions();
boolean runPricing = buyerActions.isCheckoutStarted() || buyerActions.isCartItemChanged();
boolean runPromotions = buyerActions.isCheckoutStarted() || buyerActions.isCouponChanged() || buyerActions.isCartItemChanged();
boolean runInventory = buyerActions.isCheckoutStarted();
boolean inCheckout = request.getCart().getStatus() == CartExtension.CartStatusEnum.CHECKOUT;
boolean couponChangedInCheckout = inCheckout && buyerActions.isCouponChanged();
boolean runShipping = buyerActions.isDeliveryGroupChanged() || couponChangedInCheckout;
boolean runShippingPromotions = inCheckout && (buyerActions.isDeliveryGroupChanged() || buyerActions.isCouponChanged());
boolean runPostShipping = buyerActions.isDeliveryGroupChanged() || buyerActions.isDeliveryMethodSelected() || couponChangedInCheckout;
boolean runTaxes = buyerActions.isDeliveryGroupChanged() || buyerActions.isDeliveryMethodSelected() || couponChangedInCheckout;
```

For example, the `runPricing` variable is set to `true` only if the buyer adds, deletes, or updates a cart item, or if the buyer starts checkout.

If the `runPricing` variable evaluates to `true`, the price calculator is invoked. Otherwise, the price calculator is skipped and the orchestrator proceeds to the next calculator.

```java
if (runPricing) {
    prices(calculatorRequest);

    if (hasErrorsInCVO(cvoList, CartExtension.CartValidationOutputTypeEnum.PRICING)) {
        return;
    }
}

if (runPromotions) {
    promotions(calculatorRequest);

    if (hasErrorsInCVO(cvoList, CartExtension.CartValidationOutputTypeEnum.PROMOTIONS)) {
        return;
    }
}

// ...
```

In your custom orchestrator, you can change the invocation logic as needed for your own use cases.

When implementing your custom orchestrator, it's important to understand how buyer actions impact cart and checkout calculations.

By default, shipping and tax calculators are invoked only during checkout, but you can customize this logic if you want.

### Custom Invocation Logic Example

The following code snippet shows an example of custom invocation logic. In this example, the shipping, post shipping, and taxes calculators can be invoked before the buyer starts checkout:

```java
CartExtension.BuyerActions buyerActions = request.getBuyerActions();
boolean runPricing = buyerActions.isCheckoutStarted() || buyerActions.isCartItemChanged();
boolean runPromotions = buyerActions.isCheckoutStarted() || buyerActions.isCouponChanged() || buyerActions.isCartItemChanged();
boolean runInventory = buyerActions.isCheckoutStarted();
boolean runShipping = buyerActions.isDeliveryGroupChanged() || buyerActions.isCartItemChanged() || buyerActions.isCouponChanged();
boolean runPostShipping = buyerActions.isDeliveryGroupChanged() || buyerActions.isDeliveryMethodSelected() || buyerActions.isCartItemChanged() || buyerActions.isCouponChanged();
boolean runTaxes = buyerActions.isDeliveryGroupChanged() || buyerActions.isDeliveryMethodSelected() || buyerActions.isCartItemChanged() || buyerActions.isCouponChanged();
```

Changing a cart item or coupon can happen before checkout, so the custom logic can run the shipping calculator both before and during checkout.

The custom invocation logic makes similar changes to the `runPostShipping` and `runTaxes` variables, enabling them to be invoked before and during checkout.

**note:** This example shows how to modify calculator invocation logic, but the custom logic wouldn't work in production without further customizations. For example, the Connect API resources for carts don’t accept a shipping address as an input. The sample invocation logic, therefore, would only make sense for a “flat rate” shipping scheme, not one based on address. Also, a custom tax calculator would be required, because the default tax calculator logic requires a shipping address.

## Cart and Checkout Calculations

Before checkout, a buyer can perform various actions that affect calculations for the cart:

- Add an item to the cart: sets `buyerAction.isCartItemChanged()` to `true`, which executes the pricing and promotions calculators by default.
- Remove an item from the cart: sets `buyerAction.isCartItemChanged()` to `true`, which executes the pricing and promotions calculators by default.
- Change the quantity of an item in the cart: sets `buyerAction.isCartItemChanged()` to `true`, which executes the pricing and promotions calculators by default.
- Add a coupon to the cart: sets `buyerAction.isCouponChanged()` to `true`, which executes the promotions calculator by default.
- Remove a coupon from the cart: sets `buyerAction.isCouponChanged()` to `true`, which executes the promotions calculator by default.

**note:** See [PromotionCalculatorSample.cls](https://github.com/forcedotcom/commerce-extensibility/blob/main/commerce/domain/promotion/cart/calculator/classes/PromotionCalculatorSample.cls) to skip promotions when a cart contains a quote.

When the buyer is ready to proceed to checkout, or after the buyer has already started checkout, the buyer can perform other actions that affect calculations for checkout:

- Start checkout: sets `buyerAction.isCheckoutStarted()` to `true`, which executes the pricing, promotions, and inventory calculators by default.
- Update shipping address: sets `buyerAction.isDeliveryGroupChanged()` to `true`, which runs shipping, shipping promotions, postShipping, and taxes in that order.
- Update delivery method: sets `buyerAction.isDeliveryMethodSelected()` to `true`, which runs postShipping and taxes.

## Buyer Actions and Buyer Action Details

To get information about buyer actions, you can use the [BuyerActions](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/BuyerActions.html) and [BuyerActionDetails](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/BuyerActionDetails.html) objects.

### BuyerActions Object

The `BuyerActions` object provides several boolean methods that indicate which buyer actions have occurred since the previous cart calculation:

- `isCartItemChanged()` -- Returns `true` if the buyer has created, updated, or deleted a cart item; `false` otherwise.

- `isCheckoutStarted()` -- Returns `true` if the buyer has started checkout; `false` otherwise.
- `isCouponChanged()` -- Returns `true` if the buyer has created, updated, or deleted a coupon; `false` otherwise.
- `isDeliveryGroupChanged()` -- Returns `true` if the buyer has created, updated, or deleted a delivery group; `false` otherwise.
- `isDeliveryMethodSelected()` -- Returns `true` if the buyer has selected a delivery method; `false` otherwise.

You obtain a `BuyerActions` object from the `CartExtension.CartCalculateOrchestratorRequest` object passed into your custom orchestrator's `calculate()` method. The `CartExtension.CartCalculateOrchestratorRequest` provides a `getBuyerActions()` method, which returns the `BuyerActions` object for the cart.

### BuyerActionDetails Object

The `BuyerActionDetails` object provides additional details about buyer actions. This object isn't typically used in your custom orchestrator class, but it can be useful in one or more of your custom calculator classes.

The `BuyerActionDetails` object provides the following methods:

- `isCheckoutStarted()` -- Returns `true` if the buyer has started checkout; `false` otherwise. This method behaves the same as the `BuyerActions.isCheckoutStarted()` method, but is accessible within a custom calculator class.
- `getDeliveryGroupChanges()` -- Returns a list of `CartDeliveryGroupChange` objects with detailed info about the changes.
- `getCartItemChanges()` -- Returns a list of `CartItemChange` objects with detailed info about the changes.
- `getCouponChanges()` -- Returns a list of `CouponChange` objects with detailed info about the changes.

You obtain a `BuyerActionDetails` object from the `CartExtension.CartCalculateCalculatorRequest` object passed into your custom calculator's `calculate()` method. The `CartExtension.CartCalculateCalculatorRequest` object provides a `getOptionalBuyerActionDetails()` method, which returns a `CartExtension.OptionalBuyerActionDetails` object.

The `CartExtension.OptionalBuyerActionDetails` object provides a `get()` method, which returns a `BuyerActionDetails` object.

#### CartDeliveryGroupChange Object

The `BuyerActionDetails.getDeliveryGroupChanges()` method returns a List of `CartDeliveryGroupChange` objects.

See [CartDeliveryGroupChange](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartDeliveryGroupChange.html).

The `CartDeliverGroupChange` object provides one method -- `getChangedDeliveryGroup()` -- which returns an `OptionalCartDeliveryGroup` object. This object is "optional" because it's possible the delivery group was deleted.

#### CartItemChange Object

The `BuyerActionDetails.getCartItemChanges()` method returns a List of `CartItemChange` objects.

See [CartItemChange](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItemChange.html).

The `CartItemChange` object provides the following methods:

- `getChangedItem()` -- returns an `OptionalCartItem` object. This object is "optional" because it's possible the cart item was deleted.
- `isAdded()` -- returns `true` if the cart item was added to the cart; otherwise, `false`.
- `isRemoved()` -- returns `true` if the cart item was removed from the cart; otherwise, `false`.
- `isQuantityIncreased()` -- returns `true` if the quantity was increased for the cart item; otherwise, `false`.
- `isQuantityDecreased()` -- returns `true` if the quantity was decreased for the cart item; otherwise, `false`.

#### CouponChange Object

The `BuyerActionDetails.getCouponChanges()` method returns a List of `CouponChange` objects.

See [CouponChange](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CouponChange.html).

The `CouponChange` object provides the following methods:

- `getChangedAdjustmentBasis()` -- returns an `OptionalCartAdjustmentBasis` object. This object is "optional" because it's possible the coupon was deleted.
- `isAdded()` -- returns `true` if the coupon was added to the cart; otherwise, `false`.
- `isRemoved()` -- returns `true` if the coupon was removed from the cart; otherwise, `false`.

## Calculators and Services

Some calculator default implementations call underlying services:

1. pricing -- invokes the pricing service, which is extensible via the `Commerce_Domain_Pricing_Service` base class.
2. promotions -- invokes the promotions service, which isn’t extensible.
3. inventory -- invokes the inventory service, which is extensible via the `Commerce_Domain_Inventory_Service` base class.
4. shipping -- doesn't invoke a service.
5. `shippingPromotions` applies shipping promotions to the cart using the built-in calculator.
6. postShipping -- doesn't invoke a service.
7. taxes -- invokes the tax service, which is extensible via the `Commerce_Domain_Tax_Service` base class.

**note:** In API version 66.0 and later, a custom orchestrator can call `shippingPromotions()` from its `calculate()` method. To follow the default order, call it after `shipping()` and before `postShipping()` and `taxes()`.

## Enable and Disable the Cart Calculate API for a Webstore

Starting in Spring '24, the Cart Calculate API is enabled for all new webstores.

If you create a webstore in the Spring '24 release (or later) and the store is based on an LWR template, you can immediately use the Cart Calculate API.

If you created a webstore prior to the Spring '24 release and the store is based on an LWR template, you can manually enable the Cart Calculate API for your store.

If your webstore is based on an Aura template, the Cart Calculate API isn't supported. You can manually disable the Cart Calculate API for your store.

**important:** The Cart Calculate API isn't compatible with [integrations](https://developer.salesforce.com/docs/atlas.en-us.b2b_b2c_comm_dev.meta/b2b_b2c_comm_dev/b2b_b2c_comm_integration_architecture.htm?q=integrations). Your webstore can either use extensions or integrations, but not both. Although extensions are now the preferred way to customize Salesforce Commerce, integrations remain fully supported. If you want your Spring '24 (or later) webstore to use integrations, you must disable the Cart Calculate API.

To disable the Cart Calculate API for a webstore:

1. In the Developer Console, click **Query Editor**.
2. Enter the following query and click **Execute**:
   `Select Id, Name, OptionsCartCalculateEnabled FROM Webstore`
3. In the OptionsCartCalculateEnabled column, set the value to `false` for the Webstore.

To enable the Cart Calculate API for a webstore:

1. In the Developer Console, click **Query Editor**.
2. Enter the following query and click **Execute**:
   `Select Id, Name, OptionsCartCalculateEnabled FROM Webstore`
3. In the OptionsCartCalculateEnabled column, set the value to `true` for the Webstore.
