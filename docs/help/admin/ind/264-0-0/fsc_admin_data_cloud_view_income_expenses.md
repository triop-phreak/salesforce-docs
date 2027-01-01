---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20110b9ddff86c36bf9619f28cf9a4a4448e466c0dffb8ccbdfc0717772d3ba1
title: View Client Income and Expenses for a Specific Financial Account or Member
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_cloud_view_income_expenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_view_income_expenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0cb66eab819d4a181a0fe9a27568c95b07d27a8587047b0cfddbcff9efa89c41
description: The FSCDataCloudShowIncomeExpenses Flexcard shows a client or household cash flow trends over a selected time frame. The Flexcard focuses on incoming and outgoing transactions to highlight periods of cash flow surplus and deficit. Select a time frame to show an aggregated cash flow across all of the client’s financial accounts over the last 3, 6, or 12 months. View financial data for a specific financial account or member. Review the metrics that show your client’s total income, total expenses, total surplus, average monthly income, average monthly expenses, and average monthly surplus. A double bar or line graph shows a month-by-month breakdown of your client’s total income and expenses. Hover over a bar to view client financial income, surplus, and deficit data.
products:
  - Financial Services
release: "264"
---
# View Client Income and Expenses for a Specific Financial Account or Member

The FSCDataCloudShowIncomeExpenses Flexcard shows a client or household cash flow trends over a selected time frame. The Flexcard focuses on incoming and outgoing transactions to highlight periods of cash flow surplus and deficit. Select a time frame to show an aggregated cash flow across all of the client’s financial accounts over the last 3, 6, or 12 months. View financial data for a specific financial account or member. Review the metrics that show your client’s total income, total expenses, total surplus, average monthly income, average monthly expenses, and average monthly surplus. A double bar or line graph shows a month-by-month breakdown of your client’s total income and expenses. Hover over a bar to view client financial income, surplus, and deficit data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><span>Financial Services Cloud</span> is available in Lightning Experience. </p>
              <p style="margin-bottom:0;">Available in:
                <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d173976e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d173976e70 ">To use <span>Data 360</span> for <span>Financial Services Cloud</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d173976e70 ">
              <p>Salesforce org: Financial Services Cloud Extension OR FSC Sales OR FSC Service</p>
              <p>AND</p>
              <p>Data Cloud for Financial Services Cloud Admin User </p>
              <p>OR</p>
              <p>Data Cloud for Financial Services Cloud User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud org: Data Cloud Architect</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Click a person or household account record.
2. On the Cash Flow Summary Flexcard, view these details:
    
    - Total income: Total deposits for the selected time frame.
    - Total expenses: Total expenses for the selected time frame.
    - Total surplus: A calculation of total income less total expenses for the selected time frame.
    - Average monthly income: The average monthly deposits for the selected time frame.
    - Average monthly expenses: The average monthly expenses for the selected time frame.
    - Average monthly surplus: A calculation of average monthly income less average monthly expenses for the selected time frame.
3. To update the Flexcard data, select a Time Frame of Last 3 Months, Last 6 Months, or Last 12 Months.
    - To view data for a specific financial account, in Financial Account, select the financial account name.
    - To view data for a specific member, in Member, select their name.
4. The double bar or line graph shows monthly income and expenses so you can identify your client’s months of cash flow surplus and deficit.