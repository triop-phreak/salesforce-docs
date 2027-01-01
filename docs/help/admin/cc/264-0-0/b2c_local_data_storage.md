---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 619cd9ace4d05edea19d7f5c24dfa1a29e5d8fc1e058f13d167294067e848041
title: Browser-Based Local Data Storage in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_local_data_storage.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_local_data_storage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f0de20f3924a37bed4d454e246bd81249d90184f87e2a6f2071432542321d07
description: B2C Commerce uses browser cookies and session storage objects to store and track information.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Browser-Based Local Data Storage in B2C Commerce

B2C Commerce uses browser cookies and session storage objects to store and track information.

Browser cookies and session storage object information can exist on machines with browsers running B2C Commerce merchant applications, or with browsers accessing websites that run on B2C Commerce.

**Understanding Cookie Type Classifications**

The tables in this topic classify cookies as either **Required** or **Functional**. These classifications describe **technical purpose and platform dependency only**. They are not intended to represent legal classifications or consent requirements under privacy regulations such as GDPR or ePrivacy.

- **Required:** Cookies classified as Required are technically necessary for the operation, security, or integrity of the Salesforce B2C Commerce application or service. These cookies support essential functions such as session management, authentication, security controls, and infrastructure routing. They are created as part of normal platform operation and cannot be disabled without impacting core functionality.
- **Functional:** Cookies classified as Functional support feature-level behavior and platform capabilities beyond core session and security functions. These cookies enable or control optional functionality such as analytics, personalization, preference handling, configuration signaling, or feature gating. Functional cookies **can be created by default** to support platform behavior or configuration, even when the associated feature is disabled or suppressed. Being labeled "Functional" does not guarantee that the cookie is created only after consent. The classification reflects technical purpose, while creation timing is driven by platform behavior.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The Required and Functional classifications do not map 1:1 to GDPR-defined cookie purposes (Strictly Necessary, Preferences, Statistics, Marketing). GDPR is an EU regulation, but its enforcement and interpretation vary by country. Merchants are responsible for determining which cookies require consent in their jurisdiction and for managing consent via a Consent Management Platform (CMP). Consult your legal advisors for guidance specific to your situation.

When processing privacy requests from shoppers for account deletion or the Right to be Forgotten, merchants can inform or remind the shopper about the cookies set on B2C Commerce websites. Although these data objects are no longer used after their lifespans expire, they sometimes persist on a shopper’s browser. Depending on the scope of a shopper's request, a merchant reminds them that they can and, in some cases, delete all data objects from their own browsers if they wish to withdraw consent or completely delete all identifiable data from B2C Commerce. Instructions for deleting these objects manually depends on the browser type. Instruct shoppers to refer to the documentation for their browser. Consult your legal advisors when responding to privacy requests.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note You might want to implement functionality on your storefront that allows shoppers to easily delete their own B2C Commerce cookies. For example, you could create a privacy information page with a button that deletes B2C Commerce cookies from the shopper's browser.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note In the following tables, an asterisk in an object name represents a random string appended to the name. For example, the dwac\_\* cookie can appear on a user’s computer as "dwac\_js894CJS92kD."

**Shopper Applications**

The following B2C Commerce shopper-facing applications use cookies that can exist on a shopper's computer:

- Salesforce B2C Commerce Storefront
- SiteGenesis
- B2C Commerce Einstein

**B2C Commerce Storefront**

