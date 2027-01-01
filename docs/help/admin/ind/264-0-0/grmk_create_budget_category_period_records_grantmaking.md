---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8543fd3b266e61cb1517e88246d1d4c1a722a6afb1806a31eb3f9662d65c2103
title: Create Budget, Category, and Period Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_create_budget_category_period_records_grantmaking.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_create_budget_category_period_records_grantmaking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a33d2f3367dfc3e42611cea0495910b3f6ad36adb631862a1cc4a538ca239f0
description: Set up a budget and the budget's related records.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Create Budget, Category, and Period Records

Set up a budget and the budget's related records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for Nonprofit Cloud for Grantmaking</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for Public Sector Solutions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6014e87">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e87 ">To create and edit budgets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e87 ">Read and Edit access for budget management objects</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e87 ">to use budgets in Experience Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6014e87 ">
              <p>Grantmaking for Experience Cloud permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">In orgs with
                Budgets set to private, Read access to the any budget records used as a
                template</p>
            </td>

          </tr>
        </tbody>
      </table>

Budgets include the details about the budget—such as the start and end dates and amount or non-monetary quantity—the categories you want to budget for, and the time periods for the budget cycle.

1. From the App Launcher, find and select **Budgets**.
2. Click **New**.
3. Give the budget a name and enter other details about the budget.
4. Save your work.
5. On the Related tab of the budget record, in the Budget Categories related list, click **New**.
6. Enter details about the budget category.
    
    To control the order the category appears in the budget component, enter a sequence number. If you don’t enter a sequence, the categories show in the order that you created them.
7. Save your work. To add another category, click **Save & New**.
8. On the Related tab of the budget record, in the Budget Periods related list, click **New**.
9. Enter details about the budget period. Don’t select **Submitted**. Your Salesforce admin can use this checkbox in automation for your Experience Cloud site.
    
    To control the order the period appears in the budget component, enter a sequence number. If you don’t enter a sequence, the periods show in the order that you created them.
10. Save your work. To add another period, click **Save & New**.