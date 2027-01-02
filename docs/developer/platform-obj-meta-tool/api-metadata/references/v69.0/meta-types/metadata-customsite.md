---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7a29dccb3f6d33e0e29fc6ebb6e1efad5e9ae80dfe980010cd6248280b05150
title: CustomSite
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-customsite.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customsite.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3472ce4b2d6bf459fd50dd76fbef2c2a09b5607d52a4898763992bfcacf3dad
products:
  - Salesforce Platform
---

# CustomSite

Represents a Salesforce site. Create public websites and applications that are directly integrated with your Salesforce organization, but don't require users to log in with a username and password.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

This Metadata API Type applies only to Salesforce sites and [Visualforce sites](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&type=5). For Digital Experiences, also known as Experience Cloud sites, see [Network](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-network.md).

For more information, see [Salesforce Sites](https://help.salesforce.com/s/articleView?id=platform.sites_overview.htm&type=5) in Salesforce Help. 

**note:** CustomSite doesn’t currently support syndication feeds.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Lightning Platform CustomSite components are stored in the `sites` directory of the corresponding package directory. The file name matches the site name, and the extension is `.site`.

## Version

Lightning Platform CustomSite components are available in API version 14.0 and later.

## Fields

### active

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Determines whether the site is active.

### allowHomePage

- **Type:** boolean
- **Required:** Yes
- **Introduced:** API version 15.0
- **Description:** Required. Determines whether the standard home page is visible to public users.

### allowStandardAnswersPages

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 19.0
- **Description:** Determines whether the standard answer pages are visible to public users.

### allowStandardIdeasPages

- **Type:** boolean
- **Required:** Yes
- **Introduced:** API version 15.0
- **Description:** Required. Determines whether the standard Ideas pages are visible to public users.

### allowStandardLookups

- **Type:** boolean
- **Required:** Yes
- **Introduced:** API version 15.0
- **Description:** Required. Determines whether the standard lookup pages are visible to public users.

### allowStandardPortalPages

- **Type:** boolean
- **Required:** Yes
- **Introduced:** API version 39.0
- **Description:** Required. When enabled, authenticated users in this site can access standard Salesforce pages as allowed by their access controls. When disabled, authenticated users in this site can't access standard Salesforce pages, even if their access controls allow it. If your site serves only Visualforce pages, disabling this setting helps add a layer of access protection to your site.

### allowStandardSearch

- **Type:** boolean
- **Required:** Yes
- **Introduced:** API version 15.0
- **Description:** Required. Determines whether the standard search pages are visible to public users.

### analyticsTrackingCode

- **Type:** string
- **Required:** No
- **Introduced:** API version 17.0
- **Description:** The tracking code associated with your site. Services such as Google Analytics can use this code to track page request data for your site.

### authorizationRequiredPage

- **Type:** string
- **Required:** No
- **Description:** The name of the Visualforce page to display when the guest user tries to access a page for which they aren’t authorized.

### bandwidthExceededPage

- **Type:** string
- **Required:** No
- **Description:** The name of the Visualforce page to display when the site has exceeded its bandwidth quota.

### browserXssProtection

- **Type:** boolean
- **Required:** Yes
- **Introduced:** API version 41.0
- **Description:** Required. Determines whether protection against reflected cross-site scripting attacks is enabled. If a reflected cross-site scripting attack is detected, the browser shows a blank page with no content.

### cachePublicVisualforcePagesInProxyServers

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 52.0
- **Description:** Indicates whether proxy servers cache this site’s publicly available pages only for unauthenticated guest users (`true`) or not (`false`). When this field is `false`, this site’s cache-enabled Visualforce pages are cached in the web browser for both authenticated and unauthenticated users. The default is `true`. See [Configure Site Caching](https://help.salesforce.com/articleView?id=platform.sites_caching.htm&type=5) in Salesforce Help for more information.

### changePasswordPage

- **Type:** string
- **Required:** No
- **Description:** The name of the Visualforce page to display when the portal user attempts to change their password for either the portal or for Chatter Answers, when enabled.

### chatterAnswersForgotPasswordConfirmPage

- **Type:** string
- **Required:** No
- **Introduced:** API version 27.0
- **Description:** The name of the Visualforce page that informs the user that an email has been sent to them with a temporary password. This field is available if Chatter Answers is enabled for your organization.

### chatterAnswersForgotPasswordPage

- **Type:** string
- **Required:** No
- **Introduced:** API version 27.0
- **Description:** The name of the Visualforce page to display when a user clicks the link to retrieve a forgotten password. This field is available if Chatter Answers is enabled for your organization.

### chatterAnswersHelpPage

- **Type:** string
- **Required:** No
- **Introduced:** API version 27.0
- **Description:** The name of the Visualforce page to display when the user clicks the help link. This field is available if Chatter Answers is enabled for your organization.

### chatterAnswersLoginPage

- **Type:** string
- **Required:** No
- **Introduced:** API version 27.0
- **Description:** The name of the Visualforce page to display where users can log in to the portal. This field is available if Chatter Answers is enabled for your organization.

### chatterAnswersRegistrationPage

- **Type:** string
- **Required:** No
- **Introduced:** API version 27.0
- **Description:** The name of the Visualforce page to display where users can register themselves and access the portal.

### clickjackProtectionLevel

- **Type:** SiteClickjackProtectionLevel (enumeration of type string)
- **Required:** No
- **Introduced:** API version 30.0
- **Description:** Sets the clickjack protection level. The options are:
- **Possible values:**
  - **AllowAllFraming** — Allow framing by any page (no protection)
  - **External** — Allow framing of site or Experience Cloud site pages on external domains (good protection)
  - **SameOriginOnly** — Allow framing by the same origin only (recommended)
  - **NoFraming** — Don’t allow framing by any page (most protection)

### contentSniffingProtection

- **Type:** boolean
- **Required:** Yes
- **Introduced:** API version 41.0
- **Description:** Required. Determines whether the browser is prevented from inferring the MIME type from the document content. If enabled, it also prevents the browser from executing some malicious files (JavaScript, Stylesheet) as dynamic content.

### cspUpgradeInsecureRequests

- **Type:** boolean
- **Required:** No
- **Version:** This field is removed in API version 52.0 and later.
- **Description:** In API version 51.0 and earlier, the value in the field is ignored.

### customWebAddresses

- **Type:** [SiteWebAddress[]](#sitewebaddress-type)
- **Required:** No
- **Introduced:** API version 21.0
- **Description:** The root custom URLs associated with the site. Saving or deploying a CustomSite replaces all root custom URLs in the site with the root custom URLs in this list. Custom URLs that use a non-root path prefix aren’t included in this list and aren’t affected when saving or deploying a CustomSite.

### description

- **Type:** string
- **Required:** No
- **Description:** The site description.

### enableAuraRequests

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 46.0
- **Description:** Determines whether guest users can view features available only in Lightning (`true`). If set to `false`, Lightning features don’t load.

### favoriteIcon

- **Type:** string
- **Required:** No
- **Description:** The name of the static resource, without the extension, for the icon that appears in next to the site’s name in browser tabs, bookmarks, and search results.

To update a site’s favorite icon, create a 16px by 16px ICO file. Then store that images a static resource at the base path for the site. For example, if the icon file name is favico.ico, `https://myDomainName.my.site.com/store/favicon.ico` is the required path for a site with the URL `https://myDomainName.my.site.com/store`. To use that icon, set `favoriteIcon` to `favicon`.

If the specified the ICO file doesn’t exist in the required location, a 404 error is returned. Otherwise, if the file isn’t present, no favorite icon is used.

### fileNotFoundPage

- **Type:** string
- **Required:** No
- **Description:** The name of the Visualforce page to display when the guest user tries to access a non-existent page.

### forgotPasswordPage

- **Type:** string
- **Required:** No
- **Description:** The name of the Visualforce page to display when a user clicks the Forgot Password link on the site’s login page. This field is only applicable for Experience Cloud sites.

### genericErrorPage

- **Type:** string
- **Required:** No
- **Description:** The name of the Visualforce page to display for errors not otherwise specified.

### guestProfile

- **Type:** string
- **Required:** No
- **Description:** Read only. The name of the profile associated with the guest user.

### inactiveIndexPage

- **Type:** string
- **Required:** No
- **Description:** The name of the Visualforce page set as the inactive site home page.

### indexPage

- **Type:** string
- **Required:** Yes

### inMaintenancePage

- **Type:** string
- **Required:** No
- **Description:** The name of the Visualforce page to display when the site is down for maintenance.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the site label in the Salesforce user interface.

### myProfilePage

- **Type:** string
- **Required:** No
- **Introduced:** API version 20.0
- **Description:** The name of the Visualforce page to display as the site user’s profile page, where users can update their contact information.

### portal

- **Type:** string
- **Required:** No
- **Description:** The name of the portal associated with this site for login access.

### redirectToCustomDomain

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 52.0
- **Description:** Indicates whether requests for this site’s system-managed URLs are redirected to the HTTPS custom domain serving this site (`true`) or not (`false`). System-managed site URLs end in `*.my.salesforce-sites.com` or `*.my.site.com`. In Experience Cloud sites, the default is `false`. In Salesforce Sites, the default is `true`.

If multiple custom domains serve this site and this field is set to `true`, requests are routed to the site’s primary custom URL only if it’s an HTTPS custom domain. Otherwise, requests are redirected to the first HTTPS custom domain associated with this site, in alphanumeric order. If no HTTPS custom domain serves this site, this option has no effect.

### referrerPolicyOriginWhenCrossOrigin

- **Type:** boolean
- **Required:** Yes
- **Introduced:** API version 41.0
- **Description:** Required. Determines whether the referrer header shows only Salesforce.com rather than the entire URL when loading a page. This feature eliminates the potential for a referrer header to reveal sensitive information that could be present in a full URL, such as an org ID.

### requireHttps

- **Type:** boolean
- **Required:** No
- **Version:** This field is removed in API version 52.0 and later.
- **Description:** In API version 51.0 and earlier, the value in the field is ignored.

### requireInsecurePortalAccess

- **Type:** boolean
- **Required:** No
- **Version:** Removed in API version 50.0 and later.
- **Description:** Determines whether to override your organization's security settings and exclusively use HTTP when logging in to the associated portal from your site.

### robotsTxtPage

- **Type:** string
- **Required:** No
- **Description:** The name of the Visualforce page to display for the `robots.txt` file used by web crawlers.

### selfRegPage

- **Type:** string
- **Required:** No
- **Description:** Visualforce page used for self-registration.

### serverIsDown

- **Type:** string
- **Required:** No
- **Introduced:** API version 17.0
- **Description:** The name of the static resource to be displayed from the cache server when Salesforce servers are down. The static resource must be a public zip file 1 MB or smaller and must contain a page named `maintenance.html` at the root level of the zip file. Other resources in the zip file, such as images or CSS files, can follow any directory structure.

### siteAdmin

- **Type:** string
- **Required:** No
- **Description:** The username of the site administrator.

### siteGuestRecordDefaultOwner

- **Type:** string
- **Required:** No
- **Introduced:** API version 51.0
- **Description:** The username of the user who owns all new records that unauthenticated guest users create.

### siteIframeWhiteListUrls

- **Type:** [SiteIframeWhiteListUrl[]](#siteiframewhitelisturl-type)
- **Required:** No
- **Description:** The list of external domains that you allow to frame your Salesforce site. This field is available in API 49.0 and later.

### siteRedirectMappings

- **Type:** [SiteRedirectMapping[]](#siteredirectmapping-type)
- **Required:** No
- **Introduced:** API version 20.0
- **Description:** An array of all URL redirect rules set for your site.

### siteTemplate

- **Type:** string
- **Required:** No
- **Description:** The name of the Visualforce page to be used as the site template.

### siteType

- **Type:** SiteType (enumeration of type string)
- **Required:** Yes
- **Introduced:** API version 27.0
- **Description:** Required. Identifies whether the site is a Visualforce (Salesforce Sites), Site.com site, or ChatterNetwork (Salesforce Sites).

### subdomain

- **Type:** string
- **Required:** No
- **Description:** Read only. The previous custom subdomain prefix for the site. For example, if your site URL is `mycompany.force.com/partners`, `mycompany` is the `subdomain`.

This field is applicable and required only when the `myDomainSuffix` MyDomainSettings field is set to `MySalesforceLimited`, `CloudforceLimited`, or `DatabaseLimited`.

If you enabled Salesforce Sites or Digital Experiences when the `myDomainSuffix` MyDomainSettings field was set to one of those values, this field returns this site’s previous subdomain. Otherwise, this field returns a null value.

### urlPathPrefix

- **Type:** string
- **Required:** No
- **Description:** The first part of the path on the site's URL that distinguishes this site from other sites. For example, if your site URL is `MyDomainName.my.salesforce-sites.com/partners`, `partners` is the `urlPathPrefix`.

## SiteIframeWhiteListUrl Type

Represents the external domains that you allow to frame your site or experience pages.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. Because changing terms in our code can break current implementations, we maintained this metadata type’s name.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. Because changing terms in our code can break current implementations, we maintained this metadata type’s name.

### Fields

#### url

- **Type:** string
- **Required:** Yes
- **Description:** Required. The trusted domain that you allow to frame your site or Experience Cloud site pages. Accepts these formats: `example`, `example.com`, `*example.com`, and `https://example.com`.

## SiteRedirectMapping Type

SiteRedirectMapping represents a URL redirect rule on your Salesforce site.” in Salesforce Help.

### Fields

#### action

- **Type:** SiteRedirect (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of the redirect. Available string values are:
- **Possible values:**
  - **Permanent**
  - **Temporary**

#### isActive

- **Type:** boolean
- **Required:** No
- **Description:** The status of the redirect: active or inactive.

#### isDynamic

- **Type:** boolean
- **Required:** No

#### source

- **Type:** string
- **Required:** Yes
- **Description:** Required. The URL that you want to redirect. It must be a relative URL, but can have any valid extension type, such as `.html` or `.php`.

#### target

- **Type:** string
- **Required:** Yes
- **Description:** Required. The new URL you want users to visit. It can be a relative URL or a fully-qualified URL with an `http://` or `https://` prefix.

## SiteWebAddress Type

Represents the web address of a Salesforce site.

### Fields

#### certificate

- **Type:** string
- **Required:** No
- **Description:** Identifies the certificate associated with the custom domain. If the custom domain is set up for Salesforce to serve HTTPS, this field indicates which certificate to use.

#### domainName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The domain of the website, in the form of `www.acme.com`.

#### primary

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether this is the primary domain (`true`). If `false`, this is not the primary domain.

## Declarative Metadata Sample Definition

Here is a sample XML definition of a site.

```
<?xml version="1.0" encoding="UTF-8"?>
<CustomSite xmlns="http://soap.sforce.com/2006/04/metadata">
    <active>true</active>
    <allowHomePage>true</allowHomePage>
    <allowStandardAnswersPages>true</allowStandardAnswersPages>
    <allowStandardIdeasPages>true</allowStandardIdeasPages>
    <allowStandardLookups>true</allowStandardLookups>
    <allowStandardPortalPages>true</allowStandardPortalPages>
    <allowStandardSearch>true</allowStandardSearch>
    <analyticsTrackingCode>UA-000000-2</analyticsTrackingCode>
    <authorizationRequiredPage>Unauthorized</authorizationRequiredPage>
    <bandwidthExceededPage>BandwidthExceeded</bandwidthExceededPage>
    <browserXssProtection>true</browserXssProtection>
    <cachePublicVisualforcePagesInProxyServers>false</cachePublicVisualforcePagesInProxyServers>
    <changePasswordPage>ChangePassword</changePasswordPage>
    <chatterAnswersForgotPasswordConfirmPage>ChatterAnswersForgotPasswordConfirm</chatterAnswersForgotPasswordConfirmPage>
    <chatterAnswersForgotPasswordPage>ChatterAnswersForgotPassword</chatterAnswersForgotPasswordPage>
    <chatterAnswersHelpPage>ChatterAnswersHelp</chatterAnswersHelpPage>
    <chatterAnswersLoginPage>ChatterAnswersLogin</chatterAnswersLoginPage>
    <chatterAnswersRegistrationPage>ChatterAnswersRegistration</chatterAnswersRegistrationPage>
    <clickjackProtectionLevel>SameOriginOnly</clickjackProtectionLevel>
    <contentSniffingProtection>true</contentSniffingProtection>
    <customWebAddresses>
      <domainName>www.testing123.com</domainName>
      <primary>true</primary>
    </customWebAddresses>
    <description>Partners portal for My Company</description>
    <enableAuraRequests>true</enableAuraRequests>
    <favoriteIcon>favicon</favoriteIcon>
    <fileNotFoundPage>FileNotFound</fileNotFoundPage>
    <forgotPasswordPage>ForgotPassword</forgotPasswordPage>
    <genericErrorPage>Exception</genericErrorPage>
    <guestProfile>Guest</guestProfile>
    <inMaintenancePage>InMaintenance</inMaintenancePage>
    <inactiveIndexPage>Inactive</inactiveIndexPage>
    <indexPage>UnderConstruction</indexPage>
    <masterLabel>customSite</masterLabel>
    <myProfilePage>UserProfile</myProfilePage>
    <portal>Customer Portal</portal>
    <redirectToCustomDomain>true</redirectToCustomDomain>
    <referrerPolicyOriginWhenCrossOrigin>true</referrerPolicyOriginWhenCrossOrigin>
    <robotsTxtPage>RobotsTxt</robotsTxtPage>
    <selfRegPage>SelfReg</selfRegPage>
    <serverIsDown>MyServerDownResource</serverIsDown>
    <siteAdmin>admin@myco.org</siteAdmin>
    <siteGuestRecordDefaultOwner>admin@myco.org</siteGuestRecordDefaultOwner>
    <siteIframeWhiteListUrl>
      <url>example.com</url>
    </siteIframeWhiteListUrl>
    <siteTemplate>SiteTemplate</siteTemplate>
    <siteType>Siteforce</siteType>
    <subdomain>myco</subdomain>
    <urlPathPrefix>partners</urlPathPrefix>
</CustomSite>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

