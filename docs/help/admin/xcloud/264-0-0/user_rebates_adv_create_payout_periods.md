---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e24019141b7d9c1c9bd37435c7cb5ca99d671ea1db13997d01d0bd677bcea55e
title: Create Payout Periods for a Rebate Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_adv_create_payout_periods.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_create_payout_periods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a13a2090cee6514a0b1ad955245dbc66cbf63fe13a48e6c9a52c24df2a4b047
description: Create payout periods to establish the specific timeframes for settling payouts within your program. Payout periods are based on the (payout) Frequency of the program and can differ from accrual periods.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Create Payout Periods for a Rebate Program

Create payout periods to establish the specific timeframes for settling payouts within your program. Payout periods are based on the (payout) Frequency of the program and can differ from accrual periods.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15696e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15696e63 ">To create payout period:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15696e63 ">Rebate and Accrual Management Advanced Admin permission set.</td>

          </tr>
        </tbody>
      </table>

To create payout periods:

1. Navigate to a Rebate Program record.
2. Click the **Related** tab.
3. In the Rebate Program Payout Periods related list, click **New**.
4. Define these fields:
    
    |  |  |
    | --- | --- |
    | Name | Name (for example, Q1 2026 Payout Period) |
    | Start Date | Start date of the payout period. |
    | End Date | End data of the payout period. |
    | Payout Calculation Days | Number of days after the period's end date that the finance team uses to review and finalize payouts. Calculations finalize and stop on this date, and the period closes. Transaction Grace Days must always be less than Payout Calculation Days. |
5. Click **Save**.
6. Repeat for the total number of payout periods required for your program's duration (for example, 4 times for a quarterly payout cadence in an annual program).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note

- Instead of creating each payout period by hand, you can automatically generate payout periods based on the program's Start Date, End Date, and selected Frequency (Monthly, Quarterly, Biannually, Annually, or Program Start and End Date).
- Use Custom Periods to define individual periods with your own start and end dates. Generation sets the Transaction Grace Date and Payout Calculation Date for each generated period based on the program settings.
- You can't auto-generate periods while the Rebate Program is Active. Generate periods before activating the program. Period generation runs through a UI action backed by an invocable action.