---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5142a100b59fcc149ba35662fc5ce69741b74a5a717497c200408777ff4342aa
title: Define Program Budget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/rebates_define_program_budget.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.rebates_define_program_budget.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d049484a7e0f49163dbff1098ea84589ec4400ebb4fbe21d38d43a72a0a6705
description: Define a program budget to set the total amount of funds available for a specific incentive, such as a Rebate Program, Ship and Debit, Price Protection, or Stock Rotation.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Define Program Budget

Define a program budget to set the total amount of funds available for a specific incentive, such as a Rebate Program, Ship and Debit, Price Protection, or Stock Rotation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management, Ship and Debit Process Management, Price Protection, or Stock Rotation enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45252e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45252e63 ">To define a program budget:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45252e63 ">Rebate Management Admin <strong>OR</strong> Ship and Debit Process Management Admin
              <strong>OR</strong> Price Protection Admin <strong>OR</strong> Stock Rotation Admin permission
              set
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Budgets**.
2. Click **New**.
3. Enter a **Budget Name** (e.g., 2026 Acme Rebate Budget).
4. To define a budget for a specific partner:
    1. Select the **Account**. This allows you to set a budget pool dedicated to a single Partner before allocating it to specific incentive programs.
5. To create a nested budget structure:
    1. Select a primary budget. You can allocate portions of a large corporate budget to specific incentive programs by creating sub-budgets. You can add a budget for a specific incentive or define a parent budget that is distributed across incentive specific budgets using a budget hierarchy.
6. Enter the total budget **Amount**.
7. Set the Effective **Date Range**.
8. Select the **Account**.
9. Click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note You can add custom picklist values to these fields:

- Type
- Status

All dynamic enums must be configured by an administrator in Setup. For detailed instructions on modifying these fields, see [Add Picklist Values.](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&type=5&language=en_US).