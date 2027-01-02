---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98b91111997144e4399762a9aaf5c1b2d1ba2684746bdede4a790a11869a3035
title: Payment Commerce Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/commerce-apps/payment/payment.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/payment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d867cc1d91d8ee36b59beaf8e4e35d3e81f0298273896e819cdd91ab9fe3607
products:
  - B2C Commerce
---
# Payment Commerce Apps

A payment Commerce App integrates Salesforce B2C Commerce with a payment service provider (PSP). It claims one or more payment methods and handles authorization, capture, refund, and reversal for them. It has two parts: hooks that run on the server and extension components that run in the Storefront Next storefront.

Method claims are exclusive. A payment method is owned by one app at a time. A site supports one payment app, and the platform has no conflict resolution between apps.

## Prerequisites

- **Payments Orchestration is enabled** on the instance. The feature toggle `PaymentFraudOrchestrationEnabled` is off by default. Contact Salesforce to enable it.
- **SCAPI hook execution is enabled.** The feature toggle `ScapiHookExecutionEnabled` is off by default. Contact Salesforce to enable it.
- **Your app is installed** on the site.
- **Your app claims at least one method.** It registers `getClaimedPaymentMethods` and returns at least one payment method ID.

## Architecture

A payment Commerce App has these parts, all talking to the same PSP:

1. **Server-side hooks in a cartridge.** These implement the `sfcc.app.payment.*` extension points, such as `onAttemptOrderTransition` and `reversePayment`.
2. **Extension components in the Storefront Next storefront.** These render the SDK provider, method selector, wallet buttons, and saved-instrument picker.
3. **Redirect return handling (optional).** When a redirect flow returns, your storefront extension handles the shopper's return.
4. **Webhook handling (optional).** A webhook receiver on the B2C Commerce server handles asynchronous PSP notifications.

Your extension components call the `shopper-baskets` and `orders` SCAPI and the standard `attempt-transition` order endpoint, which dispatch your app's hooks. How your app maps those calls to PSP operations is up to you, and so is whether to tokenize payment data on the client. The hooks call the PSP and read or write `PaymentTransaction` and the `SalesforcePayment*` details classes.

## Payment UI Targets

Storefront Next exposes named extension slots on the product detail, quick add, mini-cart, cart, checkout, and my-account pages. A payment Commerce App registers React components against these targets to render its own card entry form, wallet buttons, saved instrument picker, express-checkout surfaces, and billing address form. See [Building Your Commerce App](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/building-your-app.md) for how `target-config.json` maps components to target IDs.

| Page | Primary Target |
|---|---|
| Product detail | `sfcc.pdp.payments.expressCheckout` |
| Quick add | `sfcc.quickAdd.payments.expressCheckout` |
| Mini cart | `sfcc.miniCart.payments.expressCheckout` |
| Cart | `sfcc.cart.payments.expressCheckout` |
| Checkout, payment step | `sfcc.checkout.payment.paymentMethods` |
| Checkout, whole payment step (replace) | `sfcc.checkout.payment` |
| Checkout, billing address | `sfcc.checkout.payment.billingAddress` |
| My Account, saved methods | `sfcc.accountPaymentOptions.payments.savedPaymentMethods` |
| My Account, add a method | `sfcc.myAccount.payments.addMethod` |

Commerce Apps target Storefront Next. Other storefronts can call the same SCAPI endpoints, but they have no extension to handle the storefront side.

### Order Placement From Your Extension

The Storefront Next checkout hands the payment step to your extension through one callback. Your component replaces the payment step at `sfcc.checkout.payment` and registers `onPlaceOrder` on the payment submission ref, which it gets from `usePaymentSubmissionRef()`. Register it in a `useEffect` and clear it in cleanup. A component at `sfcc.checkout.payment.paymentMethods` unmounts when the shopper collapses the payment step, which clears the callback. Also register `billingAddressGetter` so the template saves the billing address before it calls you.

When the shopper selects Place Order, the template validates the basket, awaits your callback, and then finalizes: it saves profile data, tears down the basket, and navigates to order confirmation. The template's `beforePlaceOrder` and `afterPlaceOrder` hooks don't fire on this path.

Your callback calls an action route in your extension's `routes/` folder. The route runs on the storefront server with a shopper-scoped SCAPI client, so no token reaches the browser. It creates the order and then calls the `attempt-transition` endpoint (see [Order Transition Endpoint](#order-transition-endpoint)), which runs `onAttemptOrderTransition` (step 3 in Hook Sequence During Checkout). The generated SCAPI client has no method for this endpoint yet, so the sample calls it with `fetch` and the shopper's access token, which stays on the server. It reads the redirect URL from the payment instrument in the response. Resolve the callback with the order number when the order is placed, or with `null` after showing your own error.

```ts
// extensions/example-psp/routes/action.example-psp-place.ts
import type { ActionFunctionArgs } from 'react-router';
import { createApiClients } from '@/lib/api-clients.server';
import { getAuth } from '@/middlewares/auth.server';
import { getScapiBaseUrl } from '@/lib/utils';
import { getConfig } from '@salesforce/storefront-next-runtime/config';
import { siteContext } from '@salesforce/storefront-next-runtime/site-context';

export async function action({ request, context }: ActionFunctionArgs) {
    const { basketId } = await request.json();
    const { shopperOrders } = createApiClients(context);
    const { data: order } = await shopperOrders.createOrder({ params: {}, body: { basketId } });

    const pspInstrumentId = order.paymentInstruments?.find((pi) => pi.paymentMethodId === 'EXAMPLE_PSP')?.paymentInstrumentId;

    // Runs onAttemptOrderTransition.
    const { shortCode, organizationId } = getConfig(context).commerce.api;
    const siteId = context.get(siteContext).site.id;
    const response = await fetch(
        `${getScapiBaseUrl(shortCode)}/checkout/shopper-orders/v1/organizations/${organizationId}/orders/${order.orderNo}/actions/attempt-transition?siteId=${siteId}`,
        { method: 'POST', headers: { Authorization: `Bearer ${getAuth(context).accessToken}` } },
    );
    if (!response.ok) {                         // the order still exists: see the cleanup bullet below
        return Response.json({ orderNo: order.orderNo, error: response.status }, { status: response.status });
    }
    const result = await response.json();   // { order, transitionResult }
    const { transitionResult } = result;
    const instrument = result.order?.paymentInstruments?.find((pi) => pi.paymentInstrumentId === pspInstrumentId);
    return Response.json({
        orderNo: order.orderNo,
        placed: transitionResult.final && !transitionResult.error,
        failed: transitionResult.error,
        nextActionUrl: instrument?.c_nextActionUrl ?? null,   // written by your hook, returned with a c_ prefix
        revalidateTags: ['checkout.payment.complete'],
    });
}
```

- **Hybrid storefronts.** The endpoint authenticates with the shopper's access token alone, so this call needs no session cookie. If your storefront runs alongside an SFRA or cartridge storefront, also send the shopper's `sfdc_dwsid` header, as the Storefront Next template's generated client does.
- **Keep the checkout page mounted.** The order consumes the basket. If you call the route with a React Router fetcher or form, return a `revalidateTags` value outside `checkout.update`, as above, or the checkout page reloads an empty basket and unmounts your payment UI. A plain `fetch()` doesn't trigger revalidation.
- **Send card data for card-type methods.** If you `PATCH` an order payment instrument for a card method, the body must carry card data, such as `paymentCard` or `customerPaymentInstrumentId`. Otherwise, SCAPI rejects it with HTTP 400. On a `PATCH`, always set a status explicitly in `afterUpdateOrderPaymentInstrument`.
- **Handle each outcome.** If the order is placed, resolve with the order number. If the hook set a next action, navigate the shopper to it (see Redirect Return). If it failed, the platform has reopened the basket; show your error and resolve with `null`. If it's still pending, resolve with the order number (see Pending Orders).
- **Clean up an order you can't continue.** If the order exists but a call throws or you can't run the payment step, call `failOrder` with `reopenBasket=true` so the shopper can retry, and resolve with `null`.

### Redirect Return

Your extension owns the return URL. The shopper returns with data from the PSP, so update the order payment instrument here. Add a route to your extension's `routes/` folder, for example `/example-psp/return`, and give the PSP its absolute URL with the order number and payment instrument ID in the query string. The URL includes the storefront's site and locale prefix, for example `https://shop.example.com/RefArch/en-US/example-psp/return?orderNo=…&piId=…`. When the shopper lands there, the route's loader updates the order payment instrument, which runs `afterUpdateOrderPaymentInstrument`. Then route on the order status. Redirect Flows describes the server side.

```ts
// extensions/example-psp/routes/example-psp.return.ts
import { redirect, type LoaderFunctionArgs } from 'react-router';
import { createApiClients } from '@/lib/api-clients.server';
import { buildUrlFromContext } from '@/lib/url.server';
import { routes, routeHref } from '@/route-paths';

export async function loader({ request, context }: LoaderFunctionArgs) {
    const url = new URL(request.url);
    const orderNo = url.searchParams.get('orderNo');
    const paymentInstrumentId = url.searchParams.get('piId');
    const cart = buildUrlFromContext(routes.cart, context);
    if (!orderNo || !paymentInstrumentId) throw redirect(cart);

    const { shopperOrders } = createApiClients(context);
    let { data: order } = await shopperOrders.getOrder({ params: { path: { orderNo } } });
    if (order.status === 'created') {
        ({ data: order } = await shopperOrders.updatePaymentInstrumentForOrder({
            params: { path: { orderNo, paymentInstrumentId } },
            body: { paymentMethodId: 'EXAMPLE_PSP' },
        }));
    }
    if (order.status === 'failed') throw redirect(cart);
    throw redirect(buildUrlFromContext(routeHref(routes.orderConfirmation, { orderNo }), context));   // placed or still pending
}
```

The platform accepts the update only while the order is `CREATED`. If your webhook already placed or failed the order, or the shopper reloads the page, the loader reads the order and routes on its status instead. The template's finalize step doesn't run when the shopper leaves for a redirect, so the template doesn't save profile data such as a new address. The order confirmation page clears the basket when it loads.

### Pending Orders

When an asynchronous authorization is still pending, send the shopper to order confirmation. Don't poll for the result. The template's confirmation page shows the same copy for a pending order as for a placed one. It has no UI target for payment status, so the merchant customizes the page to tell the shopper the order is awaiting payment confirmation. Your webhook places or fails the order, and the merchant's order emails tell the shopper the outcome. If the PSP never reports a result, the auto-fail job fails the order (see Abandoned Orders).

### PSP SDK Loading

