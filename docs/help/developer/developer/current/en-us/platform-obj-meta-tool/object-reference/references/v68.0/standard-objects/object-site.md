---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 501999bcfba821ac966c4c9e1a3ff064b71ecdb9d8afc7a8562f1cea711f8cbc
title: Site
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-site.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-site.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d93d928dcc3d6b4718a234a48ce18dd7a2cb654ab05d4410434a81dbdc930954
products:
  - Salesforce Platform
---
# Site

Represents a public website that is integrated with an org.

﻿To access this object, Digital Experiences, Salesforce Sites, or Site.com must be enabled.

## Version

Introduced in API version 16.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- - Customer Portal users can’t access this object.
- To view this object, you must have the View Setup and Configuration permission.

## Fields

### AdminId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The site administrator designated as the contact for the site. This user receives site-related communications from site visitors and from Salesforce.

This is a relationship field.
- **Relationship name:** Admin
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### AnalyticsTrackingCode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 17.0
- **Description:** The tracking code associated with your site. This code can be used by services like Google Analytics to track page request data for your site.

### ArchiveStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 52.0
- **Description:** The archived status of a site.
- **Possible values:**
  - **NotArchived** — NotArchived
  - **TemporaritlyArchived** — TemporaritlyArchived

### ArchivedById

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 52.0
- **Description:** The user that archived the site.
- **Relationship name:** ArchivedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ArchivedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 52.0
- **Description:** Date and time when the site was archived.

### ClickjackProtectionLevel

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 30.0
- **Description:** Sets the clickjack protection level. The options are:

This field is available in API version 30.0 and later.
- **Possible values:**
  - **AllowAllFraming** — AllowAllFraming — Allow framing by any page (no protection)
  - **SameOriginOnly** — SameOriginOnly — Allow framing by the same origin only (recommended)
  - **NoFraming** — NoFraming — Don’t allow framing by any page (most protection)

### DailyBandwidthLimit

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The rolling 24-hour daily bandwidth limit for the sites in your organization.

### DailyBandwidthUsed

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The current rolling 24-hour daily bandwidth usage for the sites in your organization.

### DailyRequestTimeLimit

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The rolling 24-hour daily service request time limit for the sites in your organization. Service request time is calculated as the total server time in minutes required to generate pages for the site.

### DailyRequestTimeUsed

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The current rolling 24-hour daily service request time for the sites in your organization.

### Description

- **Type:** textarea
- **Properties:** Filter, Nillable, Sort
- **Description:** An optional description of the site.

### GuestRecordDefaultOwnerId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 48.0
- **Description:** A user in the Salesforce org that is the default owner of records created by unauthenticated (guest) users.

This is a relationship field.
- **Relationship name:** GuestRecordDefaultOwner
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### GuestUserId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 30.0
- **Description:** The site or Experience Cloud sites specific user that anonymous, unauthenticated users run as when interacting with the site.

This is a relationship field.
- **Relationship name:** GuestUser
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The name of the site as it appears in the user interface.

### MonthlyPageViewsEntitlement

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of page views allowed for the current calendar month for the sites in your organization.

### Name

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The name used when referencing the site in the API.

### OptionsAllowGuestPaymentsApi

- **Type:** boolean
- **Properties:** Filter
- **Introduced:** API version 49.0
- **Description:** Indicates whether unauthenticated guest users can access the Payments API (`true`) or not (`false`). The default is `false`.

### OptionsAllowGuestSupportApi

- **Type:** boolean
- **Properties:** Filter
- **Description:** The option to enable unauthenticated users to access the Support API.

### OptionsAllowHomePage

- **Type:** boolean
- **Properties:** Filter
- **Description:** The option to enable the standard page associated with the Home tab (`/home/home.jsp`).

### OptionsAllowInvitationsAPI

- **Type:** boolean

### OptionsAllowStandardAnswersPages

- **Type:** boolean
- **Properties:** Filter
- **Description:** The option to enable standard pages associated with an answers Experience Cloud site. If you want to use default Answers pages (such as AnswersHome), enable these pages.

### OptionsAllowStandardIdeasPages

- **Type:** boolean
- **Properties:** Filter
- **Description:** The option to enable standard pages associated with an Ideas Experience Cloud site. If you want to use default Ideas pages (such as IdeasHome), enable these pages.

### OptionsAllowStandardLookups

- **Type:** boolean
- **Properties:** Filter
- **Description:** The option to enable the standard lookup pages. These are the windows associated with lookup fields on Visualforce pages.

### OptionsAllowStandardPortalPages

- **Type:** boolean
- **Properties:** Filter
- **Description:** The option to enable authenticated users to access the standard Salesforce pages.

### OptionsAllowStandardSearch

- **Type:** boolean
- **Properties:** Filter
- **Description:** The option to enable the standard search pages. To allow public users to perform standard searches, enable these pages.

### OptionsBTDisabled

- **Type:** boolean

### OptionsBrowserXssProtection

- **Type:** boolean
- **Properties:** Filter
- **Description:** The option to enable the browser's cross-site scripting protection.

### OptionsCachePublicVfPagesInProxies

