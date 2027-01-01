---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca59a465b2b76563a4bd326fd7a9611f656732cb12b3f2ab6209d9d19984185d
title: Configure Storefront URL Preferences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configuring_storefront_url_preferences.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_storefront_url_preferences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23a8b8b70282f4ed2dfbf5c421f854104e4de4308acb7c5782a87ab3d33815e0
description: Enable your SEO URL rules for a B2C Commerce site.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure Storefront URL Preferences

Enable your SEO URL rules for a B2C Commerce site.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Site Preferences** | **Storefront URL Preferences**.
2. Select **Enable Storefront URLs**.
3. Select **Copy Source URL Parameters**.
    
    This setting applies to URL redirect objects with the Copy Source URL Parameter value `Default`.
4. Select **Enforce HTTPS**.
    
    This setting makes B2C Commerce generate URLs by using HTTPS only and redirect incoming HTTP requests to HTTPS. If you turn on the Enforce HTTPS global preference, you can't modify this setting for a site.
5. Click **Apply**.

After you’ve configured and tested your storefront URLs, check whether you want to change the following:

Code

If you use standard SEO, no code changes are necessary to use this feature. If you have custom code or other integrations for SEO, you can alter your custom code to work with the feature.

Canonical links

B2C Commerce best practice is to create canonical links for categories using the `URLUtils` method. If you used the `URLUtils` method, no changes to code are necessary. However, if you have hard-coded canonical links in your templates, update them to use your new URLs.

Content links

To make sure that links don't require updates for the new URLs, check links in your content assets. If you use the content link functions, no updates are needed. However, if you included hard-coded links in your content assets, update these links.

URL redirects

Check your URL redirects to make sure they don't require adjustment for your new URLs. If the redirects are outdated or conflict with your new URLs, update them.

Static mappings and mapping rules

To make sure that your redirects don't require adjustment for your new URLs, check your URL mappings.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note If your old URLs now match the new storefront URLs, a redirect is no longer necessary.

Product ID search

Make sure that the product ID search works as you expect if customers enter the product ID as it appears in the URL.

Sitemap

Create a sitemap that includes the SEO URLs.

To view SEO URLs:

In Business Manager

After you configure SEO URLs, validate the URL Rule. B2C Commerce then runs a job in the background to generate the URLs. See potential URL conflicts on the **URL Rules** page **General** tab.

In the browser

After B2C Commerce generates the URLs, you can view them in your browser. In your storefront, hover over a category link to see the URL in the status bar. If you click the link, you can see the URL at the top of the browser.

#### See Also

- [Configuring Storefront Sites for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_storefront_sites.htm&release=264.0.0&type=5 "New sites require some level of access control. Many sites use a single shared password for all users. Using a Business Manager login with the functional permission provides higher security and better access control, especially when passwords change frequently or employees leave a company.")
- [Enforce HTTPS Globally for B2C](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_enforce_https_global_preference.htm&release=264.0.0&type=5 "Enforce the use of HTTPS for all sites in a B2C Commerce instance. When you turn on this setting, B2C Commerce generates URLs by using the HTTPS protocol, and incoming page requests that use HTTP redirect to HTTPS. The session bridge in the Open Commerce API (OCAPI) doesn't accept HTTP requests.")