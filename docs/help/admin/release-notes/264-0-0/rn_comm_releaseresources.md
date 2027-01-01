---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 714199edbaea1459892d41fe8d5d6cf9d52aac8d9e73b6fb8f3d37f7eed778a0
title: Automatically Release Reserved Resources for Failed Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_comm_releaseresources.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_releaseresources.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1aee5bd837597f59ceaa6deb97ac2c37f050c4119fa73e9e96d2a48d2b47a21
description: When an order fails, you can now release the items that have been reserved to prevent inventory mismatch. Separately configure payment reversal in your B2B store for failed orders. Alternatively, you can configure your own post-order cleanup mechanism for failed orders.
products:
  - Cross Cloud
release: "264"
---
# Automatically Release Reserved Resources for Failed Orders

When an order fails, you can now release the items that have been reserved to prevent inventory mismatch. Separately configure payment reversal in your B2B store for failed orders. Alternatively, you can configure your own post-order cleanup mechanism for failed orders.

**Where:** This change applies to B2B Commerce.

**How:** In your B2B store settings, under Checkout, enable Release reserved resources on failed orders.