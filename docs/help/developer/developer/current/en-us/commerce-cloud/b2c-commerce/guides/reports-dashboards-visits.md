---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f64f7b814c8c73b159137e1ae429653c05d8f25ea19556925e6b187f3f4dc6c0
title: How Reports and Dashboards Counts Visits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/reports-dashboards-visits.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/reports-dashboards-visits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 798aa9c05cf2da8b768063ab16c0e802c8d57f815a0827c14c52af4851d19daa
products:
  - B2C Commerce
---
# How Reports and Dashboards Counts Visits

Understand how [B2C Commerce Reports & Dashboards](https://help.salesforce.com/s/articleView?id=cc.b2c_reports_and_dashboards.htm&type=5) counts visits, why the count differs between Storefront Reference Architecture (SFRA), SiteGenesis, and headless storefronts, and how to interpret visit data when you migrate.

A *visit* is a group of activities from one shopper, with no more than 30 minutes of inactivity between actions. Reports & Dashboards removes known bots and counts each visit on the day it started. That definition is the same for every storefront. What differs is where the activity data comes from.

- SFRA and SiteGenesis: Server logs of the storefront's own requests (web adapter logs).
- Headless storefronts, including PWA Kit and Storefront Next: [Einstein Activities API](https://developer.salesforce.com/docs/commerce/einstein/guides/einstein-activities/einstein-activities-overview.md) events that the storefront sends.

## Sites Have One Data Source

Reports & Dashboards reads visits from one source for each site: either web adapter logs or Einstein Activities. It never combines the two. The **Source for Activities** setting controls the source, and each site has its own setting.

- SFRA and SiteGenesis sites use web adapter logs.
- Headless sites (PWA Kit, Storefront Next, or custom) use the Einstein Activities API. Storefront Next uses an adapter for Einstein Activities events. See [Track Storefront Next Activity with Analytics](https://developer.salesforce.com/docs/commerce/sfnext/guides/sfnext-analytics.md). To learn how a storefront sends activities, see [Send Einstein Activities](https://developer.salesforce.com/docs/commerce/einstein/guides/einstein-activities/send-einstein-activities.md).

For an overview of the API, see [Einstein Activities](https://developer.salesforce.com/docs/commerce/einstein/guides/einstein-activities/einstein-activities-overview.md). For setup steps, see [Business Manager Configuration](https://developer.salesforce.com/docs/commerce/einstein/guides/einstein-activities/einstein-activities-overview.md#business-manager-configuration).

**note:** Time the switch to your headless go-live. If you switch early, reporting drops for SFRA pages that are still live. If you switch late, new headless traffic isn't counted.

## Hybrid Sites

If your site mixes headless pages with SFRA or SiteGenesis pages, use Einstein Activities as the data source. Update the remaining SFRA or SiteGenesis pages to send Einstein Activities with the same `cookieId`. A shopper who moves between the two parts of the site then counts as one visit, and Reports & Dashboards covers the whole site. For the steps, see [Einstein Activities for Hybrid Implementations](https://developer.salesforce.com/docs/commerce/commerce-api/guides/einstein-activities-for-phased-headless-rollouts.md).

## How Consent Affects Visits

Visits include only shoppers whose activity is tracked, so your consent setup directly changes your visit count.

- **SFRA and SiteGenesis:** The **Tracking** site preference and the session's tracking flag control consent. When tracking isn't allowed for a session, B2C Commerce restricts storefront analytics for it. If **Tracking** is set to **Opt-in**, shoppers aren't tracked until they consent. See [Consent Tracking in SFRA](https://developer.salesforce.com/docs/commerce/sfra/guides/b2c-sfra-consent-tracking.md).
- **Storefront Next:** The storefront sends no Einstein Activities until the shopper accepts tracking. Shoppers who decline, or who never answer the consent banner, aren't counted. See [Tracking Consent](https://developer.salesforce.com/docs/commerce/sfnext/guides/sfnext-analytics.md#tracking-consent).
- **PWA Kit:** If a shopper closes or ignores the consent banner, PWA Kit tracks the shopper by default. Merchants can change this default behavior.
- **Custom headless:** The behavior depends on whether and how your storefront holds back Einstein Activities until the shopper consents.

## How User Agent and Device Type Are Determined

Reports & Dashboards doesn't receive the device type directly. It determines the device type from the shopper's user agent string. Each user agent is parsed into:

- A device class (Desktop, Mobile, or Tablet)
- A device brand and model, such as Apple iPhone
- A browser
- A user agent class (Browser or Crawler)

The device type is only as accurate as the user agent behind it. The same user agent check also identifies bots and removes them from visits. An incorrect user agent therefore affects both visit counts and device type reports. For the device and user agent fields, see the [`ccdw_dim_user_agent` table reference](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/jdbc/jdbc_ccdw_dim_user_agent.md).

### SFRA and SiteGenesis

The user agent comes from the shopper's own browser request, so it's accurate by default.

### Headless Storefronts

The user agent comes from each Einstein Activities API call. For an example, see the [sendViewReco](https://developer.salesforce.com/docs/commerce/einstein-api/references/einstein-activities?meta=sendViewReco) endpoint. If the call includes the `clientUserAgent` parameter, that value always takes precedence. Otherwise, Einstein uses the `User-Agent` header of the request.

What matters is where the call is made from.

- **Calls from the shopper's browser:** These calls carry the shopper's own `User-Agent`, so they're accurate by default. Storefront Next works this way.
- **Calls through a proxy or from a server:** These calls can have the `User-Agent` replaced or dropped. Send `clientUserAgent` with the shopper's `navigator.userAgent` value. Sending it from the browser too is harmless and protects against future routing changes.

**note:** If Einstein calls go through the Managed Runtime proxy, the **Proxy User Agent** setting controls whether the proxy forwards the shopper's `User-Agent` (**Browser**, the default) or replaces it (**Infrastructure**). See [Request Modifications](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guides/proxying-requests.md#request-modifications).

## Compare SFRA and Headless Storefronts

| Area | SFRA and SiteGenesis | Headless (PWA Kit, Storefront Next, custom) |
| --- | --- | --- |
| **Data source** | Web adapter logs (controller and OCAPI requests) | Einstein Activities API events |
| **What ties activity to one shopper** | Platform session ID | The `cookieId` that each activity sends. PWA Kit and Storefront Next send the SLAS `usid`. Do the same in custom headless implementations. |
| **What starts or extends a visit** | Storefront requests, confirmed by the `__Analytics-Start` beacon. The beacon fires asynchronously after the page DOM loads, using JavaScript that the `<isactivedatahead/>` tag and the `</body>` tag inject. | Any Einstein activity API call, such as `viewPage`, `viewProduct`, `viewSearch`, or `addToCart` |
| **New visit after** | 30 minutes of inactivity | 30 minutes of inactivity |
| **Day counted** | Day of the first request | Day of the first activity |
| **User agent and device type** | The shopper's browser request | The API call. See [Headless Storefronts](#headless-storefronts). |
| **Bot filtering** | User agent check, plus whether JavaScript ran (the `__Analytics-Start` beacon) | User agent check. Most crawlers don't run JavaScript, so they never send activities. |
| **Consent** | Set by the **Tracking** site preference. See [How Consent Affects Visits](#how-consent-affects-visits). | Set by the storefront. See [How Consent Affects Visits](#how-consent-affects-visits). |
| **Setup** | Standard SFRA tagging, which is in place by default | Send Einstein Activities from every page, and set the site's **Source for Activities** to Einstein Activities. If activities go through a proxy or come from a server, also set `clientUserAgent`. |

## Read Visits as a Trend

Every analytics tool defines a visit differently. Tools filter bots differently, and consent choices and ad blockers affect each tool in its own way. Two tools commonly report noticeably different visit counts for the same site.

Use visits to compare a site against itself over time, in one tool. Two other comparisons are misleading.

- **Reports & Dashboards compared with other tools, such as Google Analytics or Adobe Analytics:** The tools differ in sessions, bot rules, consent handling, and ad blocker effects, so expect a gap.
- **An SFRA site compared with a new headless site, even in Reports & Dashboards:** Several things change at once.
  - The data source moves from server logs to browser events.
  - Headless storefronts such as Storefront Next send events only after a shopper accepts tracking, so shoppers who decline or ignore the banner drop out of the count. Most one-page bounces are among them.
  - Bot crawling and bot filtering change.

If you move an SFRA or SiteGenesis site to headless at launch, expect a large change in visits, up or down, even when real traffic hasn't changed. Don't compare against the previous site. Start a new baseline at go-live, and compare week over week from there.

The device mix can also shift at go-live. A jump in robot or unknown-device traffic after launch usually means the shopper's user agent isn't reaching Einstein. See [How User Agent and Device Type Are Determined](#how-user-agent-and-device-type-are-determined).

If you need to compare across a migration, compare orders and revenue. They come from order data and don't depend on how visits are counted.

## See Also

- [Track Analytics](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/track-analytics.md)
- [Einstein Activities](https://developer.salesforce.com/docs/commerce/einstein/guides/einstein-activities/einstein-activities-overview.md)
- [Reports & Dashboards for PWA Kit](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guides/reports-and-dashboards.md)
- [Track Storefront Next Activity with Analytics](https://developer.salesforce.com/docs/commerce/sfnext/guides/sfnext-analytics.md)
- _Salesforce Help:_ [Reports & Dashboards](https://help.salesforce.com/s/articleView?id=cc.b2c_reports_and_dashboards.htm&type=5)
