---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a1e38d1bacab7ed6cf764b9f8caef5f6390a9dc0e0a0d89ad5303ac06566638
title: Technical Audit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/ucp/ucp-technical-audit.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-technical-audit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26ed7fc8621d02adbbf61d587f6970994e4efc6173e62c1b23001499123952e0
products:
  - B2C Commerce
---
# Technical Audit

Before you enable UCP, audit your existing checkout. UCP isn't a second checkout to build: a checkout session is a headless view on a standard Commerce Cloud Basket, and completing it creates an Order. Storefront UI, SFRA/SiteGenesis controllers, and **other SCAPI resources you use today** don't run in this flow.

Use this page to decide what you must move or bridge. How to write the hooks is in [Implementation Considerations](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-implementation-considerations.md). Transaction boundaries are in [Transaction Management](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-transaction-management.md).

## What Runs and What Doesn't

**These standard hooks do run** on UCP checkout sessions, because they operate on the Basket and Order:

- `dw.order.calculate`
- `dw.order.calculateTax`
- `dw.order.calculateShipping`
- `dw.ocapi.shop.basket.validateBasket`
- `dw.order.createOrderNo`

If your pricing, tax, shipping, and validation already live in those hooks, that logic is reused.

**These don't run:**

- SFRA or SiteGenesis controllers
- Shopper Baskets, Shopper Orders, and other SCAPI `before` / `after` / `modifyResponse` hooks registered for those resources
- OCAPI resource hooks other than `validateBasket` (for example basket `beforePOST` / `afterPOST` on Shopper Baskets)

UCP calls the Checkout Session APIs (`POST/GET/PUT /checkout-sessions`, `complete`, `cancel`), not the Shopper Baskets or Shopper Orders APIs. Logic you attached to those endpoints must be copied or bridged onto the UCP checkout-session hooks. See the [extension hooks reference](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-implementation-considerations.md#extension-hooks-reference).

**note:** **Enable Salesforce Commerce API Hook Execution**

UCP checkout hooks only run when this feature toggle is on in Business Manager. If it is off, none of the UCP-specific hooks execute—including third-party payment hooks. Enable it before you rely on custom code in this flow.

## Path Chooser

Complete the hook inventory below. The path only changes how much you expect to move.

| Your storefront checkout today             | What to expect                                                                                                                                                                      |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SCAPI Shopper Baskets / Shopper Orders     | Native Basket/Order hooks still run. Anything in resource-specific SCAPI hooks for those APIs must be remapped to UCP checkout-session hooks.                                       |
| SFRA or SiteGenesis                        | Controllers are bypassed. Move tax, shipping, address verification, loyalty, custom fields, and similar logic out of controllers into the standard Basket/Order hooks or UCP hooks. |
| Custom OCAPI or other non-SCAPI order APIs | Write a bridge: call your existing Script API logic from the UCP checkout-session hooks. Confirm that logic doesn't require storefront-only or UI-only input.                       |

## Hook Inventory

Walk your current checkout and ask, for each behavior:

1. Does it already live in `calculate`, `calculateTax`, `calculateShipping`, `validateBasket`, or `createOrderNo`? If yes, verify it with a UCP checkout session—don't assume a SCAPI basket test covers it.
2. Does it live on Shopper Baskets, Shopper Orders, or another SCAPI/OCAPI resource? If yes, copy or bridge it to the matching UCP hook (`beforePOST` / `afterPOST` / `modifyPOSTResponse`, and the PUT/GET/complete/cancel equivalents).
3. Does it live in an SFRA/SiteGenesis controller? If yes, move it into a server-side hook. The platform never calls that controller.
4. Does the hook require extra input the UCP payload can't provide (form fields, browser cookies, client-side payment setup)? If yes, redesign it for a headless, server-side session.

For hook names, arguments, diagrams, and samples, see [Implementation Considerations](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-implementation-considerations.md).

## Payment Path

A UCP checkout is paid with a **single** payment instrument. Select a path in Business Manager (**Merchant Tools > AI & Social Integrations > UCP**):

| Path                          | Audit questions                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Salesforce Payments (default) | Is the Salesforce Payments SKU provisioned? Is Google Pay configured for your gateway? To advertise Adyen card tokenization (release 27.1 and later), is the UCP payment zone's provider Adyen, does its Adyen account have a public merchant identifier, and is the Adyen Card Tokenization Payment Handler (**Adyen Payment Handler** in Business Manager) on? See [Adyen Card Tokenization Payment Handler](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-configuration.md#adyen-card-tokenization-payment-handler). If the same Adyen merchant account also serves your storefront cartridge, you must filter webhooks so that cartridge ignores UCP/SFP orders. See [Adyen Webhook Filtering](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-implementation-considerations.md#adyen-webhook-filtering-for-shared-merchant-accounts). |
| Third Party Provider (DIY)    | You must advertise handlers on the business profile and authorize in `sfcc.app.ucp.payment.authorize`. Any PSP flow that assumes a shopper browser (for example a client-created payment intent) must be rewritten to complete server-side. See [Third-Party Payment Providers](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-implementation-considerations.md#third-party-payment-providers).                                                                                                                                                                                                                                                                                           |

The native Salesforce Payments path always advertises Google Pay. Starting with B2C Commerce release 27.1, it also advertises Adyen card tokenization when the Adyen Card Tokenization Payment Handler is on, so the handler set depends on that setting. DIY merchants supply their own handlers; Google as a platform still expects Google Pay today.

## Headless Side Effects

Because no storefront controller runs, work that today happens "after place order" in the storefront can be missing:

| If you do this on the storefront today                     | What to plan for UCP                                                                                                                                                                                                                                                         |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Send the order confirmation email from a controller        | Salesforce Payments can use `dw.extensions.payments.sendOrderConfirmationEmail`. DIY merchants can send it from `complete.afterPOST` (the order is already placed) or from a job. See [Post-Placement Actions](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-implementation-considerations.md#post-placement-actions). |
| Export the order to an OMS from a controller               | Same: hook or job. Salesforce OMS and a [third-party OMS](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/commerce-apps/connect-third-party-oms.md) are optional. Use one of them if you want lifecycle events on the platform. See [Order Post-Processing Events](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-post-processing-events.md).                                                                                                              |
| Offer store pickup                                         | Filter pickup methods in `modifyResponse` hooks if the platform doesn't show them. See [Filtering Store Pickup](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-implementation-considerations.md#filtering-store-pickup-fulfillment-methods).                                                                            |

## Next Steps

1. Close the gaps you found—[Implementation Considerations](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-implementation-considerations.md) for hooks and samples, [Transaction Management](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-transaction-management.md) before you put callouts or `Transaction.wrap()` in complete-flow hooks.
2. Enable UCP and publish the business profile—[Configuration and Discovery](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-configuration.md).
3. Create a SLAS private client for Checkout Session APIs—[Checkout Session Authentication](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-authentication.md).
4. If you are transacting with Google, complete [Enabling Google as a Platform](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-google-gmc-configuration.md).
