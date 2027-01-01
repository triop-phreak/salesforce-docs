---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d72d0c96e019a4e4439433e1c6b46209dd8ecb597c57f138952be9107ef9d638
title: Record Sharing for Rate Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/record_sharing_for_rate_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.record_sharing_for_rate_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a707f9fee95f908cd4fc105ec5ac2d1c16cdbf7e3a8cb264e651d16bfb29ba52
description: For runtime users to access the data created by rating designers, managers or catalog admins, set up record sharing for all the Rate Management entities.
products:
  - Revenue Cloud
release: "264"
---
# Record Sharing for Rate Management

For runtime users to access the data created by rating designers, managers or catalog admins, set up record sharing for all the Rate Management entities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span></td></tr></tbody></table>

For runtime setup, from Setup, in the Quick Find box, enter Sharing Settings, and select it. Set up record sharing by using Organization-Wide Defaults  or Sharing Rules for these entities to suit your security requirements. For example, set up record sharing by granting Public ReadOnly access to these entities.

- Rate Card
- Unit of Measure
- Usage Resource
- Rating Frequency Policy
- Rating Request
- Expression Sets

Assign the **Rate Management Run Time User** permission set to runtime users to provide Read access to relevant objects.

This completes the basic setup for Rate Management. To proceed with the rest of the Revenue Cloud setup, see [Set Up Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.set_up_revenue_cloud.htm&type=5&language=en_US).