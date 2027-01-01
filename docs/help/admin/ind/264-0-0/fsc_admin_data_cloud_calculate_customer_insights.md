---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 386ec216746cfe4deec9b7c69910fccf2e34eea49cb4b63749d414c5da7539c5
title: Calculate Customer Insights by Using Data 360 (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_cloud_calculate_customer_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_calculate_customer_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 561b6b9220d987e8bd0dc7bc092175ec18db4d2c1d05b3a2eeba47fe2fbef4e7
description: Use a calculated insight to define and calculate multidimensional metrics on your entire digital state in Data 360. You can create metrics at the profile, segment, and population levels.
products:
  - Financial Services
release: "264"
---
# Calculate Customer Insights by Using Data 360 (Managed Package)

Use a calculated insight to define and calculate multidimensional metrics on your entire digital state in Data 360. You can create metrics at the profile, segment, and population levels.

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
    </table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

List of Financial Services Cloud calculated insights for Financial Services Cloud Managed Package.

Use these Financial Services Cloud calculated insights to learn more about your clients and identify trends.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:39.0625%">
        <col style="width:60.9375%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d215044e101">Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d215044e104">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Deposits for 3 Months</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">Total/average deposits for the past 3 months, starting from the last day of the
            previous month.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Deposits for 6 Months</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">Total/average deposits for the past 6 months, starting from the last day of the
            previous month.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Deposits for 1 year</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">Total/average deposits for the past 1 year, starting from the last day of the
            previous month.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Expenses for 3 Months</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">Total/average expenses for the past 3 months, starting from the last day of the
            previous month.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Expenses for 6 Months</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">Total/average expenses for the past 6 months, starting from the last day of the
            previous month.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Expenses for 1 Year</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">Total/average expenses for the past 1 year, starting from the last day of the
            previous month.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Average Monthly Expenditure Cover</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">Number of months that expenses can be paid from available balances.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Credit Card Use Ratio</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">Ratio of credit used to credit available across all cards.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Financial Account Balance Net Worth</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">Sum of financial account balances&nbsp;including both managed and held away, less the
            total outstanding credit.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Financial Account Balance Wallet Share</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">Ratio of Managed Financial Account Balance to Held Away Financial Account
            Balance.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Goal Status</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">The status of the user’s financial goal.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Goals 1 Month From Target</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">All active financial goals that are targeted to be completed in one
            month.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Gross Written Prem Policy Renewal Rate</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">Insurance policy renewal rate that has a renewal date within the past six months.
            Rate is based on gross written premium.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Gross Written Premium New Business</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">The total value of gross written premium insurance policies with an effective
            date within the past 30 days.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Held Away Financial Account Balance</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">
            <p style="margin-bottom:0;">Sum of all financial account balances of type General, Investment, Savings, and
              Checking that are held away.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Ins Policy Renewal &lt;30 days: Consumer</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">Insurance policies for the customer that are up for renewal in the next 30
            days.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Ins Policy Renewal &lt;30 days: Producer</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">Insurance policies for the producer that are up for renewal in the next 30
            days.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Insurance Policies Earned Commissions</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">The total value of commissions for all insurance policies with an effective date
            within the past six months.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Low Feasibility Goals 6 Mo from Target</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">All active financial goals that are within six months of their target dates and
            have reached less than 70% feasibility of reaching their targets.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Low Feasibility Plans</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">All active financial plans that have reached less than 70% feasibility of
            reaching their goals.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Large Deposit</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">Deposit that is 2 standard deviations larger than an average deposit.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Large Expense</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">Expense that is 2 standard deviations larger than an average expense.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Managed Financial Account Balance</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">Sum of all Financial Account balances of type General, Investment, Savings, and
            Checking under management.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Monthly Deposits by Category Last Year</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">The sum of all monthly outgoing transactions sorted by transaction category for
            each month in the last year.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Monthly Expenses by Category</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">Sum of all debit transactions broken down by category for the calendar
            month.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Monthly Inflow Transactions</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">The sum of all monthly inflow transactions.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Monthly Deposits by Category</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">The sum of all monthly inflow transactions sorted by merchant category
            code.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Percentage of Assets to Liabilities</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">Total assets divided by total liabilities.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Percentage of Cash Inflow Spent</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">The total monthly cash inflow divided by the total cash outflow.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Total Allocation Drift</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">Portfolio allocations that have drifted from the target allocations.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Total Annual Expenses</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">The sum of all outgoing transactions year to date.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Total Monthly Deposits</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">The sum of all monthly deposits.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Total Monthly Expenses</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">The sum of all monthly outgoing transactions.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Total Number of Accounts</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">Number of financial accounts held by the customer.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Total Outstanding Credit</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">Total of all credit and lending product balances.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Total Expenses by Month Last 12 Months</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">The total of each financial account’s outgoing transactions by month for the last
            12 months.</td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e101 ">Total Deposits by Month Last 12 Months</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215044e104 ">The total of all financial accounts inflow transactions by month for the last 12
            months.</td>

        </tr>
      </tbody>
    </table>

- **[View Calculated Insight Data in Data 360 (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_create_calculate_insight.htm&release=264.0.0&type=5)**  
    In Data Explorer, view the data from your data lake objects (DLOs), data models objects (DMOs), and calculated insight objects (CIOs). Customize your view by editing the columns and use filters to show only the most relevant data for the selected object.

#### See Also

- [Data Explorer](https://help.salesforce.com/s/articleView?id=data.c360_a_data_explorer.htm&type=5&language=en_US)