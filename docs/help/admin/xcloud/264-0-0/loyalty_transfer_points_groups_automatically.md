---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 987fafdc8350361c2896fbf6b9dc9023ab0e398ebcbdc4fea547cc6d6b582ba6
title: Automatically Transfer Points to a Member Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_transfer_points_groups_automatically.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_transfer_points_groups_automatically.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67d1c34b9b150a3e2e7eee637dd83081bd3342e6b3056cbef9fc96a0048ec830
description: Automate the process of transferring points from members to their associated membership groups in real-time when points are credited to them. The automation calculates and transfers points to each group based on the member’s contribution percentage for each group. This automation ensures that there is no duplication in the transfer of points.
products:
  - Loyalty Management
release: "264"
---
# Automatically Transfer Points to a Member Group

Automate the process of transferring points from members to their associated membership groups in real-time when points are credited to them. The automation calculates and transfers points to each group based on the member’s contribution percentage for each group. This automation ensures that there is no duplication in the transfer of points.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management - Growth or Loyalty Management - Advanced.</td></tr></tbody></table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_tip.png)

Tip

- When you turn on the setting, there might be unprocessed records after the last batch process of transferring points using the Transfer Member Points to Groups action. Make sure to process them manually.
- When you turn off the setting, unprocessed records might remain. Use the Transfer Member Points to Groups action to manually process them.

1. From Setup, in the Quick Find box, enter Loyalty Management, and then select **Loyalty Management Settings**.
2. Turn on Transfer Points to Member Group Automatically.