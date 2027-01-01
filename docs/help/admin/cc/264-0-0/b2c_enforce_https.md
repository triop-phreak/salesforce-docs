---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b682d6c59cc2d8e403f63d0bfcca4519384c4d195c1f12a6972f7bbb533f306
title: HTTPS for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_enforce_https.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_enforce_https.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e6d0c5259c424fc73931300fa0d4ffeed79a7011142b2623ae8a99dd6126dae
description: Enforce HTTPS globally or per site to redirect incoming page requests that use HTTP to HTTPS. If you enforce HTTPS globally, you can't configure it at the site level. If you turn off the global preference, the site-specific settings return to their previous values.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# HTTPS for B2C Commerce

Enforce HTTPS globally or per site to redirect incoming page requests that use HTTP to HTTPS. If you enforce HTTPS globally, you can't configure it at the site level. If you turn off the global preference, the site-specific settings return to their previous values.

Enforcing HTTPS globally also turns on some behaviors that don't activate when you enforce HTTPS for a site.

- The server can set the Secure flag for cookies. Some browsers require cookies to be marked with the Secure flag when the SameSite cookie attribute is set to None. The Secure flag signals the browser not to send the cookie over an unencrypted HTTP connection. For details about this behavior, see [Support Cookie SameSite Attribute Changes for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_cookie_attribute.htm&release=264.0.0&type=5 "Many browser vendors, for example Google Chrome, set their default cookie attribute SameSite=Lax. Previously, the SameSite cookie attribute defaulted to SameSite=None. When SameSite equals none, cookies require the Secure attribute indicating that they require an encrypted HTTPS connection.").
- The storefront uses secure session cookies instead of a combination of session cookies and secure tokens to avoid incorrect (false positive) session hijacking detections.
- The session bridge in Open Commerce API doesn't accept HTTP requests.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_important.png)

Important Enforce HTTPS globally so that browsers send cookies with cross-site requests. If you don't enforce HTTPS globally, cross-site scenarios can fail on some modern browsers.

When you enforce HTTPS for a site, either at the [global](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_enforce_https_global_preference.htm&release=264.0.0&type=5 "Enforce the use of HTTPS for all sites in a B2C Commerce instance. When you turn on this setting, B2C Commerce generates URLs by using the HTTPS protocol, and incoming page requests that use HTTP redirect to HTTPS. The session bridge in the Open Commerce API (OCAPI) doesn't accept HTTP requests.") or site level, URL generation for that site always uses HTTPS. Configure site-specific HTTPS enforcement when you [configure storefront URL preferences](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_storefront_url_preferences.htm&release=264.0.0&type=5 "Enable your SEO URL rules for a B2C Commerce site."). Hard-coded and absolute URLs are unaffected. If you turn on the setting for a site where the setting was previously turned off, change any hard-coded or absolute URLs in your HTML appropriately. You don't need to change the `URLUtils` method. `URLUtils.http` generates URLs with the HTTPS protocol.

HTTPS prevents intruders from passively listening to communications between your website and your users. Other reasons to enforce HTTPS include:

- Users expect a private and secure online experience when they visit your site.
- Some updates, such as HTTP/2, work only over HTTPS in browsers.
- Google uses HTTPS as a lightweight ranking signal.
- Browsers don't send referrer data from HTTPS pages to HTTP pages, so a site on HTTP loses referral data from visitors who arrive from HTTPS sites.

## Online Impact

After you enforce HTTPS on your B2C Commerce storefront, you can initially experience a drop in organic search traffic. According to Google, fluctuations in organic search traffic can occur with any significant site change. According to Google, permanent (301) redirects from HTTP to HTTPS don't lose page ranking.

Search keywords in Google Analytics don't change with HTTPS. You can still see the search queries in the Google Search Console.

To view how many HTTPS pages Google indexed, you can verify HTTP and HTTPS separately in the Google Search Console, or add a Domain property, which covers both protocols. You can also use the Page indexing report for a broad look or check the sitemaps indexed counts for sitemap URLs.

How soon the Google index changes from HTTP to HTTPS depends on your site's size and crawling speed. Moving from HTTP to HTTPS URLs in the Google search index takes place on a per-URL basis. Google doesn't provide fixed-crawl frequency data.

## robots.txt File

HTTPS sites use a robots.txt file, so when you turn on Enforce HTTPS for your B2C Commerce site, confirm these items.

- The robots.txt is reachable or serves a 404 result code.
- The robots.txt file doesn't block HTTPS URLs.
- The robots.txt file contains no references to XML sitemaps that use absolute URLs with HTTP.

#### See Also

- [Enforce HTTPS Globally for B2C](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_enforce_https_global_preference.htm&release=264.0.0&type=5 "Enforce the use of HTTPS for all sites in a B2C Commerce instance. When you turn on this setting, B2C Commerce generates URLs by using the HTTPS protocol, and incoming page requests that use HTTP redirect to HTTPS. The session bridge in the Open Commerce API (OCAPI) doesn't accept HTTP requests.")