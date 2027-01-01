---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71e8f672fc32a8d0d7b957beba92acedb57041b6f14d928f76af7bd83c89b462
title: Access the SCAPI Zone in Business Manager
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_access_scapi_zone.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_access_scapi_zone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c46f6d6abd328e2069f8214084a6cdf03b69e2fe55ce09cf01400c4cf275a47
description: Open the Salesforce-managed SCAPI zone from the Production instance in Business Manager to configure supported security controls, view HTTP and security analytics, and purge cache for B2C Commerce.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Access the SCAPI Zone in Business Manager

Open the Salesforce-managed SCAPI zone from the Production instance in Business Manager to configure supported security controls, view HTTP and security analytics, and purge cache for B2C Commerce.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

There's one SCAPI zone for Development, Staging, and Production. After Salesforce provisions the zone, open it from the Production instance. The zone doesn't appear in Business Manager or the CDN API on Development or Staging. For what the zone is and which controls it supports, see [SCAPI Zone Support for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_scapi_zone.htm&release=264.0.0&type=5 "A SCAPI zone is the Salesforce-managed eCDN zone that fronts Salesforce Commerce API (SCAPI) traffic. Starting with B2C Commerce 26.10, the Production instance includes a subset of eCDN security controls and analytics for this zone in Business Manager and the CDN API, with no support case required.").

1. In Business Manager on the Production instance, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Sites** | **Embedded CDN Settings**.
2. Locate the SCAPI zone by its `<shortcode>.api.commercecloud.salesforce.com` hostname.
    
    **Embedded CDN Settings — SCAPI zone in the zone list**
    
    ![Embedded CDN Settings zone list with a SCAPI zone row, its platform-managed hostname, certificate count, Configure Zone action, and 0 hostnames available.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_ecdn_scapi_zone_list.png)
3. Open the row's dropdown menu and select **Configure Zone**.

The Configure Zones screen for a SCAPI zone provides three tabs—**Crypto** (read-only), **Security Rules** (custom rules, rate limiting rules, and IP lists, with Zone and Realm sub-tabs), and **Analytics** (HTTP and Security)—plus a **Purge Cache** button. Controls that don't apply to SCAPI zones aren't shown.

**Configure Zones — Crypto tab for a SCAPI zone**

![Configure Zones for a SCAPI zone with Crypto, Security Rules, and Analytics tabs and a Purge Cache button. The Crypto tab shows a read-only Certificates table with hostname, certificate status, and expiry.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_ecdn_scapi_zone_crypto.png)

#### See Also

- [eCDN Zone Settings in Business Manager](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_a_zone.htm&release=264.0.0&type=5 "Use the Configure Zone screen in Business Manager to manage settings for an embedded CDN (eCDN) zone for B2C Commerce, including certificates, security rules, performance, custom pages, notifications, and logs.")