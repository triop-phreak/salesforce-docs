---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58169fe40dc8da2def8aa0d7169513b00302d62d7c82c1a954b0648ea917bde2
title: Enforce HTTPS Globally for B2C
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configure_enforce_https_global_preference.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configure_enforce_https_global_preference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22d5a29d7f37c0b7884016b177067148d2948dbb98f451a9e3ca65e1825d169f
description: Enforce the use of HTTPS for all sites in a B2C Commerce instance. When you turn on this setting, B2C Commerce generates URLs by using the HTTPS protocol, and incoming page requests that use HTTP redirect to HTTPS. The session bridge in the Open Commerce API (OCAPI) doesn't accept HTTP requests.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Enforce HTTPS Globally for B2C

Enforce the use of HTTPS for all sites in a B2C Commerce instance. When you turn on this setting, B2C Commerce generates URLs by using the HTTPS protocol, and incoming page requests that use HTTP redirect to HTTPS. The session bridge in the Open Commerce API (OCAPI) doesn't accept HTTP requests.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

Instead of a combination of session cookies and secure tokens, B2C Commerce uses secure session cookies, which help avoid false positives when B2C Commerce detects session hijacking. Enforce HTTPS globally to let browsers send cookies in cross-site contexts.

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration**.
2. Go to **Global Preferences** | **Security**.
3. On the **Access Restriction** tab, select **Enforce HTTPS**.
4. Click **Apply**.

When you enforce HTTPS globally, you can't configure it at the site level. If you turn off the Enforce HTTPS global preference, B2C Commerce uses the previous site-specific settings.

#### See Also

- [HTTPS for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_enforce_https.htm&release=264.0.0&type=5 "Enforce HTTPS globally or per site to redirect incoming page requests that use HTTP to HTTPS. If you enforce HTTPS globally, you can't configure it at the site level. If you turn off the global preference, the site-specific settings return to their previous values.")
- [Set HSTS for Business Manager in Global Preferences](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_hsts_for_business_manager.htm&release=264.0.0&type=5 "HTTP Strict Transport Security (HSTS) improves B2C Commerce security. To secure Business Manager, HSTS instructs web browsers to access the domain by using only HTTPS.")
- [Support Cookie SameSite Attribute Changes for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_cookie_attribute.htm&release=264.0.0&type=5 "Many browser vendors, for example Google Chrome, set their default cookie attribute SameSite=Lax. Previously, the SameSite cookie attribute defaulted to SameSite=None. When SameSite equals none, cookies require the Secure attribute indicating that they require an encrypted HTTPS connection.")