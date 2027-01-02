---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f127b10512a596497eb99723a3c6be73f8d4eadf89f3d962d57f796b3efd006
title: Configuration and Discovery
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/ucp/ucp-configuration.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-configuration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46f053b221612fdbd795d38553d981a82355e4fd43261c43fbd6e86ebc406376
products:
  - B2C Commerce
---
# Configuration and Discovery

Enable UCP for your storefront in **Salesforce Commerce Business Manager**. Those settings power your **business profile**—the document platforms fetch to learn what you support before they start a checkout.

This is how platforms discover your _capabilities_ (services, payment handlers, protocol version). Product discovery and platform onboarding are platform-specific; for Google, see [Enabling Google as a Platform](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-google-gmc-configuration.md). To call Checkout Session APIs after the profile is published, see [Checkout Session Authentication](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-authentication.md).

## Business Profile

Platforms don't start at checkout. They retrieve your business profile from a well-known URL. B2C Commerce publishes that profile from the UCP settings you save in Business Manager. The discovery endpoint is unauthenticated and is meant to be called before any checkout-session request. Checkout Session APIs themselves require SLAS; see [Checkout Session Authentication](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-authentication.md).

Starting with B2C Commerce release 26.9, Salesforce publishes a versioned profile:

| Endpoint                         | What it returns                                                                                                               |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `GET /.well-known/ucp`           | The root profile at your preferred protocol version, plus a `supported_versions` map of other versions this release can serve |
| `GET /.well-known/ucp/{version}` | A complete leaf profile pinned to that protocol version. Leaf profiles don't include `supported_versions`                     |

```
https://{shortCode}.api.commercecloud.salesforce.com/ucp/shopper-ucp/v1/organizations/{instanceId}/sites/{siteId}/.well-known/ucp
https://{shortCode}.api.commercecloud.salesforce.com/ucp/shopper-ucp/v1/organizations/{instanceId}/sites/{siteId}/.well-known/ucp/{version}
```

Replace `{shortCode}`, `{instanceId}`, and `{siteId}` with values for your instance and site.

After you save UCP settings in Business Manager, GET the root well-known URL and confirm the profile before you test checkout sessions. Check that `ucp.version`, capabilities, and payment handlers match what you configured.

### What the Profile Advertises

The profile declares:

- **Services** — the shopping API endpoint platforms use for checkout sessions and catalog lookup
- **Capabilities** — checkout, fulfillment, and order (order is advertised so platforms can receive lifecycle webhooks; there is no shopper Order GET in this release). A `2026-04-08` profile also advertises discount (`dev.ucp.shopping.discount`). Starting with B2C Commerce release 27.1, a `2026-04-08` profile also advertises catalog lookup (`dev.ucp.shopping.catalog.lookup`), so platforms can look up products and variants by identifier. There is no Business Manager setting for either. See [Catalog Lookup](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-catalog-lookup.md)
- **Payment handlers** — how the platform acquires payment credentials (assembled from Business Manager when you use Salesforce Payments)
- **Signing keys** — public keys platforms use to verify order lifecycle events

| Business Manager setting                                                                            | Where it shows up                                                      |
| --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| UCP Checkout                                                                                        | Profile and checkout APIs are served only while UCP Checkout is Active |
| Payment Provider, Payment Zone, Google Pay Merchant ID, Google Pay Merchant Name, Storefront URL    | `ucp.payment_handlers` on the profile (Salesforce Payments path)       |
| Adyen Card Tokenization Payment Handler, labeled Adyen Payment Handler (starting with release 27.1) | `com.adyen.tokenize` in `ucp.payment_handlers` (Adyen zones)           |
| Saving UCP settings                                                                                 | `signing_keys` generated automatically on the profile                  |

