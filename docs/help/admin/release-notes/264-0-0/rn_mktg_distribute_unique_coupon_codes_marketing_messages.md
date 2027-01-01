---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c01f1a3553eb3e7309ff946360adb63530cddce06597c1925f2e6f8208680b45
title: Distribute Unique Coupon Codes in Your Marketing Messages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_mktg_distribute_unique_coupon_codes_marketing_messages.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_distribute_unique_coupon_codes_marketing_messages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 869c1ae6f6bf1401eecc9c36ef974325237b4521e7f09e47661ef5c679464ef6
description: Acquire new customers and improve sales with unique coupon codes. Marketers can create a list of unique coupon codes, assign one to each recipient, and deliver it through any Marketing Cloud Next messaging channel.
products:
  - Cross Cloud
release: "264"
---
# Distribute Unique Coupon Codes in Your Marketing Messages

Acquire new customers and improve sales with unique coupon codes. Marketers can create a list of unique coupon codes, assign one to each recipient, and deliver it through any Marketing Cloud Next messaging channel.

**Where:** This change applies to Salesforce Enterprise and Unlimited editions with:

- Marketing Cloud Next Growth and Advanced editions with the Salesforce Foundations add-on
- Marketing Cloud Account Engagement Growth, Plus, Advanced, or Premium editions with the Salesforce Foundations add-on
- Any Marketing Cloud Engagement+ edition with the Salesforce Foundations add-on

**How:** Add the Coupons tab to the Marketing app. Create a coupon list (multi-code coupon) and upload your CSV list of codes. Next, in Content Builder, use the Coupon data provider to select that coupon list and insert the coupon code merge field into your message. At send time, the system will assign a code from your list to each recipient.

#### See Also

- [_Salesforce Help:_ Create a Coupon in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_create_a_coupon_list.htm&type=5&language=en_US)