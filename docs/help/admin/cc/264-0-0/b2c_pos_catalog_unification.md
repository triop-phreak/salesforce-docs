---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f1f54048a825fe036b0d80e20d2c3f9732cd49bba391bbe1b419a0341e61a7c
title: B2C Commerce and POS Catalog Unification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_pos_catalog_unification.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_pos_catalog_unification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a22f4126c875531d8addbf8e9679a1569716778e12886c69667a3ab46cf35fce
description: Use catalog unification to manage product data in B2C Commerce and automatically sync updates to Salesforce Point of Sale.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# B2C Commerce and POS Catalog Unification

Use catalog unification to manage product data in B2C Commerce and automatically sync updates to Salesforce Point of Sale.

Turn on catalog unification to:

- Reduce manual data entry by maintaining product information in one system.
- Ensure consistent pricing, descriptions, and availability across online and physical stores.
- Streamline merchandising workflows for omnichannel operations.

Without catalog unification, you manually update product data in both B2C Commerce and Point of Sale, increasing the risk of data inconsistencies and pricing errors across channels.

When you turn on catalog unification, B2C Commerce becomes the source for product information. Product data syncs automatically from your selected B2C Commerce catalog to Point of Sale according to the feed schedule you configure.

After you turn on unification, product data in Point of Sale becomes read only. You manage all product changes in B2C Commerce, including product details, field mappings, and feed schedules.

## Prerequisites

- A Point of Sale system on Hyperforce
- The following feature switches enabled in B2C Commerce. See [Set Feature Switches (Toggles) in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_feature_switches.htm&release=264.0.0&type=5 "Salesforce B2C Commerce keeps certain new features turned off by default, to prevent disruption to your existing sites. Use feature switches, sometimes called feature toggles, to turn on new features only when your site is ready.") for instructions:
    - Retail Cloud POS: Enables Point of Sale module
    - Unified Commerce: Enables catalog unification
    - Enable POS Feed Generation (CFT): Enables product feed from B2C Commerce to POS
    - Enable Multi-Locale Feed Generation (CFT): Enables generation of multi-language product data files
- A connection between your B2C Commerce instance and a Salesforce org on which you have a Data Cloud license. B2C Commerce and POS use the connection to the Salesforce org to securely authenticate with each other. See [Connect Your B2C Commerce Instance to Salesforce](https://help.salesforce.com/s/articleView?id=cc.b2c_connected_comm_salesforce_connection.htm&release=264.0.0&type=5 "Create a trusted data exchange between your B2C Commerce instance and a Salesforce org. This connection gives you access to agentic and cross-cloud experiences, such as Shopper Agent, Merchant Agent, Shopper Profile Sync, and Shopper Notifications.").
- The connected Salesforce org must also be the org where Point of Sale is provisioned. If B2C Commerce connects to a different Salesforce org than the one with Point of Sale provisioning, the Point of Sale module displays an error, and catalog unification doesn't work.

## Limitations

Catalog unification supports one site mapped to one Merchant Locale Region (MLR). Catalog unification doesn't support mapping multiple MLRs to a single site.

- **[Link and Verify Site Catalog for B2C Commerce and POS Catalog Unification](https://help.salesforce.com/s/articleView?id=cc.b2c_pos_link_verify_catalog.htm&release=264.0.0&type=5)**  
    To synchronize catalog data across B2C Commerce and Point of Sale, link each B2C Commerce site to its corresponding Point of Sale Merchant Locale Region (MLR), then verify the catalog configuration.
- **[Sync Product Data for B2C Commerce and POS Catalog Unification](https://help.salesforce.com/s/articleView?id=cc.b2c_pos_sync_product_data.htm&release=264.0.0&type=5)**  
    Choose how product data syncs from B2C Commerce to Point of Sale. Run a scheduled sync of your full catalog, and set up partial syncs that update only what changed.
- **[Map Product Fields for B2C Commerce and POS Catalog Unification](https://help.salesforce.com/s/articleView?id=cc.b2c_pos_map_product_fields.htm&release=264.0.0&type=5)**  
    To control how product data transfers during product feeds that support catalog unification, map B2C Commerce product fields to Point of Sale fields. Linking a site to a Merchant Locale Region (MLR) creates automatic field mappings between B2C Commerce and Point of Sale. You can edit some but not all default mappings.
- **[View Unified Data in Point of Sale for B2C Commerce and POS Catalog Unification](https://help.salesforce.com/s/articleView?id=cc.b2c_pos_view_unified_data.htm&release=264.0.0&type=5)**  
    After you map product fields between B2C Commerce and POS and schedule product feeds, confirm that product data syncs successfully in Point of Sale.