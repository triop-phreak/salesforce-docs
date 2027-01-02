---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 000c43309a1f2b5dbae22b0eaad949597b3173b4f544e4dc65bdf59c7c445c7b
title: Customize Checkout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/site-development/b2c-customizing-checkout.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-customizing-checkout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19aa5f1332b6a7c7d37d54b59f73b26f72b9de8020b3b1c5bdf5bb8c209e3858
products:
  - B2C Commerce
---
# Customize Checkout

Checkout in B2C Commerce is a set of domains, each with its own extension points. This page maps the checkout domains to the hooks, APIs, Commerce apps, and Universal Commerce Protocol (UCP) interfaces you use to customize them.

## Overview

You can customize the checkout domains in three ways:

1. **Commerce apps:** packaged integrations that you install on a site. See [Commerce Apps](#commerce-apps).
2. **Extension point hooks:** platform-defined hooks, such as the `dw.order.*` and `sfcc.ucp.*` extension points, that you register to run your code at defined points in checkout. See [Hooks and APIs](#hooks-and-apis) and [UCP](#universal-commerce-protocol-ucp).
3. **`before`, `after`, and `modifyResponse` hooks:** hooks on individual Shopper API resources, such as Shopper Baskets (`/baskets`), Shopper Orders (`/orders`), or UCP Checkout Sessions (`/checkout-sessions`). See [Shopper API Hooks](#shopper-api-hooks) and [UCP Lifecycle Hooks: Create, Get, and Update](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/ucp/ucp-implementation-considerations.md#lifecycle-hooks-create-get-and-update).

To sell consistently across channels and surfaces, and to make upgrades easier, choose in this order:

- **Use a Commerce app when one is available** for the domain you want to customize.
- **Use extension point hooks when no Commerce app is available.** Implement them as a private (custom) Commerce app rather than as standalone site code. See [Private Commerce Apps](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/commerce-apps/private-commerce-apps.md).
- **Use `before`, `after`, and `modifyResponse` hooks only when extension point hooks can't support your customization.** These hooks apply to a specific API resource (such as `/baskets`). They aren't shared with the UCP `/checkout-sessions` resource and would need be duplicated per API.  

## Checkout Domains

Every checkout, regardless of storefront, moves through the same domains on the platform. Customize each domain at the extension point that fits it.

| Domain | What it covers | Where to customize |
| :----- | :------------- | :----------------- |
| Basket and pricing | Line items, promotions, and basket totals | [Basket calculation hooks](#hooks-and-apis) |
| Shipping | Shipping methods, rates, and delivery estimates | [Shipping hooks](#hooks-and-apis), or shipping [Commerce Apps](#commerce-apps) |
| Tax | Tax calculation and commitment | [Tax hooks](#hooks-and-apis), or a tax [Commerce Apps](#commerce-apps) |
| Validation | Address, inventory, and business-rule checks | `validateBasket` and `before` hooks, or an address verification [Commerce Apps](#commerce-apps) |
| Payment | Payment methods, authorization, capture, refund, and reversal | Payment [Commerce Apps](#commerce-apps) |
| Fraud | Risk checks before and after payment authorization | Fraud [Commerce Apps](#commerce-apps) |
| Gift cards | Balance lookup, application, capture, and refund | Gift card [Commerce Apps](#commerce-apps) |
| Order creation and placement | Order number, order creation, and post-placement work | [Order hooks](#hooks-and-apis) |
| Post-purchase | Cancellation, returns, and fulfillment updates | An OMS [Commerce Apps](#commerce-apps), or [UCP order events](#universal-commerce-protocol-ucp) |

## Hooks and APIs

Extension point hooks let you run Script API code at defined points in checkout. They work across multiple storefronts including SFRA, PWA Kit, and Storefront Next. 

### Standard Basket and Order Hooks

These system hooks run on basket and order operations. They apply to any checkout path, including UCP checkout sessions.

- `dw.order.calculate`: pricing and basket totals
- `dw.order.calculateTax`: tax calculation
- `dw.order.calculateShipping`: shipping calculation
- `dw.ocapi.shop.basket.validateBasket`: checkout validation
- `dw.order.createOrderNo`: custom order numbers

See [Commerce Apps](#commerce-apps) for additional extension hooks specific to other checkout domains.  

### Shopper API Hooks

Shopper Baskets and Shopper Orders support `before`, `after`, and `modifyResponse` hooks, so you can validate input, change data, or reshape a response. Not every Shopper API supports hooks. See [Customization with Hooks](https://developer.salesforce.com/docs/commerce-api/guides/extensibility_via_hooks.md) and [Hook Method Details](https://developer.salesforce.com/docs/commerce-api/guides/hook-method-details.md).

- [Build Baskets and Place Orders](https://developer.salesforce.com/docs/commerce-api/guides/work-with-baskets-orders.md): best practices for the Shopper Baskets, Shopper Customers, and Shopper Orders APIs
- [Shopper Baskets](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-baskets-v2?meta=Summary) and [Shopper Orders](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-orders?meta=Summary) API references

## Commerce Apps

Commerce apps are packaged integrations that you install on a site. Each app targets one domain and contributes server-side hooks, Storefront Next UI components, or both.

| Domain | Guide |
| :----- | :---- |
| Overview of all domains | [Supported Domains](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/commerce-apps/supported-domains.md) |
| Tax, shipping, address verification, loyalty, and others | [Supported Domains](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/commerce-apps/supported-domains.md) |
| Payment | [Payment Commerce Apps](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/commerce-apps/payment/payment.md) |
| Fraud | [Fraud Commerce Apps](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/commerce-apps/fraud/fraud.md) |
| Gift card | [Gift Card Commerce Apps](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/commerce-apps/giftcard/giftcard.md) |
| Order management | [Connect a Third-Party OMS](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/commerce-apps/connect-third-party-oms.md) |

The platform coordinates payment, fraud, and gift card Commerce apps during order placement. See [Payments Orchestration Overview](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/commerce-apps/payments-orchestration.md). To start building, see [Commerce Apps Overview](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/commerce-apps/commerce-apps-overview.md).

**note:** Payment, Fraud, and Gift Card Commerce apps are beta services. Hook signatures and data models can change before general availability.

## Universal Commerce Protocol (UCP)

With UCP, platforms such as Google Gemini can complete checkout on your site through the Checkout Session APIs. A checkout session is a headless view on a standard basket, so the standard basket and order hooks run, but storefront controllers and Shopper API resource hooks don't. UCP adds its own extension points for checkout-session create, update, get, cancel, and complete, and for third-party payment authorization.

- [UCP Integration](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/ucp/ucp-index.md): overview and implementation workflow
- [Technical Audit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/ucp/ucp-technical-audit.md): decide which checkout logic to move or bridge onto UCP hooks
- [Implementation Considerations](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/ucp/ucp-implementation-considerations.md): UCP extension hooks and code examples
- [Transaction Management](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/ucp/ucp-transaction-management.md): transaction boundaries for checkout-session hooks
- [Order Post-Processing Events](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/ucp/ucp-order-post-processing-events.md): how order updates reach the platform

## See Also

- [Customize and Extend B2C Commerce](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-custom.md)
