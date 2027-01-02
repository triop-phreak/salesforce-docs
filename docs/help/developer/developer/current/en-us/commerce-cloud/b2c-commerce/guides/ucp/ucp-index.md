---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 394ba69b5d19ebe2a1274d6f14e706d147fce5c272879755f416b505876fd07f
title: Universal Commerce Protocol (UCP) Integration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/ucp/ucp-index.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-index.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c199f4b82e0e213ba9d98b502c3c682b5eb2b240f701ed012416e7b1d53cc2e6
products:
  - B2C Commerce
---
# Universal Commerce Protocol (UCP) Integration

Enable Universal Commerce Protocol (UCP) for your site so platforms that support UCP can discover and sell your products, while you remain Merchant of Record. Google is the first live platform at general availability (GA). Starting with B2C Commerce release 27.1, Meta and TikTok Ads are available to a beta cohort. The Salesforce implementation is platform-agnostic—one business profile, checkout lifecycle, and post-purchase webhook sync for every supported platform. See [Supported Platforms](#supported-platforms).

## UCP Overview

The Universal Commerce Protocol (UCP) is a common language for platforms, agents, and businesses to conduct agent commerce across industries. Within UCP there are two main players:

1. The **platform**: any entity that consumes capabilities—an app, an AI agent, a procurement system, or another business
2. The **business**: any entity that exposes capabilities—this is you (the merchant) powered by Salesforce Commerce Cloud

The protocol defines a common language and functional primitives so these two parties can interoperate securely and reliably across commercial verticals. A business declares what it offers and how it operates; any compatible platform can discover and use that without a bespoke, per-platform implementation. For example, enabling UCP for your site lets buyers on platforms such as Google Gemini programmatically discover your products and complete checkout without leaving the platform.

Platforms find your business by fetching the **business profile** Salesforce publishes from your Business Manager UCP settings—they don't start at checkout. Configure that profile in [Configuration and Discovery](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-configuration.md). Each platform can also have its own product-discovery setup; for Google, see [Enabling Google as a Platform](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-google-gmc-configuration.md).

### Supported Platforms

Starting with B2C Commerce release 27.1, Google, Meta, and TikTok Ads use the same business profile and checkout-session APIs. B2C Commerce identifies the platform from the profile URL in the `UCP-Agent` header of each checkout-session request, and stamps the platform's channel type on the basket and the order.

Meta and TikTok Ads are in beta in release 27.1. To join the beta cohort, contact your Customer Success Manager (CSM).

| Platform   | Order channel type | Script API constant                    | Order search / export value |
| ---------- | ------------------ | -------------------------------------- | --------------------------- |
| Google     | `GEMINI`           | `LineItemCtnr.CHANNEL_TYPE_GEMINI`     | `gemini` / `Gemini`         |
| Meta       | `META_UCP`         | `LineItemCtnr.CHANNEL_TYPE_META_UCP`   | `meta_ucp` / `MetaUCP`      |
| TikTok Ads | `TIKTOK_UCP`       | `LineItemCtnr.CHANNEL_TYPE_TIKTOK_UCP` | `tiktok_ucp` / `TikTokUCP`  |

These channel types are separate from the classic social channel types `TIKTOK` and `FACEBOOKADS`, so you can report UCP orders separately from classic social orders. TikTok Shop orders keep the `TIKTOK` channel type. A checkout-session request whose platform profile doesn't match Google, Meta, or TikTok Ads is rejected with HTTP `400`. For where each platform receives order updates, see [Where Updates Are Delivered](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-post-processing-events.md#where-updates-are-delivered).

### Business Benefits

- **New sales channel:** Reach customers where they're already shopping—in conversational AI, search, ads, and other surfaces
- **Integrated experience:** Customers complete purchases without leaving the platform (for example, Gemini), boosting conversion
- **Merchant control:** Merchants remain the Merchant of Record with full control over pricing, inventory, and fulfillment
- **Dynamic pricing:** Real-time tax and shipping calculations make pricing accurate
- **Native integration:** Uses existing B2C Commerce infrastructure and business logic

## Audience

This guide is for developers and technical architects who are implementing the UCP integration with Salesforce B2C Commerce.

## Guide Contents

- [Configuration and Discovery](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-configuration.md) - Business Manager setup, business profile, Order Management System (OMS), Payment Provider Support
- [Checkout Session Authentication](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-authentication.md) - SLAS private client, plus the `dev.ucp.shopping.checkout:manage` scope for Checkout Session APIs and the `dev.ucp.shopping.catalog.lookup:read` scope for Catalog APIs
- [Technical Audit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-technical-audit.md) - Decide what checkout logic you must move or bridge onto UCP hooks
- [Implementation Considerations](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-implementation-considerations.md) - Hook architecture, extensibility, and code examples
- [Transaction Management](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-transaction-management.md) - Transaction boundaries for Checkout Session hooks
- [Catalog Lookup](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-catalog-lookup.md) - Catalog lookup endpoints, hooks, limits, and messages (starting with release 27.1)
- [Enabling Google as a Platform](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-google-gmc-configuration.md) - Google onboarding, Merchant Center product discovery, test users, and Google UCP support
- [Order Post-Processing Events](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-post-processing-events.md) - How shipment, cancellation, and return updates reach the agent platform as signed full-order snapshots
- [UCP Order Updates from Salesforce Order Management](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-salesforce-oms-order-updates.md) - Which Salesforce OMS quantity changes send a UCP update, and how B2C Commerce batches them
- [How the UCP Order Is Built from the Shopper Order Document](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-built-from-shopper-order.md) - How B2C Commerce builds the UCP order in each update from the shopper order document
- [Troubleshooting UCP Order Updates](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-troubleshooting.md) - How an update moves from the signal to the delivery, including skipped updates, failed hooks, and the update log

## Implementation Workflow

Follow these phases to enable UCP for your organization:

### Phase 1: Prerequisites and Planning

Review these prerequisites and restrictions:

- Generally available (GA) in B2C Commerce 26.9 and later
- UCP is currently limited to en-US sites only
- Salesforce OMS is optional—or connect a third-party OMS via [Connect a Third-Party OMS](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/commerce-apps/connect-third-party-oms.md) if you want lifecycle events on the platform. See [Order Post-Processing Events](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-post-processing-events.md) for how those events become UCP snapshots.
- Salesforce Payments (SFP) SKU provisioned—or a third-party payments implementation
- If using SFP—Adyen or Stripe via Salesforce Payments, with Google Pay enabled in the gateway
- Native Salesforce Payments advertises Google Pay. Starting with release 27.1, it also advertises Adyen card tokenization, which takes card payments directly through Adyen without Google Pay, when you turn on the Adyen Card Tokenization Payment Handler for an Adyen payment zone; this requires Adyen via Salesforce Payments with a public merchant identifier on the Adyen account. See [Adyen Card Tokenization Payment Handler](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-configuration.md#adyen-card-tokenization-payment-handler). Google as a platform still expects Google Pay today

### Phase 2: Technical Audit

Complete the [Technical Audit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-technical-audit.md) to:

- Confirm which Basket/Order hooks already run in the UCP flow
- Remap Shopper Baskets, Shopper Orders, SFRA controller, or other resource-specific logic onto UCP hooks
- Select a payment path (Salesforce Payments vs DIY) and note headless side effects (email, OMS, Continue URL)

### Phase 3: Implementation

Review [Implementation Considerations](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-implementation-considerations.md) and:

- Implement custom hooks if needed
- Add address verification or custom validation
- Configure third-party Adyen webhooks if you share an Adyen merchant account with Salesforce Payments
- Test hook execution flow

### Phase 4: Configuration

Complete [Configuration and Discovery](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-configuration.md):

- Configure Business Manager UCP settings
- Set up chosen Payment Provider
- Configure OMS event sync. See [Order Post-Processing Events](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-post-processing-events.md)
- GET `/.well-known/ucp` and confirm the published business profile

Complete [Checkout Session Authentication](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-authentication.md):

- Create a **new** SLAS private client for each platform with the `dev.ucp.shopping.checkout:manage` scope. Starting with release 27.1, also add `dev.ucp.shopping.catalog.lookup:read` so platforms can call the Catalog APIs

Complete [Enabling Google as a Platform](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-google-gmc-configuration.md) if you are transacting with Google:

- Join Google's UCP waitlist (do this first—even before Salesforce UCP or the Merchant Center feed is finished)
- Configure Google Merchant Center product feeds and enable the `native_commerce` attribute on products
- After Google accepts you, complete [End-to-End Testing](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-google-gmc-configuration.md#end-to-end-testing) (checkout API secrets, tester allowlisting, live payments, sandbox → staging → production)

### Phase 5: Validation

- Confirm the business profile at `/.well-known/ucp` (version, capabilities, payment handlers, signing keys)
- Request a SLAS guest token with `dev.ucp.shopping.checkout:manage` and test the Checkout Session APIs using Postman or similar API testing tools. Starting with release 27.1, add `dev.ucp.shopping.catalog.lookup:read` to the token request to test `/catalog/lookup` and `/catalog/product`. Headless testing can use test payments. See [Checkout Session Authentication](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-authentication.md).
- After Google allowlists your testers, walk through discovery and checkout in Gemini with a personal `@gmail.com` account. Start on sandbox, then staging, then production—Google must retarget their toggle and allow lists between environments. Google supports live mode payments only for that Buy-button flow. See [End-to-End Testing](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-google-gmc-configuration.md#end-to-end-testing).
- Verify order creation and fulfillment events
- Confirm pricing, tax, and shipping calculations
