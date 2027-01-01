---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27650899fb45633ae52d92bc99eb26aa5408f52ca008525363d6bee39b055e8e
title: Use the Check Rebate Calculations Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/rebates_prebuilt_rebate_calculations_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.rebates_prebuilt_rebate_calculations_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7a50cfb54c97490ad3954eb29a5340ee5a635ed1c08513de1f4f9159d664ee0
description: Run the Check Rebate Calculations screen flow to see the list of rebate types and the related transaction journals that are eligible for payout. Based on the results, you can understand how the rebate orchestration flow calculates the payout because you already know the type of transactions that qualify for a specific period. The flow also helps you identify whether the rebate program, the rebate types and their benefits, or the payout period is active or not.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Use the Check Rebate Calculations Flow

Run the Check Rebate Calculations screen flow to see the list of rebate types and the related transaction journals that are eligible for payout. Based on the results, you can understand how the rebate orchestration flow calculates the payout because you already know the type of transactions that qualify for a specific period. The flow also helps you identify whether the rebate program, the rebate types and their benefits, or the payout period is active or not.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34732e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34732e63 ">To run the flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34732e63 ">Manage Flows</td>

          </tr>
        </tbody>
      </table>

1. 1\. From Setup, enter Flow in the Quick Find box, and then select **Flow**.
2. Click the **Check Rebate Calculations** flow.
3. Click **Save** and create a flow version.
4. Click **Run** on the new flow definition.
5. Select a Rebate Program.
    
    Only rebate programs of Standard type are available for selection.
6. Click **Next**.
7. Select a Rebate Member.
8. Select a Rebate Program Payout Period.
9. Click **Next**.
    
    You see a list of all transactions that qualify for the selected member and payout period. For each record, you can see the activity date, quantity, amount, and related Product ID.
10. Click **Finish**.
    
    You see the applied rebate types that the transactions are related to. You can also see a list of up to 20 transaction journal records that qualify for payout.