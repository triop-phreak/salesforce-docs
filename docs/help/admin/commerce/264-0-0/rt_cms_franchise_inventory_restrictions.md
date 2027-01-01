---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df3ffe7430b867e56b1f14ddebdd1d4f38f7c5a40f04d63fa83f628c0605e20b
title: POS Inventory Restrictions for Franchises
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_franchise_inventory_restrictions.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_franchise_inventory_restrictions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2af1fab5bbcfcd2cc9c195d2e4d90a253197791818a1c692efb6a7d5a2474ee
description: In the CMS, franchise admins can perform inventory actions only for stores in their franchise group.
products:
  - Commerce
release: "264"
---
# POS Inventory Restrictions for Franchises

In the CMS, franchise admins can perform inventory actions only for stores in their franchise group.

These inventory restrictions apply in the CMS only. They don’t apply in the POS app.

Franchise admins can only create transfers where both the origin and destination stores belong to their franchise group. Corporate admins can perform transfers between different franchise groups or between franchise and owned-and-operated stores.

## Inventory Function Restrictions

 
| Inventory Function | Restrictions |
| --- | --- |
| Inventory Adjustment | Franchise stores only |
| Inventory Overview and Bucket Adjustment | Franchise stores only |
| Inventory Adjustment Batch | Franchise stores only |
| Store to Store Transfers | Both origin and destination stores must belong to the same franchise group |
| Cycle Count | Franchise stores only |
| Transfer Report | Transfers within franchise stores only |
| ASN Report | ASNs for franchise stores only |
| Cycle Count Report | Cycle counts for franchise stores only |
| Inventory Ledger | Ledger entries for franchise stores only |

#### See Also

- [_Salesforce Help:_ Manage Franchises in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_manage_franchises.htm&release=264.0.0&type=5 "Franchise management in Point of Sale enables centralized oversight of corporate-owned and franchise stores while granting franchise operators controlled access to their specific locations.")