Continue URL, Order Lookup URL, and the policy URLs are returned on checkout session responses, not on the well-known profile. Configure them in [UCP Checkout Settings](#ucp-checkout-settings).

### Protocol Versions

B2C Commerce supports protocol versions `2026-01-23` and `2026-04-08`. The root profile is a single version. Other supported versions appear in `ucp.supported_versions` as URLs to the leaf endpoint.

If a platform requests a version B2C Commerce doesn't support, `GET /.well-known/ucp/{version}` returns HTTP `422` with the UCP error code `version_unsupported`.

**note:** **Customizing the profile**

Salesforce assembles the default profile from Business Manager. To replace payment handlers—for example when you use a [third-party payment provider](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-implementation-considerations.md#third-party-payment-providers)—implement `sfcc.ucp.shopperBusinessProfiles.v1.businessProfile.modifyGETResponse`. B2C Commerce runs that hook when it builds the profile for `GET /.well-known/ucp`. The profile the hook returns is the profile a platform receives from that URL. B2C Commerce caches it by site and protocol version. Don't change `ucp.version` in that hook. The script is in [Advertising Payment Handlers](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-implementation-considerations.md#advertising-payment-handlers).

Starting with B2C Commerce release 26.10, a checkout-session response carries the intersection of this cached profile and the platform profile in its `ucp` block. A handler the platform does not advertise is dropped. If that leaves `payment_handlers` empty, the checkout fails with `capabilities_incompatible` on the checkout response. Change payment handlers in `sfcc.ucp.shopperBusinessProfiles.v1.businessProfile.modifyGETResponse` when the next checkout should negotiate with those handlers. The checkout-session hooks under [Lifecycle Hooks: Create, Get, and Update](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-implementation-considerations.md#lifecycle-hooks-create-get-and-update) change the `ucp` block on that checkout response only.

## UCP Checkout Settings

Go to **Merchant Tools > AI & Social Integrations > UCP** to configure the protocol. B2C Commerce writes these fields into the business profile. Continue URL, Order Lookup URL, and the policy URLs are also returned on the checkout response. The checkout `ucp` block is the negotiated intersection described in [Business Profile](#business-profile).

### Mandatory URLs

| URL                         | Description                                                                                                                             |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Storefront URL              | Your live site's base domain                                                                                                            |
| Continue URL (Handoff Path) | URL returned on checkout session responses when a session can't finish on the platform (such as age verification or complex promotions) |
| Order Lookup URL            | Direct link to order lookup page                                                                                                        |
| Privacy Policy              | Direct link to your legal privacy terms                                                                                                 |

### Policy URLs

Under **Compliance & Policy URLs**, **Privacy Policy** is required. **Terms of Service**, **Refund Policy**, and **Shipping Policy** are optional.

Each policy URL that you set is returned in the checkout session's `links` array, with the `type` shown here. A URL that you leave empty isn't returned.

| Business Manager field | `links[].type`     |
| ---------------------- | ------------------ |
| Privacy Policy         | `privacy_policy`   |
| Terms of Service       | `terms_of_service` |
| Shipping Policy        | `shipping_policy`  |
| Refund Policy          | `refund_policy`    |

### Continue URL Limitations

Salesforce returns this URL on checkout session responses when a checkout session cannot be completed on the platform and requires escalation. It is used to escalate the checkout to the merchant's storefront for completion. **Whether the platform presents the Continue URL to the shopper, how it is labeled, and when the shopper is sent there is up to the platform.** You can't control that UX.

### Payment Provider Setup

In the "Payment Setup" section of the UCP Configuration screen, select which **Payment Provider** you use for UCP checkout:

- **Salesforce Payments** (default) — the platform assembles the payment handlers automatically from the Payment Zone, Google Pay Merchant ID, Google Pay Merchant Name, and Adyen Card Tokenization Payment Handler settings.
- **Third Party Provider (DIY)** — hides the Salesforce Payments fields and expects your custom hook implementation to provide the payment configuration. See [Third-Party Payment Providers](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-implementation-considerations.md#third-party-payment-providers).

The native Salesforce Payments path always advertises Google Pay (`com.google.pay`). Starting with B2C Commerce release 27.1, it also advertises Adyen card tokenization (`com.adyen.tokenize`) when you turn on the Adyen Card Tokenization Payment Handler for an Adyen payment zone. See [Adyen Card Tokenization Payment Handler](#adyen-card-tokenization-payment-handler). With Third Party Provider (DIY), your hook supplies the handlers. Google as a platform still expects Google Pay today.

#### Salesforce Payments

If you use Salesforce Payments as your UCP payment engine (the default), the Salesforce Payments SKU is required. You can use Adyen via Salesforce Payments or Stripe Salesforce Payments. Because the native Salesforce Payments path always advertises Google Pay, Google Pay must be active in your gateway dashboard.

- Locate your Google Pay Merchant ID and Merchant Name from the Google Pay Console to enter into Business Manager.
- For **Adyen via Salesforce Payments**, the ID must match the Google Pay Merchant ID listed as the MID in your Live Adyen Customer Area.
- For **Stripe via Salesforce Payments**, Google Pay must be enabled on the Stripe account used by the payment zone.

Starting with B2C Commerce release 26.10, the Google Pay card instrument on the business profile sets `billing_address_parameters.phone_number_required` to `true`. The platform collects a billing phone number. Merchants do not configure this field.

#### Adyen Card Tokenization Payment Handler

Starting with B2C Commerce release 27.1, an Adyen payment zone on Salesforce Payments can accept card payments directly through Adyen, without Google Pay. The Adyen card tokenization handler (`com.adyen.tokenize`) is separate from the Google Pay handler, so a platform that doesn't support Google Pay can still take card payments on an Adyen zone.

With this handler, the platform collects the shopper's card details and sends them to Adyen, which returns a short-lived token. The platform submits that token on `/complete`, and B2C Commerce charges it through the payment zone's Adyen account. The card details go to Adyen, not to B2C Commerce. As with Google Pay, the order is placed when Adyen delivers its `AUTHORISATION` webhook.

In Business Manager, the Adyen Card Tokenization Payment Handler setting is labeled **Adyen Payment Handler**. It's in the Payment Setup section, is off by default, and appears only when Payment Provider is Salesforce Payments.

To turn it on:

1. Generate the public merchant identifier in your Adyen Customer Area. Test and live accounts have separate values. Use the value for the Adyen account the payment zone uses. The identifier is not your API key, client key, or merchant account code.
2. In BM, go to **Administration > Salesforce Payments**, select the Adyen Merchant Account, go to the **Credentials** tab, and enter the identifier in **Public Merchant Identifier** under **Gateway Credentials**.
3. Go to **Merchant Tools > AI & Social Integrations > UCP**, turn on **Adyen Payment Handler**, and save.

The save is rejected unless the selected payment zone's provider is Adyen and its Adyen account has a public merchant identifier.

With the setting on, the profile advertises `com.adyen.tokenize` next to `com.google.pay`:

- The handler `id` is `adyen-card-tokenization`. That `id` comes back on `/complete` as `handler_id`.
- `config.environment` is `test` or `live`, matching the Adyen account, and `config.public_merchant_id` is the identifier you entered.
- On a `2026-04-08` profile, the handler also carries `available_instruments` with a `card` instrument.

If the Adyen account no longer has a public merchant identifier, the profile stops advertising `com.adyen.tokenize` and keeps `com.google.pay`. A platform uses the Adyen handler only when its own profile also advertises `com.adyen.tokenize`; see [Business Profile](#business-profile).

### Auto-Fail Orders

Go to **Merchant Tools > Site Preferences > Order** and set Auto-Fail Orders (in minutes). Salesforce Payments places orders asynchronously; set this long enough for the Adyen or Stripe webhook to arrive.

**note:** **Adyen third-party cartridge users**

If you're using the Adyen third-party cartridge for processing `adyenNotifications`, configure the Process job to run more frequently than the AutoFail order job's timeout. This makes sure webhooks are processed before orders become eligible for auto-failing. Under normal conditions, only orders that receive no webhook within the timeout window are auto-failed. If a webhook arrives later, the AUTHORISATION handler attempts recovery as designed.

Consider these site preferences to make the recovery process more resilient:

- `OversellWhenUndoFailOrder` - prevents inventory contention from blocking order recovery
- `SkipCouponRedemptionLimitWhenUndoFailOrder` - prevents coupon limits from blocking order recovery

### Security

When you save your UCP Configuration, the platform automatically generates signing keys (private/public) to secure Order lifecycle event delivery to the platform. Checkout Session APIs are authorized with a SLAS shopper token; see [Checkout Session Authentication](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-authentication.md).

## Order Management System (OMS) Integration

Set up your OMS to work with UCP so customers can receive automatic shipping updates or status changes within the platform experience. This is in addition to other provided order tracking through existing channels (email, your website).

Salesforce OMS integration is optional for UCP:

- **With Salesforce OMS:** Out-of-the-box full order lifecycle event tracking to the platform (shipping confirmations, cancellations, status updates)
- **Third-party OMS:** Connect an external Order Management System so it serves order data through the same Shopper Orders and Shopper Customers SCAPIs. See [Connect a Third-Party OMS](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/commerce-apps/connect-third-party-oms.md). See [Order Post-Processing Events](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-post-processing-events.md) for how those events become signed UCP snapshots.

## Disable or Roll Back UCP

Set **UCP Checkout** to **Inactive** to disable UCP or roll back the integration. Your Business Manager settings stay in place.

### Disable UCP

To disable UCP while keeping your configuration intact:

1. Go to **Merchant Tools > AI & Social Integrations > UCP** in Business Manager
2. Set **UCP Checkout** to **Inactive**
3. Save the settings

#### Effect

- New orders from the platform fail to initiate
- The system aborts in-flight checkout sessions
- If using Google, your product feed in GMC remains active but products aren't available for purchase through Google
- All configuration is preserved for when you re-enable