- **Type:** boolean
- **Properties:** Filter
- **Introduced:** API version 52.0
- **Description:** Indicates whether proxy servers cache this site’s publicly available pages only for unauthenticated guest users (`true`) or not (`false`). When this field is `false`, this site’s cache-enabled Visualforce pages are cached in the web browser for both authenticated and unauthenticated users. The default is `true`. See [Configure Site Caching](https://help.salesforce.com/articleView?id=platform.sites_caching.htm&type=5) in Salesforce Help for more information.

### OptionsContentSniffingProtection

- **Type:** boolean
- **Properties:** Filter
- **Description:** The option to enable content-sniffing protection.

### OptionsCookieConsent

- **Type:** boolean
- **Properties:** Filter
- **Introduced:** API version 52.0
- **Description:** Indicates whether only required Salesforce-supplied cookies are allowed within the site (`true`) or all cookies types are allowed: required, functional, and advertising (`false`). The default is `false`.

### OptionsCspUpgradeInsecureRequests

- **Type:** boolean
- **Properties:** Filter
- **Description:** This field is removed in API version 52.0 and later. In API version 51.0 and earlier, the value in the field is ignored.

### OptionsEnableAuraRequests

- **Type:** boolean

### OptionsEnableAuraRequestsMigrated

- **Type:** boolean

### OptionsEnableFeeds

- **Type:** boolean
- **Properties:** Filter
- **Description:** The option that displays the Syndication Feeds related list, where you can create and manage syndication feeds for users on your public sites. This field is visible only if you have the feature enabled for your organization.

### OptionsHasStoredPathPrefix

- **Type:** boolean
- **Properties:** Filter
- **Introduced:** API version 50.0
- **Description:** Indicates whether this Experience Cloud site has a customized urlPathPrefix (`true`) or instead uses the Experience Cloud site's `UrlPathPrefix` plus `/s` (`false`). The default is `false`. In other sites, this field has no effect.

### OptionsIsSiteConsentBannerIntegrationEnabled

- **Type:** boolean

### OptionsIsSiteConsentBannerIntegrationMigrated

- **Type:** boolean

### OptionsIsSiteDataCloudIntegrationEnabled

- **Type:** boolean

### OptionsIsSiteDataCloudIntegrationMigrated

- **Type:** boolean

### OptionsIsSiteGAIntegrationEnabled

- **Type:** boolean

### OptionsIsSiteGAIntegrationMigrated

- **Type:** boolean

### OptionsIsSiteGAIntegrationMigratedV2

- **Type:** boolean

### OptionsIsSiteGRecaptchaIntegrationEnabled

- **Type:** boolean

### OptionsIsSlashSRemovedSite

- **Type:** boolean

### OptionsPageLimitExceeded

- **Type:** boolean

### OptionsPublishFailed

- **Type:** boolean

### OptionsPublishing

- **Type:** boolean

### OptionsRedirectToCustomDomain

- **Type:** boolean
- **Properties:** Filter
- **Introduced:** API version 52.0
- **Description:** Indicates whether requests to this site’s system-managed URLs are redirected to the HTTPS custom domain serving this site (`true`) or not (`false`). System-managed site URLs end in `*.my.salesforce-sites.com` or `*.my.site.com`. In Experience Cloud sites, the default is `false`. In Salesforce Sites, the default is `true`.

If multiple custom domains serve this site and this field is set to true, requests are routed to the site’s primary custom URL only if it’s an HTTPS custom domain. Otherwise, requests are redirected to the first HTTPS custom domain associated with this site, in alphanumeric order. If no HTTPS custom domain serves this site, this option has no effect.

### OptionsReferrerPolicyOriginWhenCrossOrigin

- **Type:** boolean
- **Properties:** Filter
- **Description:** The option to enable referrer policy (origin-when-cross-origin).

### OptionsRequireHttps

- **Type:** boolean
- **Properties:** Filter
- **Description:** This field is removed in API version 52.0 and later. In API version 51.0 and earlier, the value in the field is ignored.

### OptionsRtlEnabled

- **Type:** boolean

### OptionsUseGuestUserLanguage

- **Type:** boolean

### OriginalOrganizationId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** OriginalOrganization
- **Relationship type:** relationship
- **Refers to:** [Organization](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-organization.html)

### SiteType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 21.0
- **Description:** Identifies whether the site is a Visualforce (Salesforce Sites) or a Site.com site. `SiteType` is available in API version 21.0 and later. In API version 26.0 and later, if Experience Cloud sites are enabled for your Salesforce org, the site could also be a Network Visualforce or Network Site.com site.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The status for the site. For example, `Active` or `In Maintenance`.

### Subdomain

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** If you enabled Salesforce Sites or Digital Experiences before you enabled enhanced domains on your My Domain, this field returns this site’s previous subdomain. For example, if your domain was `mycompany.force.com`, then `mycompany` is the subdomain.

If you enabled Salesforce Sites or Digital Experiences after you enabled enhanced domains, this field returns a null value.

### TopLevelDomain

- **Type:** url
- **Properties:** Filter, Group, Nillable, Sort

### UrlPathPrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique Salesforce URL that the public uses to access this site.

## Usage

Use this read-only object to query or retrieve information on your site.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SiteFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [SiteHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sitehistory.md)

