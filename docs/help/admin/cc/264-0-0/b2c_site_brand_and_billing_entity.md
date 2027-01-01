---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e88486b1e2d38ee66ed710a28ca2d9961d5f4a0943f9ffe7ad32e057ff5c3f1
title: Analyze GMV Reports in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_site_brand_and_billing_entity.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_site_brand_and_billing_entity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b874ae332f88ecd2ba96c685fd5dcce18c8ea9c3b5b04f6d7359fbe375e4a9e
description: Use the site brand and billing entity in Business Manager to analyze gross merchandise value (GMV) reports.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Analyze GMV Reports in B2C Commerce

Use the site brand and billing entity in Business Manager to analyze gross merchandise value (GMV) reports.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

A site can have only one brand and one billing entity, but you can assign a brand or billing entity to multiple sites.

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration**.
2. Go to **Sites** | **Manage Sites** and select your site.
3. Enter a brand name for the site.
    
    If you use the Brand attribute, the Order Journal reflects the value, which you can then use to track orders internally.
4. Enter a billing entity for the site.
    
    Use the Billing Entity attribute to assign a geographic identifier for tracking the regions associated with orders. If you use the Billing Entity attribute, the Order Journal reflects the value, which you can then use to track orders internally.
5. Click **Apply**.

#### See Also

- [Configuring Storefront Sites for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_storefront_sites.htm&release=264.0.0&type=5 "New sites require some level of access control. Many sites use a single shared password for all users. Using a Business Manager login with the functional permission provides higher security and better access control, especially when passwords change frequently or employees leave a company.")