---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 493286aae9eee36336b5b68364f2f99bbad3b7808ac5e89c4f3c1fe927156e78
title: Simplify Product Catalog Maintenance by Bypassing Unsynced Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_gpm_unsynced_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_gpm_unsynced_products.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cebdaafca9b8a65b05bed12c3ed7658911f1af9f2c8e75fe6303860bd349741a
description: Keep your storefront running smoothly even when your external inventory and Salesforce product catalog aren't in sync. The Eligible Promotions and the Promotion Evaluation and Execution APIs no longer reject items that aren’t yet synced to the Salesforce catalog. Instead, the APIs ignore the unsynced products in a cart and apply line-level and cross-line level promotions only to the synced items.
products:
  - Cross Cloud
release: "262"
---
# Simplify Product Catalog Maintenance by Bypassing Unsynced Items

Keep your storefront running smoothly even when your external inventory and Salesforce product catalog aren't in sync. The Eligible Promotions and the Promotion Evaluation and Execution APIs no longer reject items that aren’t yet synced to the Salesforce catalog. Instead, the APIs ignore the unsynced products in a cart and apply line-level and cross-line level promotions only to the synced items.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Loyalty Management.