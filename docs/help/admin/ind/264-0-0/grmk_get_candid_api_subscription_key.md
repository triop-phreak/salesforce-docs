---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a92d81baf4071e3b2c8893d38419b73972c5a5ceb4d031a36529179a398d478f
title: Get a Candid API Subscription Key
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_get_candid_api_subscription_key.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_get_candid_api_subscription_key.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78df0616afe823e11208bd4055e85718da40f01aff8886c353e9c3f6275f8122
description: Before you can integrate the Candid Charity Check API with your Salesforce org, you need a Candid API subscription key.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Get a Candid API Subscription Key

Before you can integrate the Candid Charity Check API with your Salesforce org, you need a Candid API subscription key.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

Candid provides a primary key and a secondary key. Configure both keys in Salesforce so that the secondary key is available as a fallback. Go to the [Candid developer portal](https://developer.candid.org/) and follow the instructions to get API access.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-grantmaking-264-0-0-production-enus/5747f19d-6c0a-4220-83be-54ee1f5a22ff/images/icon_important.png)

Important Save both the primary and secondary subscription keys in a secure location. You enter them in Salesforce in when you configure an external credential for Candid APIs.