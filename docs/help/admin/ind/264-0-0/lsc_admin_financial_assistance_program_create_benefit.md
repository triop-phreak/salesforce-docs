---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 872c94a2e07b9942c6d7a4edecd0013504dc9ad7ec33c2ebc953a50bbad93579
title: Create a Benefit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_financial_assistance_program_create_benefit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_create_benefit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75cf22bad4ec0099e19e22a41c7857bb143f2b8ba2a4b770127ee5e2e4634cbd
description: Create a benefit that defines the benefit type, enrollee amount and transaction limits, payout frequency, and active dates for the financial assistance program.
products:
  - Life Sciences
release: "264"
---
# Create a Benefit

Create a benefit that defines the benefit type, enrollee amount and transaction limits, payout frequency, and active dates for the financial assistance program.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d246553e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d246553e66 ">To create a benefit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d246553e66 ">
              <p>Manage Financial Assistance Program permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud
                Starter permission set OR Health Cloud Foundation permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Benefits**.
2. Click **New**.
3. Enter a name for the benefit.
4. Select the benefit type.
5. Select the frequency of the Enrollee limit.
6. For the budget amount used, enter 0.
7. Enter the amount limit for the enrollee.
8. Enter the transaction amount limit for the enrollee.
9. Select the financial assistance program.
10. Select **Active**.
11. For the payout frequency, enter the values that are mapped in enrollee limit frequency.
12. Select the benefit end date.
13. Enter the maximum benefit amount for the enrollee.
14. Save the changes.