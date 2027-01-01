---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a725a0e25ffd5e7a96fc962548a10d1e9f1865dd64f0547d93aa1cd7d609fee
title: Configure Program Rebate Types Panel on Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_adv_config_rebate_types_panel.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_config_rebate_types_panel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51280642202cea4cb45028a9bb790271b472a703b110aa830b5a83b11a06bf61
description: Add the Program Rebate Types Panel to a record page so that sales reps and account managers can view the rebate types, benefit tiers, and attainment that apply to a record, such as an order, opportunity, or account, directly in context.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Configure Program Rebate Types Panel on Record Pages

Add the Program Rebate Types Panel to a record page so that sales reps and account managers can view the rebate types, benefit tiers, and attainment that apply to a record, such as an order, opportunity, or account, directly in context.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49228e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49228e63 ">To configure page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49228e63 ">System Administrator</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49228e63 ">To view Program Rebate Types Panel:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49228e63 ">Rebate and Accrual Management Advanced User</td>

          </tr>
        </tbody>
      </table>

Before you begin, ensure Program Rebate Type Benefit Mapping records are configured and that the Payout Source Field is mapped directly to the corresponding benefit attribute (such as Product or Product Category). Verify that the target object's page layout is enabled for Lightning App Builder.

1. From **Setup**, open **Object Manager** and select the object where you want to add the panel (for example, Order, Opportunity, Sales Agreement, or Account).
2. Select Lightning Record Pages, and click **Edit** on the active page layout to open the Lightning App Builder.
3. In the left component palette, locate the Program Rebate Types Panel (component under Custom - Managed or Standard components.
4. Drag the component onto the canvas and position it in the desired region (such as the main record column or right sidebar).
5. In the component properties pane on the right, configure display settings and set component visibility rules if you want to restrict visibility based on user profile or record criteria.
6. Click **Save**, and then click **Activate** if the page is not already set as the org or app default.
7. Navigate to a record on the object and verify that active rebate programs, mapped benefit tiers, and projected earnings render correctly.