Used by B2C Commerce to operate a storefront.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d249948e115">Cookie</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d249948e118">Lifespan</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d249948e121">Cookie Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d249948e124">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Cookie" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e115 ">dwanonymous_*</td>

          <td data-label="Lifespan" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e118 ">180 days</td>

          <td data-label="Cookie Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e121 ">Required</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e124 ">Anonymous visitor identifier set by the B2C Commerce platform at the start
            of a storefront session. Identifies an unregistered shopper or a shopper who
            has not yet logged in, independent of the session. The * in the cookie name is
            a value unique to the site.</td>

        </tr>
        <tr class="">
          <td data-label="Cookie" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e115 ">dwsid</td>

          <td data-label="Lifespan" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e118 ">Current session</td>

          <td data-label="Cookie Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e121 ">Required</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e124 ">Identifies the current browsing session.</td>

        </tr>
        <tr class="">
          <td data-label="Cookie" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e115 ">sid</td>

          <td data-label="Lifespan" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e118 ">Current session</td>

          <td data-label="Cookie Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e121 ">Required</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e124 ">Identifies the current browsing session. The Salesforce Reference
            Architecture (SFRA) uses this to determine whether to display the cookie hint
            content asset. Only used by SFRA and by customizations.</td>

        </tr>
        <tr class="">
          <td data-label="Cookie" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e115 ">dwsecuretoken_*</td>

          <td data-label="Lifespan" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e118 ">Current session</td>

          <td data-label="Cookie Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e121 ">Required</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e124 ">Used with dwsid to secure the session through HTTPS. The * in the cookie
            name is a value unique to the site.</td>

        </tr>
        <tr class="">
          <td data-label="Cookie" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e115 ">dwcustomer_*</td>

          <td data-label="Lifespan" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e118 ">180 days</td>

          <td data-label="Cookie Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e121 ">Functional</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e124 ">Identifies a registered shopper. Used only when the shopper selects
            <strong class="uicontrol">Remember Me</strong>. (This is an optional website feature.)
            The * in the cookie name is a value unique to the site.
          </td>

        </tr>
        <tr class="">
          <td data-label="Cookie" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e115 ">dw_dnt*</td>

          <td data-label="Lifespan" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e118 ">Current session</td>

          <td data-label="Cookie Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e121 ">Required</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e124 ">Controls client-side JavaScript for B2C Commerce tracking features
            (Analytics, Einstein, and ActiveData). For Reports &amp; Dashboards, the visit
            and its activity are still collected. Shopper identifiers for that visit are
            replaced, so the visit can't be tied to a specific shopper. See <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_reports_dashboards_tracking_preferences.htm&amp;release=264.0.0&amp;type=5" title="When a shopper session doesn't allow tracking, Reports &amp; Dashboards still records the visit and the order activity. Reports &amp; Dashboards replaces shopper identifiers on that visit, so you can't tie the visit to a specific shopper.">Do-Not-Track Impact on Reports &amp; Dashboards</a>. B2C Commerce sets
            the cookie with each page response, based on the value of the corresponding
            session attribute <strong>TrackingAllowed</strong>. The value of this cookie always
            matches that of the Einstein __cq_dnt cookie.</td>

        </tr>
        <tr class="">
          <td data-label="Cookie" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e115 ">dwac_*</td>

          <td data-label="Lifespan" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e118 ">Current session</td>

          <td data-label="Cookie Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e121 ">Functional</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e124 ">Stores the following data for analytics purposes: Session ID, report suite
            name, shopper’s customer ID, source code group ID (encoded), currency mnemonic,
            and time zone. The * in the cookie name is a value unique to the site.</td>

        </tr>
        <tr class="">
          <td data-label="Cookie" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e115 ">dwpersonalization_*</td>

          <td data-label="Lifespan" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e118 ">180 days</td>

          <td data-label="Cookie Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e121 ">Functional</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e124 ">Tracks participation in A/B test groups for analytics purposes. If the
            shopper participated in a test, then the value is cleared when the shopper logs
            out. The * in the cookie name is a value unique to the site.</td>

        </tr>
        <tr class="">
          <td data-label="Cookie" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e115 ">dwsourcecode_*</td>

          <td data-label="Lifespan" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e118 ">Varies from 0-999 days</td>

          <td data-label="Cookie Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e121 ">Functional</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e124 ">Stores the source code for campaign and affiliate tracking. You set the
            lifespan of this cookie for each source code in Business Manager. The * in the
            cookie name is a value unique to the site.</td>

        </tr>
        <tr class="">
          <td data-label="Cookie" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e115 ">__anact</td>

          <td data-label="Lifespan" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e118 ">Ephemeral</td>

          <td data-label="Cookie Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e121 ">Functional</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e124 ">Transfers some Analytics-related data to the front end, such as data for
            no-hit searches.</td>

        </tr>
        <tr class="">
          <td data-label="Cookie" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e115 ">dw_store</td>

          <td data-label="Lifespan" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e118 ">180 days</td>

          <td data-label="Cookie Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e121 ">Functional</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e124 ">The store id for the session. This is used for the Store-Specific Pricing
            and Promotion feature. When a shopper enters a postal or zip code, it is used
            to locate the nearest store and store that in this cookie to drive pricing and
            promo experiences.</td>

        </tr>
        <tr class="">
          <td data-label="Cookie" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e115 ">dw_effective_time</td>

          <td data-label="Lifespan" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e118 ">Session</td>

          <td data-label="Cookie Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e121 ">Functional</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e124 ">
            <p>The effective time for the session. This is used for the Shop the Future
              feature. When the shopper enters an effective date, for example, future order
              pick up, it is used to find the accurate pricing and promotions to display to
              the shopper.</p>
            <p style="margin-bottom:0;">The Shop the Future feature is not supported in Product List
              Pages.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Cookie" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e115 ">_cfduid</td>

          <td data-label="Lifespan" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e118 ">30 days</td>

          <td data-label="Cookie Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e121 ">Required</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e124 ">
            <p>Helps Cloudflare detect malicious visitors to customers' websites and
              minimize blocking of legitimate users. Can be used on customers' end user
              devices to identify individual clients behind a shared IP address and can apply
              security settings on a per-client basis. This is required to support
              Cloudflare's security features. </p>
            <p style="margin-bottom:0;">See Cloudflare's documentation for details
              on this third-party cookie.</p>
          </td>

        </tr>
      </tbody>
    </table>

