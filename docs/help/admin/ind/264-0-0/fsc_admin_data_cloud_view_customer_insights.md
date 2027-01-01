---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd7eae2fa60f54802a9b2c94d1035e849e2f503918fa08d471dfb57ac6a3b618
title: View Visualized Insights in Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_cloud_view_customer_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_view_customer_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c43034566cc55e8bd804f6d57e2168a03d767663b889973766025e097e0c242
description: View calculated insights data in Salesforce using Flexcards. View client transaction data in pre-configured Flexcards that contain clickable actions that change according to the context in which they appear and based on the information that they contain. To display data on the Flexcards, Salesforce and Data 360 must be on the same org.
products:
  - Financial Services
release: "264"
---
# View Visualized Insights in Salesforce

View calculated insights data in Salesforce using Flexcards. View client transaction data in pre-configured Flexcards that contain clickable actions that change according to the context in which they appear and based on the information that they contain. To display data on the Flexcards, Salesforce and Data 360 must be on the same org.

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
              <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions
            </p>
          </td>

        </tr>
      </tbody>
    </table>

- **[Assign Permissions to View Flexcards](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_assign_flexcard_permissions.htm&release=264.0.0&type=5)**  
    Give users access to Omnistudio so that they can create and run Omniscripts, Data Mapper, Flexcards, and Integration Procedures when viewing and interacting with Flexcards.
- **[Customize Lightning Pages to View Client Transactions](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_customize_pages_view_transactions.htm&release=264.0.0&type=5)**  
    Stay on top of your client’s transaction trends by adding the FSCDataCloudCashFlowByCategory and FSCDataCloudShowIncomeExpenses Flexcards to the person and household account record pages.
- **[View Client Income and Expenses for a Specific Financial Account or Member](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_view_income_expenses.htm&release=264.0.0&type=5)**  
    The FSCDataCloudShowIncomeExpenses Flexcard shows a client or household cash flow trends over a selected time frame. The Flexcard focuses on incoming and outgoing transactions to highlight periods of cash flow surplus and deficit. Select a time frame to show an aggregated cash flow across all of the client’s financial accounts over the last 3, 6, or 12 months. View financial data for a specific financial account or member. Review the metrics that show your client’s total income, total expenses, total surplus, average monthly income, average monthly expenses, and average monthly surplus. A double bar or line graph shows a month-by-month breakdown of your client’s total income and expenses. Hover over a bar to view client financial income, surplus, and deficit data.
- **[View Client Cash Flow by Category](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_view_cash_flow.htm&release=264.0.0&type=5)**  
    The FSCDataCloudCashFlowByCategory Flexcard shows the client or household income and expenses for the previous month grouped by category. The Flexcard categorizes and shows a client’s sources of income and expenses to identify where your client’s money is coming from and going to. In the time frame picklist, select one month from the past 12 months to view cash flow data. A pie chart and list show a breakdown of your client’s top five outgoing or incoming transaction categories for the previous calendar month, with the remaining categories grouped as Other.

#### See Also

- [FlexCards](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards.htm&type=5&language=en_US)