---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dcc1319a3873fd3c6f8d869dc174611c0bf2db6aaf5655b5f20ab1dd5139ae44
title: Inventory Buckets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_inventory_mgmt_buckets.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_mgmt_buckets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f1d5ee7856dd72304f16517e8961f0456150c1e9194508dc9c4ac04b80fdc7e
description: Point of Sale supports the following inventory buckets - Sellable Quantity, Allocated Quantity, Safety Stock, Quantity On Hand, Quantity In Transit, Quantity On Order, Not for sale, Returned items, and Floor/Demo items.
products:
  - Commerce
release: "264"
---
# Inventory Buckets

Point of Sale supports the following inventory buckets - Sellable Quantity, Allocated Quantity, Safety Stock, Quantity On Hand, Quantity In Transit, Quantity On Order, Not for sale, Returned items, and Floor/Demo items.

To make a bucket adjustment, complete the following steps.

1. In CMS, go to Inventory Management > Inventory Overview And Bucket Adjustment.
2. Select a store from the drop-down menu and click **SEARCH**.
3. Click on the ellipsis (three vertical dots) to the right.
4. Click **Edit Inventory** and make the adjustments.
5. Click **SAVE**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note We permit negative inventory, which means the available product quantity can drop below zero, like '-2.' This happens because we allow items to be added via bar-code scanning without checking current inventory. Regardless of a product's online availability, you can add it to your cart if it's physically on hand. This approach accommodates potential inventory inaccuracies.