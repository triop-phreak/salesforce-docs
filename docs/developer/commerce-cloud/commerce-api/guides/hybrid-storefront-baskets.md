---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc7188449547d056f297d92acd39f67d11fe4794b74977f2e2a23c24e7ed58b0
title: Hybrid Implementation Guidance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/commerce-api/guides/hybrid-storefront-baskets.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/hybrid-storefront-baskets.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 547422d1f984abf7c232626b727a904c96455fc9573469579a217d088fd385ac
products:
  - B2C Commerce
---
# Hybrid Implementation Guidance

A hybrid storefront allows the combination of traditional storefronts built on B2C Commerce with decoupled, headless Composable Storefront sites. B2C Commerce supports hybrid storefront implementations so that you can execute on your headless strategy with reduced cost and faster time to market.

Use a B2C Commerce hybrid implementation to combine Storefront Reference Architecture (SFRA) and script API with Composable Storefront and SCAPI. For example, implement PWA Kit for your product detail pages (PDP) and product listing pages (PLP) while providing your checkout in SFRA. Implementations using Sitegenesis with Composable Storefront are supported, but Sitegenesis implementations with Plugin SLAS are not.

**tip:** Only existing customers can access some of the links on this page. Visit [Salesforce Commerce Cloud GitHub Repositories and Access](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-github-repo-access.html) for information about how to get access to the repositories.


This hybrid approach offers the following benefits:

- **Flexibility and Customization**: Create tailored storefronts that meet specific business needs and customer expectations.
- **Scalability**: The modular nature of Composable Storefront allows for easy scaling and adaptation to changing requirements.
- **Seamless Integration**: SCAPI ensures seamless integration with B2C Commerce, providing access to a wide range of commerce functionalities.
- **Enhanced User Experience**: By combining the power of SCAPI and the flexibility of Composable Storefront, businesses can deliver personalized and engaging shopping experiences.

**note:** This information does **not** apply if you have a pure SFRA/SiteGenesis (SG) _(controller based)_ storefront or pure PWA Kit _(REST based with SCAPI/OCAPI)_ storefront.

## Hybrid Authentication

