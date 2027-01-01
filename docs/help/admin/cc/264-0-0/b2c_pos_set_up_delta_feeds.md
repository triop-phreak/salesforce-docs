---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa798393f05a4f88601ac58b0db3450eab5fb344d294bbebd03e4c0971e83673
title: Set Up Partial Syncs for B2C Commerce and POS Catalog Unification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_pos_set_up_delta_feeds.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_pos_set_up_delta_feeds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 953fb6b20fba4bb3a3971cbe15c8df47080a57a0263c520ab36641860c2789ac
description: Sync only the product data that changed since the last sync from B2C Commerce to Point of Sale. Delta Feed checks for changes every 15 minutes.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set Up Partial Syncs for B2C Commerce and POS Catalog Unification

Sync only the product data that changed since the last sync from B2C Commerce to Point of Sale. Delta Feed checks for changes every 15 minutes.

1. In Business Manager, click **App Launcher**, and then select **Administration** | **Global Preferences** | **Feature Switches**.
2. Turn on **Delta Exports and Change Log**, and then click **Apply**.
3. Turn on product change tracking for Point of Sale.
    1. Go to **Merchant Tools** | **Site Preferences** | **Point of Sale**.
    2. On the **Settings** tab, turn on **POS Instance Sync**.
    3. If you make catalog changes in staging and replicate them to production, turn on **Stage to Production Replication**.
4. Schedule the delta feed.
    1. On the **Products** tab, go to the **Scheduled Feeds** section.
    2. Under **Delta Feed**, turn on **Auto-Sync**.
    3. Click **Schedule**, turn on **Repeat on Interval**, and set the interval.

#### See Also

- [B2C Commerce and POS Catalog Unification](https://help.salesforce.com/s/articleView?id=cc.b2c_pos_catalog_unification.htm&release=264.0.0&type=5 "Use catalog unification to manage product data in B2C Commerce and automatically sync updates to Salesforce Point of Sale.")