---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73d38de7518b654e3ad1a8d28f43a921ebc052cf41d093d1aa89a8ea24776ff1
title: Protect Order Integrity by Restricting Cart Fulfillment Switching
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_pos_fulfillment_switching.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_fulfillment_switching.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eddec744c44ded1a1403e52be39258d1acf17c73f6be6fc5b434b7239b7db3a6
description: Prevent downstream order errors by locking active carts to their initial fulfillment type. You can configure these restrictions to safeguard complex workflows for made-to-order and off-the-shelf products. You can also receive clear on-screen notifications and resolution paths when the app blocks a restricted transition.
products:
  - Cross Cloud
release: "262"
---
# Protect Order Integrity by Restricting Cart Fulfillment Switching

Prevent downstream order errors by locking active carts to their initial fulfillment type. You can configure these restrictions to safeguard complex workflows for made-to-order and off-the-shelf products. You can also receive clear on-screen notifications and resolution paths when the app blocks a restricted transition.

**Where:** This change applies to Point of Sale.

**How:** In CMS, go to **Store Management | Store Settings | Store Fulfillment**. Edit Omni Settings and turn on **Limit Cross-Channel Fulfillment Switching**.

![Omni Settings in Point of Sale CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/commerce/rn_12.3_pos_lockomni.png)

#### See Also

- [_Salesforce Help:_ Enabling Omni Settings in Point of Sale CMS (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_enabling_omni_settings.htm&language=en_US)