Starting with B2C Commerce version 25.3, [Hybrid Authentication](https://developer.salesforce.com/docs/commerce/commerce-api/guides/hybrid-authentication.md) replaces Plugin SLAS. Hybrid Auth is a standalone solution for implementations that need both SFRA/SiteGenesis authorization and Shopper Login and API Access Service (SLAS) authorization. This means you need both a `dwsid` (SFRA/SiteGenesis) and a JSON Web Token (SLAS), and these tokens must be kept in sync. Hybrid Auth is an improvement over the Plugin SLAS approach, offering enhanced performance and stability of hybrid storefronts by moving the feature directly into the B2C Commerce platform.

Hybrid storefronts that use Plugin SLAS but are NOT Sitegenesis will continue to work, but we highly encourage adopting hybrid auth.

For implementation details, see [Hybrid Authentication](https://developer.salesforce.com/docs/commerce/commerce-api/guides/hybrid-authentication.md) and [Use Composable Storefront in a Hybrid Implementation](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guides/hybrid-implementation.md).

## Hybrid Storefront Considerations

### Cost to Maintain

Decide on the goals, scope, and timeline for your hybrid (phased headless) rollout. Keep in mind that the longer your site is in hybrid mode, the more time you have to spend on the operating complexity involved. Set a due date for transitioning to a 100% Composable site.

### Performance Optimization

A principal benefit of a single page application (SPA) like PWA Kit is that the app bundle is sent to the client and subsequent page requests can often be served without server requests. For this reason, we highly recommend having more than 1 page on PWA Kit to gain performance and shopper UX efficiencies, for example: instead of just your homepage - migrate your homepage and next 1-2 most common journey steps (homepage & search; homepage & our brand). Use the analytics tools at your disposal to chart these common customer journey paths through your site.

## Hybrid Storefront Best Practices for Working with Baskets

The following sections provide best practices for hybrid storefront implementations, with particular focus on basket management and technical implementation details.

### Avoid Empty Baskets

Only create a basket when there is a need, for example, when adding the first product or storing customer information such as address information. This is a general best practice but is especially important for hybrid storefronts.

### Create or Retrieve a Basket

SFRA and SiteGenesis (SG) controller-based storefronts use the Script API `getCurrentOrNewBasket()` to create baskets, while PWA Kit uses SCAPI `POST baskets` to create baskets.

When implementing a hybrid site, use the API that best fits your use case. If the product detail page (PDP) is in PWA Kit, then use SCAPI `POST baskets`. If the PDP is in SFRA or SG, then call [`getCurrentBasket()`](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.html) from the controller to retrieve the current basket. Call [`getCurrentOrNewBasket()`](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.html) from the controller only when the shopper needs a new basket.

Use as few calls to `getCurrentBasket()` and `getCurrentOrNewBasket()` as you can. Call them from controllers and from hooks that do not receive the basket as a parameter. Do not call them from basket hooks such as [`dw.order.mergeBasket`](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.hooks.BasketMergeHooks.html). Those hooks receive the baskets as parameters.

This best practice aligns with only creating a basket when adding items to it, not beforehand, in order to avoid empty baskets.

**important:** - Never call SCAPI from Script API controllers. Instead, call the respective Script API function. SCAPI endpoints must be called from PWA Kit.
- Never use getCurrentOrNewBasket() in Custom APIs. Instead, make a POST request to [createBasket](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-baskets-v2?meta=createBasket).

| Technology Stack and Recommendation | SFRA/SG (controller/pipelet only)                                                                                                                                                                    | Headless (SCAPI/OCAPI only)                                                                                                                                                                                                                                                 | Hybrid                                                                                                                                                                                                                                                                                                                                                                       |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Basket creation                     | [getCurrentOrNewBasket()](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/scriptapi/html/api/class_dw_order_BasketMgr.html#dw_order_BasketMgr_getCurrentOrNewBasket_DetailAnchor) | [POST baskets](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-baskets-v2?meta=createBasket)                                                                                                                                                 | For PWA Kit, use [POST baskets](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-baskets-v2?meta=createBasket). <br><br>For SFRA and SG, call getCurrentOrNewBasket() from a controller only when the shopper needs a basket. Do not call it from a basket hook.                                                                                                                                                               |
| Basket retrieval                    | [getCurrentBasket()](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/scriptapi/html/api/class_dw_order_BasketMgr.html#dw_order_BasketMgr_getCurrentBasket_DetailAnchor)           | [GET baskets/{}](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-baskets-v2?meta=getBasket) <br>[GET customers/{}/baskets](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-customers?meta=getCustomerBaskets) | For PWA Kit, use: <ul><li>[GET baskets/{}](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-baskets-v2?meta=getBasket)</li><li>[GET customers/{}/baskets](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-customers?meta=getCustomerBaskets).</li></ul> <br>For SFRA and SG, call getCurrentBasket() from a controller only when you need the current basket. Do not call it from a basket hook. |



### Asynchronous Functions

Do not send concurrent updates to one basket. The platform does not support concurrent updates to the same basket.

Use caution with asynchronous functions when managing baskets:

- Single page applications (SPA) such as PWA Kit follow a different request execution style than traditional platform development models like SFRA. SPAs provide more focus on a non-blocking architecture, in which APIs are used in an asynchronous way for lazy loading, preloading data, or handling user interactions.
- Consider this request architecture carefully and understand what type of requests are executed when, where, and in what sequence.
- If the same type of request (updating the same data) executes in parallel, those requests can overwrite each other and the last one to complete produces the final result, potentially causing unexpected behavior. For example, a basket that is created through multiple steps, including various data validations and dependencies, can increase the likelihood of race conditions if not correctly implemented. An asynchronous design pattern, for example: promises, async/await, or callbacks, is required to manage dependencies where requests rely on each other's completion and avoid potential issues.

### Basket Limits

Each shopper can have one open basket. Temporary baskets expire after 15 minutes. By default, a shopper can have up to 4 temporary baskets. To change that limit to a value from 1 to 10, use **Basket Preferences**.

### Hooks

- Do not call `getCurrentBasket()` or `getCurrentOrNewBasket()` from a hook that already receives the basket, such as `dw.order.mergeBasket`. Use the basket that is passed, for example: [`dw.ocapi.shop.basket.afterPATCH`](https://developer.salesforce.com/docs/commerce/commerce-api/guide/hook-method-details.html):

```text
afterPATCH (basket : dw.order.Basket, basketInput : Basket) : dw.system.Status
```

- In general, outgoing calls in hooks should be avoided due to potential challenges with connectivity and latency to other systems. Instead, these calls should be initiated by the client system, such as the server runtime, Backend for Frontend (BFF), or client browser. Specifically, avoid making calls to OCAPI and SCAPI, because internal calls can bind resources, impacting performance and scalability. Additionally, when the same objects are modified in a hook and in an outgoing call, race conditions can occur, leading to unpredictable behavior. The recommended approach is to call the respective Script API function from the hook or call the respective SCAPI resource outside of a hook from the client side.

These are general best practices but are especially important for hybrid storefronts.

### Merge Baskets on Shopper Login

The B2C Commerce platform provides a default, out-of-the-box implementation for merging baskets. Some customers need further customization and can use the sample implementation in this [GitHub gist](https://gist.github.com/sf-thomas-loesche/3446c7d71a97e559bf1caee96ae56d9f), which behaves like the default implementation, making it an ideal starting point for customization.

After a guest shopper logs in as a registered shopper, manage the shopper basket with the [`dw.order.mergeBasket`](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.hooks.BasketMergeHooks.html) hook (added in B2C Commerce version 25.10). Invoke this merge hook using either of these options:

- With a REST API call for headless storefronts (PWA Kit and custom headless)
- Within the controller logic for non-headless storefronts (SFRA/SiteGenesis)

After invoking the hook, verify that the guest shopper's basket is appropriately combined with the registered shopper's basket.

#### Invoke the Hook with the REST API

Call [`transferBasket`](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-baskets-v2?meta=transferBasket) with `merge=true`. The `merge` parameter defaults to `false`. Omitting it, or passing `merge=false`, is deprecated. Do not use `merge=false` in a new implementation.

When both the guest basket and the registered shopper's basket exist, the guest basket is transferred and becomes the current basket. The `dw.order.mergeBasket` hook runs in the same transaction. The registered shopper's basket is the source, and the hook merges that source into the current basket. That merge direction applies only when both baskets exist.

The hook also runs when only one basket exists. `source` is null in both of these cases:

- The guest basket exists and the registered shopper has no stored basket. The transferred guest basket is the current basket.
- The guest has no basket and the registered shopper has one. The current basket is the registered shopper's basket.

When neither basket exists, the hook is not called.

If a call with `merge=true` times out, then send the same call again only after the first call finishes.

- If the first call succeeded, then the retry returns the transferred basket. The default hook implementation does not merge that basket a second time. The platform calls a custom hook again with a `null` source basket.
- If the first call failed and the transfer was rolled back, then the retry runs the full transfer and merge.
- Concurrent calls are not serialized. A retry sent while the first call is still running can merge the baskets twice.
- Do not create a basket for the previous shopper between the two calls. The second call transfers that new basket and replaces the first one.

If both baskets contain the same product in the same shipment, then the default implementation follows the `BasketAddProductBehaviour` site preference (**Add Product to Basket Behavior** in **Business Manager**).

- `MergeQuantities` adds the quantities. If the line items use a different product list item or a different inventory list, then it adds a separate product line item.
- `DisallowRepeats` keeps the quantity in the current basket.
- `NoControls` adds a separate product line item.

The default implementation always adds a separate line item in these cases:

- Products with options, including variants whose master has options
- Product bundles with masters
- Products in different shipments

A script that overrides the hook replaces this logic.

The API ignores the status that the hook returns. To stop the transfer, the hook must throw an exception. The transfer request then fails with HTTP status 500, and the platform rolls back the transfer.

For the four merge cases, see the description of the `merge` parameter on [`transferBasket`](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-baskets-v2?meta=transferBasket).

#### Invoke the Hook with a Custom Controller Implementation

To add the basket merge hook into an existing controller, use the Script API to transfer the basket from the guest shopper to the registered shopper by calling [`BasketMgr.getCurrentBasket()`](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.html). Personal information, such as payment and address information, is removed from the guest basket, and it becomes the current basket. Invoke the `dw.order.mergeBasket` hook to process the merge. Use [`BasketMgr.getStoredBasket()`](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.BasketMgr.html) to access the registered shopper's basket, which is deleted when the request ends.

A custom hook must accept a null `source`. `source` is null when the registered shopper has no stored basket, and the current basket is then the transferred guest basket. `source` is also null when the guest shopper has no basket, and the current basket is then the registered shopper's basket.

For example, to add the basket merge hook for `Account-Login`, append the merge handling to the login function. The [GitHub gist](https://gist.github.com/sf-thomas-loesche/3446c7d71a97e559bf1caee96ae56d9f) contains a detailed explanation, but the following example summarizes how baskets can be obtained and merged using the Script API with the `dw.order.mergeBasket` hook:

```javascript
// the (transferred) basket from the previous guest shopper
var currentBasket = BasketMgr.getCurrentBasket();

// the basket from the registered shopper, attached before the login (deleted when the request ends)
var storedBasket = BasketMgr.getStoredBasket();

if (storedBasket && currentBasket) {
  dw.system.HookMgr.callHook("dw.order.mergeBasket", "mergeBasket", storedBasket, currentBasket);
}
```

## Next Steps

- To implement hybrid authentication (recommended), see [Hybrid Authentication](https://developer.salesforce.com/docs/commerce/commerce-api/guides/hybrid-authentication.md). It replaces Plugin SLAS and is the recommended approach for new and existing hybrid storefronts.
- If you maintain an existing Plugin SLAS storefront, see [Configure a Hybrid Storefront with Plugin SLAS](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guides/phased-headless-rollouts.md) (legacy).
