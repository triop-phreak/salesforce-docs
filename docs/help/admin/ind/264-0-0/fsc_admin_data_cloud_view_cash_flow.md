---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8e16586f5d6116b367392b5e42deaf103cd61dc711cb11c5668436213f02ef7
title: View Client Cash Flow by Category
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_cloud_view_cash_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_view_cash_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0eaf9e229f683a808ac58a1822ef41dc0ff324f76596cdd6f55eb86ffe487b08
description: The FSCDataCloudCashFlowByCategory Flexcard shows the client or household income and expenses for the previous month grouped by category. The Flexcard categorizes and shows a client’s sources of income and expenses to identify where your client’s money is coming from and going to. In the time frame picklist, select one month from the past 12 months to view cash flow data. A pie chart and list show a breakdown of your client’s top five outgoing or incoming transaction categories for the previous calendar month, with the remaining categories grouped as Other.
products:
  - Financial Services
release: "264"
---
# View Client Cash Flow by Category

The FSCDataCloudCashFlowByCategory Flexcard shows the client or household income and expenses for the previous month grouped by category. The Flexcard categorizes and shows a client’s sources of income and expenses to identify where your client’s money is coming from and going to. In the time frame picklist, select one month from the past 12 months to view cash flow data. A pie chart and list show a breakdown of your client’s top five outgoing or incoming transaction categories for the previous calendar month, with the remaining categories grouped as Other.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d201668e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201668e67 ">To use <span>Data 360</span> for <span>Financial Services Cloud</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201668e67 ">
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
2. On the Cash Flow by Category Flexcard, view these details:
    
    - A pie chart of your client’s top five outgoing or incoming transaction categories for the previous calendar month.
    - A list of your client’s top five outgoing or incoming transaction categories for the previous calendar month.
    - Total income or expenses for the previous calendar month.
3. To view your client’s expenses for the previous calendar month, select **Income**.
    - To view data for a specific financial account, in Financial Account, select the financial account name.
    - To view data for a specific member, in Member, select their name.
4. To view your client’s income for the previous calendar month, select **Expenses**.