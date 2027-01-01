---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 745776c67bb8b62b1689d2a0f8c41a720601c8dcff7b99b81131d0e5a3eac3be
title: Sync Product Data for B2C Commerce and POS Catalog Unification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_pos_sync_product_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_pos_sync_product_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 183fb4fdcb85d9d3e8dc69a319ef590c7ddd16a2615bc4b09437e87190c3fd56
description: Choose how product data syncs from B2C Commerce to Point of Sale. Run a scheduled sync of your full catalog, and set up partial syncs that update only what changed.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Sync Product Data for B2C Commerce and POS Catalog Unification

Choose how product data syncs from B2C Commerce to Point of Sale. Run a scheduled sync of your full catalog, and set up partial syncs that update only what changed.

After you turn on catalog unification, B2C Commerce sends product data to Point of Sale through product feeds. B2C Commerce supports these types of syncs:

- Scheduled sync: Syncs all product data from the selected catalog on the schedule that you configure.
- Partial sync: Syncs only the product data that changed since the last sync, such as product updates, price changes, and translated details. Partial syncs keep product data current without waiting for the next full sync.

- **[Schedule a Product Sync for B2C Commerce and POS Catalog Unification](https://help.salesforce.com/s/articleView?id=cc.b2c_pos_schedule_monitor_feeds.htm&release=264.0.0&type=5)**  
    Define how frequently to sync product data from B2C Commerce to Point of Sale.
- **[Set Up Partial Syncs for B2C Commerce and POS Catalog Unification](https://help.salesforce.com/s/articleView?id=cc.b2c_pos_set_up_delta_feeds.htm&release=264.0.0&type=5)**  
    Sync only the product data that changed since the last sync from B2C Commerce to Point of Sale. Delta Feed checks for changes every 15 minutes.

#### See Also

- [B2C Commerce and POS Catalog Unification](https://help.salesforce.com/s/articleView?id=cc.b2c_pos_catalog_unification.htm&release=264.0.0&type=5 "Use catalog unification to manage product data in B2C Commerce and automatically sync updates to Salesforce Point of Sale.")