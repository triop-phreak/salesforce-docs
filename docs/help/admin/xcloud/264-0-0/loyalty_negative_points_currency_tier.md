---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58fe21c920fdd69db5185eb721fb70ba0ad4dc89cab6a3a7d6b73a2bd3ab3d72
title: Set Negative Points Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_negative_points_currency_tier.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_negative_points_currency_tier.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bfd9982c409184497f9b7518a33eec7e0e139ae694237b0bbbd947a8aefeb0c0
description: Define a negative balance limit for each tier in your loyalty program.
products:
  - Loyalty Management
release: "264"
---
# Set Negative Points Limits

Define a negative balance limit for each tier in your loyalty program.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management - Growth or Loyalty Management - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55061e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55061e72 ">To create a loyalty program currency tier:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55061e72 ">
              <p>Loyalty Management permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Loyalty Programs permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the Loyalty Programs tab, open your program name.
2. On the Setup tab, select a non-qualifying currency that has negative points enabled.
3. Click **Related**.
4. In the Loyalty Program Currency Tier related list, click **New**.
5. Select a loyalty tier and enter a negative points balance limit for the tier.
6. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example

The Cloud Kicks Inner Circle loyalty program has a non-qualifying currency called Member Points. It also has a tier group, Inner Circle, with four tiers.

The loyalty program manager sets a negative limit for each tier in the Loyalty Program Currency Tier:

- Silver: -1000
- Gold: -2000
- Diamond: -3000
- Platinum: -4000

All the tiers are associated with Member Points.