**SiteGenesis**

Used by SiteGenesis and available for use by sites based on SiteGenesis. Not used by SFRA.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d249948e370">Cookie</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d249948e373">Lifespan</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d249948e376">Cookie Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d249948e379">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Cookie" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e370 ">dw_cookies_accepted</td>

          <td data-label="Lifespan" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e373 ">Current session</td>

          <td data-label="Cookie Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e376 ">Required</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e379 ">
            <p>When the merchant has enabled the cookie hint notice, it records that the
              shopper has acknowledged that cookies are being used.</p>
            <p style="margin-bottom:0;">See SiteGenesis Standards Compliance for more information.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Cookie" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e370 ">dw_TLSWarning</td>

          <td data-label="Lifespan" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e373 ">30 days</td>

          <td data-label="Cookie Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e376 ">Required</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e379 ">
            <p>Identifies whether the shopper's browser only supports outdated versions of
              Transport Layer Security (TLS). Set to true if the browser fails the
              compatibility check or if the check can't be completed. </p>
            <p style="margin-bottom:0;">See TLS Browser
              Detection for information on the compatibility check.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Cookie" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e370 ">dw</td>

          <td data-label="Lifespan" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e373 ">Current session</td>

          <td data-label="Cookie Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e376 ">Functional</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e379 ">This cookie has been deprecated and is no longer used to collect data. It
            is in the process of being removed from the SiteGenesis codebase.</td>

        </tr>
      </tbody>
    </table>

**Used by Einstein for AI functionality**

The uuid (third-party) and \_\_cq\_uuid (first-party) cookies contain a randomly-generated user ID that exists on a shopper's browser and can be used during a visit to any B2C Commerce website, regardless of the merchant. These cookies are only set or accessed during a site visit if the \_\_cq\_dnt cookie, which tracks consent, is not set. The merchant is responsible for obtaining and tracking consent.

