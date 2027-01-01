---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c7894fe91de363bf9703f165291732b1ffd92c5d3266225a23939ac990cc5bf
title: Configure Retention Settings for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configuring_retention_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_retention_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6cb9aea6c81806497441353016288d7137ebe01e8372bbb1b1e042604ea47546
description: Configure the lifetime of inventory and product price records that no longer reference products. You can also configure the lifetime for coupon redemptions and for lists created by anonymous shoppers. These lists are typically wish lists and gift registries.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure Retention Settings for B2C Commerce

Configure the lifetime of inventory and product price records that no longer reference products. You can also configure the lifetime for coupon redemptions and for lists created by anonymous shoppers. These lists are typically wish lists and gift registries.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

Enter retention values in days. If any records are older than the time period you enter, B2C Commerce removes them.

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration**.
2. Go to **Global Preferences** | **Retention Settings**.
3. For **Product List Retention**, enter how many days Salesforce B2C Commerce retains anonymous customer product lists. After this time period, B2C Commerce removes the lists.
    
    Enter a value from 1 through 30.
4. For **Inventory Record Retention**, enter how many days B2C Commerce stores inventory records that don't reference a product. After this time period, B2C Commerce removes the records.
    
    Enter a value from 1 through 365. To prevent removal, enter 0.
5. For **Product Price Retention**, enter how many days B2C Commerce stores product price records that don't reference a product. After this time period, B2C Commerce removes the records.
    
    Enter a value from 1 through 365. To prevent removal, enter 0.
6. For **Coupon Redemption Retention**, enter how many days B2C Commerce stores coupon redemption records. After this time period, B2C Commerce removes the records.
    
    Enter a value from 1 through 365. To prevent removal, enter 0.
7. Click **Apply**.

#### See Also

- [Global Preferences for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_global_preferences.htm&release=264.0.0&type=5 "Configure global preferences for the entire organization, and sometimes, override those preferences at the site level. Global preferences include setting the time zone, locale, and sequence numbers for a site.")