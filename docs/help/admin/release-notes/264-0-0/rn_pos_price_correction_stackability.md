---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0aa659f41040662906d7b2bfaee57709ca669b5db2fd42c66b3979a2f77ec461
title: Prevent Double-Discounting and Speed Up Checkout by Controlling Promotion Stacking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_pos_price_correction_stackability.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_price_correction_stackability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9a2af1f74f7d6264f9e9b04686873c887ec6ce873a4b48321110fdf85ce373c
description: Keep promotions from stacking on top of manual price corrections so associates apply a total price with less math and fewer mistakes. Simpler pricing shortens associate training and moves customers through checkout faster during peak periods. Stores that prefer to combine both discounts can keep the current stacking behavior instead.
products:
  - Cross Cloud
release: "264"
---
# Prevent Double-Discounting and Speed Up Checkout by Controlling Promotion Stacking

Keep promotions from stacking on top of manual price corrections so associates apply a total price with less math and fewer mistakes. Simpler pricing shortens associate training and moves customers through checkout faster during peak periods. Stores that prefer to combine both discounts can keep the current stacking behavior instead.

**Where:** This change applies to Point of Sale.

**How:** In CMS, go to **Store Management | Store Settings | Promotion**. Turn on **Exclude Price-Corrected Items from Promotions**.

![Exclude Price-Corrected Items from Promotions setting in Point of Sale CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/commerce/rn_comm_pos_price_correction_stackability.png)

#### See Also

- [_Salesforce Help:_ Configure Discounts and Price Corrections for POS (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_configure_discounts_corrections.htm&language=en_US)