Note: Once a value is set for these cookies, it remains until it expires or until the shopper deletes it from the browser. When a shopper visits a B2C Commerce merchant site where the \_\_cq\_dnt cookie is set, these cookies are simply ignored. If a shopper requests that a merchant delete their data, then all data associating that shopper with the cookie value is removed from the merchant's B2C Commerce instance. The cookies can remain on the shopper's browser, but that merchant can no longer connect them to that shopper.

   
| Data Object | Lifespan | Cookie Type | Description |
| --- | --- | --- | --- |
| cqcid | Current session | Required | Hashed ID for an unregistered shopper. |
| cquid | Current session | Required | Hashed ID for a known shopper. |
| \_\_cq\_uuid | 13 months | Functional | First-party version of the third-party uuid cookie. Contains a randomly generated user ID. Used to collect information about the shopper's activities on the merchant's own website. This information is also used for analytics purposes, including by B2C Commerce Reports and Dashboards. |
| \_\_cqact | Current session | Required | Holds the queue of browser activities until they are sent. |
| \_\_cqviews | Current session | Required | If sessionStorage is not available, contains the most recently viewed recommendations until they are sent. |
| \_\_cqsviews | Current session | Required | If sessionStorage is not available, contains the products in the most recent search results until they are sent. |
| \_\_cqcviews | Current session | Required | If sessionStorage is not available, contains the products in the most recently viewed category page until they are sent. |
| \_\_cq\_anchor | Current session | Required | If sessionStorage is not available, contains the anchor products for recommendations on a page. |
| weird\_get\_top\_level\_domain | Current session | Required | Detects the root domain on the page. |
| \_\_cq\_bc | 30 days | Functional | First-party version of the bc cookie. Contains activity history, such as the last 10 products viewed by the shopper. |
| \_\_cq\_seg | 30 days | Functional | Contains inferred shopping propensity attributes and other segment attributes used in predictive sort. (First-party version) |
| \_\_cq\_dnt | Current session | Required | Indicates that the browser has opted out of CC Einstein tracking for this site. B2C Commerce sets it with each page response based on the value of the corresponding session attribute **TrackingAllowed**. The value of this cookie always matches that of the Storefront dw\_dnt\* cookie. |
| cq | Current session | Functional | (Session storage object) Tests whether sessionStorage is available. |
| cq.anchor | Current session | Functional | (Session storage object) Contains anchor product IDs. |
| cq.viewReco | Current session | Functional | (Session storage object) Contains the most recently viewed recommendations. |
| cq.viewSearch | Current session | Functional | (Session storage object) Contains products from the most recent search results. |
| cq.viewCategory | Current session | Functional | (Session storage object) Contains products from the most recently viewed category page. |
| \_\_cq\_seg | 30 days | Functional | Contains inferred shopping propensity attributes. Third-party cookie set on .cquotient.com. |
| uuid | 30 days | Functional | Third-party version of the first-party \_\_cq\_uuid cookie set on .cquotient.com. Contains a randomly generated user ID. Used to track data for analytics purposes, including B2C Commerce's own analytics as described in the Trust & Compliance documentation, such as B2C Commerce Reports and Dashboards. |
| bc | 30 days | Functional | Contains activity history, such as the last 10 products viewed by the shopper. Third-party cookie set on .cquotient.com. |
| \_\_cq\_recoUUID | Current session | Functional | Tracks the recommendation request so that a click can be attributed to it. |
| \_\_cq\_banditPrediction | Current session | Functional | Tracks the contextual bandit response so that a click can be attributed to it. |

**Merchant Applications**

The following B2C Commerce merchant applications use cookies that can exist on a user's computer. No shopper data is involved.

- Control Center
- Account Manager
- Log Center
- Business Manager
- Order Management
- B2C Commerce Reports and Dashboards

**Control Center**

   
| Cookie | Lifespan | Cookie Type | Description |
| --- | --- | --- | --- |
| SESSION | Current session | Required | Identifies the current browsing session. |
| XSRF-TOKEN | Current session | Required | Used to validate requests. This protects against cross-site request forgery (CSRF). |

**Account Manager**

   
| Cookie | Lifespan | Cookie Type | Description |
| --- | --- | --- | --- |
| JSESSIONID | Current session | Required | Identifies the current browsing session. |
| dwAccountManager | Current session | Required | Authenticated session ID |
| amlbcookie | Current session | Required | OpenAM-specific load-balancing cookie for Account Manager (not used). |
| NGINX\_SESSION | Current session | Required | Load-balancing cookie for Account Manager |
| XSRF-TOKEN | Current session | Required | CSRF protection token |

