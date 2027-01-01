---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 035ed4604a6d621436f4adf8c532a781724a28f5879ed8dba6a8be975c7ecf76
title: Align Sender ID with SMS Campaigns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_moc_align_sms_codes_with_campaigns.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_moc_align_sms_codes_with_campaigns.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3f3141abb0c532348a5245efc6fc89751a3c420720657fb62ff9c496e8d74f6
description: To adhere to compliance guidelines, build customer trust, and improve deliverability, choose the right sender ID for your SMS campaigns based on message type.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Align Sender ID with SMS Campaigns

To adhere to compliance guidelines, build customer trust, and improve deliverability, choose the right sender ID for your SMS campaigns based on message type.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)

Note Using the same code for transactional and marketing messages isn't allowed in some countries. Contact your Salesforce or aggregator representative for guidance.

Using separate SMS sender IDs helps users opt out of marketing messages without blocking important notifications from your brand. This method meets regulations for easy opt-outs, and carriers are less likely to filter messages. You can also measure the performance and user engagement of each message type. This table shows the appropriate sender ID to use for different SMS types.

 
| Message Type | Sender ID |
| --- | --- |
| Transactional (OTPs, receipts, appointments) | Dedicated Short or Long Code |
| Alerts (outages or shipping status) | Long Code or FromName (Alpha) |
| Promotions (sales, coupons) | Short Code or FromName |