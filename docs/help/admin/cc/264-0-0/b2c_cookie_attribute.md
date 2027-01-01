---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4960cfa743bee74d8e47ba9637efab5fdc35d528cc13258be2286b8c5f2b5027
title: Support Cookie SameSite Attribute Changes for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_cookie_attribute.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_cookie_attribute.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5346fb60ba1a91db0106b400842a739548a7978f9ae821637329cf8ce76deddc
description: Many browser vendors, for example Google Chrome, set their default cookie attribute SameSite=Lax. Previously, the SameSite cookie attribute defaulted to SameSite=None. When SameSite equals none, cookies require the Secure attribute indicating that they require an encrypted HTTPS connection.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Support Cookie SameSite Attribute Changes for B2C Commerce

Many browser vendors, for example Google Chrome, set their default cookie attribute SameSite=Lax. Previously, the SameSite cookie attribute defaulted to SameSite=None. When SameSite equals none, cookies require the Secure attribute indicating that they require an encrypted HTTPS connection.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

To make sure your storefront works with this B2C Commerce cookie behavior:

- Turn on the global security preference Enforce HTTPS in Business Manager.
- Determine if your client-side JavaScript code requires adjustments to accommodate the cookie attribute changes.
- Test cross-site scenarios to make sure that third-party integrations work as expected with the cookie attribute changes.

## Turn on Enforce HTTPS

We have implemented changes to make sure that cookies in B2C Commerce behave as expected after new cookie settings activate. Turn on the global security preference Enforce HTTPS so that the server marks cookies with the Secure attribute and sets SameSite=None. If you don’t turn on Enforce HTTPS, the server still sets SameSite=None; Secure on cookies that are marked Secure (for compatible browsers), and other cookies get no SameSite attribute. In that case, the browser uses its own default SameSite setting and can fail to send cookies in cross-site contexts. Depending on the significance of the cookie, not sending it can break critical site functionality.

To turn on the global security preference Enforce HTTPS, in Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration**. Go to **Global Preferences** | **Security**. On the **Access Restriction** tab, select **Enforce HTTPS** and click **Apply**.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_important.png)

Important

Turn on the global security preference Enforce HTTPS. Turning on Enforce HTTPS as a site preference doesn’t turn on the necessary functionality. See [HTTPS for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_enforce_https.htm&release=264.0.0&type=5 "Enforce HTTPS globally or per site to redirect incoming page requests that use HTTP to HTTPS. If you enforce HTTPS globally, you can't configure it at the site level. If you turn off the global preference, the site-specific settings return to their previous values.") for more information about global HTTPS enforcement versus site-wide.

Before you implement the change on a production instance, test turning on Enforce HTTPS on a non-production instance.

## Test Client-Side Code

If you set cookies in B2C Commerce by using custom client-side JavaScript, test to determine if your code requires adjustments to accommodate the cookie attribute changes.

## Test Cross-Site Scenarios

A cross-site scenario is when a user on your B2C Commerce site uses a browser to send or get content to or from a site with a different domain name. Common cross-site scenarios affected by the SameSite cookie attribute occur when:

- Content from a different site appears in an iframe.
- Your site uses a POST request to bring the user to a different site.
- Your browser retrieves content from a different site by using XMLHttpRequests (XHR). The other site relies on cookies to personalize the response.

If you’re testing with Chrome, cookies that are less than 2 minutes old, with no SameSite attribute set, default to SameSite=None for cross-site POST requests. To turn off this feature, run Chrome from the command line with the flag `--enable-features=SameSiteDefaultMethodRigorously`. See [SameSite Updates](https://www.chromium.org/updates/same-site) for more information.

To test with the Firefox browser, in the about:config preferences, set both of these preferences to true:

- `network.cookie.sameSite.laxByDefault`
- `network.cookie.sameSite.noneRequiresSecure`

#### See Also

- [HTTPS for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_enforce_https.htm&release=264.0.0&type=5 "Enforce HTTPS globally or per site to redirect incoming page requests that use HTTP to HTTPS. If you enforce HTTPS globally, you can't configure it at the site level. If you turn off the global preference, the site-specific settings return to their previous values.")
- [Enforce HTTPS Globally for B2C](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_enforce_https_global_preference.htm&release=264.0.0&type=5 "Enforce the use of HTTPS for all sites in a B2C Commerce instance. When you turn on this setting, B2C Commerce generates URLs by using the HTTPS protocol, and incoming page requests that use HTTP redirect to HTTPS. The session bridge in the Open Commerce API (OCAPI) doesn't accept HTTP requests.")