**Log Center**

   
| Cookie | Lifespan | Cookie Type | Description |
| --- | --- | --- | --- |
| JSESSIONID | Current session | Required | Identifies the current browsing session. |

**Business Manager**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d249948e1105">Cookie</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d249948e1108">Lifespan</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d249948e1111">Cookie Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d249948e1114">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Cookie" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e1105 ">dwbmsid</td>

          <td data-label="Lifespan" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e1108 ">Current session</td>

          <td data-label="Cookie Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e1111 ">Required</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e1114 ">Identifies the current browsing session when the <strong>Separate Business
              Manager Session Cookie</strong> feature is active.</td>

        </tr>
        <tr class="">
          <td data-label="Cookie" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e1105 ">_ga</td>

          <td data-label="Lifespan" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e1108 ">720 days</td>

          <td data-label="Cookie Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e1111 ">Required</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e1114 ">
            <p>Identifies the official Google Analytics cookie. As per Google
              documentation, this cookie distinguishes users. B2C Commerce sends the
              following data as part of this cookie: </p>
            <ul>
              <li>user ID</li>

              <li>page information</li>

              <li>customer (merchant), such as Tory Burch</li>

              <li> site</li>

              <li>PSD, such as production, staging, development</li>

              <li>page, such as page module</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Cookie" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e1105 ">_gat</td>

          <td data-label="Lifespan" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e1108 ">1 minute</td>

          <td data-label="Cookie Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e1111 ">Required</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e1114 ">Identifies the official Google Analytics cookie. Per Google documentation,
            this cookie throttles the request rate. This is a temporary cookie with a life
            span of 1 minute and doesn't include any personal identifiable information.
          </td>

        </tr>
        <tr class="">
          <td data-label="Cookie" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e1105 ">pendo_identity</td>

          <td data-label="Lifespan" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e1108 ">94 days</td>

          <td data-label="Cookie Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e1111 ">Required</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e1114 ">Identifies the Pendo cookie that processes the Salesforce B2C Commerce
            data.</td>

        </tr>
        <tr class="">
          <td data-label="Cookie" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e1105 ">pendo.sess.jwt</td>

          <td data-label="Lifespan" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e1108 ">36 hours</td>

          <td data-label="Cookie Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e1111 ">Required</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d249948e1114 ">Identifies the Pendo cookie that processes the Salesforce B2C Commerce
            data.</td>

        </tr>
      </tbody>
    </table>

**Order Management**

   
| Cookie | Lifespan | Cookie Type | Description |
| --- | --- | --- | --- |
| .BF397AUTH | Current session | Required | Stores authentication token. |
| ASP.NET\_SessionId | 15 minutes when true; 30 minutes when false | Required | Identifies the authenticated session ID. |
| AWSELB | Current session | Required | (For AWS users) Identifies the load-balancer session. |
| RETAILCENTER | Permanent | Required | Identifies the store when a user selects the store in Retail Center. The value is specific to the computer. |
| AWSELBCORS | Current session | Required | (For AWS users) Uses session for session stickness. |
| MscState | Current session | Required | Identifies the session cookie for the sdk and website. The cookie saves the cart data in Customer Service Center, the identity of how users are logged in, and the cultural locale information for the logged in user. |
| \_\_dwocXtkn | Current session | Required | AntiCSRF validation token |
| CSC.minstate | Current session | Required | Identifies the Customer Service Center's session state. |

**B2C Commerce Reports and Dashboards**

   
| Cookie | Lifespan | Cookie Type | Description |
| --- | --- | --- | --- |
| connect.sid | 1 hour | Required | Identifies the current browsing session. |
| XSRF-TOKEN | 1 year | Required | Validates requests. Protects against CSRF. |
| \_pendo\_accountid\* | Varies | Functional | Processes data for Pendo analytics. Also used by Einstein and Business Manager. |
| \_pendo\_meta\* | Varies | Functional | Processes data for Pendo analytics. Also used by Einstein and Business Manager. |
| \_pendo\_visitorid\* | Varies | Functional | Processes data for Pendo analytics. Also used by Einstein and Business Manager. |