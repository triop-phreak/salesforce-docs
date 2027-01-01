---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d663734507c4ff355b27b9dacf9c54a7b6089106221fbbe47fe1fbe900bab8aa
title: Commission Expense Reports in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_expense.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_expense.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a4ebf1e2d80d5bf6fbf9deebcfe5f9343c159b1c1ac488ea8212af16d2c27f7
description: Help your finance teams efficiently generate commission expense reports for the incremental costs that sales reps incur for closing deals with customers, such the costs of obtaining contracts. Use Salesforce Spiff data to automate commission expense reports that are compliant with Accounting Standards Codification (ASC) 606 and International Financial Reporting Standard (IFRS) 15 accounting standards.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Commission Expense Reports in Salesforce Spiff

Help your finance teams efficiently generate commission expense reports for the incremental costs that sales reps incur for closing deals with customers, such the costs of obtaining contracts. Use Salesforce Spiff data to automate commission expense reports that are compliant with Accounting Standards Codification (ASC) 606 and International Financial Reporting Standard (IFRS) 15 accounting standards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

To expense these costs, commissions are capitalized and amortized consistent with the transfer of the goods or services.

## Portfolios

Portfolios in Spiff track and expense commission amounts. You can configure portfolios for these activities.

- Capture and expense fringe benefits
- Expense immediately
- Amortize expenses over a specific number of months or dynamic time period

Choose between these straight-line methods for amortizing expenses.

- By even periods, where the portfolio divides the expense from the purchase amount evenly across all periods, even partial periods. Amounts aren't prorated. Any value under $0.01 is rounded up or down to the closest cent.
- By exact days, where the portfolio amortizes amounts individually for each period, based on the number of days in that period. Because each period can have a different number of days, each period can have a different amount. Any value under $0.01 is rounded up or down to the closest cent. All monthly rounded amounts are summed and added to the final expense of the amortization schedule.

For example, if the amortization of a $1,000 commission starts March 15 and ends July 14, the full amortization period is 122 days.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" id="d49540e117">Period</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49540e120">Straight-Line, By Even Periods</th>
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d49540e123">Straight-Line, Using Exact Days</th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49540e129">Expense</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49540e132">Days</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49540e135">Expense</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Expense" class="slds-cell-wrap" style="vertical-align:top;" headers="d49540e117 ">March</td>

            <td data-label="Days" class="slds-cell-wrap" style="vertical-align:top;" headers="d49540e120 d49540e129 ">$200.00</td>

            <td data-label="Expense" class="slds-cell-wrap" style="vertical-align:top;" headers="d49540e123 d49540e132 ">17</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49540e123 d49540e135 ">$139.34</td>

          </tr>
          <tr class="">
            <td data-label="Expense" class="slds-cell-wrap" style="vertical-align:top;" headers="d49540e117 ">April</td>

            <td data-label="Days" class="slds-cell-wrap" style="vertical-align:top;" headers="d49540e120 d49540e129 ">$200.00</td>

            <td data-label="Expense" class="slds-cell-wrap" style="vertical-align:top;" headers="d49540e123 d49540e132 ">30</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49540e123 d49540e135 ">$245.90</td>

          </tr>
          <tr class="">
            <td data-label="Expense" class="slds-cell-wrap" style="vertical-align:top;" headers="d49540e117 ">May</td>

            <td data-label="Days" class="slds-cell-wrap" style="vertical-align:top;" headers="d49540e120 d49540e129 ">$200</td>

            <td data-label="Expense" class="slds-cell-wrap" style="vertical-align:top;" headers="d49540e123 d49540e132 ">31</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49540e123 d49540e135 ">$254.10</td>

          </tr>
          <tr class="">
            <td data-label="Expense" class="slds-cell-wrap" style="vertical-align:top;" headers="d49540e117 ">June</td>

            <td data-label="Days" class="slds-cell-wrap" style="vertical-align:top;" headers="d49540e120 d49540e129 ">$200</td>

            <td data-label="Expense" class="slds-cell-wrap" style="vertical-align:top;" headers="d49540e123 d49540e132 ">30</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49540e123 d49540e135 ">$245.90</td>

          </tr>
          <tr class="">
            <td data-label="Expense" class="slds-cell-wrap" style="vertical-align:top;" headers="d49540e117 ">July</td>

            <td data-label="Days" class="slds-cell-wrap" style="vertical-align:top;" headers="d49540e120 d49540e129 ">$200</td>

            <td data-label="Expense" class="slds-cell-wrap" style="vertical-align:top;" headers="d49540e123 d49540e132 ">14</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49540e123 d49540e135 ">$114.75</td>

          </tr>
        </tbody>
      </table>

## Commission Expensing Report

The Commission Expensing report shows the details about the portfolio and the rules for commissions to expense, such as accounts, account numbers, and lines for debits and credits.

![Commission Expensing report](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_expense.png)

Scroll horizontally to see the periods captured in the report and view the commission amounts in each appropriate period.

![Commission Expensing report per period](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_expense_period.png)

- **[Set Up a Commission Expense Report in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_expense_create.htm&release=264.0.0&type=5)**  
    To create a commission expense report, set up general ledger accounts, establish fringe benefit rules, and create a commission expense portfolio.
- **[Special Commission Expense Cases in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_expense_edge_cases.htm&release=264.0.0&type=5)**  
    Some commission expense scenarios in Salesforce Spiff require some creativity and workarounds.
- **[Set Up a Historical Commission Expense Report](https://help.salesforce.com/s/articleView?id=sales.spiff_expense_historical.htm&release=264.0.0&type=5)**  
    If your company has historical sales data from a system outside of Salesforce Spiff, you can include that data in a commission expense report.