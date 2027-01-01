---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0adcaf8c660c8d407260a91e78bfedbf9efc842a85e5139890b6537d16af08c
title: Set HSTS for Business Manager in Global Preferences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configure_hsts_for_business_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configure_hsts_for_business_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02eb6955e8158efc6305212fe7ef6807ac6206e25666e3d354daafbfbfa2665a
description: HTTP Strict Transport Security (HSTS) improves B2C Commerce security. To secure Business Manager, HSTS instructs web browsers to access the domain by using only HTTPS.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set HSTS for Business Manager in Global Preferences

HTTP Strict Transport Security (HSTS) improves B2C Commerce security. To secure Business Manager, HSTS instructs web browsers to access the domain by using only HTTPS.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

Web browsers check the Business Manager HTTP header for information on HSTS. When the web browser reads a max age for HSTS, the browser doesn't check the header again until the max age has expired. Because a web browser checks the header only after the max age has passed, you can't manually turn off HSTS. You can change the max age at any time. Update HSTS only on an HTTPS connection.

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration**.
2. Go to **Global Preferences** | **Security**.
3. On the **Access Restriction** tab, select **HSTS Max-Age**.
4. Acknowledge the HSTS notice and click **OK**.
5. Set a max age.
    
    If you select **Cease**, the user agent stops regarding the host as a known HSTS host.
6. Click **Apply**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Turning on HSTS requires this site to run HTTPS with a valid certificate. Otherwise, your browser can’t access the site anymore. Consider increasing the max-age setting in stages. For example, to make sure that access to the instance works properly while HSTS is turned on, increase the max-age value from five minutes to one hour. Continue incrementally increasing the max-age value to one day, to seven days, and so on.

#### See Also

- [HTTP Strict Transport Security (HSTS) for eCDN](https://help.salesforce.com/s/articleView?id=cc.b2c_manage_hsts.htm&release=264.0.0&type=5 "HTTP Strict Transport Security (HSTS) secures your B2C Commerce site by instructing web browsers to access your domain using only HTTPS, which prevents downgrade attacks. You enable and disable HSTS per eCDN zone in Business Manager.")
- [Enforce HTTPS Globally for B2C](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_enforce_https_global_preference.htm&release=264.0.0&type=5 "Enforce the use of HTTPS for all sites in a B2C Commerce instance. When you turn on this setting, B2C Commerce generates URLs by using the HTTPS protocol, and incoming page requests that use HTTP redirect to HTTPS. The session bridge in the Open Commerce API (OCAPI) doesn't accept HTTP requests.")