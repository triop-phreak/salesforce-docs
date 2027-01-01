---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 921678241c1ddcd22061238de1d9a21c731fac0ab33e79db07bb9666b772c343
title: Schedule a Product Sync for B2C Commerce and POS Catalog Unification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_pos_schedule_monitor_feeds.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_pos_schedule_monitor_feeds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b6331a1dc7deea4503e265a2f2ffc9c3e322e042ddf419a864d859d15f2b494
description: Define how frequently to sync product data from B2C Commerce to Point of Sale.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Schedule a Product Sync for B2C Commerce and POS Catalog Unification

Define how frequently to sync product data from B2C Commerce to Point of Sale.

1. Configure the sync schedule.
    1. In Business Manager, go to **Administration** | **Operations** | **Einstein Status Dashboard**.
    2. Select your site and click **Configure**.
    3. Turn on **Schedule Catalog and Order Feed**.
    4. Configure the schedule.
2. Turn on auto-syncing.
    1. In Business Manager, go to **Merchant Tools** | **Site Preferences** | **Point of Sale**.
    2. On the **Products** tab, go to the **Scheduled Feeds** section.
    3. Under **Products - Full**, click **Schedule** and turn on **Auto-Sync** so that your feeds run automatically on the schedule that you configured.
        
        ![Screenshot of the Scheduled Feeds section showing Full Feed, Delta Feed, and Auto-Sync configuration options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_catalogs_unification_sheduleFeeds.png)

To sync only the product data that changed since the last sync, set up delta feeds. See [Set Up Partial Syncs for B2C Commerce and POS Catalog Unification](https://help.salesforce.com/s/articleView?id=cc.b2c_pos_set_up_delta_feeds.htm&release=264.0.0&type=5 "Sync only the product data that changed since the last sync from B2C Commerce to Point of Sale. Delta Feed checks for changes every 15 minutes.").

#### See Also

- [B2C Commerce and POS Catalog Unification](https://help.salesforce.com/s/articleView?id=cc.b2c_pos_catalog_unification.htm&release=264.0.0&type=5 "Use catalog unification to manage product data in B2C Commerce and automatically sync updates to Salesforce Point of Sale.")