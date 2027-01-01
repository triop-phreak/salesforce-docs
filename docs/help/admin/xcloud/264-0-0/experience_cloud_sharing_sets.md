---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27a3275a40daa24b6063a19bc695461d839a20c93fc4e857322b820cee4dbaf0
title: Give Members Access to Their Records on Your Loyalty Member Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/experience_cloud_sharing_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.experience_cloud_sharing_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6f289eaa444b69b0aba94c1af7354a88ac5a56dbf832ad8ce1395aca52d591c
description: Use Experience Cloud sharing sets to provide members access to their loyalty program-specific records on your loyalty member portal.
products:
  - Loyalty Management
release: "264"
---
# Give Members Access to Their Records on Your Loyalty Member Portal

Use Experience Cloud sharing sets to provide members access to their loyalty program-specific records on your loyalty member portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

Specify Account as the object of your sharing set so that users can access records that are associated with the site user's Contact or Account record. Users get access to records that have an indirect lookup to their Account record or the Account record that's related to their Contact record. All Loyalty Program Member records are associated with a Contact or Account record.

#### See Also

- [_Salesforce Help_: Set Up Sharing Sets](https://help.salesforce.com/s/articleView?id=platform.networks_setting_light_users.htm&type=5&language=en_US)