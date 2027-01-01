---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7dfdc175e4bb5a9c22f641cbbc7e7261600585b94937aed749479384b7373562
title: Prevent Store Product Discrepancies with Partial POS Syncs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_b2c_pos_partial_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_pos_partial_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d24108da1aaaa23ff073a8d9340b0780d6a2529843cc433784e290f2753d200
description: Keep your product information up to date without waiting on a full catalog sync. Set up a delta sync schedule to update only what's changed, such as product modifications, price changes, and translated details. Shoppers see the same accurate product details whether they're browsing online or standing at the register.
products:
  - Cross Cloud
release: "264"
---
# Prevent Store Product Discrepancies with Partial POS Syncs

Keep your product information up to date without waiting on a full catalog sync. Set up a delta sync schedule to update only what's changed, such as product modifications, price changes, and translated details. Shoppers see the same accurate product details whether they're browsing online or standing at the register.

**Where:** This change applies to B2C Commerce.

**How:** In Business Manager, select **Merchant Tools | Site Preferences | Point of Sale**. On the **Products** tab, in the Delta Feed section, turn on **Auto-Sync** and configure the schedule.

![Delta Feed section with Auto-Sync turned on and the schedule configured](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/commerce/b2c_pos_partial_sync.png)

#### See Also

- [_Salesforce Help_: Set Up Partial Syncs for B2C Commerce and POS Catalog Unification](https://help.salesforce.com/s/articleView?id=cc.b2c_pos_set_up_delta_feeds.htm&type=5&language=en_US)