---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c08408163c8ed8d892805f9a7e11fe25148687d6c359824530734f6c73d405c3
title: Create Payout Periods for a Rebate Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_create_payout_periods.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_create_payout_periods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5c6fc8f7ed5b128dec162d7a36a8fbeded5b6224115697c93d940be2c988c55
description: You can manually create payout periods or automatically generate them for each rebate program. If you choose to automatically generate payout periods, they’re generated based on the program's frequency. Payouts are calculated during an active period and finalized at the end of each period. View the payout periods on the Payout Periods related list of a rebate program record.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Create Payout Periods for a Rebate Program

You can manually create payout periods or automatically generate them for each rebate program. If you choose to automatically generate payout periods, they’re generated based on the program's frequency. Payouts are calculated during an active period and finalized at the end of each period. View the payout periods on the Payout Periods related list of a rebate program record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40470e64">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40470e64 ">To create payout period:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40470e64 ">Rebate Management Admin permission set.</td>

        </tr>
      </tbody>
    </table>

Create payout periods in one of the following ways:

- To create payout periods based on the duration of the rebate program and payout frequency, click **Generate Payout Periods** on a rebate program record.
- To create payout periods with manually defined start and end dates, click **New** on the Payout Periods list of a program record. Repeat the action for the number of periods you want to define.

- **[Considerations for Payout Periods](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_considerations_payout_periods.htm&release=264.0.0&type=5)**  
    Review these considerations when you define payout periods for a rebate program.
- **[Modify Automatically Generated Payout Periods (Example)](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_modify_automatically_generated_payout_periods.htm&release=264.0.0&type=5)**  
    In this example, we show you how to manually edit an automatically generated payout period.