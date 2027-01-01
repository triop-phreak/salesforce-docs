---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a0d328cadc11495d215140b63e376e28640dc7db57c22d83eca517eb7251fbe
title: Create Accrual Periods for a Rebate Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_adv_create_accrual_periods.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_create_accrual_periods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 301b3e2c261ae70def86f051599b8183733cb0f6e08feeaf1dce652f581566f5
description: Create accrual periods to establish the specific timeframes for tracking financial liabilities within your program.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Create Accrual Periods for a Rebate Program

Create accrual periods to establish the specific timeframes for tracking financial liabilities within your program.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39737e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e63 ">To create accrual period:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39737e63 ">Rebate and Accrual Management Advanced Admin permission set.</td>

          </tr>
        </tbody>
      </table>

To create accrual periods:

1. Navigate to a Rebate Program record.
2. Click the **Related** tab.
3. In the Rebate Program Accrual Periods related list, click **New**.
4. Define these fields:
    - Name: (e.g., January 2026 Accrual Period)
    - Start Date: The first day of the specific liability tracking cycle.
    - End Date: The final day of the specific liability tracking cycle.
5. Click **Save**.

Repeat this process for the total number of periods required for your program's duration (e.g., repeat 12 times to build a standard monthly tracking cadency for an annual program).