Every payment Commerce App loads a client-side SDK from its PSP to tokenize card entry, mount the PSP's hosted fields, and drive wallet flows (Apple Pay, Google Pay). The Commerce Apps framework provides a standard SDK-injection pattern that uses React 19 script hoisting, an app-supplied Context Provider, and per-storefront SPA-navigation handling.

Follow the framework's guidance in [Building Your Commerce App: Injecting External SDK Scripts](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/building-your-app.md#injecting-external-sdk-scripts) rather than building a custom loader. Two implications specific to payment:

- **The Context Provider is the extraction point for publishable keys.** The provider reads the publishable key from the extension's environment config and passes it to child components. Never inline the key in a component file.
- **The SDK must survive SPA navigation.** Storefront Next is a single-page app. The payment step can mount, unmount, and remount without a full page reload. Framework-standard `contextProviders` guarantee the SDK is initialized once and reused, which prevents double-loads and mount-order races.

## Configuration and Credentials

A payment Commerce App has three configuration tiers: publishable keys, secret keys, and per-site PSP settings. Each tier has a different exposure surface and a different place to configure it.

- **Publishable keys.** Client-visible keys, such as the PSP's public tokenization key or client key, go through the extension's environment config. The Context Provider reads the key from the environment and passes it as a prop to child components.
- **Secret keys via service credentials.** Server-side hooks call the PSP through `dw/svc/LocalServiceRegistry`. The Business Manager service credential carries the PSP's secret API key, and the app reads it through the service's credential binding. No secret ever appears in a `.js` file, custom preference, or environment variable.
- **Per-site settings.** Non-secret PSP settings, such as the sandbox mode flag, webhook URL, and currency-to-account mapping, live on Site custom preferences. Hooks read them through `Site.getCurrent().getCustomPreferenceValue(...)`. Merchants configure these per storefront in Business Manager without touching code.
- **Webhook endpoints.** The webhook URL configured on the PSP dashboard points at an endpoint your app owns. Use a site controller, as the samples do, for example `/on/demandware.store/Sites-<site>-Site/default/ExamplePaymentWebhook-Notify`. See [Webhook Handling](#webhook-handling). The platform doesn't provide a shared webhook endpoint. Each installation configures its own URL, keyed by site. In multi-site deployments, the merchant configures one webhook URL per site on the PSP.

```javascript
var LocalServiceRegistry = require('dw/svc/LocalServiceRegistry');

var service = LocalServiceRegistry.createService('example.psp.authorize', {
    createRequest: function (svc, request) {
        svc.setAuthentication('BASIC');           // credentials come from the service credential
        svc.addHeader('Idempotency-Key', request.correlationId);
        return JSON.stringify(request.body);
    },
    parseResponse: function (svc, response) {
        return JSON.parse(response.text);
    }
});
```

**important:** Never embed secret keys in extension code. Anything client-visible must be a publishable key, one whose exposure surface the PSP already considers safe.

## Payment Methods

A payment Commerce App claims one or more **payment methods**: the platform `PaymentMethod` IDs it handles. The platform routes hook dispatch by payment method ID: when your extension adds an instrument whose `paymentMethod` matches an ID the app claims, the platform dispatches that app's hooks for the instrument.

### What Counts as a Method

A payment method ID is a server-side routing key, not a shopper-facing choice. How your extension presents choices to the shopper is separate. One ID can cover several choices; for example, `CREDIT_CARD` can cover cards and Apple Pay, and `BANK_TRANSFER` can cover ACH, SEPA, and BECS. Your app can also use one ID per choice.

### Method Identifiers

A method ID is a string the shopper never sees. It flows into every downstream system that reasons about the payment. It lands on `PaymentInstrument.paymentMethod`, in the outbound order-export XML packet, on OMS payment records, and in merchant reports. There is no platform convention, but the ID shape has interop consequences with Salesforce Order Management on the far side of the order export.

**OMS classification.** When B2C Commerce exports an order to Salesforce Order Management, OMS applies a four-step cascade against the method ID to decide which Core payment object to create:

1. Case-insensitive regex match against `paypal|visa_checkout|pay_by_check|.*(apple|google|android|amazon|ali).*(pay)*` (and several gift-card and store-credit tokens) creates a **DigitalWallet** record.
2. If unmatched, a lookup of a `GtwyProvPaymentMethodType` junction record whose `DeveloperName` equals the method ID creates an **AlternativePaymentMethod** record.
3. If still unmatched, a match on the exported `credit-card-type` value against the Core `CardType` picklist creates a **CardPaymentMethod** record.
4. As a fallback, `CardPaymentMethod` is created with `Type = "Unknown"` and empty fields.

Choose the ID shape that lands the method on the intended Core object.

| Method Class | ID Shape | Example | OMS Record |
|---|---|---|---|
| Wallet covered by the regex | Token matching the regex (case-insensitive) | `PAYPAL`, `APPLE_PAY`, `GOOGLE_PAY`, `AMAZON_PAY`, `ALIPAY` | `DigitalWallet` |
| APM outside the regex | Any string that a merchant `GtwyProvPaymentMethodType` record maps to | `KLARNA_PAYNOW`, `IDEAL`, `SEPA_DEBIT` | `AlternativePaymentMethod` |
| Card method | Any string; the credit-card element carries the `card-type` that drives classification | `CARD`, `CREDIT_CARD` | `CardPaymentMethod` |

Two operational notes:

- **The regex is broader than the table suggests.** It also catches `giftcard`, `gift_cert`, `customer_credit`, `cash`, `writeoff`, `comped`, and `shop_payment`. Avoid these tokens as method IDs unless the intent is to route through the DigitalWallet path.
- **`GtwyProvPaymentMethodType.DeveloperName` records are per-merchant configuration.** A merchant installing this app must have the junction records to route to `AlternativePaymentMethod`. Without them, the fallback triggers and orders land as `CardPaymentMethod` with `Type = "Unknown"`. Document the required junction records alongside the app's install instructions.

### Claimed Method Declaration

A payment app declares the methods it owns at runtime, through the `sfcc.app.payment.getClaimedPaymentMethods` hook. This hook is the source of truth: on every routing decision, the platform calls it and dispatches the app's other hooks only if the current instrument's `paymentMethod` is in the returned list.

```javascript
exports.getClaimedPaymentMethods = function () {
    return ['CREDIT_CARD', 'PAYPAL', 'APPLE_PAY', 'KLARNA', 'IDEAL'];
};
```

The hook follows these rules:

- **It takes no arguments and returns a `String[]`** of payment method IDs. The platform calls it on every routing decision, once for each payment instrument on every hook dispatch, so a slow hook adds latency many times over. Keep it cheap and side-effect free, with no PSP calls.
- **If it throws or returns `null`,** the platform treats the app as claiming nothing. A throw logs a warning; a `null` return logs nothing. The shopper sees no error, so the app's methods silently stop routing.
- **IDs match exactly, including case.** Each ID must equal the payment method ID the merchant configured in Business Manager and the storefront sends as `paymentMethodId`. `paypal` doesn't match `PAYPAL`. Document your app's expected IDs in its install instructions.
- **`COMMERCE_APP_GIFT_CARD` can't be claimed.** The gift card domain owns it.
- **A claimed `CREDIT_CARD` instrument needs an enabled card type.** It must carry a card type that's enabled for the site. Otherwise SCAPI rejects the instrument before your hook runs.
- **One payment app per site.** There's no conflict resolution between apps.

### Payment Method Records

The B2C Commerce platform maintains a native `PaymentMethod` metadata record per method ID. The record carries the merchant-visible name, eligibility rules (currencies, countries, customer groups, amount ranges), and Business Manager display metadata. `PaymentMgr.getPaymentMethod(id)` returns this record. The Storefront Next templates don't read these records to render payment options. Your extension decides what the shopper sees, and the method IDs it sends don't have to match its choices one for one. A card method your app claims must be applicable to the basket, or SCAPI rejects the instrument.

The app installs any custom `PaymentMethod` IDs it wants to claim and use, for example in `impex/install/site/payment-methods.xml`. An app can also claim a system method such as `CREDIT_CARD`. How the app maps real payment types (ACH, SEPA Debit, Bacs, BECS) to a method ID such as `BANK_TRANSFER`, or whether it maps them at all, is up to the app.

```xml
<payment-settings xmlns="http://www.demandware.com/xml/impex/paymentsettings/2009-09-15">
    <payment-method method-id="KLARNA">
        <name xml:lang="x-default">Klarna</name>
        <enabled-flag>true</enabled-flag>
        <min-purchase-amount>50.00</min-purchase-amount>
        <countries>
            <country country-code="DE"/>
            <country country-code="SE"/>
        </countries>
        <currencies>
            <currency>EUR</currency>
            <currency>SEK</currency>
        </currencies>
    </payment-method>
</payment-settings>
```

Merchants can edit these records per site in Business Manager.

### Method-Specific Behavior

Hooks receive the payment instrument, and the instrument's `paymentMethod` string identifies which method a hook call is for. One hook handler serves every method the app claims, so an app that claims several methods can branch on the method ID:

```javascript
function authorize(order, paymentInstrument) {
    switch (paymentInstrument.getPaymentMethod()) {
        case 'CREDIT_CARD':
            return authorizeCard(order, paymentInstrument);
        case 'PAYPAL':
            return authorizePaypalRedirect(order, paymentInstrument);
        case 'IDEAL':
            return authorizeIdealRedirect(order, paymentInstrument);
        default:
            return new Status(Status.ERROR, 'UNKNOWN_METHOD', paymentInstrument.getPaymentMethod());
    }
}
```

### Method Eligibility

A payment method isn't always available for every basket. Klarna may require an order total above a threshold, PayPal may only be enabled in certain shopper countries, and a corporate-card method may only be visible for B2B customer groups.

**Existing `PaymentMethod` rules.** The record's `countries`, `currencies`, `customer-groups`, `min-purchase-amount`, `max-purchase-amount`, and per-currency `ranges` elements filter the methods that SCAPI `GET /baskets/{basketId}/payment-methods` returns. SCAPI applies the same rules when an instrument is added or updated and rejects a method that doesn't apply, so your app doesn't call `PaymentMethod.isApplicable` itself. For `CREDIT_CARD`, it also checks that the card type is enabled for the site, and rejects an instrument without a card type, so wallet flows on `CREDIT_CARD` must send one. Gift card instruments are exempt.

**Rejecting a method in `afterCreateBasketPaymentInstrument`.** For eligibility that depends on runtime signals, such as the shopper's IP-derived country or a promotional flag, reject with `Status.ERROR`. Do this when the shopper tries to add a method that shouldn't be available for their basket. The basket operation is rolled back, so the instrument isn't created.

```javascript
exports.afterCreateBasketPaymentInstrument = function (basket, paymentInstrument, request) {
    var methodId = paymentInstrument.getPaymentMethod();
    if (methodId === 'KLARNA' && basket.getTotalGrossPrice().getValue() < 50.00) {
        return new Status(Status.ERROR, 'KLARNA_MIN_AMOUNT', 'Klarna requires order total >= $50');
    }
    return new Status(Status.OK);
};
```

**important:** Your extension decides which choices the shopper sees. Filter them with the same predicates your hook uses, so shoppers don't pick a method the app will reject.

## Registering and Installing Your App

Register your hooks. In your site cartridge, add a `package.json` that points to `hooks.json`. Script paths in `hooks.json` are relative to that file. Each exported function name must match the last segment of its extension point.

```json
{ "hooks": "./hooks.json" }
```

```json
{
  "hooks": [
    {"name": "sfcc.app.payment.getClaimedPaymentMethods", "script": "./paymentHooks.js"},
    {"name": "sfcc.app.payment.afterCreateBasketPaymentInstrument", "script": "./paymentHooks.js"},
    {"name": "sfcc.app.payment.afterUpdateBasketPaymentInstrument", "script": "./paymentHooks.js"},
    {"name": "sfcc.app.payment.afterUpdateOrderPaymentInstrument", "script": "./paymentHooks.js"},
    {"name": "sfcc.app.payment.onAttemptOrderTransition", "script": "./paymentHooks.js"},
    {"name": "sfcc.app.payment.reversePayment", "script": "./paymentHooks.js"},
    {"name": "sfcc.app.payment.authorizePayment", "script": "./paymentHooks.js"},
    {"name": "sfcc.app.payment.cancelAuthorization", "script": "./paymentHooks.js"},
    {"name": "sfcc.app.payment.capturePayment", "script": "./paymentHooks.js"},
    {"name": "sfcc.app.payment.refundCapture", "script": "./paymentHooks.js"}
  ]
}
```

The sample omits `afterCreateOrderPaymentInstrument` because creating order payment instruments through SCAPI isn't recommended. See [Hook Sequence During Checkout](#hook-sequence-during-checkout).

These packaging and install facts are specific to payment apps. For the `commerce-app.json` schema, packaging layout, and architecture, see the published Commerce Apps pages.

- **Manifest:** install reads only `name` from `commerce-app.json`. `app-configuration/tasksList.json` is required, and `app-configuration/translations/` must include every required locale file. See [App-shipped string localization](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/reference.md#app-shipped-string-localization). `adminComponents.json` and `icons/` are optional.
- **Cartridges:** everything under `cartridges/site_cartridges/` and `cartridges/bm_cartridges/` is installed.
- **Custom attributes:** put the type extensions for `Basket`, `Order`, `OrderPaymentInstrument`, and `PaymentTransaction` in `impex/install`. It's imported in merge mode on install. `impex/uninstall` is imported, also in merge mode, when the last site that uses the app uninstalls it, so mark each element you want removed with `mode="delete"`. See [Uninstall IMPEX](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/packaging.md#uninstall-impex). Use the `SITEID` and `LIBRARYID` placeholders in paths and file content; install replaces them with the target site and library.
- **Uninstall:** the `sfcc-uninstall-commerce-app` job.
- **Feature toggle:** see [Prerequisites](#prerequisites).

## Extension Points

The payment domain exposes 11 extension points in two groups. For signatures and the latest class details, see the Script API reference for `dw.apps.checkout.hooks.PaymentAppHooks`.

**Platform-dispatched (seven):** `getClaimedPaymentMethods`, `afterCreateBasketPaymentInstrument`, `afterUpdateBasketPaymentInstrument`, `afterCreateOrderPaymentInstrument`, `afterUpdateOrderPaymentInstrument`, `onAttemptOrderTransition`, and `reversePayment`.

**Utility hooks (four):** `authorizePayment`, `cancelAuthorization`, `capturePayment`, and `refundCapture`. The platform never calls these. Any server-side code can call them through `dw.system.HookMgr.callHook('sfcc.app.payment.capturePayment', 'capturePayment', order, pi)`, including merchant custom cartridges, jobs, and your own app code. No claim check runs, so verify that the instrument is yours.

The platform dispatches the platform-dispatched hooks only for an installed Commerce App after the [prerequisites](#prerequisites) are met.

### Hook Sequence During Checkout

This is the recommended sequence for a SCAPI checkout:

1. **Basket phase.** Your extension adds every payment instrument to the basket with `POST /baskets/{id}/payment-instruments`, including the data your app needs to authorize. SCAPI dispatches `afterCreateBasketPaymentInstrument`. A `PATCH` dispatches `afterUpdateBasketPaymentInstrument`.
2. **Order creation.** Your extension calls `POST /orders`. The platform runs fraud `beforePayment` (if a fraud app is installed) and creates the order in `CREATED` status. No payment hook runs.
3. **Order transition.** Your extension calls the standard `attempt-transition` endpoint (see [Order Transition Endpoint](#order-transition-endpoint)), which runs `OrderMgr.attemptOrderTransition`. It captures gift cards and dispatches `onAttemptOrderTransition` for each claimed instrument still at `CREATED`. Your hook authorizes, or starts an asynchronous authorization and sets `STATUS_PENDING`. After payment is complete, it runs fraud `afterPayment` and places the order. The response carries the order and a `transitionResult`. Don't call `attemptOrderTransition` from inside a payment hook.
4. **Asynchronous outcome.** If an authorization is pending, your webhook records the PSP's outcome on the transaction and calls `attemptOrderTransition` again, which continues with post-auth fraud and places the order. On failure, it calls `failOrder`.
5. **Reversal.** If the order is failed or canceled, the platform dispatches `reversePayment`.

If your app needs data from the client after the order exists, such as an encrypted token from the PSP's SDK, `PATCH` the order payment instrument instead of step 3. The platform dispatches `afterUpdateOrderPaymentInstrument`, where you authorize, and then calls `attemptOrderTransition` itself.

A redirect or 3D Secure step uses both. In step 3, `onAttemptOrderTransition` starts the session and sets `STATUS_PENDING`. When the shopper returns, your extension `PATCH`es the instrument, `afterUpdateOrderPaymentInstrument` finalizes it, and the platform calls `attemptOrderTransition`. See [Redirect Flows](#redirect-flows).

#### Choosing Where to Authorize

 Each hook sees the instrument in a different state:

| Hook | Runs When | Instrument Status on Entry | Use It To |
|---|---|---|---|
| `onAttemptOrderTransition` | `attemptOrderTransition`, only for instruments still at `CREATED` | `CREATED` | Authorize with the data your extension set on the basket instrument. This is the recommended place. |
| `afterUpdateOrderPaymentInstrument` | SCAPI `PATCH` of an order payment instrument | Whatever it was: `CREATED` for an instrument copied from the basket, `PENDING` after a redirect | Authorize with client-side data obtained after order creation, or finish a redirect or 3DS step. Branch on the PSP-side state you stored, not on `CREATED`. |
| `afterCreateOrderPaymentInstrument` | SCAPI `POST` of an order payment instrument | `CREATED` | Not recommended. An instrument this hook leaves at `CREATED` is set to `PENDING`, so `onAttemptOrderTransition` never runs for it. Create instruments in the basket before order creation. |

### Extension Point Contracts

- `sfcc.app.payment.getClaimedPaymentMethods()`: Returns a `String[]` of payment method IDs the app owns. See [Claimed Method Declaration](#claimed-method-declaration) for the rules.
- `sfcc.app.payment.afterCreateBasketPaymentInstrument(basket, paymentInstrument, request)`: Called after a payment instrument is added to the basket.
- `sfcc.app.payment.afterUpdateBasketPaymentInstrument(basket, paymentInstrument, request)`: Called after a basket payment instrument is updated.
- `sfcc.app.payment.afterCreateOrderPaymentInstrument(order, paymentInstrument, request)`: Called after a payment instrument is added to an order through SCAPI.
- `sfcc.app.payment.afterUpdateOrderPaymentInstrument(order, paymentInstrument, request)`: Called after an order payment instrument is updated through SCAPI. A common trigger is a 3D Secure challenge result or a redirect return.
- `sfcc.app.payment.onAttemptOrderTransition(order, paymentInstrument)`: Called for each claimed instrument still at `STATUS_CREATED` whenever `attemptOrderTransition` runs.
- `sfcc.app.payment.reversePayment(order, paymentInstrument)`: Called when an order is failed or canceled.

The utility hooks have no platform caller. Code that calls them must check that the instrument belongs to your app. Each returns `Status.OK` on success or `Status.ERROR` on failure.

- `sfcc.app.payment.authorizePayment(order, paymentInstrument)`: Authorizes payment for the instrument.
- `sfcc.app.payment.cancelAuthorization(order, paymentInstrument)`: Voids the instrument's authorization before capture.
- `sfcc.app.payment.capturePayment(order, paymentInstrument)`: Captures a previous authorization, for example on shipment.
- `sfcc.app.payment.refundCapture(order, paymentInstrument)`: Refunds a previously captured payment.

All of these except `getClaimedPaymentMethods` return `dw.system.Status` or `null` for success. The one exception is `reversePayment`, which must return a `Status`. Each hook is a Commerce App entry point and has its own error semantics. See [Error Model](#error-model).

The third parameter on the create and update hooks is the body of the SCAPI request that triggered the hook: `BasketPaymentInstrumentRequestWO` for basket hooks, `OrderPaymentInstrumentRequestWO` for order hooks. Use it to read what the storefront sent, such as `paymentMethodId`, `amount`, `paymentCard`, `paymentBankAccount`, `giftCertificateCode`, `customerPaymentInstrumentId`, and `paymentReferenceRequest`. Order requests also carry `createCustomerPaymentInstrument`. Basket requests also carry `giftCardRequest`.

**Passing PSP data from the storefront.** Send a card token as `paymentCard.creditCardToken`. The platform saves it on the instrument. Send anything else as custom properties on the instrument, such as a payment method token or a 3DS result (`c_pspToken`, `c_threeDSResult`). The platform copies them to the instrument before your hook runs. Define the attributes on `OrderPaymentInstrument` in your app's IMPEX. Your hook can also read `paymentReferenceRequest` from the request body to get PSP data such as a payment method reference. If you need it in a later hook, copy it to a custom attribute on the instrument. `gatewayProperties` accepts only fixed gateway keys.

**`onAttemptOrderTransition` in detail.** `attemptOrderTransition` calls it once for each claimed instrument still at `STATUS_CREATED`.

- **Synchronous:** authorize or capture with your PSP, set `STATUS_AUTHORIZED` or `STATUS_CAPTURED`, and return `Status.OK`.
- **Asynchronous:** start the PSP operation, set `STATUS_PENDING`, and return `Status.OK`. The order stays in `CREATED` until your webhook resolves it.
- **Decline or error:** return `Status.ERROR` or throw. The platform fails the order, reopens the basket, and records `payment_failed` in the order history.
- If you return OK and leave the status at `CREATED`, the platform sets it to `PENDING` and doesn't call this hook again for that instrument.
- **Amount:** payment counts as complete only when the transaction amounts of all instruments cover the order's gross total. If the storefront created the instrument without an amount, set it with `txn.setAmount(...)`.
- **Don't** call `OrderMgr` methods from this hook.

**`reversePayment` in detail.** The platform calls `reversePayment` whenever an order is failed or canceled, once for each claimed instrument, whatever the transaction status. Check the status and `transactionID` first: an instrument at `CREATED` or `PENDING` may have nothing to reverse. If the hook returns `Status.ERROR`, the platform logs it and fails the order anyway. Retry or alert on failed reversals in your own code.

- **Make it idempotent.** `reversePayment` runs inside the `failOrder` transaction. If that transaction rolls back, the order stays in `CREATED` but your PSP reversal has already happened, and a later `failOrder` calls you again. Treat an already-voided or already-refunded PSP object as success.
- **In-flight authorizations.** An instrument at `PENDING` may still authorize after the order fails. How your app handles a late authorization is up to you.

### Platform Semantics

Behaviors the platform applies across the payment hooks.

- **Transaction wrapping.** Every platform-dispatched hook runs inside a platform-managed transaction. See [Error Model](#error-model) for what an error rolls back.
- **`attemptOrderTransition` checks order completion.** It runs when the `attempt-transition` endpoint or your webhook calls it, and after a SCAPI `POST` or `PATCH` of an order payment instrument for a claimed method. A hook return by itself doesn't trigger that check. Payment apps never call `OrderMgr.placeOrder()` from lifecycle hooks.
- **Legacy payment hooks still run.** For compatibility, SCAPI order payment instrument calls also run the standard `dw.order.payment.*` hooks. Making a merchant's own customizations work with installed apps is the merchant's responsibility.
- **Reversal on order failure.** When an order is failed or canceled, the platform dispatches `reversePayment`. See `reversePayment` in detail.

### Error Model

**Errors fail the order.** On order payment instrument hooks (`afterCreateOrderPaymentInstrument`, `afterUpdateOrderPaymentInstrument`, `onAttemptOrderTransition`), returning `Status.ERROR` and throwing have the same effect. The platform fails the order, attempts to reverse any captured gift cards and authorized payments, and reopens the basket if possible. The caller retries from the reopened basket with a new order. On basket payment instrument hooks, `Status.ERROR` rolls back the basket operation, so the instrument isn't created or updated.

Return `Status.ERROR` with a code and message for expected declines. Reserve throwing for programming errors. The order history records the failure: "Payment app error" from the create and update hooks, `payment_failed` from `onAttemptOrderTransition`.

**Error codes are for logs, not shoppers.** The code and message on a `Status.ERROR` go to the platform log with the hook name and order context. The shopper and the SCAPI caller don't see them. Put shopper-facing copy in your storefront extension. On order payment instrument hooks, the SCAPI call still returns HTTP 200, and the order in the response has `"status": "failed"`, so storefront code must check it.

### Transaction Type vs. Status

`PaymentTransaction` carries two independent fields.

- **`type`** (`TYPE_AUTH`, `TYPE_CAPTURE`, `TYPE_AUTH_REVERSAL`, `TYPE_CREDIT`) records what operation the transaction represents.
- **`status`** (`STATUS_CREATED`, `STATUS_PENDING`, `STATUS_AUTHORIZED`, `STATUS_CAPTURED`, `STATUS_AUTHORIZATIONVOIDED`, and others) records where the transaction is in its lifecycle.

The platform reads `status`, not `type`, to decide whether payment is complete. Set the type when you authorize or capture. A void or refund changes only the status:

| Operation | Type | Status |
|---|---|---|
| Authorize | `TYPE_AUTH` | `STATUS_AUTHORIZED` |
| Capture | `TYPE_CAPTURE` | `STATUS_CAPTURED` |
| Void | unchanged | `STATUS_AUTHORIZATIONVOIDED` |
| Refund | unchanged | `STATUS_CAPTUREVOIDED` |

No platform logic depends on the refund status. It's for reporting.

### Authorization

A payment app authorizes with its PSP in `onAttemptOrderTransition`, with the data your extension set on the basket instrument. If it needs client-side data obtained after order creation, it authorizes in `afterUpdateOrderPaymentInstrument` instead. See [Choosing Where to Authorize](#choosing-where-to-authorize).

If the authorization is synchronous, set `STATUS_AUTHORIZED` or `STATUS_CAPTURED`. If it's asynchronous, set `STATUS_PENDING` until your webhook records the outcome.

Keep PSP calls short. The hook runs inside the shopper's SCAPI request, and the platform sets no separate payment-hook time limit. Use the asynchronous pattern for anything that needs shopper action.

If a fraud Commerce App is installed, the platform runs its pre-authorization hook during `POST /orders`, before the order exists. A fraud app that returns `Status.ERROR` blocks order creation, so no order exists and no order payment hook runs. On `CHALLENGE`, order creation proceeds and the payment app can read the decision and decide whether to request strong customer authentication. The platform doesn't force it.

When all instruments on the order are `AUTHORIZED` or `CAPTURED` and their amounts cover the order total, `attemptOrderTransition` dispatches the fraud app's post-authorization hook (if installed) while no decision exists, and then places the order. A `PENDING` fraud decision leaves the order in `CREATED`. A `DECLINED` decision or a hook error fails the order.

**Basic synchronous authorize.** This is the minimal shape. In this and later samples, `ExamplePSP` is your own service wrapper around the PSP's API, not a platform class. The Asynchronous Authorization sample is closer to what a production PSP integration needs.

```javascript
var PaymentTransaction = require('dw/order/PaymentTransaction');
var Status = require('dw/system/Status');

exports.onAttemptOrderTransition = function (order, paymentInstrument) {
    var result = ExamplePSP.authorize(order, paymentInstrument);   // reads the data your extension set on the instrument
    if (result.status !== 'AUTHORIZED') {
        return new Status(Status.ERROR, result.reasonCode, result.reason);
    }
    var txn = paymentInstrument.getPaymentTransaction();
    txn.setTransactionID(result.transactionId);
    txn.setType(PaymentTransaction.TYPE_AUTH);
    txn.setStatus(PaymentTransaction.STATUS_AUTHORIZED);
    return new Status(Status.OK);
};
```

#### Asynchronous Authorization

This sample authorizes in `onAttemptOrderTransition`. It guards on the PSP reference it stored, handles a pending PSP result, and reads the pre-auth fraud decision.

```javascript
var PaymentTransaction = require('dw/order/PaymentTransaction');
var Status = require('dw/system/Status');

function authorize(order, paymentInstrument) {
    var txn = paymentInstrument.getPaymentTransaction();
    var status = txn.getStatus();
    if (status === PaymentTransaction.STATUS_AUTHORIZED || status === PaymentTransaction.STATUS_CAPTURED) {
        return new Status(Status.OK);                        // already authorized
    }
    if (paymentInstrument.custom.pspReference) {
        var existing = ExamplePSP.retrieve(paymentInstrument.custom.pspReference);   // ExamplePSP: your service wrapper
        return applyResult(txn, existing);
    }
    var idempotencyKey = order.getOrderNo() + ':' + paymentInstrument.getPaymentMethod();
    paymentInstrument.custom.pspReference = idempotencyKey;  // sent to the PSP as the idempotency key; the saved copy is lost if this hook rolls back
    var pspRequest = { orderNo: order.getOrderNo(), idempotencyKey: idempotencyKey };
    if (txn.getPreAuthFraudDecision() === PaymentTransaction.PRE_AUTH_FRAUD_DECISION_CHALLENGE) {
        pspRequest.force3DS = true;
    }
    return applyResult(txn, ExamplePSP.authorize(order, paymentInstrument, pspRequest));
}

function applyResult(txn, result) {
    if (result.declined) {
        return new Status(Status.ERROR, result.reasonCode, result.reason);
    }
    txn.setTransactionID(result.pspReference);
    txn.setType(PaymentTransaction.TYPE_AUTH);
    txn.setStatus(result.pending ? PaymentTransaction.STATUS_PENDING
                                 : PaymentTransaction.STATUS_AUTHORIZED);
    return new Status(Status.OK);
}

exports.onAttemptOrderTransition = function (order, paymentInstrument) {
    return authorize(order, paymentInstrument);
};
```

If you authorize after a client-side step instead, register the same `authorize` on `afterUpdateOrderPaymentInstrument`.

With an instrument at `STATUS_PENDING`, the order stays in `CREATED`, and the platform doesn't call `onAttemptOrderTransition` again for that instrument. Your webhook records the outcome (see Webhook Handling), or your extension's redirect return `PATCH`es the instrument (see Redirect Return).

**Retries and races.**

- **Key PSP calls on the order, not the instrument.** A retried instrument call can create a new instrument with a new UUID, so a UUID key lets the PSP authorize twice. Use the order number and method, or an attempt counter stored on the order.
- **Idempotency key versus saved reference.** The idempotency key protects the PSP call. Saving it to `custom.pspReference` is a separate write in the hook's transaction, so it's lost if the hook throws.
- **Duplicate instruments.** The platform doesn't reject a second instrument with the same method. It checks that the instrument amounts add up to at least the order total, so a duplicate can over-authorize. If your extension might add one, reject it in your hook.
- **The PSP call succeeds but the status isn't saved.** A transaction left at `CREATED` becomes `PENDING`, and later passes skip it. Always set a status explicitly. Recover through your webhook, an instrument `PATCH`, or your own reconciliation code.
- **The PSP call succeeds but the hook throws.** The platform fails the order and calls `reversePayment`, even though the PSP authorized. Your `reversePayment` must void that authorization.
- **A webhook races the storefront.** Nothing locks the status check, so two callers can both pass it. The platform keeps the order outcome safe, but your status writes must be idempotent.
- **`reversePayment` can run on an instrument that never authorized.** Check the status and `transactionID` before calling your PSP.

#### Pre-Authorization Fraud Decision

When a fraud Commerce App is installed, the pre-authorization fraud decision is available on the transaction by the time the order exists. The payment app can read it wherever it authorizes (the `authorize` function in the Asynchronous Authorization sample reads it), and doesn't have to read it in any particular hook. The decision is copied from the basket instrument when the order is created. An instrument your extension `POST`s to the order has no decision (`null`), so read it from the copied instrument, or treat `null` as not reviewed. When the decision is `CHALLENGE`, a payment app typically escalates the authorization to strong customer authentication, but the platform doesn't require it.

#### Transaction Details Population

The authorization hook populates `SalesforceCardTransactionDetails` with the authorization outcome. Verification results and 3D Secure results live on this class. For other PSP values, see [Where to Put PSP Data](#where-to-put-psp-data). The details object is `null` until you set it.

```javascript
var SalesforceCardTransactionDetails = require('dw/extensions/payments/SalesforceCardTransactionDetails');

var txn = paymentInstrument.getPaymentTransaction();
var details = txn.getTransactionDetails() || new SalesforceCardTransactionDetails();
details.setCvcResult(SalesforceCardTransactionDetails.CVC_RESULT_MATCH);
details.setAvsResult(SalesforceCardTransactionDetails.AVS_RESULT_MATCH);   // persists as the one-letter code "Y"
details.setThreeDSResult(SalesforceCardTransactionDetails.THREE_DS_RESULT_AUTHENTICATED);
details.setThreeDSVersion(SalesforceCardTransactionDetails.THREE_DS_VERSION_V2);
details.setThreeDSFlow(SalesforceCardTransactionDetails.THREE_DS_FLOW_FRICTIONLESS);
details.setThreeDSTransactionId(pspResponse.threeDSTransactionId);
details.setElectronicCommerceIndicator('05');   // scheme-defined string; no constants
txn.setTransactionDetails(details);
```

#### Multi-Currency Amount Handling

The platform passes amounts as `dw.value.Money` objects with a value and a currency code. Different PSPs expect different wire formats, and the minor-unit multiplier is currency-dependent. A hard-coded `* 100` fails for zero-decimal currencies (JPY, KRW) and three-decimal currencies (KWD, BHD). Read the digits from the currency instead of hard coding lists.

```javascript
var Currency = require('dw/util/Currency');

function toMinorUnits(money) {
    var digits = Currency.getCurrency(money.currencyCode).getDefaultFractionDigits();
    return String(Math.round(money.value * Math.pow(10, digits)));
}
```

JPY ¥1000 sends as `"1000"`, not `"100000"`. KWD 24.990 sends as `"24990"`, not `"2499"`.

#### Split Tender

In a split-tender scenario (gift card $25 plus credit card $170 on a $195 order), each payment instrument's transaction amount is that instrument's share, not the order total. Authorization hooks read `paymentInstrument.getPaymentTransaction().getAmount()` for the amount to authorize, not `order.getTotalGrossPrice()`. The same rule applies to `reversePayment`. Payment is complete only when the instrument amounts together cover the order's gross total. Inside `attemptOrderTransition`, the platform captures gift cards first. It then calls `onAttemptOrderTransition` for each claimed instrument still at `CREATED`, one at a time, in the order's payment instrument order. If a later instrument declines, the platform fails the order. It refunds the captured gift cards and calls `reversePayment` for every claimed instrument, including those that already authorized.

#### Retry After Decline

A declined authorization fails the order and reopens the basket, so a retry is a new checkout with a new order. Don't retry a decline on the same order. `afterUpdateOrderPaymentInstrument` is for finishing a step the shopper completed after order creation, such as a 3D Secure challenge or a redirect return. Check the transaction status before you change it, because your webhook may finalize the same authorization at the same time.

### Post-Authorize Operations

Authorization is the beginning of the transaction lifecycle. Capture (moving money on shipment), refund (returning money after settlement), and void (releasing an authorization before capture) live in the four utility hooks. Reversal (rolling back on order failure) lives in `reversePayment`, which the platform dispatches.

The transaction moves through these operations: authorization sets `TYPE_AUTH` and `STATUS_AUTHORIZED`. `capturePayment` moves it to `TYPE_CAPTURE` and `STATUS_CAPTURED`. `cancelAuthorization` (void before capture) or `reversePayment` (order failed) moves it to `STATUS_AUTHORIZATIONVOIDED`. From capture, `refundCapture` or `reversePayment` moves it to `STATUS_CAPTUREVOIDED`. The type doesn't change on a void or refund.

See [Transaction Type vs. Status](#transaction-type-vs-status).

#### Capture at Fulfillment

Capture at fulfillment usually happens outside B2C Commerce. When it needs to happen in B2C Commerce, server-side code such as a job or a custom cartridge can call `capturePayment` through `HookMgr.callHook`.

```javascript
var PaymentTransaction = require('dw/order/PaymentTransaction');
var Status = require('dw/system/Status');

exports.capturePayment = function (order, paymentInstrument) {
    var txn = paymentInstrument.getPaymentTransaction();
    var amount = txn.getAmount();
    var result = ExamplePSP.capture(txn.getTransactionID(), amount.getValue(), amount.getCurrencyCode());
    if (result.status !== 'CAPTURED') {
        return new Status(Status.ERROR, result.reasonCode, result.reason);
    }
    txn.setType(PaymentTransaction.TYPE_CAPTURE);
    txn.setStatus(PaymentTransaction.STATUS_CAPTURED);
    return new Status(Status.OK);
};
```

#### Void Before Capture

When a merchant cancels an order before any goods ship, release the authorization with `cancelAuthorization`. This releases the funds hold without moving money.

```javascript
var PaymentTransaction = require('dw/order/PaymentTransaction');
var Status = require('dw/system/Status');

exports.cancelAuthorization = function (order, paymentInstrument) {
    var txn = paymentInstrument.getPaymentTransaction();
    if (txn.getStatus() !== PaymentTransaction.STATUS_AUTHORIZED) {
        return new Status(Status.ERROR, 'INVALID_STATE',
            'cancelAuthorization requires an authorized transaction');
    }
    var result = ExamplePSP.voidAuthorization(txn.getTransactionID());
    if (result.status !== 'VOIDED') {
        return new Status(Status.ERROR, result.reasonCode, result.reason);
    }
    txn.setStatus(PaymentTransaction.STATUS_AUTHORIZATIONVOIDED);
    return new Status(Status.OK);
};
```

#### Refund After Capture

After funds have settled, releasing them requires a refund, because the money moves back through the network. `refundCapture` refunds the full captured amount.

```javascript
var PaymentTransaction = require('dw/order/PaymentTransaction');
var Status = require('dw/system/Status');

exports.refundCapture = function (order, paymentInstrument) {
    var txn = paymentInstrument.getPaymentTransaction();
    var amount = txn.getAmount();
    var result = ExamplePSP.refund(txn.getTransactionID(), amount.getValue(), amount.getCurrencyCode());
    if (result.status !== 'REFUNDED') {
        return new Status(Status.ERROR, result.reasonCode, result.reason);
    }
    txn.setStatus(PaymentTransaction.STATUS_CAPTUREVOIDED);
    return new Status(Status.OK);
};
```

#### Reversal on Order Failure

When an order is failed or canceled, the platform calls `reversePayment` per claimed instrument when payment needs to be reversed. See `reversePayment` in detail. The hook picks the correct operation based on the current transaction state: void for an authorized transaction, refund for a captured one, and nothing for an instrument that never reached the PSP. How to handle an authorization still in flight is up to your app.

```javascript
var PaymentTransaction = require('dw/order/PaymentTransaction');
var Status = require('dw/system/Status');

exports.reversePayment = function (order, paymentInstrument) {
    var txn = paymentInstrument.getPaymentTransaction();
    var status = txn.getStatus();
    var result;
    if (status === PaymentTransaction.STATUS_AUTHORIZED) {
        result = ExamplePSP.voidAuthorization(txn.getTransactionID());   // ExamplePSP: your service wrapper
        if (!result.ok && !result.alreadyVoided) {
            return new Status(Status.ERROR, 'VOID_FAILED', result.reason);
        }
        txn.setStatus(PaymentTransaction.STATUS_AUTHORIZATIONVOIDED);
    } else if (status === PaymentTransaction.STATUS_CAPTURED) {
        result = ExamplePSP.refund(txn.getTransactionID(), txn.getAmount().getValue(),
            txn.getAmount().getCurrencyCode());
        if (!result.ok && !result.alreadyRefunded) {
            return new Status(Status.ERROR, 'REFUND_FAILED', result.reason);
        }
        txn.setStatus(PaymentTransaction.STATUS_CAPTUREVOIDED);
    }
    // PENDING with a transactionID: the authorization may still be in flight. How you handle it is up to your app.
    return new Status(Status.OK);
};
```

A `Status.ERROR` from `reversePayment` is logged and the order still fails. Merchants monitor the log for stuck reversals and reconcile manually.

## Data Model

A payment app writes typed fields on the Script API classes and app-specific data in custom attributes.

### OrderPaymentInstrument

The instrument carries the shopper's payment method selection, its typed details view, and the transaction. The platform passes it into every payment hook.

| Member | Status | Description |
|---|---|---|
| `paymentMethod` | Existing | Method identifier the shopper selected (for example, `CREDIT_CARD`). |
| `paymentTransaction` | Existing | The transaction attached to the instrument. See PaymentTransaction below. |
| `paymentDetails` | New | Typed payment details view. The app constructs the class that matches the method and calls `setPaymentDetails`. Read it with `getPaymentDetails()`. See the classes below. |
| `UUID` | Existing | Identifier for the instrument. A retried instrument call can create a new instrument with a new UUID, so don't use it as the idempotency key on PSP calls. |
| `custom.<name>` | Existing | Custom attributes on the instrument. |

The standard `PaymentInstrument` card fields (token, holder, expiration, masked number) are inherited.

### PaymentTransaction

Reachable on the payment instrument via `getPaymentTransaction()`.

| Property | Type | Status | Description | Written by |
|---|---|---|---|---|
| `transactionID` | String | Existing | Opaque PSP correlation handle. The payment app writes the PSP's transaction, authorization, or intent identifier here so later hooks and webhooks can look it up. | Payment app |
| `amount` | Money | Existing | Amount for this instrument's share of the order. Use this, never `order.totalGrossPrice`, for authorize, capture, refund, and reversal amounts (split tender). Instrument amounts together must cover the order's gross total. If the storefront created the instrument without an amount, the app sets it. | Payment app |
| `paymentProcessor` | PaymentProcessor | Existing | Ties the transaction to a `PaymentProcessor` record. The app can set it. | Payment app |
| `custom.<name>` | Any | Existing | Custom attributes on the transaction. Used to persist PSP-side references (session ID, intent ID, idempotency key) alongside the transaction ID. | Payment app |
| `status` | int | New | Lifecycle state. Values: `STATUS_CREATED`, `STATUS_PENDING`, `STATUS_AUTHORIZED`, `STATUS_PARTCAPTURED`, `STATUS_CAPTURED`, `STATUS_AUTHORIZATIONVOIDED`, `STATUS_CAPTUREVOIDED`, `STATUS_MARKED`, `STATUS_SETTLED`. | Payment app |
| `type` | EnumValue (read), String (write) | New | Operation the transaction represents. Read `txn.type.value`. Values: `TYPE_AUTH`, `TYPE_CAPTURE`, `TYPE_AUTH_REVERSAL`, `TYPE_CREDIT`. `setType` throws on an unknown value. | Payment app |
| `preAuthFraudDecision` | String | New | `null` when no fraud app is installed, or on an instrument added to the order with `POST`. Otherwise the platform sets `NOT_REVIEWED` if the fraud app leaves it unset. Values: see the fraud guide. | Fraud app |
| `postAuthFraudDecision` | String | New | The platform sets `NOT_REVIEWED` if the fraud app leaves it unset or no fraud app is installed. Values: see the fraud guide. | Fraud app |
| `transactionDetails` | SalesforceTransactionDetails | New | Transaction-level details. `null` until set. | Payment app |
| `accountID`, `accountType` | String | New | The PSP account ID and type. | Payment app |
| `paymentInstrument` | OrderPaymentInstrument | New | Read-only back-reference. | Platform |

#### Which PaymentTransaction Statuses Count as Paid

The platform checks each instrument's transaction status to decide whether payment is complete.

| Transaction Status | What the Platform Does |
|---|---|
| `CREATED`, or no transaction | Dispatches `onAttemptOrderTransition` for a claimed instrument |
| `PENDING` | Waits. The order stays in `CREATED`. |
| `AUTHORIZED`, `CAPTURED` | Counts as paid. Payment is complete when every instrument is in one of these and the amounts cover the order's gross total. |

Any other status leaves payment incomplete.

### SalesforceCardTransactionDetails

Card transaction details collected after authorization. Reachable via `paymentTransaction.getTransactionDetails()`. It has a public constructor. Every field is a `String`. Values longer than the maximum length are truncated when set.

| Property | Max Length | Description |
|---|---|---|
| `cvcResult` | 20 | Use the `CVC_RESULT_*` constants. |
| `avsResult` | 1 | Use the `AVS_RESULT_*` constants. Each constant is a one-letter address verification code. |
| `threeDSResult` | 20 | Use the `THREE_DS_RESULT_*` constants. |
| `threeDSVersion` | 2 | Use the `THREE_DS_VERSION_*` constants. |
| `threeDSFlow` | 20 | How the 3DS authentication ran. Use `THREE_DS_FLOW_FRICTIONLESS`, `THREE_DS_FLOW_CHALLENGE`, or `THREE_DS_FLOW_DECOUPLED`. |
| `threeDSTransactionId` | 40 | Directory server transaction ID. |
| `threeDSAuthenticationValue` | 28 | The cardholder authentication verification value (CAVV) from the 3DS result. |
| `electronicCommerceIndicator` | 3 | A scheme-defined string with no constants. |
| `scaExemptionRequested` | 20 | The SCA exemption you requested. Use the `SCA_EXEMPTION_*` constants. |
| `scaExemptionApplied` | 20 | The SCA exemption the issuer applied. Use the `SCA_EXEMPTION_*` constants. |
| `gatewayFraudDecision` | 20 | The payment gateway's own fraud decision: `GATEWAY_FRAUD_DECISION_APPROVED`, `GATEWAY_FRAUD_DECISION_DECLINED`, or `GATEWAY_FRAUD_DECISION_REVIEW`. This is separate from the fraud Commerce App's decision. |
| `reasonCode` | 256 | Why an authorization failed. Use the `REASON_CODE_*` constants, such as `REASON_CODE_INSUFFICIENT_FUNDS`, `REASON_CODE_SCA_REQUIRED`, or `REASON_CODE_UNKNOWN`. Set it on errors only, and leave it unset on success. |

The platform doesn't populate any of these fields. Your payment app sets them, so each returns `null` until it does.

The class also has read-only helpers that derive from `avsResult`: `isAvsStreetMatch()`, `isAvsZipMatch()`, and `isAvsNameMatch()`. A fraud app or other consumer of the transaction outcome can call `isLiabilityShifted()` on the `PaymentTransaction` to check whether a chargeback liability shift applies. It returns `false` when the payment has no card details or the value isn't available. A fraud app reads these fields in `afterPayment` (see [Fraud Commerce Apps](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/fraud/fraud.md)).

### SalesforceCardPaymentDetails

Card metadata collected at tokenization and instrument creation. Reachable via `paymentInstrument.getPaymentDetails()`. It has a public constructor, and any payment app can set it. Values aren't validated, so your code must keep them well-formed. Values longer than the maximum length are truncated when set.

| Property | Type | Max Length | Description |
|---|---|---|---|
| `token` | String | 40 | Opaque PSP identifier for reusing the card. |
| `tokenType` | String | 20 | Use the `TOKEN_TYPE_*` constants. |
| `brand` | String | 20 | Use the `BRAND_*` constants. |
| `last4` | String | 4 | Last four digits of the card number. |
| `bin` | String | 8 | Bank identification number. |
| `expirationMonth`, `expirationYear` | Integer | | Not validated. |
| `walletType` | String | 20 | Use the `WALLET_TYPE_*` constants. |
| `dpanLast4` | String | 4 | Last four digits of the device PAN for tokenized wallet payments. |
| `fundingType` | String | 20 | Use the `FUNDING_TYPE_*` constants. |
| `issuingCountry` | String | 2 | Card issuer country as ISO 3166-1 alpha-2. |
| `accountHolderName` | String | 256 | The cardholder's name. |

### Non-Card Payment Details Classes

The Script API includes parallel classes for non-card payment methods. Each class has a public constructor and carries method-specific instrument data reachable via `getPaymentDetails()`. Use these classes to store this data, rather than custom attributes, so every app records it in the same place.

| Class | Fields |
|---|---|
| `SalesforcePayPalPaymentDetails` | `captureID`, `payerEmailAddress` |
| `SalesforceKlarnaPaymentDetails` | `paymentMethodCategory` |
| `SalesforceVenmoPaymentDetails` | `captureID`, `payerEmailAddress` |
| `SalesforceBancontactPaymentDetails` | `last4`, `bankName` |
| `SalesforceEpsPaymentDetails` | `bank` |
| `SalesforceIdealPaymentDetails` | `bank` |
| `SalesforceSepaDebitPaymentDetails` | `last4`, `accountHolderName` |
| `GiftCardPaymentDetails` | `last4` (gift card domain) |
| `SalesforceAlipayPaymentDetails` | `payerAccountId` |
| `SalesforceAffirmPaymentDetails` | `paymentCategory` |
| `SalesforceAtomePaymentDetails` | `payerAccountCountry` |
| `SalesforceKakaoPayPaymentDetails` | `payerAccountId` |
| `SalesforceMobilePayPaymentDetails` | `payerPhone`, `payerEmail`, `accountHolderName`, `payerAccountId` |
| `SalesforceNaverPayPaymentDetails` | `payerAccountId` |
| `SalesforceScalapayPaymentDetails` | `paymentCategory` |

`CARD` and `SEPA_DEBIT` details need their dedicated subclasses. Passing the base class for those types throws `IllegalArgumentException`. For a method without a dedicated class, such as `ALMA`, use the base `SalesforcePaymentDetails(type)` with a `TYPE_*` constant: `BANCONTACT`, `GIFT_CARD`, `EPS`, `AFTERPAY_CLEARPAY`, `IDEAL`, `KLARNA`, `AMAZON_PAY`, `TWINT`, `PAYPAL`, `VENMO`, `ALMA`. The base class stores no method-specific fields.

The platform truncates values longer than the maximum length.

| Property | Max Length | Description |
|---|---|---|
| `payerAccountId` | 64 for Alipay, 256 for KakaoPay, MobilePay, and NaverPay | Identifier of the shopper's account with the payment method. For KakaoPay and NaverPay, it identifies the shopper within that method, not a customer record at the PSP. |
| `payerAccountCountry` | 2 | Country of the shopper's Atome account as ISO 3166-1 alpha-2. |
| `payerPhone` | 20 | MobilePay account phone number in international format, such as `+4522105837`. |
| `payerEmail` | 256 | MobilePay account email. |
| `accountHolderName` | 256 | MobilePay account holder name. |
| `paymentCategory` | 64 | The method's variant. Use the `PAYMENT_CATEGORY_*` constants so apps stay consistent, though a custom value is accepted. Affirm: `PAYMENT_CATEGORY_SPLIT_PAY` (installments without interest) and `PAYMENT_CATEGORY_INTEREST_BEARING` (monthly financing with interest). Scalapay: `PAYMENT_CATEGORY_PAY_IN_3`, `PAYMENT_CATEGORY_PAY_IN_4`, and `PAYMENT_CATEGORY_PAY_LATER`. |

### Non-Card Transaction Details Classes

For Alipay, Affirm, Alma, Atome, KakaoPay, MobilePay, NaverPay, and Scalapay, access transaction details with `paymentTransaction.getTransactionDetails()`. Each method has its own class.

| Class | Fields |
|---|---|
| `SalesforceAlipayTransactionDetails` | `schemeTransactionId` |
| `SalesforceAffirmTransactionDetails` | `schemeTransactionId` |
| `SalesforceAlmaTransactionDetails` | `schemeTransactionId`, `installmentCount`, `deferredDays` |
| `SalesforceAtomeTransactionDetails` | `installmentCount` |
| `SalesforceKakaoPayTransactionDetails` | `schemeTransactionId` |
| `SalesforceMobilePayTransactionDetails` | `schemeTransactionId` |
| `SalesforceNaverPayTransactionDetails` | `schemeTransactionId` |
| `SalesforceScalapayTransactionDetails` | `schemeTransactionId` |

| Property | Type | Max Length | Description |
|---|---|---|---|
| `schemeTransactionId` | String | 64 for Alipay, 256 for the others | The method provider's transaction ID. |
| `installmentCount` | Integer | N/A | Number of installments the payment is split into. Must be greater than zero, or `null` to clear it. |
| `deferredDays` | Integer | N/A | Number of days before the first installment is collected. Must not be negative, or `null` to clear it. |

Setting `installmentCount` to zero or a negative number, or `deferredDays` to a negative number, throws `IllegalArgumentException`.

### Order Import and Export

Order export includes these fields only when you export with version 27.1 or later, and only when payment and fraud orchestration is enabled on the instance. Payment details export as `payment-details` elements and transaction details as `transaction-details` elements for each payment.

| Element | Script API property |
|---|---|
| `payer-account-id` | `payerAccountId` |
| `payer-account-country` | `payerAccountCountry` |
| `payer-phone` | `payerPhone` |
| `payer-email` | `payerEmail` |
| `account-holder-name` | `accountHolderName` |
| `payment-category` | `paymentCategory` |
| `scheme-transaction-id` | `schemeTransactionId` |
| `installment-count` | `installmentCount` |
| `deferred-days` | `deferredDays` |

Order import restores these values. When you write import XML by hand, pair each `transaction-details` element with a matching `payment-details` type.

### Order

Ambient shopper and order context read during authorization.

| Property | Type | Description |
|---|---|---|
| `orderNo` | String | Human-readable order identifier. |
| `status` | EnumValue | Compare `order.status.value` to `Order.ORDER_STATUS_*`. Values include `CREATED`, `NEW`, `OPEN`, `COMPLETED`, `CANCELLED`, `REPLACED`, and `FAILED`. `COMPLETED` has no meaning by default. Don't treat it as a placed state. |
| `paymentInstruments` | Collection | All instruments on the order. `getPaymentInstruments(paymentMethodID)` filters by method. |
| `customerEmail`, `billingAddress`, `shipments` | Mixed | Shopper context for the authorize request. |

### Where to Put PSP Data

The typed fields cover what the platform reads. Put everything else in custom attributes that your app defines in IMPEX.

| Data | Where |
|---|---|
| Card token from the storefront | `paymentCard.creditCardToken` on the request; `SalesforceCardPaymentDetails.token` |
| PSP authorization or intent reference | `PaymentTransaction.transactionID` |
| Capture reference, if the PSP issues a separate one | `custom.*` on `PaymentTransaction` |
| For card payments, scheme or network transaction ID, auth code, raw decline code and message | `custom.*` on `PaymentTransaction` |
| Transaction ID from the provider of Alipay, Affirm, Alma, KakaoPay, MobilePay, NaverPay, or Scalapay | `schemeTransactionId` on the method's transaction details class |
| Raw AVS and CVC responses, 3DS `transStatus`, CAVV, ACS transaction ID | `custom.*` on `PaymentTransaction`. The typed fields hold only the normalized result. |
| For methods without a typed details class, token and wallet payer details | `custom.*` on `OrderPaymentInstrument` |

### Provider-Specific Data on Custom Attributes

Basket, instrument, and transaction custom attributes copy to the order at creation. Declare the attributes in your app's IMPEX metadata.

## Flow Patterns

Many payment methods do not resolve inside a single synchronous authorize call. A payment app commonly supports synchronous card authorization, redirect flows, and asynchronous settlement flows.

| Order Status | Instrument Status | What It Means | What the Shopper Sees |
|---|---|---|---|
| `CREATED` | `CREATED` | Order exists; `attemptOrderTransition` hasn't run | Whatever your extension shows |
| `CREATED` | `PENDING` | Waiting on a redirect, 3DS, or webhook | Your redirect or challenge, or order confirmation while an asynchronous result is pending |
| `FAILED` | any | Declined, errored, or fraud-rejected; the basket is reopened, except when the auto-fail job fails the order | The basket. No decline code reaches the shopper unless your extension shows one. |
| `NEW` / `OPEN` | `AUTHORIZED` or `CAPTURED` | Placed | Order confirmation |

**Passing next-action data to the storefront.** Write values that have no standard attribute, such as a redirect URL, to custom attributes on the payment instrument, for example `nextActionType` and `nextActionUrl`, defined in your app's IMPEX. Your storefront extension reads them from the payment instrument in the SCAPI response. SCAPI shows a custom attribute with a `c_` prefix: a hook writes `paymentInstrument.custom.nextActionUrl`, and the response carries `c_nextActionUrl`. The `attempt-transition` response returns it on the matching entry of `order.paymentInstruments`, not in `transitionResult`.

### Abandoned Orders

An order left in `CREATED` can be failed later, for example by the auto-fail job if the merchant turns it on. Your `reversePayment` hook handles it like any other failed order.

### Synchronous Card Authorization

The base pattern for card payments. Authorization completes in a single hook call, and `attemptOrderTransition` places the order in the same request.

1. Your extension tokenizes the card and adds the instrument to the basket with the token. The platform dispatches `afterCreateBasketPaymentInstrument`.
2. Your extension calls `POST /orders`. The platform runs fraud `beforePayment` and creates the order. No payment hook runs.
3. Your extension calls the `attempt-transition` endpoint. The platform dispatches `onAttemptOrderTransition`.
4. The payment app reads the pre-authorization fraud decision (if a fraud app is installed) and calls the PSP's authorize endpoint.
5. The payment app populates `SalesforceCardTransactionDetails`, sets `TYPE_AUTH` and `STATUS_AUTHORIZED`, and returns `Status.OK`.
6. `attemptOrderTransition` runs the fraud app's post-authorization hook (if installed) and places the order.

### Redirect Flows

A redirect flow is a payment method that navigates the shopper off the storefront to the provider's hosted page (iDEAL, PayPal Redirect, Klarna Pay Later redirect, card 3D Secure challenge). The shopper returns to the storefront, and your storefront extension updates the order payment instrument so your hook can finalize the authorization server-to-server.

1. Your extension creates the order and calls the `attempt-transition` endpoint. The platform dispatches `onAttemptOrderTransition`.
2. The payment app calls the PSP to initiate a redirect session. The PSP responds with a status of `REDIRECT_REQUIRED` plus a correlation ID and a `redirectUrl`.
3. The app saves the correlation ID as the `transactionID`, writes the redirect URL to a custom attribute on the instrument, sets `STATUS_PENDING`, and returns `Status.OK`. The order stays in `CREATED`.
4. The storefront extension finds the instrument by `paymentInstrumentId` in `order.paymentInstruments` of the `attempt-transition` response, reads `c_nextActionUrl`, and navigates the shopper to the PSP's hosted page.
5. The shopper authenticates on the PSP's hosted page.
6. On the happy path, the PSP redirects the shopper back to the storefront. Your extension `PATCH`es the order payment instrument. The hook finalizes server-to-server with the PSP and sets `TYPE_AUTH` and `STATUS_AUTHORIZED`. The platform then calls `attemptOrderTransition`, and your extension shows order confirmation.
7. If the shopper abandons instead of returning, the PSP eventually fires an asynchronous webhook. The webhook handler checks that the order is still `CREATED` and finalizes server-to-server with the PSP.

```javascript
var PaymentTransaction = require('dw/order/PaymentTransaction');
var Status = require('dw/system/Status');

exports.onAttemptOrderTransition = function (order, paymentInstrument) {
    var txn = paymentInstrument.getPaymentTransaction();
    if (txn.getTransactionID()) {
        return new Status(Status.OK);                           // already initiated: don't start a second session
    }
    var response = ExamplePSP.initiate(buildAuthorizeRequest(order, paymentInstrument));   // your PSP wrapper
    if (response.status === 'REDIRECT_REQUIRED') {
        txn.setTransactionID(response.correlationId);
        txn.setStatus(PaymentTransaction.STATUS_PENDING);
        paymentInstrument.custom.nextActionUrl = response.redirectUrl;   // read by your storefront extension
        return new Status(Status.OK);
    }
    return authorizeSynchronously(order, paymentInstrument, response);   // your synchronous path
};

exports.afterUpdateOrderPaymentInstrument = function (order, paymentInstrument, request) {
    var txn = paymentInstrument.getPaymentTransaction();
    if (txn.getStatus() === PaymentTransaction.STATUS_PENDING && txn.getTransactionID()) {
        return finalize(txn);                                   // shopper returned: query the PSP
    }
    return new Status(Status.OK);
};

function finalize(txn) {
    var result = ExamplePSP.retrieve(txn.getTransactionID());   // never trust the redirect payload alone
    if (result.status === 'AUTHORIZED') {
        txn.setType(PaymentTransaction.TYPE_AUTH);
        txn.setStatus(PaymentTransaction.STATUS_AUTHORIZED);
        return new Status(Status.OK);
    }
    if (result.status === 'PENDING') {
        return new Status(Status.OK);                           // the webhook finishes it
    }
    return new Status(Status.ERROR, result.reasonCode, result.reason);   // fails the order
}
```

On a cancel or failure, `finalize` returns `Status.ERROR`, which fails the order and reopens the basket. If the shopper never returns, your webhook finalizes the order. Both paths check that the order is still `CREATED` first.

### Async Payment Flows

An asynchronous payment flow is a payment method whose PSP result arrives out-of-band. The instrument stays at `STATUS_PENDING`, the order stays in `CREATED`, and the PSP webhook resolves it. Common examples: SEPA Direct Debit with delayed confirmation, ACH pull, and wire transfer.

1. `onAttemptOrderTransition` starts the PSP operation, saves the PSP reference as the `transactionID`, sets `STATUS_PENDING`, and returns `Status.OK`.
2. The order stays in `CREATED`. Your extension shows order confirmation (see Pending Orders).
3. When the PSP confirms, the webhook sets `TYPE_AUTH` and `STATUS_AUTHORIZED` and calls `OrderMgr.attemptOrderTransition(order)`, which places the order.
4. If the PSP reports a failure, the webhook calls `OrderMgr.failOrder(order, true)`.

**important:** Asynchronous methods may not qualify for a post-authorization fraud guarantee. Fraud apps typically return `NOT_REVIEWED` rather than `APPROVED` for SEPA or ACH at post-authorization time, because settlement risk is separate from card-not-present risk. Merchants take on the reversal exposure.

## Webhook Handling

The webhook receiver finalizes asynchronous flows (redirect, delayed settlement). The platform doesn't verify signatures or route webhook traffic. Each payment app owns end-to-end webhook handling.

**Webhook endpoint.** Use a site controller, as the samples do. Custom SCAPI endpoints accept only `ShopperToken`, `ShopperClientContextToken`, or `AmOAuth2` tokens, so a PSP can't call one directly; see [Custom SCAPI Resources](#custom-scapi-resources).

**Recording the outcome.** Your webhook doesn't authorize. It records what the PSP reports and moves the order on:

- **Success:** set the transaction to `STATUS_AUTHORIZED` or `STATUS_CAPTURED`, then call `OrderMgr.attemptOrderTransition(order)`. It runs the remaining steps, such as post-auth fraud, and places the order.
- **Failure:** call `OrderMgr.failOrder(order, true)` while the order is still `CREATED`. `attemptOrderTransition` doesn't fail an order whose payment is pending, so this is the one place a payment app calls `failOrder`.
- **Wrap each call in `Transaction.wrap`.** Neither call opens its own transaction.
- **Check the result.** `isError()` means the order failed. `isFinal()` with no error means it was placed or there was nothing to do. Otherwise another step is still pending.

The receiver's responsibilities:

- **Verify the signature or HMAC.** Reject the request when verification fails. Never trust the webhook payload without cryptographic verification, even when the source IP is allowlisted.
- **Locate the order by number.** Pass `order.orderNo` to the PSP as metadata when you authorize, and use `OrderMgr.getOrder(orderNo)`. The lookup works for an order in `CREATED`, unless the merchant turns on Filter Storefront Orders by Customer Session, which hides it and makes the lookup return `null`. If the merchant limits storefront order access, a lookup of a placed or failed order throws unless your webhook controller is on the Storefront Order Access allow list. Say in your app's install instructions whether merchants need to allowlist your webhook controller or change either preference.
- **Gate on order status.** If the order isn't `CREATED`, acknowledge and stop. This makes duplicate and late deliveries a no-op.
- **Guard against replay.** Reject events whose signed timestamp is older than a small tolerance (5 minutes is typical). `Date.now()` is UTC server time, and the tolerance window is relative to it. Log rejected replays for monitoring.
- **Gate on the transaction ID.** A fast PSP can call back before your hook has committed the `transactionID`. If no instrument matches yet, return 409 so the PSP redelivers. Acknowledging with 200 drops the event, and the order stays in `CREATED`.

```javascript
var Encoding = require('dw/crypto/Encoding');
var Mac = require('dw/crypto/Mac');
var LocalServiceRegistry = require('dw/svc/LocalServiceRegistry');

function safeEq(a, b) {                              // constant-time compare
    if (!a || !b || a.length !== b.length) { return false; }
    var diff = 0;
    for (var i = 0; i < a.length; i++) { diff |= a.charCodeAt(i) ^ b.charCodeAt(i); }
    return diff === 0;
}

// Use the signature scheme your PSP documents.
function verifySignature(request, body) {
    var secret = LocalServiceRegistry.createService('example.psp.webhook', {}).getConfiguration().getCredential().getPassword();
    var computed = Encoding.toHex(new Mac(Mac.HMAC_SHA_256).digest(body, secret));
    return safeEq(computed, request.httpHeaders.get('x-psp-signature'));
}
```

```javascript
'use strict';
// verifySignature: the function above. ExamplePSP: your service wrapper.
var Logger = require('dw/system/Logger');
var Order = require('dw/order/Order');
var OrderMgr = require('dw/order/OrderMgr');
var PaymentTransaction = require('dw/order/PaymentTransaction');
var Transaction = require('dw/system/Transaction');

exports.Notify = function () {
    var body = request.httpParameterMap.requestBodyAsString;
    if (!verifySignature(request, body)) {
        response.setStatus(401);
        return;
    }
    var event;
    try {
        event = JSON.parse(body);
    } catch (e) {
        response.setStatus(400);
        return;
    }
    // Send orderNo to the PSP as metadata at authorize.
    var order = OrderMgr.getOrder(event.metadata.orderNo);
    if (!order || order.status.value !== Order.ORDER_STATUS_CREATED) {
        response.setStatus(200);                        // already placed or failed: ack and stop
        return;
    }
    var pi = findInstrumentByTransactionID(order, event.data.id);
    if (!pi) {
        response.setStatus(409);                        // hook hasn't committed the transaction ID yet; PSP retries
        return;
    }
    var txn = pi.getPaymentTransaction();

    if (event.type === 'authorized') {
        if (txn.getStatus() === PaymentTransaction.STATUS_PENDING) {
            Transaction.wrap(function () {
                txn.setType(PaymentTransaction.TYPE_AUTH);
                txn.setStatus(PaymentTransaction.STATUS_AUTHORIZED);
            });
        }
        var result = Transaction.wrap(function () {
            return OrderMgr.attemptOrderTransition(order);
        });
        if (result.isError()) {
            Logger.error('Order {0} failed at {1}: {2}', order.orderNo, result.getStep(), result.getReason());
        }
    } else if (event.type === 'failed') {
        var failed = Transaction.wrap(function () {
            return OrderMgr.failOrder(order, true);
        });
        if (failed.isError()) {
            Logger.error('failOrder failed for order {0}', order.orderNo);
        }
    }
    response.setStatus(200);
};
exports.Notify.public = true;

function findInstrumentByTransactionID(order, transactionID) {
    var pis = order.getPaymentInstruments().iterator();
    while (pis.hasNext()) {
        var pi = pis.next();
        var txn = pi.getPaymentTransaction();
        if (txn && txn.getTransactionID() === transactionID) { return pi; }
    }
    return null;
}
```

The sample omits the timestamp check. Reject deliveries older than your replay window.

The status write and `attemptOrderTransition` are separate transactions on purpose. If `attemptOrderTransition` throws, the `AUTHORIZED` status stays saved, and the next PSP retry calls `attemptOrderTransition` again to finish the order.

**Key rotation.** Support multiple active webhook secrets during rotation. Try verification against each configured secret, and accept on first match. Store the active secrets in the service credential, for example as a comma-separated password, never in a site preference.

**IP allowlisting.** When the PSP publishes webhook source IPs, configure allowlisting at the network or CDN layer as defense-in-depth, never as a replacement for signature verification.

## Order Transition Endpoint

Use the standard SCAPI endpoint to transition an order after `POST /orders`. The platform runs `OrderMgr.attemptOrderTransition` and dispatches `onAttemptOrderTransition`:

```
POST /checkout/shopper-orders/v1/organizations/{organizationId}/orders/{orderNo}/actions/attempt-transition
```

- **Request.** No body. The call needs a `ShopperToken` or `ShopperClientContextToken` with the `sfcc.shopper-baskets-orders.rw` scope.
- **Ownership.** The platform returns 404 if the order doesn't belong to the calling shopper.
- **Safe to call twice.** An order that's no longer `CREATED` comes back as it is, so a retried call doesn't authorize again.
- **Response.** HTTP 200 with `order` and `transitionResult`. `transitionResult` has `final`, `error`, `executed`, `step`, and `basketId`, plus either `reason` or `completed` and `remaining`. `step` is `giftcard`, `payment`, or `fraud`. The only `reason` value is `order_not_created`.
- **Failure.** The platform fails the order and reopens the basket if possible, so the response can carry no basket.
- **Next-action data.** A custom attribute your hook sets on the payment instrument comes back with a `c_` prefix on the matching entry of `order.paymentInstruments`. Locate the instrument by `paymentInstrumentId`. See Redirect Flows.

## Custom SCAPI Resources

A payment app can host its own SCAPI custom APIs when the shipped `/shopper-baskets`, `/shopper-customers`, and `/orders` endpoints don't cover an app-specific need. Common cases: PSP-specific admin operations, express-checkout bootstrapping, and saved-instrument sync jobs. See the Custom APIs documentation for how to define and register a custom API.

**Custom APIs vs. cartridge controllers.** Custom APIs go through the SCAPI shopper-auth or admin-auth stack, respect OAuth scopes, and return consistent JSON error envelopes. Use them for shopper-facing status endpoints and admin operations that need SCAPI's auth model. Custom APIs require a shopper or Account Manager token, so a PSP can't call one directly as a webhook.

## Testing Your App

Install your app on a sandbox with the [prerequisites](#prerequisites) met. Cover at least these scenarios:

- **Synchronous approve and decline.**
- **3DS challenge,** with the pre-auth fraud decision at `CHALLENGE`.
- **Redirect out and back,** and redirect abandoned.
- **Webhook arriving before the shopper returns.**
- **Retried order transition call or `PATCH`,** with no second authorization.
- **Order failed after authorization,** where `reversePayment` voids it.
- **Auto-fail of an abandoned `PENDING` order.**

PSP test-mode webhooks don't reproduce production concurrency, so idempotency has to hold by design, not because the tests pass. Hook errors are logged with the hook name and order number. Write your own log category with `Logger.getLogger(prefix, category)`.

See [Testing and Validation](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/testing-validation.md) for install, uninstall, and storefront checks that apply to every Commerce App.

**Before go-live.** On the production instance, confirm:

- **Prerequisites are met.** See [Prerequisites](#prerequisites).
- **Live credentials are in the service credential**, not the sandbox ones. See [Configuration and Credentials](#configuration-and-credentials).
- **The PSP's live account sends webhooks to each site's endpoint**, signed with the secret your receiver verifies.
- **Auto-Fail Orders is set** so orders abandoned in `CREATED` are failed and their payments reversed. See [Abandoned Orders](#abandoned-orders).

## Best Practices

- **Change order state from outside your hooks.** Inside a payment hook, set the transaction status and return. The `attempt-transition` endpoint, your webhook receiver, or other server-side code calls `OrderMgr.attemptOrderTransition()`, or `OrderMgr.failOrder(order, true)` on failure.
- **Read the pre-auth fraud decision where you authorize.** On `CHALLENGE`, your app decides whether to request strong customer authentication. The platform doesn't force it.
- **Verify webhook signatures.** Verify every webhook, even when the source IP is allowlisted.
- **Write the transaction in the hook that changes it.** Set `type`, `status`, and `transactionID` when you authorize, capture, void, or refund. The fraud app writes the fraud decision fields.
- **Return `Status.ERROR` for expected declines.** Include a reason code so the log has context. Reserve throwing for programming errors.
- **Key PSP calls on the order.** Derive idempotency keys from the order, such as the order number and method, not the instrument UUID, which can change on a retried instrument call.
- **Keep card data tokenized.** Store only tokens, BINs, and the last four digits. Full PANs and CVVs never reach your server-side code, including logs.

## Interaction With a Fraud Commerce App

When both a payment Commerce App and a fraud Commerce App are installed, the platform interleaves their hooks so fraud decisions shape authorization behavior. The pre-authorization fraud decision is set during `POST /orders`, before the order exists, and is on each instrument copied from the basket by the time any payment hook runs. Post-authorization fraud evaluation runs inside `attemptOrderTransition` after all instruments are authorized.

[Fraud Commerce Apps](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/fraud/fraud.md) documents the full interaction sequence, including challenge and hold semantics.

## See Also

- [Fraud Commerce Apps](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/fraud/fraud.md)
- [Gift Card Commerce Apps](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/giftcard/giftcard.md)
- [Building Your Commerce App](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/building-your-app.md)
- [Supported Domains](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/supported-domains.md)
