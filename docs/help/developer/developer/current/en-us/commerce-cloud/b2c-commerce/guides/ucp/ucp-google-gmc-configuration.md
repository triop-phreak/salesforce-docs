---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a23966ba4fde7410ea912d7e7b19b50d7c5dc1e4cd1601e62fa4686e4e819f4
title: Enabling Google as a Platform
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/ucp/ucp-google-gmc-configuration.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-google-gmc-configuration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b777c803423530ee93434742576f8e27e532f538489709adbb3f3b0a72569e89
products:
  - B2C Commerce
---
# Enabling Google as a Platform

The enablement process is split between making yourself a UCP-compliant **business** and onboarding with each **platform**. Salesforce publishes your [business profile](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-configuration.md#business-profile) from Business Manager. Google as a platform discovers your **products** in Google Merchant Center (GMC) and must also accept you into Google's UCP program before shoppers see a Buy button in Gemini or AI Mode in Search.

Join Google's UCP waitlist first—even before your Salesforce implementation or Merchant Center feed is finished. Waitlist, GMC, and Salesforce UCP setup can proceed in parallel. Complete [Configuration and Discovery](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-configuration.md) and [Checkout Session Authentication](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-authentication.md) as you go. You still publish a business profile from Business Manager; for now Google calls the checkout URL you submit on their secrets form rather than fetching that profile.

- [Onboard with Google](#onboard-with-google)
- [Google Merchant Center (GMC) Setup](#google-merchant-center-gmc-setup)
- [End-to-End Testing](#end-to-end-testing)
- [Get Support](#get-support)

Google's own developer and Merchant Center guides are the source of truth for Google's program, waitlist, and sandbox. Start with [Getting started with UCP on Google](https://developers.google.com/merchant/ucp) and [How to onboard to UCP in Merchant Center](https://support.google.com/merchants/answer/16992327).

## Onboard with Google

Publishing a Salesforce business profile and a GMC feed does **not** by itself put a Buy button on Gemini. Google gates access to their UCP surfaces (Gemini and AI Mode in Search). Submit Google's forms **to Google**—Salesforce doesn't collect these values.

1. Join Google's UCP waitlist. Follow [How to onboard to UCP in Merchant Center](https://support.google.com/merchants/answer/16992327) and [Google's UCP developer guide](https://developers.google.com/merchant/ucp). Do this first, even if Business Manager and the Merchant Center feed are still in progress.
2. When Google selects you, they notify you and give you the Merchant Center UCP onboarding experience — including a sandbox to validate your UCP profile and native checkout APIs.
3. In parallel, complete the Salesforce UCP implementation in this guide (Business Manager, checkout APIs, payment path) and [Google Merchant Center (GMC) Setup](#google-merchant-center-gmc-setup). Create the SLAS private client you share with Google—[Checkout Session Authentication](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-authentication.md).
4. After Google accepts you, submit the [MC UCP Checkout API Secrets](https://docs.google.com/forms/d/e/1FAIpQLSfGrPY_F-SsMF6EgwG49k13sRP7sJ0WEp6TWmZ6de8fiNNRQg/viewform) form so Google can authenticate to your checkout APIs. See [Share Checkout API Credentials](#share-checkout-api-credentials).

Google rolls that Merchant Center experience out gradually. A UCP integration tab can appear in Merchant Center as it becomes available for your account. Google's checkout feature is currently limited to participating merchants; Salesforce UCP on an en-US site doesn't skip Google's waitlist.

## Google Merchant Center (GMC) Setup

When transacting with Google as a platform, Google Merchant Center is the source of truth for your **products**. Checkout still happens on Salesforce; Google uses GMC for product data and inventory for discovery. Finish this setup before you test the Buy button—Gemini can only offer SKUs that are in GMC with `native_commerce` set. Start the feed before waitlist acceptance.

Also complete Google's Merchant Center account requirements in [Prepare your Merchant Center account](https://developers.google.com/merchant/ucp/guides/merchant-center):

- **Return policy** — required on the checkout screen. Include return cost, return window, and a link to the full policy.
- **Customer support info** — at least one of website, email, or phone. Google uses this for the "Contact Merchant" link on the order confirmation page.

### 1. Account and Feed Verification

Make sure your GMC account is verified and your product feed is active. The feed must target the en-US locale.

### 2. Product Discovery

Your products must be synced to GMC to be eligible for discovery. Sync by using the Salesforce Commerce Cloud (SFCC) GMC integration, a third-party integration, or a manual feed. If you already have a feed integration into GMC via a third-party feed aggregator, continue using that.

### 3. Required Product Fields for UCP

Two additional product fields are required for UCP that aren't in existing GMC feeds today:

- `native_commerce` - A boolean attribute that indicates whether a product is available for purchase directly through Google as a platform
- `consumer_notice` - Optional consumer-facing notices or disclaimers

For products to be eligible for UCP checkout, they must have the `native_commerce` attribute set to `true`. Only listings with that eligibility signal show the Buy button. Google documents this as `native_commerce(checkout_eligibility)` in [Prepare your Merchant Center account](https://developers.google.com/merchant/ucp/guides/merchant-center#2_product_data).

The product `id` in your GMC feed must match the product ID your checkout APIs expect. If they differ, Google's `merchant_item_id` custom attribute maps them.

#### If You're Using Your Existing GMC Feed Integration

Add those two fields to your feed via a supplemental feed as suggested by [Google's UCP documentation](https://developers.google.com/merchant/ucp/guides/merchant-center#2_product_data).

#### If You're Using SFCC's GMC Feed Integration

Configure those fields in your catalog and map them in the field mapping table. They are included in your feed file automatically.

### 4. Disable Tax and Shipping Settings

**important:** Leave tax and shipping rate fields empty in Google Merchant Center.

Because UCP uses a Dynamic Checkout model, the platform pulls real-time tax and shipping costs directly from Salesforce during the checkout session. Static settings in GMC cause price mismatches and checkout failures.

#### Where Tax and Shipping Are Configured

Tax and shipping rates are calculated dynamically by B2C Commerce using your existing platform hooks:

- **Tax calculation:** `dw.order.calculateTax` hook

  - Integrates with your tax provider (Avalara, Vertex, etc.)
  - Uses real-time tax rates based on shipping address

- **Shipping calculation:** `dw.order.calculateShipping` hook
  - Uses your configured shipping methods and rates
  - Applies real-time carrier rates if integrated

Make sure these hooks are configured and tested before enabling UCP. See [Technical Audit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-technical-audit.md#hook-inventory) for what to check, including logic that today lives on other SCAPI endpoints.

### Ineligible Products

Some product categories can't check out through Google (subscriptions, personalized goods, age-restricted items, and others). Leave `native_commerce` unset or `false` for those SKUs. See [Google's product restrictions](https://developers.google.com/merchant/ucp/guides/merchant-center#product_restrictions).

### Removing Products from UCP Eligibility

To make specific products unavailable for UCP purchase:

1. Set the `native_commerce` attribute to `false` for those products in your catalog
2. Update your product feed to GMC
3. Products remain discoverable in Google but won't be available for checkout

## End-to-End Testing

End-to-end testing means an allowlisted Google account, signed into Gemini or AI Mode in Search, sees a Buy button on your GMC products and can complete checkout. Getting there has four parts: share checkout credentials so Google can call you, allowlist tester accounts, use live payments for the Buy-button walkthrough, and validate from sandbox up to production.

### Share Checkout API Credentials

Use Google's [MC UCP Checkout API Secrets](https://docs.google.com/forms/d/e/1FAIpQLSfGrPY_F-SsMF6EgwG49k13sRP7sJ0WEp6TWmZ6de8fiNNRQg/viewform) form **after** you are accepted off the waitlist. Google uses the checkout URL and client credentials when an allowlisted user clicks Buy.

| Form field                                        | What to provide                                                                                                                                                                                            |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Merchant Center ID                                | The merchant ID from your Google Merchant Center account                                                                                                                                                   |
| Merchant or partner name                          | Your business name                                                                                                                                                                                         |
| Email of submitter                                | A contact Google can use for follow-up                                                                                                                                                                     |
| Checkout API endpoint (prod)                      | The shopping service endpoint for your production site                                                                                                                                                     |
| Checkout API endpoint (staging or other non-prod) | The shopping service endpoint for the environment you test first                                                                                                                                           |
| What kind of secret(s)                            | **Client credentials**                                                                                                                                                                                     |
| Client ID and client secret                       | The SLAS private client ID and secret for each environment you listed. Create these in [Checkout Session Authentication](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-authentication.md). The secret is shown only once when you create the client. |

Copy the checkout API endpoint from the published [business profile](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-configuration.md#business-profile): the `endpoint` on the `dev.ucp.shopping` service. That is the checkout API **base URL** (the host that serves `/checkout-sessions`). Don't submit the `/.well-known/ucp` discovery URL.

As of August 2026, Google does **not** fetch your business profile for checkout. They call the checkout URL you specify on this form, with the client ID and secret you provide. Keep publishing the profile from Business Manager—other platforms and your own validation still use it—but Google's Buy button path is the URL on the form until they move to profile-based discovery.

Tell Google **which environment is live** for testers (sandbox, staging, or production). Google switches that toggle as you move from environment to environment. See [Validate by Environment](#validate-by-environment).

### Allowlist Test Users

Before you test the Buy button in Gemini, add the Google accounts that see it. Do this in addition to the [checkout API secrets form](#share-checkout-api-credentials)—credentials let Google call your APIs; allowlisting controls who sees the button.

Use **personal Google accounts** (`@gmail.com`). Corporate Google accounts are often blocked from UCP, so personal accounts are the reliable path.

Submit testers at [https://sfdc.co/ucp-test-users](https://sfdc.co/ucp-test-users). Allowlisting with Google takes a day or two after you submit, so add testers early—before you need them for an end-to-end walkthrough.

### Live Mode Payments

Google supports **live mode** payment testing only. The end-to-end Buy button flow in Gemini or AI Mode in Search requires live payment credentials on the environment Google is calling (a live Adyen or Stripe account, with live Google Pay). You can't complete that walkthrough with test or sandbox payment credentials.

Headless testing of Checkout Session APIs — Postman or a similar tool — can use test payments. Use that path to validate hooks, tax, shipping, and the session lifecycle before you click Buy on Google's surfaces.

### Validate by Environment

Validate the Buy button in Gemini from the lowest environment up. Don't skip ahead.

1. **Sandbox** — validate the full Gemini walkthrough first.
2. **Staging** — after sandbox passes, validate again on staging.
3. **Production** — after staging passes, run a pre-production go-live check on production.

Google must change their environment toggle and allow lists for you to move from one environment to the next, and again for final go-live. Salesforce can't flip that. When you are ready to progress, tell Google which environment is live (and which tester Gmails apply) using the same channels as [Share Checkout API Credentials](#share-checkout-api-credentials) and [Allowlist Test Users](#allowlist-test-users).

## Get Support

Use the channel that owns the problem:

| Issue                                                                                                 | Where to go                                                                                          |
| ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Merchant Center, product feed, allowlisting, Gemini / AI Mode Buy button, Google's sandbox or go-live | [Google's dedicated UCP support](https://support.google.com/merchants/contact/ucp_dedicated_support) |
| Business Manager UCP settings, checkout APIs, hooks, Salesforce Payments, SLAS                        | Salesforce Support                                                                                   |

Google's intake is for questions that sit on the Google side. Salesforce Support is for the Commerce Cloud integration.
