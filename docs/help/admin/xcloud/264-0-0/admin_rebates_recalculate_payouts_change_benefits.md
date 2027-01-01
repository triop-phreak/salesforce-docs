---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49c34e1e7cb546771e9d5014ec89258bd49f98f21258531a922f6ab9cd9653d1
title: Recalculate Payouts Due to Changed Benefits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_recalculate_payouts_change_benefits.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_recalculate_payouts_change_benefits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03c0f9d6b7f3d6e3288b1917d64f0500c54dc6848523a2955c6e15782e7546ca
description: You can recalculate the payouts generated for a rebate program member when the member benefits change due to changed requirements.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Recalculate Payouts Due to Changed Benefits

You can recalculate the payouts generated for a rebate program member when the member benefits change due to changed requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer </strong>Editions that have Rebate Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41571e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41571e63 ">To recalculate payouts</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41571e63 ">Rebate Management Admin permission set, Manage Flows</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, in the search box enter Rebate, and then select **Rebate Program**.
2. In the rebate program Payout tab, click **New** to create a payout period with the start and end date of calculation.
3. In the Related tab of a rebate program, go to the **Rebate Types** list.
4. To create rebate types that mimic the new benefits, click **New**. Add benefits and benefit mappings as required.
5. Change the status of the rebate types that you don’t want to use in rebate calculation from Active to Inactive.
6. Run the Rebate Orchestration Flow definition using the new payout period as a parameter.
    
    Payouts are generated for the active rebate types and associated members.

#### See Also

- [Rebate Management Workflow](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_workflow.htm&release=264.0.0&type=5 "Before you implement or use Rebate Management, understand the end-to-end workflow and the key decisions involved in each step.")
- [How Are Rebate Payouts Calculated?](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_how_are_payouts_calculated.htm&release=264.0.0&type=5 "Review the necessary steps to calculate rebate payouts for the members in a rebate program. Transaction Journal records are used as the input for calculation, and the output is stored in Rebate Member Payout records.")
- [Create Benefits for a Rebate Type](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_create_benefits.htm&release=264.0.0&type=5 "Add benefits to a rebate type to define qualifying ranges and benefit values for each range. View and edit benefits from the Benefits tab on a Rebate Type record.")