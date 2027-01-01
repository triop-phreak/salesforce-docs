---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fbf0ec2ab4d3f34abab5e2c11b4d02aed64c2a588a2b0f3441e678d8abedf89
title: Data Requirements to Create the Einstein Discovery for Rebate Analytics App (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/rebate_analytics_ed_min_data_req.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.rebate_analytics_ed_min_data_req.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1c1516aa9359f5e48039b50a1fb32f69ae277262e951b941863047defa29561
description: To create the Einstein Discovery for Rebate Analytics app, make sure that your Salesforce data meets these requirements.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Data Requirements to Create the Einstein Discovery for Rebate Analytics App (Beta)

To create the Einstein Discovery for Rebate Analytics app, make sure that your Salesforce data meets these requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in <strong>Developer</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Manufacturing Cloud enabled.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note Before you create the Einstein Discovery for Rebate Analytics app, make sure that you created the [Analytics for Manufacturing app](https://help.salesforce.com/articleView?id=ind.mfg_admin_analytics_create_share_app.htm&type=5&language=en_US) with the Rebate Analytics module.

Your Salesforce org must have at least one record in these objects.

- Rebate Program Member
- Account
- Rebate Member Product Aggregate
- Rebate Program Payout Period
- Rebate Program
- Order
- Order Product
- Opportunity
- User

If your org’s data doesn’t meet the minimum requirements, you see a message describing what to fix.