---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac128580eab343cc244d6f5ee25071d267ca784b7d75f82f447e2a90cc92cdba
title: Track Shopper Activity with Einstein Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/einstein-analytics-storefronts.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/einstein-analytics-storefronts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b9a8687346d9889ad2e87fdfc920fd65f7d246db22382426e7f5ffb3360e4a1
products:
  - B2C Commerce
---
# Track Shopper Activity with Einstein Events

B2C Commerce Reports & Dashboards reads shopper activity from Einstein events. How your storefront generates those events depends on its type. This guide shows how each storefront type sends events and how to confirm that the events arrive.

| **Storefront Type** | **Einstein Event Generation Mechanism** |
| --- | --- |
| [Storefront Next](#use-the-einstein-analytics-hook-in-storefront-next) | Einstein event data is collected by default through a built-in analytics hook. No need to call Einstein Activity APIs directly from the storefront. |
| [Composable Storefront, hybrid, or custom storefront](#use-einstein-apis-to-track-shopper-activity-in-composable-storefront) | Collects shopper activity data using the Einstein Activity APIs. You must implement Einstein Activity APIs on every page, including remaining ISML pages. |
| [SFRA and SiteGenesis](#sfra-triggers-for-einstein-events) | SFRA and SiteGenesis storefronts use ISML tags and reporting URLs to populate logs used by Reports & Dashboards. They don't call Einstein Activity APIs. |

## Set Up Einstein Activities Prerequisites

These are common prerequisites for all storefront types. To use Reports & Dashboards, first complete these steps.

- Open a support case asking Salesforce Customer Support to enable Einstein Activities for production and non-production environments to set the **Source for Activities** field to `Einstein Activities` in Business Manager. This setting ensures that Reports & Dashboards fetches data from Einstein instead of WebDAV logs for production. See [Business Manager Configuration](https://developer.salesforce.com/docs/commerce/einstein/guides/einstein-activities/einstein-activities-overview.md#business-manager-configuration).
- Have the Reports and Dashboards user role in [Account Manager](https://account.demandware.com/) with the scopes of the permission set to the environments in your [realm](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/get-started.md). If you don’t have this role, ask your Account Manager administrator to assign it to you. See [Managing Account Manager for Salesforce B2C Commerce Users](https://help.salesforce.com/s/articleView?id=000391212&type=1).
- Enable access to all Einstein API endpoints, see [Enable Access](https://developer.salesforce.com/docs/commerce/einstein/guides/einstein-activities/einstein-activities-overview.md#enable-access).
- For Storefront Next only: shoppers must grant consent to receive Einstein events. See [Tracking Consent](https://developer.salesforce.com/docs/commerce/sfnext/guides/sfnext-analytics.md#tracking-consent).
- For hybrid storefronts only: complete the steps in [Einstein Activities for Phased Headless Rollouts](https://developer.salesforce.com/docs/commerce/commerce-api/guides/einstein-activities-for-phased-headless-rollouts.md).
- Make sure that every page sends at least one event. If a page sends none, Reports & Dashboards can't count the visit. On hybrid storefronts, this applies to the remaining SFRA and SiteGenesis pages too.

## Einstein Activity Events

Einstein supports many shopper activity events. These are examples of common events.

- [`viewReco`](https://developer.salesforce.com/docs/commerce/einstein-api/references/einstein-activities?meta=sendViewReco): Indicates when a shopper views a served recommendation.
- [`addToCart`](https://developer.salesforce.com/docs/commerce/einstein-api/references/einstein-activities?meta=sendAddToCart): Indicates when a shopper adds a product to their cart.
- [`viewProduct`](https://developer.salesforce.com/docs/commerce/einstein-api/references/einstein-activities?meta=sendViewProduct): Indicates when a shopper opens a product page.

Reports & Dashboards also uses other events. For the full list of events and where to place each one, see [Einstein Activity Usage](https://developer.salesforce.com/docs/commerce/einstein/guides/einstein-activities/usage.md). For sample calls and responses, see the [Einstein Activities API reference documentation](https://developer.salesforce.com/docs/commerce/einstein-api/references/einstein-activities?meta=Summary).

You can view Einstein events in the [Einstein Dashboard](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_dashboard.htm&type=5), under the B2C Commerce Reports & Dashboards.

## Use the Einstein Analytics Hook in Storefront Next

Storefront Next collects Einstein event data automatically through a built-in analytics hook. You don't call the Einstein APIs directly. Storefront Next pages invoke the hook to create `AnalyticsEvent` objects, and Reports & Dashboards receives these events.

- Complete the prerequisites and enable Einstein.
- To comply with privacy regulations, such as the General Data Protection Regulation (GDPR), shoppers must grant consent before Storefront Next sends Einstein events.
- To send events to another reporting system, implement an engagement adapter.

For more details, see [Track Storefront Next Activity with Analytics](https://developer.salesforce.com/docs/commerce/sfnext/guides/sfnext-analytics.md).

## Use Einstein APIs to Track Shopper Activity in Composable Storefront

**Applies to:** Composable Storefront, hybrid, or custom storefront

Call Einstein Activities API endpoints to track the events that you want to include in Reports & Dashboards. For the list of events and corresponding API endpoints, see [Einstein Activity Usage](https://developer.salesforce.com/docs/commerce/einstein/guides/einstein-activities/usage.md). For sample calls and responses, see the [Einstein Activities API reference documentation](https://developer.salesforce.com/docs/commerce/einstein-api/references/einstein-activities?meta=Summary).

In your API calls, set `instanceType` to `prd` on every activity that you send from production, and include `showProducts` in `viewSearch` activities. Reports & Dashboards needs these values to show the correct data. See [Important API Parameters](https://developer.salesforce.com/docs/commerce/einstein/guides/einstein-activities/send-einstein-activities.md#important-api-parameters). To configure Composable Storefront to use Einstein Activities, see [Reports & Dashboards](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guides/reports-and-dashboards.md) in the Composable Storefront guide.

(Optional) To verify that a page sends out Einstein events, install the [Commerce Cloud Recommendation Validator](https://chrome.google.com/webstore/detail/commerce-cloud-recommenda/dobmbolmcejainkefklnpkjbaibgjihn) Chrome addon or the browser's Network tab.

## SFRA Triggers for Einstein Events

In an SFRA storefront, the platform sends Einstein events and not calls to the Einstein Activities API. Templates and controllers trigger Einstein events: the `isobject` tag on product detail pages and product tiles, with `view="detail"` or `view="recommendation"`, produces activities such as `viewProduct`, `viewReco`, `clickReco`, `viewSearch`, and `viewCategory`. Calling `dw.order.Basket.startCheckout()` in a checkout controller sends `beginCheckout`.

You can confirm that events fire by using the [Commerce Cloud Recommendation Validator Chrome](https://chrome.google.com/webstore/detail/commerce-cloud-recommenda/dobmbolmcejainkefklnpkjbaibgjihn) addon or the browser's Network tab. SFRA stores its Reports & Dashboards data in web adapter logs by default.

## Migrate Your Hybrid Storefront to Using Einstein APIs

If you have a hybrid storefront where some pages are powered by PWA Kit and others are powered by SFRA or SiteGenesis, and you want to use Reports & Dashboards across your entire site, you must update your SFRA or SiteGenesis implementation to use the Einstein Activities API. The migration ensures that the API captures the full shopper experience, regardless of whether the shopper is in PWA Kit, SFRA, or SiteGenesis.

To update your SFRA or SiteGenesis implementation to use the Einstein Activities API, follow the steps in [Einstein Activities for Hybrid Implementations](https://developer.salesforce.com/docs/commerce/commerce-api/guides/einstein-activities-for-phased-headless-rollouts.md).

## Verify Event Data in Business Manager

**Applies to:** All storefront types

1. Log in to Business Manager.
2. Go to **Merchant tools > Analytics > Reports & Dashboards**.
3. Confirm that the tracked events appear in the [Einstein Dashboard](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_dashboard.htm&type=5). Data typically appears within 48 hours.

## Considerations

- Reports & Dashboards uses one activity source at a time. It reads data from either Einstein Activities or web adapter logs, not both. If your storefront sends only some events to the Einstein Activities API, the rest don't appear in Reports & Dashboards.
- To send SFRA and SiteGenesis events to the Einstein Activities API, migrate them. See [Migrate Your Hybrid Storefront to Using Einstein APIs](#migrate-your-hybrid-storefront-to-using-einstein-apis).
- Search and conversion data can be missing for headless storefronts. Sites that send `viewSearch` or `clickSearch` through the API don't get the automatic link that SFRA has. To adjust the activity data source, open a support case.
- Storefront Next events aren't visible in the Fetch/XHR filter. The Beacon API sends them, so the Network tab's Fetch/XHR filter and the Recommendation Validator extension don't capture them. Look under the Other filter instead.

## See Also

- Salesforce Help: [B2C Commerce Reports & Dashboards](https://help.salesforce.com/s/articleView?id=cc.b2c_reports_and_dashboards.htm&type=5)
- Salesforce Help: [Reports & Dashboard FAQ](https://help.salesforce.com/s/articleView?id=cc.b2c_reports_and_dashboards_faqs.htm&language=en_US&type=5)
- Salesforce Help: [The B2C Commerce Dashboards](https://help.salesforce.com/s/articleView?id=cc.b2c_dashboard_details.htm&type=5)
- Salesforce Developers: [Tagging Pages for Data Collection](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/active-merchandising/b2c-tagging-pages-for-data-collection.md)
