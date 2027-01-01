---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 392cfbbb324bca5f28336d805a2111f8aff1de00ad5417cf0f6a948b499a5710
title: Enforce Regional Cash Limits at Checkout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_pos_max_cash.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_max_cash.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5dc5ccc8132cb8d18cebde819327062d82e7e788b2a45c184f54cb598fea779
description: Restrict the amount of cash accepted during a sale. Updated CMS settings help your stores comply with local regulations by blocking cash tenders that exceed your defined threshold. The Point of Sale app, formerly Retail Cloud Modern POS, prompts associates to collect the balances that exceed the threshold via other payment methods and prohibits manager overrides to ensure strict compliance.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Enforce Regional Cash Limits at Checkout

Restrict the amount of cash accepted during a sale. Updated CMS settings help your stores comply with local regulations by blocking cash tenders that exceed your defined threshold. The Point of Sale app, formerly Retail Cloud Modern POS, prompts associates to collect the balances that exceed the threshold via other payment methods and prohibits manager overrides to ensure strict compliance.

**Where:** This change applies to Point of Sale.

**How:** In CMS, go to **Store Management** | **Store Settings** | **OMS** and then expand **Advanced**. Enter a value for the **Max Cash per Order** field.

![Max cash cms setting.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/commerce/262_rn_max_cash_cms.png)

#### See Also

- [_Salesforce Help_: Store Settings (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_store_settings.htm&language=en_US)