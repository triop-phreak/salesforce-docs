---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38a351d9d5ae2dd26e82486c97153c59718957cee088be9668170df70660c78b
title: Configure Product and Content Locking for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configuring_product_and_content_locking.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_product_and_content_locking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fcc630513092e9a7d0dfeebf7caca42789716a375b5ff3cb95f8fd534e3b55e
description: Define how many minutes a product or content asset is locked when you’re editing it. During this time, other users can't edit the product record or content asset. The lock releases when the time is up.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure Product and Content Locking for B2C Commerce

Define how many minutes a product or content asset is locked when you’re editing it. During this time, other users can't edit the product record or content asset. The lock releases when the time is up.

Only users with full or restricted permission can lock products.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

If you lock or unlock a base product, Business Manager automatically locks or unlocks the related variation products, unless another user locks a specific variation. To turn off content asset locking, set the content lock release time to 0. You can't turn off product locks; specify 1 to 1,440 minutes.

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools**.
2. Select your site and go to **Site Preferences** | **Locking Preferences**.
3. Specify, in minutes, how long to lock a product record.
4. Specify, in minutes, how long to lock a content asset.
5. Click **Apply** to make changes or click **Reset** to restore the values shown when the page loaded. The default is 60 minutes when nothing has been saved.

#### See Also

- [Site Preferences in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_site_preferences.htm&release=264.0.0&type=5 "Use site preferences to control the behavior of individual Salesforce B2C Commerce sites.")