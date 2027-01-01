---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8dd96adff64b143a2bd4692e64289ad353380e0da9c560abbf3fa7ef409c4852
title: Globally Exclude a Product in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_globally_excluding_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_globally_excluding_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10177185fe6dd317fd7d2459af92fb6a498a73ced384c1afbdac4013cee3b6ec
description: Save time by globally excluding products from all promotions, instead of excluding them from every promotion individually.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Globally Exclude a Product in B2C Commerce

Save time by globally excluding products from all promotions, instead of excluding them from every promotion individually.

When defining excluded product options, specify an option ID. You can define different product options with the same ID. For example, you can have several products that define a local product option called warranty, and a shared product option with the same ID. With this new feature, B2C Commerce prevents all options with the excluded ID from receiving discounts. If you don't want to exclude all options, assign a unique ID to each option.

To let a globally excluded product qualify for a specific promotion, you can disable globally excluded products for individual promotions. See [Globally Excluded Products.](https://help.salesforce.com/s/articleView?id=cc.b2c_globally_excluded_products.htm&release=264.0.0&type=5 "Globally exclude B2C Commerce products from all promotions, without configuring excluded products for every promotion. To qualify globally excluded products for a specific promotion, set the Disable Global Excluded Product flag. Global exclusions are enabled by default for new promotions.")

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Online Marketing** | **Promotions**.
2. Click **More** and select **Product Exclusions** or **Product Option Exclusions**.
3. For Production Exclusions:
    1. To add an excluded product, click **Add Include** and define the product. To further define the product, click **Add** and add more criteria.
    2. To create exceptions from the criteria set in the previous step, click **Add Exclude** and define the exceptions. For example, you include all luggage products in the previous step but then add an exclusion for tote bags. Now all luggage products except tote bags are globally excluded from promotions.
    3. Click **Save**.
4. For Product Option Exclusions:
    1. To add an excluded product option, click **Add** and select a product Option ID. The scope and products panes show which categories and products contain the product option.
    2. Click **OK**.
    3. Click **Save**.