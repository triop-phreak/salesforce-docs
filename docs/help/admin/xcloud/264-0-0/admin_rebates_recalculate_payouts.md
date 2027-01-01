---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec6a53170cfd5d2cc15e2c7448abe2009eddd524d0e6c47540b9340e5d00d56f
title: Recalculate Payouts with No Change in Benefits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_recalculate_payouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_recalculate_payouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 382eac1e9263decb138f62c8a328e030fff20ad6a4af1f3e4d953cfd4d1a100f
description: Recalculate the payouts when a member submits the transactions after a payout period is closed, or when there’s an error in calculating payouts.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Recalculate Payouts with No Change in Benefits

Recalculate the payouts when a member submits the transactions after a payout period is closed, or when there’s an error in calculating payouts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer </strong>Editions that have Rebate Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43716e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43716e63 ">To recalculate payouts</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43716e63 ">Rebate Management Admin permission set, Manage Flows</td>

          </tr>
        </tbody>
      </table>

1. In the Related tab of a Rebate Program, click **Payout**.
2. Take one of these steps based on your requirements.
    - On the Payout tab, delete all the member payout records that you want to recalculate. Change the status of the relevant Payout Period records from Closed to Active.
    - On the Payout tab, create a payout period with the start and end date of calculation. Use this option to compare the amount of the closed period with the newly calculated amount for a period with the same dates.
3. Run the Rebate Orchestration Flow definition. You can run it for only the new payout period.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)
    
    Note New member payout records are created for a payout period for the related rebate program members.

#### See Also

- [Rebate Management Workflow](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_workflow.htm&release=264.0.0&type=5 "Before you implement or use Rebate Management, understand the end-to-end workflow and the key decisions involved in each step.")
- [How Are Rebate Payouts Calculated?](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_how_are_payouts_calculated.htm&release=264.0.0&type=5 "Review the necessary steps to calculate rebate payouts for the members in a rebate program. Transaction Journal records are used as the input for calculation, and the output is stored in Rebate Member Payout records.")