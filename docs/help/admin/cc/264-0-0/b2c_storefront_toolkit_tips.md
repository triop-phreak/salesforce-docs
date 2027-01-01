---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0029ba64dc1fe818cbaccca5bcbbecd1ea1d9ee2827c1b3017087d1fae05fd75
title: Storefront Toolkit Tips and Limitations in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_storefront_toolkit_tips.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_storefront_toolkit_tips.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af247765e480d5ee48b40a4cbfa0c3bca39725113d508c99c49852d806a91262
description: Set up your B2C Commerce site so the Storefront Toolkit can run, and review these limits.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Storefront Toolkit Tips and Limitations in B2C Commerce

Set up your B2C Commerce site so the Storefront Toolkit can run, and review these limits.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

- The search information tool works only for product search. It doesn't analyze content search results.
- The Storefront Toolkit can fail if the page uses HTTP. Use HTTPS instead. To require HTTPS, enable the global security preference Enforce HTTPS. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Global Preferences** | **Security**. On the Access Restrictions tab, select **Enforce HTTPS** and click **Apply**. See [Enforce HTTPS](https://help.salesforce.com/s/articleView?id=cc.b2c_enforce_https.htm&release=264.0.0&type=5 "Enforce HTTPS globally or per site to redirect incoming page requests that use HTTP to HTTPS. If you enforce HTTPS globally, you can't configure it at the site level. If you turn off the global preference, the site-specific settings return to their previous values.").
- Make sure that you’ve correctly configured the HTTPS host and that the hostname aliases point to the correct instance using DNS. See [Hostname Aliases for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_hostname_aliases.htm&release=264.0.0&type=5 "A hostname alias defines alternative names for an existing website URL. You must set up and register the DNS and domain names to use hostnames aliases in a B2C store. A hostname alias can map a human-readable hostname onto a more technical hostname. A hostname alias can also redirect one external, human-readable domain to another, such as www.mystore.com to www.yourstore.com.").
- Page Designer pages aren’t connected to the Content preview on either the old or new Storefront Toolkit.
- Make sure that all of your certificates are valid. If you have an invalid certificate, first open the storefront and allow an exception. Then open the Storefront Toolkit.
- For cookies, you must use the [Secure attribute](https://help.salesforce.com/s/articleView?id=cc.b2c_cookie_attribute.htm&release=264.0.0&type=5 "Many browser vendors, for example Google Chrome, set their default cookie attribute SameSite=Lax. Previously, the SameSite cookie attribute defaulted to SameSite=None. When SameSite equals none, cookies require the Secure attribute indicating that they require an encrypted HTTPS connection.") and set the [SameSite attribute](https://help.salesforce.com/s/articleView?id=cc.b2c_cookie_attribute.htm&release=264.0.0&type=5 "Many browser vendors, for example Google Chrome, set their default cookie attribute SameSite=Lax. Previously, the SameSite cookie attribute defaulted to SameSite=None. When SameSite equals none, cookies require the Secure attribute indicating that they require an encrypted HTTPS connection.") to None.
- The Storefront Toolkit uses an iframe to display your storefront. Avoid JavaScript that accesses the `window.top` or `window.parent` elements of the iframe. Make sure your code doesn’t write to the `parent` in the global scope.
- Don’t use ClickJack Protection or Anti-ClickJack scripts, which can cause errors. Use the appropriate HTTP headers instead. For more information, see [Troubleshoot the Storefront Toolkit in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_troubleshooting_storefront_toolkit.htm&release=264.0.0&type=5 "Troubleshoot some common issues with the Storefront Toolkit.").

#### See Also

- [Troubleshoot the Storefront Toolkit in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_troubleshooting_storefront_toolkit.htm&release=264.0.0&type=5 "Troubleshoot some common issues with the Storefront Toolkit.")